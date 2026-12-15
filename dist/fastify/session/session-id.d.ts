/**
 * Session-id helpers shared by the server-side session stores.
 *
 * The cookie carries the raw session id; the backend (Postgres row key /
 * Redis key) holds only {@link hashSid} of it, so a reader of the table or
 * keyspace cannot replay a stored value as a cookie.
 */
/** Prefix of every stored (hashed) session key. Raw session ids never contain `:`. */
export declare const HASHED_SID_PREFIX = "h1:";
/** 32 bytes (256 bits) from the platform CSPRNG, base64url (no padding). */
export declare function generateSid(): string;
/** `h1:` + base64url(SHA-256(ASCII bytes of the session id)), no padding. */
export declare function hashSid(sid: string): string;
/**
 * True when a cookie value could be a legacy (raw-keyed) session id. A value
 * starting with `h1:` is never legacy: it is the shape of a stored hash, so
 * presenting one must never match a row by the raw path.
 */
export declare function isLegacyCandidate(cookieValue: string): boolean;
//# sourceMappingURL=session-id.d.ts.map