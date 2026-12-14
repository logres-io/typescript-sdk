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
import { generateSid, hashSid, isLegacyCandidate } from "./session-id.js";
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

export class RedisSessionStore implements SessionStore {
	private readonly client: RedisCommandable;
	private readonly prefix: string;
	private readonly cookieName: string;
	private readonly cookieOptions: CookieAttrs;
	private readonly acceptLegacySessionIds: boolean;

	constructor(opts: RedisSessionStoreOptions) {
		this.client = opts.client;
		this.prefix = opts.prefix ?? "fc:session";
		this.cookieName = opts.cookieName;
		this.cookieOptions = opts.cookieOptions;
		this.acceptLegacySessionIds = opts.acceptLegacySessionIds ?? true;
	}

	private key(sid: string): string {
		return `${this.prefix}:${sid}`;
	}

	async read<TData>(
		req: FastifyRequest,
	): Promise<SessionPayload<TData> | null> {
		const sid = req.cookies?.[this.cookieName];
		if (!sid) return null;
		const raw = await this.client.get(this.key(hashSid(sid)));
		if (raw) return parse<TData>(raw);

		// TRANSITIONAL (acceptLegacySessionIds): an older SDK keyed by the raw
		// id. A cookie starting `h1:` would address a hashed key, so it is
		// never tried raw.
		if (!this.acceptLegacySessionIds || !isLegacyCandidate(sid)) return null;
		const legacyKey = this.key(sid);
		const legacy = await this.client.get(legacyKey);
		if (!legacy) {
			// A concurrent request may have moved it between our two GETs;
			// look the hashed key up once more.
			const again = await this.client.get(this.key(hashSid(sid)));
			return again ? parse<TData>(again) : null;
		}
		const session = parse<TData>(legacy);
		const ttlMs = session ? session.expiresAt - Date.now() : 0;
		if (session && ttlMs > 0) {
			await this.client.set(this.key(hashSid(sid)), legacy, "PX", ttlMs);
		}
		await this.client.del(legacyKey);
		return session && ttlMs > 0 ? session : null;
	}

	async write<TData>(
		reply: FastifyReply,
		session: SessionPayload<TData>,
	): Promise<void> {
		const sid = generateSid();
		const key = this.key(hashSid(sid));
		const ttlMs = Math.max(1, session.expiresAt - Date.now());
		await this.client.set(key, JSON.stringify(session), "PX", ttlMs);
		reply.setCookie(this.cookieName, sid, this.cookieOptions);
	}

	async clear(req: FastifyRequest, reply: FastifyReply): Promise<void> {
		const sid = req.cookies?.[this.cookieName];
		if (sid) {
			// Hashed key, plus a legacy raw key (never when it would address a hashed one).
			const keys = [this.key(hashSid(sid))];
			if (isLegacyCandidate(sid)) keys.push(this.key(sid));
			await this.client.del(...keys);
		}
		reply.clearCookie(this.cookieName, {
			path: this.cookieOptions.path,
			...(this.cookieOptions.domain ? { domain: this.cookieOptions.domain } : {}),
		});
	}
}

function parse<TData>(raw: string): SessionPayload<TData> | null {
	try {
		return JSON.parse(raw) as SessionPayload<TData>;
	} catch {
		return null;
	}
}
