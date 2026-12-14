/**
 * Session-id helpers shared by the server-side session stores.
 *
 * The cookie carries the raw session id; the backend (Postgres row key /
 * Redis key) holds only {@link hashSid} of it, so a reader of the table or
 * keyspace cannot replay a stored value as a cookie.
 */

import { createHash } from "node:crypto";

/** Prefix of every stored (hashed) session key. Raw session ids never contain `:`. */
export const HASHED_SID_PREFIX = "h1:";

/** 32 bytes (256 bits) from the platform CSPRNG, base64url (no padding). */
export function generateSid(): string {
	return Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString(
		"base64url",
	);
}

/** `h1:` + base64url(SHA-256(ASCII bytes of the session id)), no padding. */
export function hashSid(sid: string): string {
	return (
		HASHED_SID_PREFIX +
		createHash("sha256").update(sid, "ascii").digest("base64url")
	);
}

/**
 * True when a cookie value could be a legacy (raw-keyed) session id. A value
 * starting with `h1:` is never legacy: it is the shape of a stored hash, so
 * presenting one must never match a row by the raw path.
 */
export function isLegacyCandidate(cookieValue: string): boolean {
	return !cookieValue.startsWith(HASHED_SID_PREFIX);
}
