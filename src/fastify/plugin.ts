/**
 * Fastify plugin that wires Logres OIDC + Bearer authentication into
 * an app. See `./index.ts` for the README-grade usage example.
 *
 * Responsibilities:
 *  - Verify Bearer tokens (Authorization header) against Logres's JWKS.
 *  - Run the OIDC authorization-code/PKCE flow for browser callers, storing
 *    an encrypted session via the configured {@link SessionStore}.
 *  - Build a {@link Principal} (identical shape regardless of mechanism)
 *    with role/permission helpers backed by the local {@link RbacCatalogue}.
 *  - Expose `app.fc.requireSession() / requireBearer() / requireAuth()`
 *    and a `request.principal` typed extension.
 *
 * Things the plugin deliberately does NOT do:
 *  - Custom per-app post-auth logic. Add a Fastify `preHandler` AFTER
 *    `app.register(logresAuth)` if you want to enrich the principal
 *    or perform custom checks. Example in the README.
 */

import type {
	FastifyInstance,
	FastifyPluginAsync,
	FastifyReply,
	FastifyRequest,
	preHandlerHookHandler,
} from "fastify";
import fp from "fastify-plugin";
import fastifyCookie from "@fastify/cookie";
import {
	buildAuthorizeUrl,
	exchangeCode,
	generateAuthCodeBag,
	refreshAccessToken,
	type AuthCodeBag,
} from "./oidc/flow.js";
import {
	assertNotIdTokenShaped,
	createOidcClient,
	type OidcEndpoints,
} from "./oidc/discovery.js";
import { claimsToSnapshot, type LogresAccessTokenClaims } from "./oidc/claims.js";
import { buildPrincipal, type Principal } from "./principal.js";
import type { RbacCatalogue } from "./rbac.js";
import { createSessionCrypto } from "./crypto.js";
import {
	CookieSessionStore,
	OAUTH_STATE_PRINCIPAL_ID,
	type CookieAttrs,
} from "./session/cookie-store.js";
import type { SessionPayload, SessionStore } from "./session/types.js";
import { makeGuard, type GuardContext } from "./guards.js";

/**
 * Plugin options. The only required fields are `baseUrl`, `clientId`,
 * `clientSecret`, and `cookie.secret` — everything else has sensible
 * defaults documented inline below.
 */
export interface LogresAuthOptions {
	/** Logres platform base URL, e.g. `https://platform.example.com`. */
	baseUrl: string;
	/** OAuth client id (confidential web client registered at FC). */
	clientId: string;
	/** OAuth client secret. */
	clientSecret: string;
	/** OIDC scopes requested at authorization. Defaults to `openid profile email`. */
	scope?: string;
	/**
	 * Expected `aud` claim on Bearer access tokens. There is NO default: when
	 * omitted, the audience is not checked (the issuer and signature always
	 * are). Set it (FC's default API audience is `flowcatalyst`) to reject
	 * tokens addressed to other audiences.
	 */
	expectedAudience?: string;
	/**
	 * Accept OIDC ID tokens as Bearer credentials. Default `false`.
	 *
	 * A token with no `token_use` claim that is ID-token-shaped (it carries
	 * `nonce`, `auth_time` or `at_hash`, or its `azp` equals its single `aud`)
	 * is refused on the Bearer path: an ID token is addressed to a relying
	 * party, and another relying party must not be able to replay a user's ID
	 * token against this API. Set `true` only to restore the pre-fix behaviour.
	 * Does not affect the login flow, which validates ID tokens separately.
	 */
	acceptIdTokenAsBearer?: boolean;
	/**
	 * Allow-list of origins (e.g. `["https://app.example.com"]`) that an
	 * ABSOLUTE logout `redirectTo` may point at. Default: unset, in which case
	 * absolute targets are honoured as before. When set, an absolute target is
	 * followed only if its origin is listed; anything else redirects to `/`.
	 * Relative targets are always sanitised (single leading `/`, no backslash
	 * or control characters).
	 */
	allowedLogoutRedirectOrigins?: string[];
	/**
	 * Portal mode: this app is a PORTAL for a client's customers, so logins
	 * enter through Logres's portal identity plane
	 * (`{baseUrl}/portal/authorize`) — a separate end-user population from
	 * platform users, no platform SSO reuse, and no refresh tokens. Requires
	 * the OAuth client's portal owner client to be set. The callback and
	 * token exchange are unchanged; the id_token `sub` is the portal
	 * identity id (`ptu_…`).
	 */
	portal?: boolean;
	/**
	 * Branded sign-in: the Logres client identifier (URL-safe slug, e.g.
	 * `"acme"`) whose login branding the sign-in pages should wear — logo,
	 * colours, brand name and footer, as configured under Clients → Login
	 * Branding. A per-request `?client=` on the login route overrides this.
	 *
	 * Purely cosmetic: it does not affect who may sign in or what they may
	 * access, and an absent or unrecognised value falls back to the
	 * platform-wide theme. Ignored in {@link portal} mode, which has its own
	 * login surface.
	 */
	client?: string;
	/** Local RBAC catalogue (role → permissions). Omit to skip permission checks. */
	rbac?: RbacCatalogue;

	/** Cookie config — used by the default {@link CookieSessionStore}. */
	cookie: {
		name?: string;
		secret: string | readonly string[];
		path?: string;
		domain?: string;
		httpOnly?: boolean;
		secure?: boolean;
		sameSite?: "lax" | "strict" | "none";
		/** Max-age in seconds. Defaults to 8h. */
		maxAge?: number;
	};
	/**
	 * Override the session backend. Defaults to {@link CookieSessionStore}
	 * using the `cookie` config above. Pass {@link PgSessionStore} or
	 * {@link RedisSessionStore} for server-side storage.
	 */
	sessionStore?: SessionStore;

	/** Route paths (override only if they conflict with your routes). */
	routes?: {
		login?: string;
		callback?: string;
		logout?: string;
	};
	/** Query param name used to round-trip the post-login destination. */
	returnToQueryParam?: string;
	/** Public base URL for callbacks. Defaults to deriving from the incoming request. */
	publicBaseUrl?: string;
}

/** @deprecated Use {@link LogresAuthOptions} instead. */
export type FlowcatalystAuthOptions = LogresAuthOptions;

declare module "fastify" {
	interface FastifyRequest {
		principal?: Principal;
	}
	interface FastifyInstance {
		fc: LogresAuthDecorator;
	}
}

export interface LogresAuthDecorator {
	requireSession(): preHandlerHookHandler;
	requireBearer(): preHandlerHookHandler;
	requireAuth(): preHandlerHookHandler;
	/** Programmatic logout: clears the session and (optionally) 302s to a URL. */
	logout(
		req: FastifyRequest,
		reply: FastifyReply,
		opts?: { redirectTo?: string },
	): Promise<void>;
}

/** @deprecated Use {@link LogresAuthDecorator} instead. */
export type FlowcatalystAuthDecorator = LogresAuthDecorator;

const DEFAULT_LOGIN = "/auth/login";
const DEFAULT_CALLBACK = "/auth/callback";
const DEFAULT_LOGOUT = "/auth/logout";
const DEFAULT_COOKIE_NAME = "fc_session";
const STATE_COOKIE_NAME = "fc_oauth_state";
const DEFAULT_RETURN_TO_PARAM = "returnTo";
const DEFAULT_SCOPE = "openid profile email";
const DEFAULT_MAX_AGE = 60 * 60 * 8; // 8h
const STATE_TTL_SECONDS = 600;
const STATE_TTL_MS = STATE_TTL_SECONDS * 1000;
const MAX_PENDING_STATES = 5;
const LOGIN_HINT_MAX_AGE = 60 * 60 * 24 * 30; // 30d
const REFRESH_LEEWAY_MS = 60_000;

const logresAuthImpl: FastifyPluginAsync<LogresAuthOptions> =
	async (fastify, opts) => {
		await ensureCookiePlugin(fastify);

		const cookieAttrs = resolveCookieAttrs(opts.cookie);
		const sessionStore: SessionStore =
			opts.sessionStore ??
			new CookieSessionStore({
				cookieName: opts.cookie.name ?? DEFAULT_COOKIE_NAME,
				secret: opts.cookie.secret,
				cookieOptions: cookieAttrs,
				purpose: "session",
			});
		// Wire any store-owned periodic maintenance (e.g. PgSessionStore's
		// expired-row reap) to this plugin instance's lifecycle.
		sessionStore.startReaper?.();
		fastify.addHook("onClose", async () => {
			sessionStore.close?.();
		});

		const routes = {
			login: opts.routes?.login ?? DEFAULT_LOGIN,
			callback: opts.routes?.callback ?? DEFAULT_CALLBACK,
			logout: opts.routes?.logout ?? DEFAULT_LOGOUT,
		};
		const returnToParam = opts.returnToQueryParam ?? DEFAULT_RETURN_TO_PARAM;
		const scope = opts.scope ?? DEFAULT_SCOPE;
		const oidc = createOidcClient({
			baseUrl: opts.baseUrl,
			...(opts.expectedAudience !== undefined
				? { expectedAudience: opts.expectedAudience }
				: {}),
			...(opts.portal
				? {
						authorizationEndpoint: `${opts.baseUrl.replace(/\/$/, "")}/portal/authorize`,
					}
				: {}),
		});

		// State cookie attrs — same security posture, scoped to the common prefix
		// of login + callback so login() can append to concurrent attempts and
		// callback() can verify and consume only the matching attempt.
		const stateCookieAttrs: CookieAttrs = {
			...cookieAttrs,
			path: commonPathPrefix(routes.login, routes.callback),
			maxAge: STATE_TTL_SECONDS,
		};
		const stateCrypto = new CookieSessionStore({
			cookieName: STATE_COOKIE_NAME,
			secret: opts.cookie.secret,
			cookieOptions: stateCookieAttrs,
			// Purpose-bound: the store refuses to read this cookie as a session
			// and refuses to read a session cookie as login state.
			purpose: "oauth_state",
		});

		// Encrypted login_hint cookie scoped strictly to routes.login. Remembered
		// across session expiry so /oauth/authorize can silently re-authenticate
		// the same user (or prompt if the IdP session switched accounts), and
		// cleared on explicit logout. Disabled in portal mode.
		const hintCookieName = `${opts.cookie.name ?? DEFAULT_COOKIE_NAME}_hint`;
		const hintCrypto = createSessionCrypto(opts.cookie.secret);
		const hintCookieAttrs: CookieAttrs = {
			...cookieAttrs,
			path: routes.login,
			maxAge: LOGIN_HINT_MAX_AGE,
		};

		async function readLoginHintCookie(req: FastifyRequest): Promise<string | undefined> {
			const raw = req.cookies?.[hintCookieName];
			if (!raw) return undefined;
			const json = await hintCrypto.decrypt(raw);
			if (!json) return undefined;
			try {
				const parsed = JSON.parse(json) as { purpose?: string; cookie?: string; email?: string };
				if (parsed.purpose !== "login_hint" || parsed.cookie !== hintCookieName) return undefined;
				return sanitizeLoginHint(parsed.email);
			} catch {
				return undefined;
			}
		}

		async function writeLoginHintCookie(reply: FastifyReply, email: string): Promise<void> {
			const clean = sanitizeLoginHint(email);
			if (!clean) return;
			const envelope = await hintCrypto.encrypt(
				JSON.stringify({ purpose: "login_hint", cookie: hintCookieName, email: clean }),
			);
			reply.setCookie(hintCookieName, envelope, hintCookieAttrs);
		}

		function clearLoginHintCookie(reply: FastifyReply): void {
			reply.clearCookie(hintCookieName, {
				path: hintCookieAttrs.path,
				...(hintCookieAttrs.domain ? { domain: hintCookieAttrs.domain } : {}),
				httpOnly: hintCookieAttrs.httpOnly,
				secure: hintCookieAttrs.secure,
				sameSite: hintCookieAttrs.sameSite,
			});
		}

		// ─── Request decoration & auth resolution ────────────────────────
		fastify.decorateRequest("principal", undefined);

		fastify.addHook("onRequest", async (req, reply) => {
			// First plane to authenticate the request wins. One app may register
			// logresAuth twice (a root-context management plane plus an
			// encapsulated portal plane); root-context hooks run on EVERY route,
			// so without this guard the later-running instance clobbers a
			// principal the route's own plane already resolved — e.g. an admin's
			// management session overwriting the ptu_ portal principal on portal
			// routes, which the app's membership gate then rejects as
			// no_portal_access even though the portal login just succeeded.
			if (req.principal) return;

			// Bearer wins if present — APIs explicitly identifying themselves should
			// never be silently downgraded to whatever session cookie the browser sent.
			const bearer = readBearer(req);
			if (bearer) {
				const principal = await verifyBearer({
					token: bearer,
					acceptIdTokenAsBearer: opts.acceptIdTokenAsBearer === true,
					oidc,
					rbac: opts.rbac,
				});
				if (principal) {
					req.principal = principal;
				}
				return;
			}

			const session = await sessionStore.read<Record<string, unknown>>(req);
			if (!session) return;

			// Refresh access token if we're inside the leeway window.
			let working: SessionPayload<Record<string, unknown>> = session;
			if (
				session.tokens.refreshToken &&
				session.tokens.accessTokenExpiresAt - Date.now() < REFRESH_LEEWAY_MS
			) {
				const refreshed = await tryRefresh({
					session,
					oidc,
					clientId: opts.clientId,
					clientSecret: opts.clientSecret,
				});
				if (refreshed) {
					working = refreshed;
					await sessionStore.write(reply, refreshed);
				} else {
					await sessionStore.clear(req, reply);
					return;
				}
			}

			req.principal = buildPrincipal({
				snapshot: {
					...working.principal,
					sessionData: working.sessionData,
					mechanism: "session",
				},
				rbac: opts.rbac,
			});
		});

		// ─── Routes ─────────────────────────────────────────────────────
		fastify.get(routes.login, async (req, reply) => {
			const query = req.query as Record<string, string | undefined>;
			const redirectUri = resolveCallbackUrl(req, opts.publicBaseUrl, routes.callback);

			// If the browser hit login on a secondary host that differs from
			// the configured publicBaseUrl callback host, bounce to login on
			// the callback host BEFORE creating state so the state cookie is
			// written on the same host that will receive the callback.
			if (opts.publicBaseUrl) {
				const canonicalLogin = redirectToCallbackHostIfNeeded(
					req,
					redirectUri,
					routes.login,
					query,
					returnToParam,
				);
				if (canonicalLogin) {
					return reply.redirect(canonicalLogin);
				}
			}

			const returnTo = sanitizeReturnTo(query[returnToParam]);
			const bag = generateAuthCodeBag(returnTo);
			const endpoints = await oidc.endpoints();
			// Per-request ?client= wins over the configured default. Omitted in
			// portal mode: login branding covers the platform sign-in pages
			// only, never the portal identity plane.
			const client = opts.portal ? undefined : (query["client"] ?? opts.client);
			const prompt = opts.portal ? undefined : sanitizePrompt(query["prompt"]);
			const explicitHint = opts.portal ? undefined : sanitizeLoginHint(query["login_hint"]);
			const loginHint = opts.portal
				? undefined
				: explicitHint ?? (prompt === "select_account" ? undefined : await readLoginHintCookie(req));
			const url = await buildAuthorizeUrl({
				endpoints,
				clientId: opts.clientId,
				redirectUri,
				scope,
				bag,
				...(prompt ? { prompt } : {}),
				...(loginHint ? { loginHint } : {}),
				...(client ? { client } : {}),
			});
			const now = Date.now();
			const existing = await stateCrypto.read<StateSessionData>(req);
			const pending = extractPendingBags(existing, now).live;
			pending[bag.state] = bag;
			await stateCrypto.write(reply, bagsToSession(capPendingBags(pending)));
			return reply.redirect(url);
		});

		fastify.get(routes.callback, async (req, reply) => {
			const query = req.query as Record<string, string | undefined>;
			const code = query["code"];
			const state = query["state"];
			const redirectUri = resolveCallbackUrl(req, opts.publicBaseUrl, routes.callback);
			const now = Date.now();
			const stateSession = await stateCrypto.read<StateSessionData>(req);
			const { live, expired } = extractPendingBags(stateSession, now);

			if (state && Object.prototype.hasOwnProperty.call(expired, state)) {
				// Consume only the expired attempt (preserving any live siblings).
				if (Object.keys(live).length > 0) {
					await stateCrypto.write(reply, bagsToSession(live));
				} else {
					await stateCrypto.clear(req, reply);
				}
				req.log.warn(
					{
						requestHost: extractRequestHostname(req),
						redirectUriHost: extractUrlHostname(redirectUri),
						sessionAuthenticated: Boolean(req.principal),
					},
					"OIDC state expired",
				);
				return reply.code(400).send({ error: "session_expired" });
			}

			const bag = state && Object.prototype.hasOwnProperty.call(live, state) ? live[state] : undefined;
			if (!code || !state || !bag) {
				// Never clear fc_oauth_state on mismatch: a stale or foreign
				// callback must not kill another live sign-in attempt.
				req.log.warn(
					{
						requestHost: extractRequestHostname(req),
						redirectUriHost: extractUrlHostname(redirectUri),
						sessionAuthenticated: Boolean(req.principal),
						pendingStateCount: Object.keys(live).length,
						stateReceived: Boolean(state),
					},
					"OIDC state mismatch",
				);
				return reply.code(400).send({ error: "invalid_oauth_state" });
			}

			// Consume only the matched attempt; keep any sibling in-flight attempts.
			delete live[state];
			if (Object.keys(live).length > 0) {
				await stateCrypto.write(reply, bagsToSession(live));
			} else {
				await stateCrypto.clear(req, reply);
			}

			const endpoints = await oidc.endpoints();
			const result = await exchangeCode({
				endpoints,
				clientId: opts.clientId,
				clientSecret: opts.clientSecret,
				redirectUri,
				code,
				codeVerifier: bag.codeVerifier,
			});

			const sessionMaxAgeMs = (opts.cookie.maxAge ?? DEFAULT_MAX_AGE) * 1000;
			const session: SessionPayload = {
				principal: claimsToSnapshot(result.claims, "session"),
				tokens: {
					accessToken: result.accessToken,
					accessTokenExpiresAt: result.accessTokenExpiresAt,
					...(result.refreshToken ? { refreshToken: result.refreshToken } : {}),
				},
				sessionData: {},
				expiresAt: Date.now() + sessionMaxAgeMs,
			};
			await sessionStore.write(reply, session);
			if (!opts.portal && session.principal.email) {
				await writeLoginHintCookie(reply, session.principal.email);
			}
			return reply.redirect(isSafeLocalPath(bag.returnTo) ? bag.returnTo : "/");
		});

		const logout: LogresAuthDecorator["logout"] = async (
			req,
			reply,
			logoutOpts,
		) => {
			await sessionStore.clear(req, reply);
			if (!opts.portal) {
				clearLoginHintCookie(reply);
			}
			if (logoutOpts?.redirectTo) {
				await reply.redirect(
					resolveLogoutRedirect(logoutOpts.redirectTo, opts.allowedLogoutRedirectOrigins),
				);
			}
		};

		fastify.post(routes.logout, async (req, reply) => {
			const body = (req.body as { redirectTo?: string } | undefined) ?? {};
			await logout(req, reply, body.redirectTo ? { redirectTo: body.redirectTo } : {});
			if (!reply.sent) await reply.code(204).send();
		});

		// ─── Decorator ──────────────────────────────────────────────────
		const guardCtx: GuardContext = {
			loginPath: routes.login,
			returnToQueryParam: returnToParam,
		};
		const decorator: LogresAuthDecorator = {
			requireSession: () => makeGuard("session", guardCtx),
			requireBearer: () => makeGuard("bearer", guardCtx),
			requireAuth: () => makeGuard("any", guardCtx),
			logout,
		};
		fastify.decorate("fc", decorator);
	};

/**
 * Wrapped with `fastify-plugin` so the `fc` decorator, `request.principal`,
 * and the registered `/auth/*` routes escape the encapsulation boundary
 * and are visible to the parent scope.
 */
export const logresAuth = fp(logresAuthImpl, {
	fastify: "5.x",
	name: "@logres/sdk/fastify",
});

/** @deprecated Use {@link logresAuth} instead. */
export const flowcatalystAuth = logresAuth;

// ───────────────────────── helpers ─────────────────────────

async function ensureCookiePlugin(fastify: FastifyInstance): Promise<void> {
	// `@fastify/cookie` is idempotent-friendly: registering twice throws.
	// Apps that already have it registered should be detected via the decorator.
	if (
		fastify.hasReplyDecorator("setCookie") &&
		fastify.hasRequestDecorator("cookies")
	) {
		return;
	}
	await fastify.register(fastifyCookie);
}

function readBearer(req: FastifyRequest): string | null {
	const raw = req.headers["authorization"];
	if (typeof raw !== "string") return null;
	const m = /^Bearer\s+(.+)$/i.exec(raw.trim());
	return m ? m[1]! : null;
}

async function verifyBearer(opts: {
	token: string;
	oidc: { endpoints(): Promise<OidcEndpoints> };
	rbac: RbacCatalogue | undefined;
	acceptIdTokenAsBearer: boolean;
}): Promise<Principal | null> {
	try {
		const endpoints = await opts.oidc.endpoints();
		const verified = await endpoints.verify(opts.token);
		if (!opts.acceptIdTokenAsBearer) assertNotIdTokenShaped(verified);
		const claims = verified as LogresAccessTokenClaims;
		return buildPrincipal({
			snapshot: {
				...claimsToSnapshot(claims, "bearer"),
				sessionData: {},
			},
			rbac: opts.rbac,
		});
	} catch {
		return null;
	}
}

async function tryRefresh(opts: {
	session: SessionPayload;
	oidc: { endpoints(): Promise<OidcEndpoints> };
	clientId: string;
	clientSecret: string;
}): Promise<SessionPayload | null> {
	if (!opts.session.tokens.refreshToken) return null;
	try {
		const endpoints = await opts.oidc.endpoints();
		const result = await refreshAccessToken({
			endpoints,
			clientId: opts.clientId,
			clientSecret: opts.clientSecret,
			refreshToken: opts.session.tokens.refreshToken,
		});
		return {
			principal: claimsToSnapshot(result.claims, "session"),
			tokens: {
				accessToken: result.accessToken,
				accessTokenExpiresAt: result.accessTokenExpiresAt,
				...(result.refreshToken
					? { refreshToken: result.refreshToken }
					: opts.session.tokens.refreshToken
						? { refreshToken: opts.session.tokens.refreshToken }
						: {}),
			},
			sessionData: opts.session.sessionData,
			expiresAt: opts.session.expiresAt,
		};
	} catch {
		return null;
	}
}

function resolveCookieAttrs(c: LogresAuthOptions["cookie"]): CookieAttrs {
	return {
		path: c.path ?? "/",
		...(c.domain ? { domain: c.domain } : {}),
		httpOnly: c.httpOnly ?? true,
		secure: c.secure ?? true,
		sameSite: c.sameSite ?? "lax",
		maxAge: c.maxAge ?? DEFAULT_MAX_AGE,
	};
}

function resolveCallbackUrl(
	req: FastifyRequest,
	publicBaseUrl: string | undefined,
	callbackPath: string,
): string {
	if (publicBaseUrl) {
		return `${publicBaseUrl.replace(/\/$/, "")}${callbackPath}`;
	}
	const proto =
		(req.headers["x-forwarded-proto"] as string | undefined) ?? req.protocol;
	const host =
		(req.headers["x-forwarded-host"] as string | undefined) ??
		req.headers["host"];
	return `${proto}://${host}${callbackPath}`;
}

/**
 * A post-login / post-logout destination is safe only when it stays on this
 * origin: a single leading `/`, no backslash (browsers treat `\` as `/`, so
 * `/\evil.example` is protocol-relative), no ASCII control characters
 * (browsers strip tabs/newlines, so `/<TAB>/evil.example` is `//evil.example`),
 * and a URL parse against a throwaway origin must not leave that origin.
 * `value` must already be decoded.
 */
export function isSafeLocalPath(value: unknown): value is string {
	if (typeof value !== "string" || !value.startsWith("/")) return false;
	if (value.startsWith("//")) return false;
	// eslint-disable-next-line no-control-regex
	if (/[\\\u0000-\u001f\u007f]/.test(value)) return false;
	try {
		return new URL(value, "http://sdk.invalid").origin === "http://sdk.invalid";
	} catch {
		return false;
	}
}

export function sanitizeReturnTo(raw: string | undefined): string {
	if (!raw) return "/";
	try {
		const decoded = decodeURIComponent(raw);
		if (isSafeLocalPath(decoded)) return decoded;
	} catch {
		// fall through
	}
	return "/";
}

function sanitizePrompt(raw: string | undefined): "select_account" | "login" | undefined {
	if (!raw) return undefined;
	const trimmed = raw.trim();
	return trimmed === "select_account" || trimmed === "login" ? trimmed : undefined;
}

function sanitizeLoginHint(raw: string | undefined): string | undefined {
	if (!raw) return undefined;
	const s = raw.trim().toLowerCase();
	if (s.length === 0 || s.length > 320) return undefined;
	// eslint-disable-next-line no-control-regex
	if (/[\u0000-\u0020\u007f]/.test(s)) return undefined;
	const at = s.indexOf("@");
	if (at <= 0 || at >= s.length - 1 || s.indexOf("@", at + 1) !== -1) return undefined;
	return s;
}

/**
 * Logout `redirectTo`. Relative targets must pass {@link isSafeLocalPath}
 * both as given and percent-decoded (the original bytes are kept). Absolute
 * targets are honoured unless an origin allow-list is configured, in which
 * case only listed origins are.
 */
export function resolveLogoutRedirect(
	target: string,
	allowedOrigins?: readonly string[],
): string {
	if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(target)) {
		if (!allowedOrigins) return target;
		try {
			const origin = new URL(target).origin;
			const allowed = allowedOrigins.map((o) => {
				try {
					return new URL(o).origin;
				} catch {
					return o;
				}
			});
			return origin !== "null" && allowed.includes(origin) ? target : "/";
		} catch {
			return "/";
		}
	}
	if (!isSafeLocalPath(target)) return "/";
	return sanitizeReturnTo(target) === "/" && target !== "/" ? "/" : target;
}

interface StateSessionData extends Record<string, unknown> {
	bags?: Record<string, AuthCodeBag>;
	/** Legacy single-slot format kept read-only for rolling upgrades. */
	bag?: AuthCodeBag;
}

/**
 * Compute the longest slash-aligned directory prefix shared by two route paths
 * (e.g. `/auth/login` + `/auth/callback` → `/auth`; `/login` + `/callback` → `/`).
 */
function commonPathPrefix(a: string, b: string): string {
	const segA = a.split("/").filter(Boolean);
	const segB = b.split("/").filter(Boolean);
	const common: string[] = [];
	const limit = Math.min(segA.length - 1, segB.length - 1);
	for (let i = 0; i < limit; i++) {
		if (segA[i] !== segB[i]) break;
		common.push(segA[i]!);
	}
	return common.length > 0 ? `/${common.join("/")}` : "/";
}

function extractRequestHostname(req: FastifyRequest): string {
	const raw =
		(req.headers["x-forwarded-host"] as string | undefined) ??
		req.headers["host"];
	if (!raw) return "";
	const first = raw.split(",")[0]?.trim() ?? "";
	if (!first) return "";
	try {
		return new URL(`http://${first}`).hostname.toLowerCase();
	} catch {
		return first.toLowerCase();
	}
}

function extractUrlHostname(rawUrl: string): string {
	try {
		return new URL(rawUrl).hostname.toLowerCase();
	} catch {
		return "";
	}
}

function redirectToCallbackHostIfNeeded(
	req: FastifyRequest,
	callbackUrl: string,
	loginPath: string,
	query: Record<string, string | undefined>,
	returnToParam: string,
): string | null {
	let parsed: URL;
	try {
		parsed = new URL(callbackUrl);
	} catch {
		return null;
	}
	const callbackHost = parsed.hostname.toLowerCase();
	const requestHost = extractRequestHostname(req);
	if (!callbackHost || !requestHost || callbackHost === requestHost) {
		return null;
	}
	const params = new URLSearchParams();
	const forwardKeys = [returnToParam, "prompt", "provider", "client", "login_hint"];
	for (const key of forwardKeys) {
		const val = query[key];
		if (typeof val === "string" && val.length > 0) {
			params.set(key, val);
		}
	}
	const qs = params.toString();
	return `${parsed.origin}${loginPath}${qs ? `?${qs}` : ""}`;
}

function isBagExpired(bag: AuthCodeBag, now: number): boolean {
	return typeof bag.createdAt === "number" && now - bag.createdAt > STATE_TTL_MS;
}

function extractPendingBags(
	session: SessionPayload<StateSessionData> | null,
	now: number,
): { live: Record<string, AuthCodeBag>; expired: Record<string, AuthCodeBag> } {
	const live: Record<string, AuthCodeBag> = {};
	const expired: Record<string, AuthCodeBag> = {};
	if (!session || session.principal.id !== OAUTH_STATE_PRINCIPAL_ID) {
		return { live, expired };
	}
	const data = session.sessionData;
	if (data?.bags && typeof data.bags === "object") {
		for (const [k, entry] of Object.entries(data.bags)) {
			if (!entry || typeof entry.state !== "string" || entry.state !== k) continue;
			if (isBagExpired(entry, now)) {
				expired[k] = entry;
			} else {
				live[k] = entry;
			}
		}
	}
	if (data?.bag && typeof data.bag.state === "string" && data.bag.state.length > 0) {
		const k = data.bag.state;
		if (!Object.prototype.hasOwnProperty.call(live, k) && !Object.prototype.hasOwnProperty.call(expired, k)) {
			if (isBagExpired(data.bag, now)) {
				expired[k] = data.bag;
			} else {
				live[k] = data.bag;
			}
		}
	}
	return { live, expired };
}

function capPendingBags(bags: Record<string, AuthCodeBag>): Record<string, AuthCodeBag> {
	const entries = Object.entries(bags);
	if (entries.length <= MAX_PENDING_STATES) return bags;
	entries.sort(([, a], [, b]) => (a.createdAt ?? 0) - (b.createdAt ?? 0));
	const kept = entries.slice(-MAX_PENDING_STATES);
	const out: Record<string, AuthCodeBag> = {};
	for (const [k, v] of kept) {
		out[k] = v;
	}
	return out;
}

/**
 * State stash uses CookieSessionStore by abusing the `principal.id` field
 * as a discriminator. Cheap and avoids a second crypto helper.
 */
function bagsToSession(
	bags: Record<string, AuthCodeBag>,
): SessionPayload<StateSessionData> {
	return {
		principal: {
			id: OAUTH_STATE_PRINCIPAL_ID,
			type: "USER",
			scope: "client",
			name: "",
			clients: [],
			clientIds: [],
			clientCodes: [],
			roles: [],
			applications: [],
			applicationCodes: [],
			allApplications: false,
		},
		tokens: { accessToken: "", accessTokenExpiresAt: 0 },
		sessionData: { bags },
		expiresAt: Date.now() + STATE_TTL_MS,
	};
}
