/**
 * The shared ML-DSA-65 / RS256 access-token vector
 * (clients/rust-sdk/tests/fixtures/wire/mldsa-token.json, read by every SDK)
 * through the platform token verifier (createOidcClient), plus the algorithm
 * allow-list. ML-DSA-65 cases need Node.js >= 24.7.0 and jose >= 6.1.0; on a
 * runtime without it the valid ML-DSA token must be refused with a clear error.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, describe, it } from "node:test";
import { SignJWT, exportJWK, generateKeyPair } from "jose";
import { createOidcClient, type OidcEndpoints } from "../src/fastify/oidc/discovery.js";

interface Vector {
	issuer: string;
	now: string;
	jwks: { keys: unknown[] };
	cases: { name: string; token: string; expect: string }[];
}
const vec: Vector = JSON.parse(
	readFileSync(new URL("../../rust-sdk/tests/fixtures/wire/mldsa-token.json", import.meta.url), "utf8"),
);

function runtimeHasMlDsa(): boolean {
	const [maj, min] = process.versions.node.split(".").map(Number);
	return maj! > 24 || (maj === 24 && min! >= 7);
}

let server: Server;
let base: string;
let jwksBody: unknown = vec.jwks;
let issuer = vec.issuer;

before(async () => {
	server = createServer((req, res) => {
		res.setHeader("content-type", "application/json");
		if (req.url === "/.well-known/openid-configuration") {
			res.end(
				JSON.stringify({
					issuer,
					authorization_endpoint: `${base}/a`,
					token_endpoint: `${base}/t`,
					jwks_uri: `${base}/jwks`,
				}),
			);
		} else if (req.url === "/jwks") {
			res.end(JSON.stringify(jwksBody));
		} else {
			res.statusCode = 404;
			res.end("{}");
		}
	});
	await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
	base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
after(() => server.close());

async function endpoints(): Promise<OidcEndpoints> {
	return createOidcClient({
		baseUrl: base,
		expectedAudience: vec.issuer,
		now: () => new Date(vec.now),
	}).endpoints();
}

describe("shared ML-DSA-65 access-token vector", () => {
	const mldsa = runtimeHasMlDsa();
	for (const c of vec.cases) {
		it(c.name, async () => {
			jwksBody = vec.jwks;
			const ep = await endpoints();
			const needsMlDsa = c.name === "valid_ml_dsa_65";
			if (c.expect === "valid" && (!needsMlDsa || mldsa)) {
				const payload = await ep.verify(c.token);
				assert.equal(payload["iss"], vec.issuer);
				return;
			}
			if (needsMlDsa && !mldsa) {
				await assert.rejects(ep.verify(c.token), /ML-DSA-65 token refused: this runtime cannot verify ML-DSA-65/);
				return;
			}
			await assert.rejects(ep.verify(c.token));
		});
	}
});

describe("platform token algorithm allow-list", () => {
	it("refuses HS256, ES256 and PS256 tokens even when the key set holds a matching key; RS256 and EdDSA verify", async () => {
		const es = await generateKeyPair("ES256", { extractable: true });
		const ps = await generateKeyPair("PS256", { extractable: true });
		const secret = new TextEncoder().encode("0123456789abcdef0123456789abcdef");
		const esJwk = { ...(await exportJWK(es.publicKey)), kid: "es", alg: "ES256", use: "sig" };
		const psJwk = { ...(await exportJWK(ps.publicKey)), kid: "ps", alg: "PS256", use: "sig" };
		// The oct key is published too (worst case: a leaky key set).
		const hsJwk = { kty: "oct", k: Buffer.from(secret).toString("base64url"), kid: "hs", alg: "HS256" };
		jwksBody = { keys: [esJwk, psJwk, hsJwk] };
		issuer = "https://allow.example.test";
		try {
			const ep = await createOidcClient({ baseUrl: base, expectedAudience: "app" }).endpoints();
			const claims = { token_use: "api" };
			const mk = (alg: string, kid: string, key: CryptoKey | Uint8Array) =>
				new SignJWT(claims)
					.setProtectedHeader({ alg, kid })
					.setIssuer(issuer)
					.setAudience("app")
					.setExpirationTime("1h")
					.sign(key);
			for (const [alg, kid, key] of [
				["ES256", "es", es.privateKey],
				["PS256", "ps", ps.privateKey],
				["HS256", "hs", secret],
			] as const) {
				await assert.rejects(ep.verify(await mk(alg, kid, key)), /"alg" \(Algorithm\) Header Parameter value not allowed/, alg);
			}
			// An EdDSA token (Ed25519) still verifies: the allow-list keeps it.
			const ed = await generateKeyPair("EdDSA", { crv: "Ed25519", extractable: true });
			jwksBody = { keys: [{ ...(await exportJWK(ed.publicKey)), kid: "ed", alg: "EdDSA", use: "sig" }] };
			const epEd = await createOidcClient({ baseUrl: base, expectedAudience: "app" }).endpoints();
			assert.equal((await epEd.verify(await mk("EdDSA", "ed", ed.privateKey)))["iss"], issuer);
			// The same key set with an RS256 token still verifies.
			const rs = await generateKeyPair("RS256", { extractable: true });
			jwksBody = { keys: [{ ...(await exportJWK(rs.publicKey)), kid: "rs", alg: "RS256", use: "sig" }] };
			const ep2 = await createOidcClient({ baseUrl: base, expectedAudience: "app" }).endpoints();
			const ok = await mk("RS256", "rs", rs.privateKey);
			assert.equal((await ep2.verify(ok))["iss"], issuer);
		} finally {
			issuer = vec.issuer;
			jwksBody = vec.jwks;
		}
	});
});
