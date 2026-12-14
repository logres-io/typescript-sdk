/**
 * OIDC discovery + JWKS cache.
 *
 * Lazy first-use fetch of `{baseUrl}/.well-known/openid-configuration`.
 * JWKS is cached by `jose.createRemoteJWKSet` with its own refresh policy
 * (cooldown + rotation tolerance). We expose only the bits the plugin
 * needs — token, authorize, end-session endpoints + a verifier callable.
 */

import {
	createRemoteJWKSet,
	decodeProtectedHeader,
	jwtVerify,
	type JWTPayload,
	type JWTVerifyGetKey,
} from "jose";
import { isCanonicalCompact } from "../../field/compact-jws.js";

/**
 * JWS algorithms a platform access or ID token may be signed with. Passed to
 * jose as the `algorithms` allow-list, so HS*, ES*, PS* and `none` are refused
 * whatever the key set holds.
 *
 * ML-DSA-65 (FIPS 204, RFC 9964) needs a runtime whose Web Crypto has it and a
 * jose that maps it: Node.js >= 24.7.0 and jose >= 6.1.0. Elsewhere an
 * ML-DSA-65 token is refused (fail closed) with an error naming the cause;
 * RS256 and EdDSA tokens are unaffected.
 */
export const PLATFORM_TOKEN_ALGORITHMS: readonly string[] = ["RS256", "EdDSA", "ML-DSA-65"];

/** Verify a platform JWT with the algorithm allow-list; a runtime without ML-DSA-65 fails closed with a clear error. */
async function verifyPlatformJwt(
	token: string,
	keys: JWTVerifyGetKey,
	options: { issuer: string; audience?: string; currentDate?: Date },
): Promise<{ payload: JWTPayload }> {
	try {
		return await jwtVerify(token, keys, { ...options, algorithms: [...PLATFORM_TOKEN_ALGORITHMS] });
	} catch (err) {
		let alg: unknown;
		try {
			alg = decodeProtectedHeader(token).alg;
		} catch {
			/* the original error is the useful one */
		}
		const e = err as { code?: unknown; name?: unknown } | undefined;
		const unsupported =
			e?.code === "ERR_JOSE_NOT_SUPPORTED" ||
			e?.name === "NotSupportedError";
		if (alg === "ML-DSA-65" && unsupported) {
			throw Object.assign(new Error(
				`ML-DSA-65 token refused: this runtime cannot verify ML-DSA-65 (needs Node.js >= 24.7.0 and jose >= 6.1.0; running Node ${process.versions.node}). ` +
					"Use an OAuth client whose tokens are RS256, or upgrade.",
			), { cause: err });
		}
		throw err;
	}
}

export interface DiscoveryDoc {
	issuer: string;
	authorization_endpoint: string;
	token_endpoint: string;
	jwks_uri: string;
	end_session_endpoint?: string;
	userinfo_endpoint?: string;
	introspection_endpoint?: string;
	revocation_endpoint?: string;
}

/**
 * `token_use` values an access token may carry to be accepted here: `api`
 * (authority-bearing), `identity` (login proof, no authority) or absent
 * (older platform versions). Anything else (notably `field`, the
 * field-worker plane) is refused: a token minted for another plane must
 * never authenticate as a platform principal, whatever its `aud`.
 */
export const ACCEPTED_TOKEN_USE: readonly string[] = ["api", "identity"];

export function assertAccessTokenUse(payload: JWTPayload): void {
	const use = (payload as Record<string, unknown>)["token_use"];
	if (use === undefined) return;
	if (typeof use !== "string" || !ACCEPTED_TOKEN_USE.includes(use)) {
		throw new Error(`token_use ${String(use)} is not an access token for this plane`);
	}
}

/**
 * Refuse an ID-token-shaped JWT on the Bearer path. A token with a
 * `token_use` claim is classified by {@link assertAccessTokenUse}; one with
 * none is an older-platform access token OR an ID token (the platform's ID
 * tokens carry no `token_use`), told apart by the claims only an ID token
 * has: `nonce`, `auth_time`, `at_hash`, or `azp` equal to its single `aud`
 * (the OAuth client id the token was issued to).
 */
export function assertNotIdTokenShaped(payload: JWTPayload): void {
	const p = payload as Record<string, unknown>;
	if (p["token_use"] !== undefined) return;
	const aud = Array.isArray(p["aud"]) && p["aud"].length === 1 ? p["aud"][0] : p["aud"];
	const azpIsAud =
		typeof p["azp"] === "string" && typeof aud === "string" && p["azp"] === aud;
	if (
		p["nonce"] !== undefined ||
		p["auth_time"] !== undefined ||
		p["at_hash"] !== undefined ||
		azpIsAud
	) {
		throw new Error("ID token presented as a Bearer access token");
	}
}

export interface OidcEndpoints {
	issuer: string;
	authorizationEndpoint: string;
	tokenEndpoint: string;
	endSessionEndpoint?: string;
	verify: (token: string) => Promise<JWTPayload>;
	/**
	 * Verify an ID token. Distinct from {@link verify} because the two have
	 * different audiences: an access token is addressed to the platform API
	 * (`expectedAudience`), while an ID token is addressed to the relying
	 * party — OIDC Core §3.1.3.7 requires `aud` to contain the client_id.
	 * Passing an ID token to `verify` would fail whenever `expectedAudience`
	 * is configured, and would skip the client check when it is not.
	 */
	verifyIdToken: (token: string, clientId: string) => Promise<JWTPayload>;
}

interface Pending {
	endpoints: Promise<OidcEndpoints>;
}

export function createOidcClient(opts: {
	baseUrl: string;
	expectedAudience?: string;
	/**
	 * Override the discovered authorization endpoint. Portal-plane logins
	 * (docs/portal-identity-plan.md) enter through `/portal/authorize`
	 * instead of the discovered `/oauth/authorize`; the token endpoint and
	 * JWKS stay as discovered.
	 */
	authorizationEndpoint?: string;
	/** Clock for exp/nbf checks; defaults to the system clock (tests set it). */
	now?: () => Date;
}): { endpoints(): Promise<OidcEndpoints> } {
	let pending: Pending | undefined;
	return {
		endpoints() {
			if (!pending) {
				const endpoints = load(
					opts.baseUrl,
					opts.expectedAudience,
					opts.authorizationEndpoint,
					opts.now,
				);
				// A rejected discovery must NOT stay memoized: with the platform
				// briefly unreachable, a poisoned memo would 500 every login in
				// this process until restart. Clear the memo on rejection (the
				// caller still sees the rejection) so the next call retries.
				endpoints.catch(() => {
					if (pending?.endpoints === endpoints) {
						pending = undefined;
					}
				});
				pending = { endpoints };
			}
			return pending.endpoints;
		},
	};
}

async function load(
	baseUrl: string,
	expectedAudience: string | undefined,
	authorizationEndpointOverride?: string,
	now?: () => Date,
): Promise<OidcEndpoints> {
	const url = `${stripSlash(baseUrl)}/.well-known/openid-configuration`;
	const res = await fetch(url, { headers: { Accept: "application/json" } });
	if (!res.ok) {
		throw new Error(
			`OIDC discovery failed: ${res.status} ${res.statusText} (${url})`,
		);
	}
	const doc = (await res.json()) as DiscoveryDoc;
	if (!doc.issuer || !doc.token_endpoint || !doc.authorization_endpoint || !doc.jwks_uri) {
		throw new Error("OIDC discovery document missing required fields");
	}
	const jwks = createRemoteJWKSet(new URL(doc.jwks_uri));
	return {
		issuer: doc.issuer,
		authorizationEndpoint: authorizationEndpointOverride ?? doc.authorization_endpoint,
		tokenEndpoint: doc.token_endpoint,
		...(doc.end_session_endpoint
			? { endSessionEndpoint: doc.end_session_endpoint }
			: {}),
		async verify(token: string) {
			assertSpelledAsIssued(token);
			const { payload } = await verifyPlatformJwt(token, jwks, {
				issuer: doc.issuer,
				...(expectedAudience ? { audience: expectedAudience } : {}),
				...(now ? { currentDate: now() } : {}),
			});
			assertAccessTokenUse(payload);
			return payload;
		},
		async verifyIdToken(token: string, clientId: string) {
			assertSpelledAsIssued(token);
			const { payload } = await verifyPlatformJwt(token, jwks, {
				issuer: doc.issuer,
				audience: clientId,
				...(now ? { currentDate: now() } : {}),
			});
			return payload;
		},
	};
}

/**
 * A platform token (access or ID token) verifies only in the spelling it was
 * issued in (docs/wire-contract.md, "Token spelling"): jose's decoder ignores
 * the spare bits of a segment's last character and accepts '=' padding, so
 * the text is checked before it verifies.
 */
function assertSpelledAsIssued(token: string): void {
	if (!isCanonicalCompact(token)) {
		throw new Error("token is not spelled as issued (canonical base64url)");
	}
}

function stripSlash(s: string): string {
	return s.endsWith("/") ? s.slice(0, -1) : s;
}
