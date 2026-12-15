/**
 * Login-hint & prompt behaviour on session expiry in the Fastify plugin:
 *  - Callback persists an encrypted login_hint cookie scoped to routes.login.
 *  - After session expiry (no session cookie, hint cookie still present),
 *    GET /auth/login forwards login_hint (with no prompt) to /oauth/authorize
 *    and preserves returnTo.
 *  - Explicit logout clears the login_hint cookie.
 *  - Explicit ?prompt=select_account forwards prompt and omits stored login_hint.
 *  - Portal mode never sets or forwards login_hint or prompt.
 */

import { strict as assert } from "node:assert";
import { after, before, describe, it } from "node:test";
import Fastify, { type FastifyInstance } from "fastify";
import { flowcatalystAuth, generateSessionSecret } from "../../src/fastify/index.js";
import { startMockIssuer, type MockIssuer } from "./mock-issuer.js";

let issuer: MockIssuer;
let app: FastifyInstance;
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

	// Register encapsulated portal plane before root plane so root's
	// decorateRequest("principal") doesn't collide with child registration.
	await app.register(async (portal) => {
		await portal.register(flowcatalystAuth, {
			baseUrl: issuer.baseUrl,
			clientId: "clt_portal",
			clientSecret: "sec_portal",
			portal: true,
			cookie: { name: "portal_sess", secret, secure: false, sameSite: "lax" },
			routes: {
				login: "/portal/auth/login",
				callback: "/portal/auth/callback",
				logout: "/portal/auth/logout",
			},
		});
	});

	await app.register(flowcatalystAuth, {
		baseUrl: issuer.baseUrl,
		clientId: "clt_app",
		clientSecret: "sec_app",
		cookie: { name: "app_sess", secret, secure: false, sameSite: "lax" },
	});

	app.get("/orders/:id", { preHandler: app.fc.requireSession() }, async () => ({ ok: true }));

	await app.listen({ port: 0, host: "127.0.0.1" });
	const addr = app.server.address();
	if (!addr || typeof addr === "string") throw new Error("bind");
	base = `http://127.0.0.1:${addr.port}`;
});

after(async () => {
	await app.close();
	await issuer.stop();
});

async function completeLogin(loginPath: string, returnTo: string, email: string) {
	issuer.setNextTokens({
		accessToken: await issuer.signAccessToken({ sub: "prn_alice", name: "Alice", email }),
		idToken: await issuer.signIdToken({ sub: "prn_alice", aud: "clt_app", name: "Alice", email }),
		refreshToken: "rt_alice",
		expiresIn: 600,
	});
	const l = await fetch(`${base}${loginPath}?returnTo=${encodeURIComponent(returnTo)}`, {
		redirect: "manual",
	});
	assert.equal(l.status, 302);
	const state = pickCookie(l, "fc_oauth_state");
	assert.ok(state);
	const a = await fetch(l.headers.get("location")!, { redirect: "manual" });
	const cb = await fetch(a.headers.get("location")!, {
		headers: { cookie: `fc_oauth_state=${state.value}` },
		redirect: "manual",
	});
	return { loginRes: l, cbRes: cb };
}

describe("login_hint across session expiry", () => {
	it("remembers the user across expiry, preserves returnTo, and clears on logout", async () => {
		const { cbRes } = await completeLogin("/auth/login", "/orders/42?tab=items", "Alice@Acme.example");
		assert.equal(cbRes.status, 302);
		assert.equal(cbRes.headers.get("location"), "/orders/42?tab=items");

		const hint = pickCookie(cbRes, "app_sess_hint");
		assert.ok(hint && hint.value.length > 0, "expected encrypted hint cookie");
		assert.ok(hint.raw.includes("Path=/auth/login"), `expected Path=/auth/login, got: ${hint.raw}`);
		assert.ok(hint.raw.includes("HttpOnly"));

		// Simulate session expiry: only the hint cookie remains (session cookie gone).
		const expiredGuard = await fetch(`${base}/orders/42?tab=items`, {
			headers: { Accept: "text/html" },
			redirect: "manual",
		});
		assert.equal(expiredGuard.status, 302);
		const loginLocation = expiredGuard.headers.get("location")!;
		assert.equal(loginLocation, "/auth/login?returnTo=%2Forders%2F42%3Ftab%3Ditems");

		const reLogin = await fetch(`${base}${loginLocation}`, {
			headers: { cookie: `app_sess_hint=${hint.value}` },
			redirect: "manual",
		});
		assert.equal(reLogin.status, 302);
		const authUrl = new URL(reLogin.headers.get("location")!);
		assert.equal(authUrl.searchParams.get("login_hint"), "alice@acme.example");
		assert.equal(authUrl.searchParams.get("prompt"), null);

		// Explicit ?prompt=select_account forwards prompt and omits the stored login_hint.
		const switchRes = await fetch(`${base}/auth/login?prompt=select_account&returnTo=%2Forders%2F42`, {
			headers: { cookie: `app_sess_hint=${hint.value}` },
			redirect: "manual",
		});
		const switchUrl = new URL(switchRes.headers.get("location")!);
		assert.equal(switchUrl.searchParams.get("prompt"), "select_account");
		assert.equal(switchUrl.searchParams.get("login_hint"), null);

		// Explicit logout clears the hint cookie.
		const logoutRes = await fetch(`${base}/auth/logout`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: "{}",
			redirect: "manual",
		});
		assert.equal(logoutRes.status, 204);
		const clearedHint = pickCookie(logoutRes, "app_sess_hint");
		assert.ok(clearedHint && clearedHint.value === "", "expected logout to clear hint cookie");
		assert.ok(clearedHint.raw.includes("Path=/auth/login"));
	});

	it("never forwards login_hint or prompt in portal mode", async () => {
		const res = await fetch(
			`${base}/portal/auth/login?prompt=select_account&login_hint=alice@acme.example`,
			{ redirect: "manual" },
		);
		assert.equal(res.status, 302);
		const authUrl = new URL(res.headers.get("location")!);
		assert.equal(authUrl.pathname, "/portal/authorize");
		assert.equal(authUrl.searchParams.get("prompt"), null);
		assert.equal(authUrl.searchParams.get("login_hint"), null);
	});
});
