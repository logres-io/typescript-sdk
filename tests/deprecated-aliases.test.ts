/**
 * Backwards-compatibility regression tests for 1-cycle `@deprecated`
 * FlowCatalyst* / Flowcatalyst* / Fc* re-export aliases.
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import Fastify from "fastify";
import {
	LogresClient,
	FlowCatalystClient,
	type LogresConfig,
	type FlowCatalystConfig,
	sync,
} from "../src/index.js";
import {
	logresAuth,
	flowcatalystAuth,
	generateSessionSecret,
	type LogresAuthOptions,
	type FlowcatalystAuthOptions,
	type LogresAuthDecorator,
	type FlowcatalystAuthDecorator,
} from "../src/fastify/index.js";
import type {
	LogresAccessTokenClaims,
	FcAccessTokenClaims,
	LogresIdTokenClaims,
	FcIdTokenClaims,
} from "../src/fastify/oidc/claims.js";

describe("deprecated FlowCatalyst aliases", () => {
	it("FlowCatalystClient is strictly identical to LogresClient", () => {
		assert.strictEqual(FlowCatalystClient, LogresClient);

		const legacyCfg: FlowCatalystConfig = {
			baseUrl: "http://127.0.0.1:8080",
			accessToken: "tok",
		};
		const canonicalCfg: LogresConfig = legacyCfg;

		const viaAlias: FlowCatalystClient = new FlowCatalystClient(canonicalCfg);
		const viaCanonical: LogresClient = new LogresClient(legacyCfg);

		assert.ok(viaAlias instanceof LogresClient);
		assert.ok(viaAlias instanceof FlowCatalystClient);
		assert.ok(viaCanonical instanceof FlowCatalystClient);
		assert.ok(viaCanonical instanceof LogresClient);
		assert.equal(viaAlias.getRouterBaseUrl(), viaCanonical.getRouterBaseUrl());
	});

	it("flowcatalystAuth is strictly identical to logresAuth and registers cleanly", async () => {
		assert.strictEqual(flowcatalystAuth, logresAuth);

		const opts: FlowcatalystAuthOptions = {
			baseUrl: "http://127.0.0.1:8080",
			clientId: "test-client",
			clientSecret: "test-secret",
			cookie: { secret: generateSessionSecret() },
		};
		const canonicalOpts: LogresAuthOptions = opts;

		const app = Fastify();
		await app.register(flowcatalystAuth, canonicalOpts);
		await app.ready();

		const decLegacy: FlowcatalystAuthDecorator = app.fc;
		const decCanonical: LogresAuthDecorator = decLegacy;
		assert.equal(typeof decCanonical.requireAuth, "function");
		assert.equal(typeof decCanonical.requireBearer, "function");
		assert.equal(typeof decCanonical.requireSession, "function");
		assert.equal(typeof decCanonical.logout, "function");

		await app.close();
	});

	it("sync exposes canonical APP_CODE_ENV and deprecated LEGACY_APP_CODE_ENV", () => {
		assert.equal(sync.APP_CODE_ENV, "LOGRES_APP_CODE");
		assert.equal(sync.LEGACY_APP_CODE_ENV, "FLOWCATALYST_APP_CODE");
	});

	it("FcAccessTokenClaims and FcIdTokenClaims are mutually assignable with Logres* claims", () => {
		const access: FcAccessTokenClaims = {
			sub: "usr_1",
			iss: "https://auth.example.com",
			aud: "logres",
			exp: 2_000_000_000,
			iat: 1_900_000_000,
			type: "USER",
			name: "Alice",
			clients: ["*"],
			roles: ["app:admin"],
			applications: ["*"],
		};
		const canonicalAccess: LogresAccessTokenClaims = access;
		assert.equal(canonicalAccess.sub, "usr_1");

		const id: FcIdTokenClaims = {
			sub: "usr_1",
			iss: "https://auth.example.com",
			aud: "test-client",
			exp: 2_000_000_000,
			iat: 1_900_000_000,
			type: "USER",
		};
		const canonicalId: LogresIdTokenClaims = id;
		assert.equal(canonicalId.sub, "usr_1");
	});
});
