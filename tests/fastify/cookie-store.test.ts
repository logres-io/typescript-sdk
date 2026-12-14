import { strict as assert } from "node:assert";
import { describe, it } from "node:test";
import {
	CookieSessionStore,
	MAX_COOKIE_BYTES,
	SessionCookieTooLargeError,
	type CookieAttrs,
} from "../../src/fastify/session/cookie-store.js";
import { generateSessionSecret } from "../../src/fastify/crypto.js";
import type { SessionPayload } from "../../src/fastify/session/types.js";
import type { FastifyReply, FastifyRequest } from "fastify";

const cookieOptions: CookieAttrs = {
	path: "/",
	httpOnly: true,
	secure: true,
	sameSite: "lax",
	maxAge: 3600,
};

interface CapturedCookie {
	name: string;
	value: string;
	opts: CookieAttrs;
}

function fakeReply(): FastifyReply & { captured: CapturedCookie | null; cleared: { name: string } | null } {
	const r: Record<string, unknown> = {
		captured: null,
		cleared: null,
		setCookie(name: string, value: string, opts: CookieAttrs) {
			r.captured = { name, value, opts };
			return r;
		},
		clearCookie(name: string) {
			r.cleared = { name };
			return r;
		},
	};
	return r as unknown as FastifyReply & {
		captured: CapturedCookie | null;
		cleared: { name: string } | null;
	};
}

function fakeRequest(cookies: Record<string, string>): FastifyRequest {
	return { cookies } as unknown as FastifyRequest;
}

function newSession(over: Partial<SessionPayload> = {}): SessionPayload {
	return {
		principal: {
			id: "prn_x",
			type: "USER",
			scope: "client",
			name: "Tester",
			clients: ["clt_a"],
			roles: ["r"],
			applications: ["app"],
		},
		tokens: {
			accessToken: "at",
			accessTokenExpiresAt: Date.now() + 5 * 60_000,
			refreshToken: "rt",
		},
		sessionData: { foo: "bar" },
		expiresAt: Date.now() + 60 * 60_000,
		...over,
	};
}

describe("CookieSessionStore", () => {
	const store = new CookieSessionStore({
		cookieName: "fc_test",
		secret: generateSessionSecret(),
		cookieOptions,
	});

	it("write → read round-trip preserves the session", async () => {
		const reply = fakeReply();
		const original = newSession();
		await store.write(reply, original);
		assert.ok(reply.captured);
		assert.equal(reply.captured.name, "fc_test");

		const req = fakeRequest({ fc_test: reply.captured.value });
		const read = await store.read(req);
		assert.deepEqual(read, original);
	});

	it("read returns null when cookie absent", async () => {
		const req = fakeRequest({});
		assert.equal(await store.read(req), null);
	});

	it("read returns null when session is expired", async () => {
		const reply = fakeReply();
		await store.write(reply, newSession({ expiresAt: Date.now() - 1000 }));
		const req = fakeRequest({ fc_test: reply.captured!.value });
		assert.equal(await store.read(req), null);
	});

	it("read returns null when cookie value is tampered", async () => {
		const reply = fakeReply();
		await store.write(reply, newSession());
		const envelope = reply.captured!.value;
		const parts = envelope.split(".");
		const bytes = Buffer.from(parts[2]!, "base64url");
		bytes[0] = bytes[0]! ^ 0xff;
		const tampered = `${parts[0]}.${parts[1]}.${bytes.toString("base64url")}`;
		const req = fakeRequest({ fc_test: tampered });
		assert.equal(await store.read(req), null);
	});

	const withAccessTokenOf = (chars: number) =>
		newSession({
			tokens: {
				accessToken: "a".repeat(chars),
				accessTokenExpiresAt: Date.now() + 5 * 60_000,
				refreshToken: "rt",
			},
		});

	it("refuses a session holding an ML-DSA-65 sized access token and sets no cookie", async () => {
		const reply = fakeReply();
		// The platform's smallest ML-DSA-65 access token is about 5,200 characters.
		await assert.rejects(store.write(reply, withAccessTokenOf(5200)), (err: unknown) => {
			assert.ok(err instanceof SessionCookieTooLargeError);
			assert.equal(err.name, "SessionCookieTooLargeError");
			assert.equal(err.cookieName, "fc_test");
			assert.ok(err.bytes > MAX_COOKIE_BYTES);
			assert.match(err.message, /PgSessionStore or RedisSessionStore/);
			assert.match(err.message, new RegExp(`would be ${err.bytes} bytes`));
			return true;
		});
		assert.equal(reply.captured, null);
	});

	it("sets every cookie of at most 4096 bytes and refuses every larger one", async () => {
		assert.equal(MAX_COOKIE_BYTES, 4096);
		let largestSet = 0;
		let smallestRefused = Number.POSITIVE_INFINITY;
		for (let chars = 2400; chars <= 2800; chars++) {
			const reply = fakeReply();
			try {
				await store.write(reply, withAccessTokenOf(chars));
			} catch (err) {
				assert.ok(err instanceof SessionCookieTooLargeError);
				assert.equal(reply.captured, null);
				smallestRefused = Math.min(smallestRefused, err.bytes);
				continue;
			}
			assert.ok(reply.captured);
			const bytes = reply.captured.name.length + reply.captured.value.length;
			assert.ok(bytes <= MAX_COOKIE_BYTES, `a cookie of ${bytes} bytes was set`);
			largestSet = Math.max(largestSet, bytes);
			// What was set is still read back.
			const read = await store.read(fakeRequest({ fc_test: reply.captured.value }));
			assert.equal(read?.tokens.accessToken.length, chars);
		}
		// The range straddles the limit: the envelope grows 4 bytes per 3 of payload.
		assert.ok(largestSet > MAX_COOKIE_BYTES - 4, `largest cookie set was ${largestSet} bytes`);
		assert.ok(smallestRefused <= MAX_COOKIE_BYTES + 4, `smallest refused was ${smallestRefused} bytes`);
	});

	it("clear emits clearCookie", async () => {
		const reply = fakeReply();
		await store.clear(fakeRequest({}), reply);
		assert.equal(reply.cleared?.name, "fc_test");
	});
});
