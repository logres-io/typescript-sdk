/**
 * OIDC discovery + JWKS cache.
 *
 * Lazy first-use fetch of `{baseUrl}/.well-known/openid-configuration`.
 * JWKS is cached by `jose.createRemoteJWKSet` with its own refresh policy
 * (cooldown + rotation tolerance). We expose only the bits the plugin
 * needs — token, authorize, end-session endpoints + a verifier callable.
 */
import { type JWTPayload } from "jose";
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
export declare const PLATFORM_TOKEN_ALGORITHMS: readonly string[];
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
export declare const ACCEPTED_TOKEN_USE: readonly string[];
export declare function assertAccessTokenUse(payload: JWTPayload): void;
/**
 * Refuse an ID-token-shaped JWT on the Bearer path. A token with a
 * `token_use` claim is classified by {@link assertAccessTokenUse}; one with
 * none is an older-platform access token OR an ID token (the platform's ID
 * tokens carry no `token_use`), told apart by the claims only an ID token
 * has: `nonce`, `auth_time`, `at_hash`, or `azp` equal to its single `aud`
 * (the OAuth client id the token was issued to).
 */
export declare function assertNotIdTokenShaped(payload: JWTPayload): void;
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
export declare function createOidcClient(opts: {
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
}): {
    endpoints(): Promise<OidcEndpoints>;
};
//# sourceMappingURL=discovery.d.ts.map