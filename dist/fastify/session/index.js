/**
 * Session backends for the Fastify plugin.
 *
 *   - {@link CookieSessionStore} — default, AES-GCM encrypted cookie.
 *   - {@link PgSessionStore}     — Postgres, opaque session id in cookie.
 *   - {@link RedisSessionStore}  — Redis, opaque session id in cookie.
 */
export { CookieSessionStore, MAX_COOKIE_BYTES, SessionCookieTooLargeError, } from "./cookie-store.js";
export { PgSessionStore, CREATE_SESSION_TABLE_SQL, initSessionSchema, } from "./pg-session-store.js";
export { RedisSessionStore, } from "./redis-session-store.js";
