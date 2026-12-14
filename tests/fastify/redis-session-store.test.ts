/**
 * RedisSessionStore behaviour tests. Uses an in-memory fake of the
 * `RedisCommandable` duck type (no real Redis in this repo's tests).
 */

import { strict as assert } from "node:assert";
import { createHash } from "node:crypto";
import { describe, it } from "node:test";
import type { FastifyReply, FastifyRequest } from "fastify";
import { RedisSessionStore } from "../../src/fastify/session/redis-session-store.js";
import type { SessionPayload } from "../../src/fastify/session/types.js";

class FakeRedis {
	readonly data = new Map<string, { value: string; pxMs?: number }>();
	async set(key: string, value: string, ...args: (string | number)[]) {
		const i = args.indexOf("PX");
		this.data.set(key, { value, pxMs: i >= 0 ? Number(args[i + 1]) : undefined });
		return "OK";
	}
	async get(key: string) {
		return this.data.get(key)?.value ?? null;
	}
	async del(...keys: string[]) {
		let n = 0;
		for (const k of keys) if (this.data.delete(k)) n++;
		return n;
	}
}

const keyOf = (cookie: string) =>
	"fc:session:h1:" + createHash("sha256").update(cookie, "ascii").digest("base64url");

const reqWith = (cookie?: string) =>
	({ cookies: cookie === undefined ? {} : { fc_session: cookie } }) as unknown as FastifyRequest;

function reply() {
	const r: Record<string, unknown> = {
		captured: undefined,
		setCookie(_n: string, v: string) {
			r.captured = v;
			return r;
		},
		clearCookie() {
			return r;
		},
	};
	return r as unknown as FastifyReply & { captured?: string };
}

function session(over: Partial<SessionPayload> = {}): SessionPayload {
	return {
		principal: {
			id: "prn_x", type: "USER", scope: "client", name: "T", clients: [], clientIds: [],
			clientCodes: [], roles: [], applications: [], applicationCodes: [], allApplications: false,
		},
		tokens: { accessToken: "at", accessTokenExpiresAt: Date.now() + 1000 },
		sessionData: {},
		expiresAt: Date.now() + 60_000,
		...over,
	};
}

const mk = (client: FakeRedis, acceptLegacySessionIds?: boolean) =>
	new RedisSessionStore({
		client,
		cookieName: "fc_session",
		cookieOptions: { path: "/", httpOnly: true, secure: true, sameSite: "lax", maxAge: 60 },
		...(acceptLegacySessionIds === undefined ? {} : { acceptLegacySessionIds }),
	});

async function login(client: FakeRedis) {
	const store = mk(client);
	const r = reply();
	await store.write(r, session());
	return { store, cookie: r.captured! };
}

describe("RedisSessionStore session-id hashing", () => {
	it("stores under the hashed key; the raw cookie appears nowhere in the keyspace", async () => {
		const client = new FakeRedis();
		const { cookie } = await login(client);
		assert.deepEqual([...client.data.keys()], [keyOf(cookie)]);
		assert.ok(![...client.data.keys()].some((k) => k.includes(cookie)));
	});

	it("reads with cookie; stored hash as cookie -> null; one char changed -> null", async () => {
		const client = new FakeRedis();
		const { store, cookie } = await login(client);
		assert.ok(await store.read(reqWith(cookie)));
		const hash = keyOf(cookie).slice("fc:session:".length);
		assert.equal(await store.read(reqWith(hash)), null);
		const flipped = cookie.slice(0, -1) + (cookie.endsWith("A") ? "B" : "A");
		assert.equal(await store.read(reqWith(flipped)), null);
	});

	it("clear deletes the hashed key", async () => {
		const client = new FakeRedis();
		const { store, cookie } = await login(client);
		await store.clear(reqWith(cookie), reply());
		assert.equal(client.data.size, 0);
	});

	it("clear with the stored hash as cookie deletes nothing", async () => {
		const client = new FakeRedis();
		const { store, cookie } = await login(client);
		await store.clear(reqWith(keyOf(cookie).slice("fc:session:".length)), reply());
		assert.equal(client.data.size, 1);
	});
});

describe("RedisSessionStore legacy raw keys (transitional)", () => {
	const seed = (client: FakeRedis, raw: string) =>
		client.data.set(`fc:session:${raw}`, { value: JSON.stringify(session()) });

	it("readable once raw, moved to hashed key with remaining TTL, raw key gone", async () => {
		const client = new FakeRedis();
		seed(client, "legacyRawId");
		const store = mk(client);
		assert.ok(await store.read(reqWith("legacyRawId")));
		assert.ok(!client.data.has("fc:session:legacyRawId"));
		const moved = client.data.get(keyOf("legacyRawId"));
		assert.ok(moved);
		assert.ok(moved.pxMs! > 0 && moved.pxMs! <= 60_000);
		assert.ok(await store.read(reqWith("legacyRawId")));
	});

	it("not readable with acceptLegacySessionIds: false", async () => {
		const client = new FakeRedis();
		seed(client, "legacyRawId");
		assert.equal(await mk(client, false).read(reqWith("legacyRawId")), null);
		assert.ok(client.data.has("fc:session:legacyRawId"));
	});

	it("a cookie starting h1: never matches by the raw path", async () => {
		const client = new FakeRedis();
		seed(client, "h1:abc");
		assert.equal(await mk(client).read(reqWith("h1:abc")), null);
		assert.ok(client.data.has("fc:session:h1:abc"));
	});

	it("clear removes a legacy raw key", async () => {
		const client = new FakeRedis();
		seed(client, "legacyRawId");
		await mk(client).clear(reqWith("legacyRawId"), reply());
		assert.equal(client.data.size, 0);
	});

	it("a legacy key moved by a concurrent request between the two lookups is still found", async () => {
		// The first GET of the hashed key misses; before the raw key is read,
		// another request moves it (SET hashed, DEL raw).
		class Racing extends FakeRedis {
			moved = false;
			override async get(key: string) {
				const hit = await super.get(key);
				if (!this.moved && key === keyOf("old")) {
					this.moved = true;
					const raw = this.data.get("fc:session:old")!;
					this.data.set(keyOf("old"), raw);
					this.data.delete("fc:session:old");
				}
				return hit;
			}
		}
		const client = new Racing();
		client.data.set("fc:session:old", { value: JSON.stringify(session()) });
		const got = await mk(client).read(reqWith("old"));
		assert.equal(got?.principal.id, "prn_x");
	});

	it("an expired legacy payload is not returned and is dropped", async () => {
		const client = new FakeRedis();
		client.data.set("fc:session:old", { value: JSON.stringify(session({ expiresAt: Date.now() - 1 })) });
		assert.equal(await mk(client).read(reqWith("old")), null);
		assert.equal(client.data.size, 0);
	});
});
