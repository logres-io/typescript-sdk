/**
 * OIDC state resilience in the Fastify plugin:
 *  - Secondary host redirect to canonical publicBaseUrl host before storing state.
 *  - Per-attempt capped state map in fc_oauth_state (Path scoped to common prefix)
 *    so concurrent tabs do not overwrite one another.
 *  - Non-destructive mismatch handling: a wrong/foreign state does not clear
 *    fc_oauth_state or kill a live attempt.
 *  - Expired state entry returns session_expired while preserving live siblings.
 */

import { strict as assert } from "node:assert";
import { after, before, describe, it } from "node:test";
import Fastify, { type FastifyInstance } from "fastify";
import {
	flowcatalystAuth,
	generateSessionSecret,
	createSessionCrypto,
} from "../../src/fastify/index.js";
import { OAUTH_STATE_PRINCIPAL_ID } from "../../src/fastify/session/cookie-store.js";
import { startMockIssuer, type MockIssuer } from "./mock-issuer.js";

let issuer: MockIssuer;
let app: FastifyInstance;
let canonicalApp: FastifyInstance;
let base: string;
const secret = generateSessionSecret();

function pickCookie(res: Response, name: string): { raw: string; value: string } | null {
	for (const c of res.headers.getSetCookie?.() ?? []) {
		if (c.startsWith(`${name}=`)) {
			return { raw: c, value: c.split(";")[0]!.slice(name.length + 1) };
		}
	}
	return null;
}

before(async () => {
	issuer = await startMockIssuer();

	app = Fastify({ logger: false });
	await app.register(flowcatalystAuth, {
		baseUrl: issuer.baseUrl,
		clientId: "clt_app",
		clientSecret: "sec_app",
		cookie: { name: "app_sess", secret, secure: false, sameSite: "lax" },
	});
	await app.listen({ port: 0, host: "127.0.0.1" });
	const addr = app.server.address();
	if (!addr || typeof addr === "string") throw new Error("bind");
	base = `http://127.0.0.1:${addr.port}`;

	canonicalApp = Fastify({ logger: false });
	await canonicalApp.register(flowcatalystAuth, {
		baseUrl: issuer.baseUrl,
		clientId: "clt_app",
		clientSecret: "sec_app",
		publicBaseUrl: "https://primary.example.com",
		cookie: { name: "app_sess", secret, secure: false, sameSite: "lax" },
	});
	await canonicalApp.ready();
});

after(async () => {
	await app.close();
	await canonicalApp.close();
	await issuer.stop();
});

async function queueTokens(sub: string, email: string) {
	issuer.setNextTokens({
		accessToken: await issuer.signAccessToken({ sub, name: sub, email }),
		idToken: await issuer.signIdToken({ sub, aud: "clt_app", name: sub, email }),
		refreshToken: `rt_${sub}`,
		expiresIn: 600,
	});
}

describe("Fastify OIDC state resilience", () => {
	it("redirects login on a secondary host to the publicBaseUrl host before setting state", async () => {
		const res = await canonicalApp.inject({
			method: "GET",
			url:
				"/auth/login?returnTo=" +
				encodeURIComponent("/orders/42?tab=lines") +
				"&prompt=select_account&provider=entra&client=value&login_hint=" +
				encodeURIComponent("jane@example.com"),
			headers: {
				host: "secondary.example.com",
			},
		});
		assert.equal(res.statusCode, 302);
		const loc = new URL(res.headers.location as string);
		assert.equal(loc.origin, "https://primary.example.com");
		assert.equal(loc.pathname, "/auth/login");
		assert.equal(loc.searchParams.get("returnTo"), "/orders/42?tab=lines");
		assert.equal(loc.searchParams.get("prompt"), "select_account");
		assert.equal(loc.searchParams.get("provider"), "entra");
		assert.equal(loc.searchParams.get("client"), "value");
		assert.equal(loc.searchParams.get("login_hint"), "jane@example.com");
		assert.equal(res.headers["set-cookie"], undefined, "must not write state cookie on secondary host");
	});

	it("proceeds normally when login arrives on the publicBaseUrl host", async () => {
		const res = await canonicalApp.inject({
			method: "GET",
			url: "/auth/login?returnTo=/orders",
			headers: {
				host: "primary.example.com",
			},
		});
		assert.equal(res.statusCode, 302);
		assert.ok((res.headers.location as string).startsWith(`${issuer.baseUrl}/oauth/authorize?`));
		const setCookie = res.headers["set-cookie"];
		assert.ok(setCookie, "expected fc_oauth_state cookie on canonical host");
	});

	it("supports concurrent login attempts in the same browser and scopes state cookie to /auth", async () => {
		const l1 = await fetch(`${base}/auth/login?returnTo=%2Ftab-1`, { redirect: "manual" });
		assert.equal(l1.status, 302);
		const c1 = pickCookie(l1, "fc_oauth_state");
		assert.ok(c1);
		assert.ok(c1.raw.includes("Path=/auth"), `expected Path=/auth, got ${c1.raw}`);

		// Second tab starts login carrying the first tab's state cookie.
		const l2 = await fetch(`${base}/auth/login?returnTo=%2Ftab-2`, {
			headers: { cookie: `fc_oauth_state=${c1.value}` },
			redirect: "manual",
		});
		assert.equal(l2.status, 302);
		const c2 = pickCookie(l2, "fc_oauth_state");
		assert.ok(c2);

		// First tab finishes callback after second tab started.
		await queueTokens("usr_1", "one@example.com");
		const a1 = await fetch(l1.headers.get("location")!, { redirect: "manual" });
		const cb1 = await fetch(a1.headers.get("location")!, {
			headers: { cookie: `fc_oauth_state=${c2.value}` },
			redirect: "manual",
		});
		assert.equal(cb1.status, 302);
		assert.equal(cb1.headers.get("location"), "/tab-1");
		const cAfter1 = pickCookie(cb1, "fc_oauth_state");
		assert.ok(cAfter1 && cAfter1.value !== "", "sibling attempt should remain in state cookie");

		// Second tab finishes callback using the remaining state cookie.
		await queueTokens("usr_2", "two@example.com");
		const a2 = await fetch(l2.headers.get("location")!, { redirect: "manual" });
		const cb2 = await fetch(a2.headers.get("location")!, {
			headers: { cookie: `fc_oauth_state=${cAfter1.value}` },
			redirect: "manual",
		});
		assert.equal(cb2.status, 302);
		assert.equal(cb2.headers.get("location"), "/tab-2");
	});

	it("does not clear state cookie on mismatch so a live attempt still succeeds", async () => {
		const l = await fetch(`${base}/auth/login?returnTo=%2Fkeep`, { redirect: "manual" });
		const c = pickCookie(l, "fc_oauth_state");
		assert.ok(c);

		const bad = await fetch(`${base}/auth/callback?code=bogus&state=foreign-state`, {
			headers: { cookie: `fc_oauth_state=${c.value}` },
			redirect: "manual",
		});
		assert.equal(bad.status, 400);
		assert.deepEqual(await bad.json(), { error: "invalid_oauth_state" });
		assert.equal(pickCookie(bad, "fc_oauth_state"), null, "mismatch must not clear state cookie");

		// Live attempt still completes cleanly.
		await queueTokens("usr_keep", "keep@example.com");
		const a = await fetch(l.headers.get("location")!, { redirect: "manual" });
		const ok = await fetch(a.headers.get("location")!, {
			headers: { cookie: `fc_oauth_state=${c.value}` },
			redirect: "manual",
		});
		assert.equal(ok.status, 302);
		assert.equal(ok.headers.get("location"), "/keep");
	});

	it("caps the pending state map to the 5 most recent attempts", async () => {
		let cookieVal = "";
		const loginResList: Response[] = [];
		for (let i = 0; i < 7; i++) {
			const res = await fetch(`${base}/auth/login?returnTo=${encodeURIComponent(`/p${i}`)}`, {
				...(cookieVal ? { headers: { cookie: `fc_oauth_state=${cookieVal}` } } : {}),
				redirect: "manual",
			});
			assert.equal(res.status, 302);
			const c = pickCookie(res, "fc_oauth_state");
			assert.ok(c);
			cookieVal = c.value;
			loginResList.push(res);
		}

		// Oldest (0 and 1) were evicted; newest (6) still succeeds.
		const oldestState = new URL(loginResList[0]!.headers.get("location")!).searchParams.get("state")!;
		const evicted = await fetch(`${base}/auth/callback?code=c0&state=${encodeURIComponent(oldestState)}`, {
			headers: { cookie: `fc_oauth_state=${cookieVal}` },
			redirect: "manual",
		});
		assert.equal(evicted.status, 400);
		assert.deepEqual(await evicted.json(), { error: "invalid_oauth_state" });

		await queueTokens("usr_latest", "latest@example.com");
		const aLatest = await fetch(loginResList[6]!.headers.get("location")!, { redirect: "manual" });
		const ok = await fetch(aLatest.headers.get("location")!, {
			headers: { cookie: `fc_oauth_state=${cookieVal}` },
			redirect: "manual",
		});
		assert.equal(ok.status, 302);
		assert.equal(ok.headers.get("location"), "/p6");
	});

	it("returns session_expired for an expired state entry while preserving a live sibling", async () => {
		const crypto = createSessionCrypto(secret);
		const liveState = "live-state-token";
		const expiredState = "expired-state-token";
		const now = Date.now();
		const envelope = await crypto.encrypt(
			JSON.stringify({
				purpose: "oauth_state",
				cookie: "fc_oauth_state",
				principal: {
					id: OAUTH_STATE_PRINCIPAL_ID,
					type: "USER",
					scope: "client",
					name: "",
					clients: [],
					clientIds: [],
					clientCodes: [],
					roles: [],
					applications: [],
					applicationCodes: [],
					allApplications: false,
				},
				tokens: { accessToken: "", accessTokenExpiresAt: 0 },
				sessionData: {
					bags: {
						[expiredState]: {
							state: expiredState,
							codeVerifier: "old-verifier",
							returnTo: "/old",
							createdAt: now - 900_000,
						},
						[liveState]: {
							state: liveState,
							codeVerifier: "live-verifier",
							returnTo: "/fresh",
							createdAt: now,
						},
					},
				},
				expiresAt: now + 600_000,
			}),
		);

		const expRes = await fetch(`${base}/auth/callback?code=c1&state=${expiredState}`, {
			headers: { cookie: `fc_oauth_state=${envelope}` },
			redirect: "manual",
		});
		assert.equal(expRes.status, 400);
		assert.deepEqual(await expRes.json(), { error: "session_expired" });

		const remaining = pickCookie(expRes, "fc_oauth_state");
		assert.ok(remaining && remaining.value !== "", "live sibling should be retained");

		await queueTokens("usr_fresh", "fresh@example.com");
		const liveRes = await fetch(`${base}/auth/callback?code=c2&state=${liveState}`, {
			headers: { cookie: `fc_oauth_state=${remaining.value}` },
			redirect: "manual",
		});
		assert.equal(liveRes.status, 302);
		assert.equal(liveRes.headers.get("location"), "/fresh");
	});
});
