/**
 * PgSessionStore behaviour tests (T2).
 *
 * There is no real-Postgres test harness in this repo (no other pg-backed
 * store — PgCacheStore, PgLockProvider, the outbox driver — has one either),
 * and standing one up (testcontainers, docker-compose) is not cheap for two
 * behaviours. `PgQueryable` is deliberately a one-method duck-typed
 * interface (`query(text, params)`), so instead this fakes just that
 * interface with an in-memory table and asserts against its actual rows —
 * the observable effect ("the row is gone from the live table"), not that a
 * particular method was called. The fake pattern-matches on the exact SQL
 * `PgSessionStore` issues; that coupling is inherent to testing SQL behaviour
 * without a real database.
 */

import { strict as assert } from "node:assert";
import { createHash } from "node:crypto";
import { after, describe, it } from "node:test";
import Fastify, { type FastifyInstance, type FastifyReply, type FastifyRequest } from "fastify";
import {
	PgSessionStore,
	type PgSessionStoreOptions,
} from "../../src/fastify/session/pg-session-store.js";
import { hashSid } from "../../src/fastify/session/session-id.js";
import type { SessionPayload } from "../../src/fastify/session/types.js";
import type { CookieAttrs } from "../../src/fastify/session/cookie-store.js";
import { flowcatalystAuth } from "../../src/fastify/plugin.js";
import { generateSessionSecret } from "../../src/fastify/crypto.js";

const cookieOptions: CookieAttrs = {
	path: "/",
	httpOnly: true,
	secure: true,
	sameSite: "lax",
	maxAge: 3600,
};

interface FakeRow {
	payload: string;
	expiresAt: Date;
}

/** In-memory stand-in for a `pg.Pool` that understands only the four query
 * shapes `PgSessionStore` issues. Exposes `rows` so tests can assert on the
 * table's actual contents. */
class FakePgExecutor {
	readonly rows = new Map<string, FakeRow>();
	/** Every SQL text issued, in order. */
	readonly queries: string[] = [];

	async query(
		text: string,
		params: ReadonlyArray<unknown> = [],
	): Promise<{ rows?: unknown[]; rowCount?: number | null }> {
		const now = Date.now();
		this.queries.push(text);

		// The fake honours the "row key must not start with h1:" restriction
		// only if the SQL actually carries it, so removing it from the SQL fails tests.
		const guarded = text.includes("sid NOT LIKE 'h1:%'");
		const isHashed = (k: string) => guarded && k.startsWith("h1:");

		if (text.includes("SELECT payload")) {
			const sid = params[0] as string;
			const row = this.rows.get(sid);
			if (!row || row.expiresAt.getTime() <= now) return { rows: [] };
			return { rows: [{ payload: row.payload }] };
		}

		if (text.startsWith("UPDATE")) {
			// re-key: SET sid = $2 WHERE sid = $1 AND sid NOT LIKE 'h1:%' AND live
			const [oldSid, newSid] = params as [string, string];
			const row = this.rows.get(oldSid);
			if (!row || isHashed(oldSid) || row.expiresAt.getTime() <= now) {
				return { rows: [], rowCount: 0 };
			}
			this.rows.delete(oldSid);
			this.rows.set(newSid, row);
			return { rows: [{ payload: row.payload }], rowCount: 1 };
		}

		if (text.includes("INSERT INTO")) {
			const [sid, payload, previousKey, expiresAt, previousRaw] = params as [
				string,
				string,
				string | null,
				Date,
				string | null,
			];
			if (previousKey && previousKey !== sid) this.rows.delete(previousKey);
			if (previousRaw && !isHashed(previousRaw) && previousRaw !== sid) {
				this.rows.delete(previousRaw);
			}
			this.rows.set(sid, { payload, expiresAt });
			return { rowCount: 1 };
		}

		if (text.includes("WHERE sid = $1 OR")) {
			const [hashed, raw] = params as [string, string];
			let n = 0;
			if (this.rows.delete(hashed)) n++;
			if (!isHashed(raw) && this.rows.delete(raw)) n++;
			return { rowCount: n };
		}

		if (text.includes("expires_at <= NOW()")) {
			let removed = 0;
			for (const [sid, row] of this.rows) {
				if (row.expiresAt.getTime() <= now) {
					this.rows.delete(sid);
					removed++;
				}
			}
			return { rowCount: removed };
		}

		throw new Error(`FakePgExecutor: unrecognised query: ${text}`);
	}
}

function session(over: Partial<SessionPayload> = {}): SessionPayload {
	return {
		principal: {
			id: "prn_x",
			type: "USER",
			scope: "client",
			name: "Tester",
			clients: ["clt_a:acme"],
			clientIds: ["clt_a"],
			clientCodes: ["acme"],
			roles: ["r"],
			applications: ["app"],
			applicationCodes: ["code"],
			allApplications: false,
		},
		tokens: {
			accessToken: "at",
			accessTokenExpiresAt: Date.now() + 5 * 60_000,
		},
		sessionData: {},
		expiresAt: Date.now() + 60 * 60_000,
		...over,
	};
}

/** A FastifyReply stand-in whose `.request.cookies` can be pre-seeded (as a
 * real request carrying an existing session cookie would be) and whose
 * `setCookie` capture lets the test read the minted sid back out. */
function fakeReply(existingCookies: Record<string, string> = {}): FastifyReply & {
	captured?: { name: string; value: string };
} {
	const req = { cookies: existingCookies } as unknown as FastifyRequest;
	const r: Record<string, unknown> = {
		request: req,
		captured: undefined,
		setCookie(name: string, value: string) {
			r.captured = { name, value };
			return r;
		},
		clearCookie() {
			return r;
		},
	};
	return r as FastifyReply & { captured?: { name: string; value: string } };
}

/** The key a cookie value is stored under. */
const keyOf = (cookie: string): string =>
	"h1:" + createHash("sha256").update(cookie, "ascii").digest("base64url");

/** A request carrying `cookie` as the session cookie. */
const reqWith = (cookie: string | undefined): FastifyRequest =>
	({ cookies: cookie === undefined ? {} : { fc_session: cookie } }) as unknown as FastifyRequest;

function newStore(opts: Partial<PgSessionStoreOptions> & { executor: FakePgExecutor }) {
	return new PgSessionStore({
		cookieName: "fc_session",
		cookieOptions,
		...opts,
	});
}

describe("PgSessionStore.write (T2a: rotation must not orphan the superseded row)", () => {
	it("write() twice for the same session leaves exactly one row — the superseded sid is deleted", async () => {
		const executor = new FakePgExecutor();
		const store = newStore({ executor });

		// First write: a fresh login, no existing cookie on the request.
		const reply1 = fakeReply();
		await store.write(reply1, session());
		const sid1 = reply1.captured!.value;
		assert.equal(executor.rows.size, 1, "first write leaves one row");
		assert.ok(executor.rows.has(keyOf(sid1)));

		// Second write: a mid-session refresh — the request now carries sid1,
		// exactly as plugin.ts's onRequest hook does when it refreshes.
		const reply2 = fakeReply({ fc_session: sid1 });
		await store.write(reply2, session());
		const sid2 = reply2.captured!.value;

		assert.notEqual(sid2, sid1, "write() mints a new sid every call");
		assert.equal(
			executor.rows.size,
			1,
			"exactly one row must survive — the superseded sid's row must be gone",
		);
		assert.ok(executor.rows.has(keyOf(sid2)), "the new sid's row is present");
		assert.ok(!executor.rows.has(keyOf(sid1)), "the old sid's row must be deleted, not orphaned");
	});

	it("write() with no previous cookie (fresh login) never deletes anything else", async () => {
		const executor = new FakePgExecutor();
		const store = newStore({ executor });

		const replyA = fakeReply();
		await store.write(replyA, session());
		const replyB = fakeReply(); // a second, unrelated fresh login
		await store.write(replyB, session());

		assert.equal(executor.rows.size, 2, "two unrelated sessions must both survive");
	});
});

describe("PgSessionStore session-id hashing", () => {
	async function login(executor: FakePgExecutor, store = newStore({ executor })) {
		const reply = fakeReply();
		await store.write(reply, session());
		return { store, cookie: reply.captured!.value };
	}

	it("stores h1:+base64url(SHA-256(cookie)); the raw cookie appears nowhere in the key", async () => {
		const executor = new FakePgExecutor();
		const { cookie } = await login(executor);
		const keys = [...executor.rows.keys()];
		assert.equal(keys.length, 1);
		assert.equal(keys[0], keyOf(cookie));
		assert.equal(keys[0], hashSid(cookie));
		assert.ok(/^h1:[A-Za-z0-9_-]{43}$/.test(keys[0]!), "no padding, 256-bit digest");
		assert.ok(!keys[0]!.includes(cookie));
		assert.ok(!cookie.includes(":"));
		assert.ok(cookie.length >= 43, "at least 32 random bytes base64url");
	});

	it("reads with the cookie; the stored hash as a cookie returns null; one char changed returns null", async () => {
		const executor = new FakePgExecutor();
		const { store, cookie } = await login(executor);
		assert.ok(await store.read(reqWith(cookie)));
		assert.equal(await store.read(reqWith(keyOf(cookie))), null);
		const flipped = cookie.slice(0, -1) + (cookie.endsWith("A") ? "B" : "A");
		assert.equal(await store.read(reqWith(flipped)), null);
		assert.equal(await store.read(reqWith(undefined)), null);
	});

	it("clear deletes the hashed row", async () => {
		const executor = new FakePgExecutor();
		const { store, cookie } = await login(executor);
		await store.clear(reqWith(cookie), fakeReply());
		assert.equal(executor.rows.size, 0);
	});

	it("clear with the stored hash as cookie deletes nothing", async () => {
		const executor = new FakePgExecutor();
		const { store, cookie } = await login(executor);
		await store.clear(reqWith(keyOf(cookie)), fakeReply());
		assert.equal(executor.rows.size, 1);
	});

	it("an expired row is not returned", async () => {
		const executor = new FakePgExecutor();
		const store = newStore({ executor });
		const reply = fakeReply();
		await store.write(reply, session({ expiresAt: Date.now() - 1000 }));
		assert.equal(await store.read(reqWith(reply.captured!.value)), null);
	});
});

describe("PgSessionStore legacy raw-keyed rows (transitional)", () => {
	const legacyRow = (executor: FakePgExecutor, rawId: string) =>
		executor.rows.set(rawId, {
			payload: JSON.stringify(session()),
			expiresAt: new Date(Date.now() + 60_000),
		});

	it("is readable once via the raw id, re-keyed by that read, then only the hashed path", async () => {
		const executor = new FakePgExecutor();
		legacyRow(executor, "legacyRawId");
		const store = newStore({ executor });
		assert.ok(await store.read(reqWith("legacyRawId")));
		assert.ok(!executor.rows.has("legacyRawId"), "raw key is gone");
		assert.ok(executor.rows.has(keyOf("legacyRawId")), "re-keyed to the hash");
		assert.ok(await store.read(reqWith("legacyRawId")), "still readable via hashed path");
		// the raw key no longer exists: re-seeding proves the second read did not use it
		assert.equal(executor.rows.size, 1);
	});

	it("is not readable with acceptLegacySessionIds: false", async () => {
		const executor = new FakePgExecutor();
		legacyRow(executor, "legacyRawId");
		const store = newStore({ executor, acceptLegacySessionIds: false });
		assert.equal(await store.read(reqWith("legacyRawId")), null);
		assert.ok(executor.rows.has("legacyRawId"), "left untouched");
	});

	it("a cookie starting h1: never matches by the raw path", async () => {
		const executor = new FakePgExecutor();
		// A row (legacy-shaped or hashed) whose key is literally the cookie value.
		legacyRow(executor, "h1:abc");
		const store = newStore({ executor });
		assert.equal(await store.read(reqWith("h1:abc")), null);
		assert.ok(executor.rows.has("h1:abc"), "not re-keyed");
	});

	it("two independent guards: the SQL restricts to non-hashed keys, and an h1: cookie never even tries the raw path", async () => {
		const executor = new FakePgExecutor();
		legacyRow(executor, "legacyRawId");
		const store = newStore({ executor });
		await store.read(reqWith("legacyRawId"));
		const update = executor.queries.find((q) => q.startsWith("UPDATE"));
		assert.ok(update?.includes("sid NOT LIKE 'h1:%'"), "re-key SQL excludes hashed rows");

		const e2 = new FakePgExecutor();
		await newStore({ executor: e2 }).read(reqWith("h1:whatever"));
		assert.ok(
			!e2.queries.some((q) => q.startsWith("UPDATE")),
			"no raw-path statement is issued for an h1: cookie",
		);
	});

	it("clear removes a legacy raw-keyed row", async () => {
		const executor = new FakePgExecutor();
		legacyRow(executor, "legacyRawId");
		const store = newStore({ executor });
		await store.clear(reqWith("legacyRawId"), fakeReply());
		assert.equal(executor.rows.size, 0);
	});

	it("rotation from a legacy cookie removes the legacy row", async () => {
		const executor = new FakePgExecutor();
		legacyRow(executor, "legacyRawId");
		const store = newStore({ executor });
		await store.write(fakeReply({ fc_session: "legacyRawId" }), session());
		assert.ok(!executor.rows.has("legacyRawId"));
		assert.equal(executor.rows.size, 1);
	});

	it("an expired legacy row is not returned or re-keyed", async () => {
		const executor = new FakePgExecutor();
		executor.rows.set("old", { payload: JSON.stringify(session()), expiresAt: new Date(Date.now() - 1) });
		const store = newStore({ executor });
		assert.equal(await store.read(reqWith("old")), null);
		assert.ok(executor.rows.has("old"));
	});
});

describe("PgSessionStore.reapExpired (T2b: selective sweep)", () => {
	it("removes only rows whose expires_at has passed", async () => {
		const executor = new FakePgExecutor();
		const store = newStore({ executor });

		const expiredReply = fakeReply();
		await store.write(expiredReply, session({ expiresAt: Date.now() - 1000 }));
		const liveReply = fakeReply();
		await store.write(liveReply, session({ expiresAt: Date.now() + 60 * 60_000 }));

		assert.equal(executor.rows.size, 2, "sanity: both rows written");

		const removed = await store.reapExpired();

		assert.equal(removed, 1, "reapExpired reports exactly the one row it removed");
		assert.equal(executor.rows.size, 1, "exactly one row remains");
		assert.ok(
			executor.rows.has(keyOf(liveReply.captured!.value)),
			"the live row must survive the sweep",
		);
		assert.ok(
			!executor.rows.has(keyOf(expiredReply.captured!.value)),
			"the expired row must be gone",
		);
	});
});

describe("flowcatalystAuth plugin wires the reaper (T2b: wiring, disable-able)", () => {
	let app: FastifyInstance | undefined;

	after(async () => {
		await app?.close();
	});

	async function registerWith(executor: FakePgExecutor, reapIntervalMs: number | false) {
		const store = newStore({ executor, reapIntervalMs });
		const fastify = Fastify({ logger: false });
		await fastify.register(flowcatalystAuth, {
			baseUrl: "http://fc.invalid",
			clientId: "clt_test",
			clientSecret: "secret",
			cookie: { secret: generateSessionSecret(), secure: false, sameSite: "lax" },
			sessionStore: store,
		});
		await fastify.ready();
		return { fastify, store };
	}

	it("a registered plugin actually sweeps expired rows over time, with no manual reapExpired() call", async () => {
		const executor = new FakePgExecutor();
		const { fastify } = await registerWith(executor, 15);
		app = fastify;

		// Seed an already-expired row directly through the store (black-box —
		// no reliance on internals beyond the PgQueryable contract write()
		// already uses).
		const reply = fakeReply();
		const seededStore = newStore({ executor, reapIntervalMs: false }); // just for the write helper
		await seededStore.write(reply, session({ expiresAt: Date.now() - 1000 }));
		assert.equal(executor.rows.size, 1, "sanity: the expired row was written");

		// Wait past several reap ticks — long enough that this only stays
		// green because the plugin's wiring actually started the interval.
		await new Promise((resolve) => setTimeout(resolve, 200));

		assert.equal(
			executor.rows.size,
			0,
			"the plugin-wired periodic reap must have swept the expired row on its own",
		);
	});

	it("reapIntervalMs: false opts the wired reaper out entirely", async () => {
		const executor = new FakePgExecutor();
		const { fastify } = await registerWith(executor, false);
		app = fastify;

		const reply = fakeReply();
		const seededStore = newStore({ executor, reapIntervalMs: false });
		await seededStore.write(reply, session({ expiresAt: Date.now() - 1000 }));

		await new Promise((resolve) => setTimeout(resolve, 200));

		assert.equal(
			executor.rows.size,
			1,
			"an opted-out store must never sweep, even though the plugin still wires it",
		);
	});

	it("close() stops the sweep so it does not run after the app shuts down", async () => {
		const executor = new FakePgExecutor();
		const { fastify, store } = await registerWith(executor, 15);
		await fastify.close(); // triggers the plugin's onClose -> store.close()

		const reply = fakeReply();
		await store.write(reply, session({ expiresAt: Date.now() - 1000 }));
		await new Promise((resolve) => setTimeout(resolve, 100));

		assert.equal(
			executor.rows.size,
			1,
			"no sweep should run once the store has been closed",
		);
	});
});
