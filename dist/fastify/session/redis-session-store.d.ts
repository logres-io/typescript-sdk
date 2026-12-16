/**
 * Redis-backed session store.
 *
 * Cookie holds an opaque 32-byte session id (base64url). Payload is stored
 * in Redis under `${prefix}:h1:<base64url SHA-256(sid)>` (the raw id is never
 * stored) with TTL enforced by Redis itself. The payload holds the user's
 * access and refresh tokens in clear: access-control the keyspace like a
 * credentials store.
 *
 * Duck-typed against ioredis ({@link RedisCommandable}). For node-redis,
 * wrap your client to match.
 */
import type { FastifyReply, FastifyRequest } from "fastify";
import type { RedisCommandable } from "../../cache/redis-cache-store.js";
import type { CookieAttrs } from "./cookie-store.js";
import type { SessionPayload, SessionStore } from "./types.js";
export interface RedisSessionStoreOptions {
    client: RedisCommandable;
    cookieName: string;
    cookieOptions: CookieAttrs;
    /** Key prefix; defaults to `fc:session`. */
    prefix?: string;
    /**
     * TRANSITIONAL. Keys written by older SDK versions use the raw session id.
     * While true (the default in this release), a read that misses the hashed
     * key falls back to the raw key and moves it to the hashed key, keeping the
     * remaining TTL. Set to `false` one session lifetime after upgrading; the
     * default will become `false` in a later release.
     */
    acceptLegacySessionIds?: boolean;
}
export declare class RedisSessionStore implements SessionStore {
    private readonly client;
    private readonly prefix;
    private readonly cookieName;
    private readonly cookieOptions;
    private readonly acceptLegacySessionIds;
    constructor(opts: RedisSessionStoreOptions);
    private key;
    read<TData>(req: FastifyRequest): Promise<SessionPayload<TData> | null>;
    write<TData>(reply: FastifyReply, session: SessionPayload<TData>): Promise<void>;
    clear(req: FastifyRequest, reply: FastifyReply): Promise<void>;
}
//# sourceMappingURL=redis-session-store.d.ts.map