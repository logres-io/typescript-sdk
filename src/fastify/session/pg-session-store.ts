/**
 * Postgres-backed session store.
 *
 * Cookie holds an opaque session id (32B random, base64url-encoded). The
 * `sid` column of `fc_sessions` holds only `h1:` + base64url(SHA-256(id)), so
 * a reader of the table cannot replay a stored value as a cookie. The payload
 * (including the user's access and refresh tokens) is stored in clear:
 * access-control the table like a credentials store. Payload lives in
 * `fc_sessions`. Lookups filter on `expires_at > NOW()` so expired
 * rows are invisible even pre-reap; reap them lazily via {@link reapExpired}.
 *
 * Duck-typed against any node-postgres-compatible executor (`pg.Pool`,
 * `pg.PoolClient`, Drizzle underlying client).
 *
 * Run {@link initSessionSchema} once at startup (or fold into your migration
 * tool).
 */

import type { FastifyReply, FastifyRequest } from "fastify";
import type { PgQueryable } from "../../cache/types.js";
import type { CookieAttrs } from "./cookie-store.js";
import { generateSid, hashSid, isLegacyCandidate } from "./session-id.js";
import type { SessionPayload, SessionStore } from "./types.js";

export interface PgSessionStoreOptions {
	executor: PgQueryable;
	cookieName: string;
	cookieOptions: CookieAttrs;
	table?: string;
	/**
	 * Interval between periodic sweeps of expired rows, started by
	 * {@link PgSessionStore.startReaper} (the `flowcatalystAuth` plugin calls
	 * this once when the store is wired in, and `close()` on shutdown).
	 * Defaults to hourly. Reads already filter on `expires_at > NOW()`, so a
	 * missed or disabled sweep never affects correctness — only table
	 * growth. Pass `false` to opt out entirely.
	 */
	reapIntervalMs?: number | false;
	/**
	 * TRANSITIONAL. Rows written by older SDK versions are keyed by the raw
	 * session id. While true (the default in this release), a read that misses
	 * the hashed key falls back to a raw-keyed row and re-keys it to the hashed
	 * form in the same call. Set to `false` one session lifetime after
	 * upgrading; the default will become `false` in a later release.
	 */
	acceptLegacySessionIds?: boolean;
}

const DEFAULT_REAP_INTERVAL_MS = 60 * 60 * 1000; // hourly

interface PgQueryResult<R> {
	rows?: R[];
	rowCount?: number | null;
}

export class PgSessionStore implements SessionStore {
	private readonly executor: PgQueryable;
	private readonly table: string;
	private readonly cookieName: string;
	private readonly cookieOptions: CookieAttrs;
	private readonly reapIntervalMs: number | false;
	private readonly acceptLegacySessionIds: boolean;
	private reapTimer: NodeJS.Timeout | undefined;

	constructor(opts: PgSessionStoreOptions) {
		this.executor = opts.executor;
		this.table = opts.table ?? "fc_sessions";
		this.cookieName = opts.cookieName;
		this.cookieOptions = opts.cookieOptions;
		this.reapIntervalMs = opts.reapIntervalMs ?? DEFAULT_REAP_INTERVAL_MS;
		this.acceptLegacySessionIds = opts.acceptLegacySessionIds ?? true;
	}

	private parse<TData>(
		row: { payload: string | Buffer } | undefined,
	): SessionPayload<TData> | null {
		if (!row) return null;
		const text = Buffer.isBuffer(row.payload)
			? row.payload.toString("utf-8")
			: row.payload;
		try {
			return JSON.parse(text) as SessionPayload<TData>;
		} catch {
			return null;
		}
	}

	async read<TData>(
		req: FastifyRequest,
	): Promise<SessionPayload<TData> | null> {
		const sid = req.cookies?.[this.cookieName];
		if (!sid) return null;
		const key = hashSid(sid);
		const select = `SELECT payload FROM ${this.table} WHERE sid = $1 AND expires_at > NOW()`;
		const result = (await this.executor.query(select, [key])) as PgQueryResult<{
			payload: string | Buffer;
		}>;
		const hit = result.rows?.[0];
		if (hit) return this.parse<TData>(hit);

		// TRANSITIONAL (acceptLegacySessionIds): a row written by an older SDK
		// is keyed by the raw id. The row key must not start with `h1:` and
		// neither may the cookie, so a stolen hash never matches a hashed row
		// by this path. The UPDATE re-keys the row, so each legacy row is
		// usable raw at most once.
		if (!this.acceptLegacySessionIds || !isLegacyCandidate(sid)) return null;
		const moved = (await this.executor.query(
			`UPDATE ${this.table} SET sid = $2 WHERE sid = $1 AND sid NOT LIKE 'h1:%' AND expires_at > NOW() RETURNING payload`,
			[sid, key],
		)) as PgQueryResult<{ payload: string | Buffer }>;
		if (moved.rows?.[0]) return this.parse<TData>(moved.rows[0]);
		// A concurrent request may have re-keyed the row between our miss and
		// our UPDATE; look the hashed key up once more.
		const again = (await this.executor.query(select, [key])) as PgQueryResult<{
			payload: string | Buffer;
		}>;
		return this.parse<TData>(again.rows?.[0]);
	}

	async write<TData>(
		reply: FastifyReply,
		session: SessionPayload<TData>,
	): Promise<void> {
		const sid = generateSid();
		const key = hashSid(sid);
		const payload = JSON.stringify(session);
		const expiresAt = new Date(session.expiresAt);
		// The store interface doesn't pass `req`, but Fastify hands every
		// reply a back-reference to the request that produced it — that's
		// where the superseded sid (if any) lives (hashed for the delete; a
		// legacy raw-keyed row is also removed, never one starting with `h1:`). Deleting it in the same
		// statement means a rotation (every mid-session refresh calls write()
		// again) never orphans the row it replaces.
		const previousSid = reply.request?.cookies?.[this.cookieName] ?? null;
		const previousKey = previousSid ? hashSid(previousSid) : null;
		await this.executor.query(
			`WITH superseded AS (
				DELETE FROM ${this.table}
				WHERE (sid = $3 OR (sid = $5 AND sid NOT LIKE 'h1:%')) AND sid <> $1
			 )
			 INSERT INTO ${this.table} (sid, payload, expires_at) VALUES ($1, $2, $4)
			 ON CONFLICT (sid) DO UPDATE SET payload = EXCLUDED.payload, expires_at = EXCLUDED.expires_at`,
			[key, payload, previousKey, expiresAt, previousSid],
		);
		reply.setCookie(this.cookieName, sid, this.cookieOptions);
	}

	async clear(req: FastifyRequest, reply: FastifyReply): Promise<void> {
		const sid = req.cookies?.[this.cookieName];
		if (sid) {
			// Hashed key, plus any legacy raw-keyed row (never one starting `h1:`).
			await this.executor.query(
				`DELETE FROM ${this.table} WHERE sid = $1 OR (sid = $2 AND sid NOT LIKE 'h1:%')`,
				[hashSid(sid), sid],
			);
		}
		reply.clearCookie(this.cookieName, {
			path: this.cookieOptions.path,
			...(this.cookieOptions.domain ? { domain: this.cookieOptions.domain } : {}),
		});
	}

	/** Delete rows whose TTL has elapsed. Returns the number of rows removed. */
	async reapExpired(): Promise<number> {
		const result = (await this.executor.query(
			`DELETE FROM ${this.table} WHERE expires_at <= NOW()`,
		)) as PgQueryResult<unknown>;
		return result.rowCount ?? 0;
	}

	/**
	 * Start the periodic sweep of expired rows (idempotent — a second call is
	 * a no-op while one is already running). No-op when opted out via
	 * `reapIntervalMs: false`. The interval is `unref()`'d so it never by
	 * itself holds the process open.
	 */
	startReaper(): void {
		if (this.reapIntervalMs === false || this.reapTimer) return;
		const timer = setInterval(() => {
			void this.reapExpired();
		}, this.reapIntervalMs);
		timer.unref();
		this.reapTimer = timer;
	}

	/** Stop the periodic sweep, if running. Call on shutdown. */
	close(): void {
		if (this.reapTimer) {
			clearInterval(this.reapTimer);
			this.reapTimer = undefined;
		}
	}
}

export const CREATE_SESSION_TABLE_SQL = (table = "fc_sessions"): string => `
CREATE TABLE IF NOT EXISTS ${table} (
	sid         TEXT PRIMARY KEY, -- 'h1:' + base64url(SHA-256(session id)), never the raw id
	payload     TEXT NOT NULL,
	expires_at  TIMESTAMPTZ NOT NULL
);
CREATE INDEX IF NOT EXISTS ${table}_expires_at_idx ON ${table} (expires_at);
`;

export async function initSessionSchema(
	executor: PgQueryable,
	table = "fc_sessions",
): Promise<void> {
	await executor.query(CREATE_SESSION_TABLE_SQL(table));
}
