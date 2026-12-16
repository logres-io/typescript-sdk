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
import { generateSid, hashSid, isLegacyCandidate } from "./session-id.js";
export class RedisSessionStore {
    constructor(opts) {
        this.client = opts.client;
        this.prefix = opts.prefix ?? "fc:session";
        this.cookieName = opts.cookieName;
        this.cookieOptions = opts.cookieOptions;
        this.acceptLegacySessionIds = opts.acceptLegacySessionIds ?? true;
    }
    key(sid) {
        return `${this.prefix}:${sid}`;
    }
    async read(req) {
        const sid = req.cookies?.[this.cookieName];
        if (!sid)
            return null;
        const raw = await this.client.get(this.key(hashSid(sid)));
        if (raw)
            return parse(raw);
        // TRANSITIONAL (acceptLegacySessionIds): an older SDK keyed by the raw
        // id. A cookie starting `h1:` would address a hashed key, so it is
        // never tried raw.
        if (!this.acceptLegacySessionIds || !isLegacyCandidate(sid))
            return null;
        const legacyKey = this.key(sid);
        const legacy = await this.client.get(legacyKey);
        if (!legacy) {
            // A concurrent request may have moved it between our two GETs;
            // look the hashed key up once more.
            const again = await this.client.get(this.key(hashSid(sid)));
            return again ? parse(again) : null;
        }
        const session = parse(legacy);
        const ttlMs = session ? session.expiresAt - Date.now() : 0;
        if (session && ttlMs > 0) {
            await this.client.set(this.key(hashSid(sid)), legacy, "PX", ttlMs);
        }
        await this.client.del(legacyKey);
        return session && ttlMs > 0 ? session : null;
    }
    async write(reply, session) {
        const sid = generateSid();
        const key = this.key(hashSid(sid));
        const ttlMs = Math.max(1, session.expiresAt - Date.now());
        await this.client.set(key, JSON.stringify(session), "PX", ttlMs);
        reply.setCookie(this.cookieName, sid, this.cookieOptions);
    }
    async clear(req, reply) {
        const sid = req.cookies?.[this.cookieName];
        if (sid) {
            // Hashed key, plus a legacy raw key (never when it would address a hashed one).
            const keys = [this.key(hashSid(sid))];
            if (isLegacyCandidate(sid))
                keys.push(this.key(sid));
            await this.client.del(...keys);
        }
        reply.clearCookie(this.cookieName, {
            path: this.cookieOptions.path,
            ...(this.cookieOptions.domain ? { domain: this.cookieOptions.domain } : {}),
        });
    }
}
function parse(raw) {
    try {
        return JSON.parse(raw);
    }
    catch {
        return null;
    }
}
