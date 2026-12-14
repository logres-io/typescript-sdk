import { describe, it } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as filesign from "../src/filesign/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe("filesign fc-file-sig/v1 conformance vectors", () => {
	const raw = fs.readFileSync(
		path.join(__dirname, "fixtures", "filesign", "fcsig-v1.json"),
		"utf8",
	);
	const vector = JSON.parse(raw) as {
		jwks: { keys: Array<Record<string, unknown>> };
		cases: Array<{
			name: string;
			policy: filesign.FileSignPolicy;
			expectedIssuer?: string;
			expectedClientId?: string;
			expectedPurpose?: string;
			envelope: unknown;
			files: Record<string, string>;
			expect: string;
			expectHybrid?: boolean;
		}>;
	};
	const ks = filesign.KeySet.parseJwks(vector.jwks);

	for (const tc of vector.cases) {
		it(tc.name, async () => {
			const envBytes = Buffer.from(JSON.stringify(tc.envelope), "utf8");
			const decoded = new Map<string, Buffer>();
			for (const [p, b64] of Object.entries(tc.files)) {
				decoded.set(p, Buffer.from(b64, "base64"));
			}
			let got = "valid";
			let hybrid = false;
			try {
				const vm = await filesign.verifyFiles(
					ks,
					envBytes,
					(p) => {
						const b = decoded.get(p);
						if (!b) throw new Error(`missing ${p}`);
						return b;
					},
					{
						policy: tc.policy,
						expectedIssuer: tc.expectedIssuer,
						expectedClientId: tc.expectedClientId,
						expectedPurpose: tc.expectedPurpose,
					},
				);
				hybrid = vm.hybrid;
			} catch (err) {
				assert.ok(err instanceof filesign.FileSignError, `unexpected error: ${String(err)}`);
				got = err.reason;
			}
			assert.equal(got, tc.expect);
			if (got === "valid") {
				assert.equal(hybrid, Boolean(tc.expectHybrid));
			}
		});
	}

	it("signs and verifies a hybrid EdDSA + ML-DSA-65 manifest round-trip", async () => {
		const ed = filesign.generateEd25519Key("ts-ed-1");
		const pq = filesign.generateMlDsa65Key("ts-pq-1");
		const ks2 = new filesign.KeySet([
			{ kid: ed.kid, alg: ed.alg, key: ed.publicKey },
			{ kid: pq.kid, alg: pq.alg, key: pq.publicKey },
		]);
		const payload = Buffer.from("col1,col2\n1,2\n", "utf8");
		const d = await filesign.digestStream("export.csv", payload, "text/csv");
		const { bytes } = filesign.signDigests([ed, pq], [d], {
			issuer: "https://ts-app.example.test",
			clientId: "clt_TS",
			purpose: "export.csv",
		});
		const vm = await filesign.verifyFile(ks2, bytes, payload, {
			policy: "hybrid",
			expectedIssuer: "https://ts-app.example.test",
			expectedClientId: "clt_TS",
			expectedPurpose: "export.csv",
		});
		assert.equal(vm.hybrid, true);
		assert.equal(vm.signatures.length, 2);
	});

	it("skips unsupported ML-DSA-65 key in hybrid JWKS so classical passes while hybrid/pq fail closed (H-1)", async (t) => {
		const origCreatePublicKey = crypto.createPublicKey;
		t.mock.method(crypto, "createPublicKey", ((input: Parameters<typeof crypto.createPublicKey>[0]) => {
			if (
				typeof input === "object" &&
				input !== null &&
				"format" in input &&
				input.format === "der" &&
				Buffer.isBuffer(input.key) &&
				input.key.length > 1000
			) {
				throw new Error("ERR_OSSL_EVP_UNSUPPORTED");
			}
			return origCreatePublicKey(input);
		}) as typeof crypto.createPublicKey);

		const ksNoPq = filesign.KeySet.parseJwks(vector.jwks);
		const hybridCase = vector.cases.find((c) => c.expect === "valid" && c.expectHybrid);
		assert.ok(hybridCase, "expected a valid hybrid vector case");
		const envBytes = Buffer.from(JSON.stringify(hybridCase.envelope), "utf8");

		// Classical policy succeeds against the hybrid JWKS even though the ML-DSA-65 key was skipped.
		const vm = await filesign.verifyEnvelope(ksNoPq, envBytes, { policy: "classical" });
		assert.equal(vm.hybrid, false);

		// Hybrid and PQ policies fail closed.
		await assert.rejects(
			() => filesign.verifyEnvelope(ksNoPq, envBytes, { policy: "hybrid" }),
			(err: unknown) => err instanceof filesign.FileSignError && err.reason === "policy_not_met",
		);
		await assert.rejects(
			() => filesign.verifyEnvelope(ksNoPq, envBytes, { policy: "pq" }),
			(err: unknown) => err instanceof filesign.FileSignError && err.reason === "policy_not_met",
		);

		// Malformed ML-DSA-65 pub length still throws malformed before reaching OpenSSL.
		assert.throws(
			() =>
				filesign.KeySet.parseJwks({
					keys: [{ kty: "AKP", alg: "ML-DSA-65", kid: "bad-pq", pub: Buffer.alloc(16).toString("base64url") }],
				}),
			(err: unknown) => err instanceof filesign.FileSignError && err.reason === "malformed",
		);
	});

	it("rejects duplicate kid and more than MAX_SIGNATURES entries in envelope (H-6)", async () => {
		const ed = filesign.generateEd25519Key("ts-ed-dup");
		const ks2 = new filesign.KeySet([{ kid: ed.kid, alg: ed.alg, key: ed.publicKey }]);
		const d = await filesign.digestStream("a.txt", Buffer.from("hello", "utf8"));
		const { envelope } = filesign.signDigests([ed], [d], { issuer: "https://issuer.test" });

		// Duplicate kid
		const dupEnv = {
			...envelope,
			signatures: [envelope.signatures[0], envelope.signatures[0]],
		};
		await assert.rejects(
			() => filesign.verifyEnvelope(ks2, JSON.stringify(dupEnv)),
			(err: unknown) => err instanceof filesign.FileSignError && err.reason === "malformed",
		);

		// > 16 signatures (all distinct kids)
		const manySigs = [envelope.signatures[0]];
		for (let i = 1; i <= filesign.MAX_SIGNATURES; i++) {
			manySigs.push({
				alg: "EdDSA",
				kid: `extra-kid-${i}`,
				sig: envelope.signatures[0].sig,
			});
		}
		assert.equal(manySigs.length, filesign.MAX_SIGNATURES + 1);
		const tooManyEnv = { ...envelope, signatures: manySigs };
		await assert.rejects(
			() => filesign.verifyEnvelope(ks2, JSON.stringify(tooManyEnv)),
			(err: unknown) => err instanceof filesign.FileSignError && err.reason === "malformed",
		);
	});

	it("validates payload.issuedAt as RFC 3339 timestamp (M-5)", async () => {
		const ed = filesign.generateEd25519Key("ts-ed-ts");
		const ks2 = new filesign.KeySet([{ kid: ed.kid, alg: ed.alg, key: ed.publicKey }]);
		const d = await filesign.digestStream("a.txt", Buffer.from("hello", "utf8"));

		const signCustomIssuedAt = (issuedAt: string): Buffer => {
			const payload = {
				version: filesign.VERSION,
				issuer: "https://issuer.test",
				issuedAt,
				files: [d],
			};
			const payloadBytes = Buffer.from(JSON.stringify(payload), "utf8");
			const signingInput = Buffer.concat([Buffer.from(`${filesign.VERSION}\0`, "ascii"), payloadBytes]);
			const sig = crypto.sign(null, signingInput, ed.privateKey);
			return Buffer.from(
				JSON.stringify({
					version: filesign.VERSION,
					payloadCanonical: payloadBytes.toString("base64url"),
					signatures: [{ alg: ed.alg, kid: ed.kid, sig: sig.toString("base64url") }],
				}),
				"utf8",
			);
		};

		for (const bad of ["not-a-date", "2026-04-01", "2026-02-29T00:00:00Z", "2026-13-01T00:00:00Z", "2026-04-01T12:00:00"]) {
			await assert.rejects(
				() => filesign.verifyEnvelope(ks2, signCustomIssuedAt(bad)),
				(err: unknown) => err instanceof filesign.FileSignError && err.reason === "malformed",
				`expected rejection for issuedAt=${bad}`,
			);
		}

		// Valid RFC 3339 with timezone offset and fractional seconds
		const vm = await filesign.verifyEnvelope(ks2, signCustomIssuedAt("2026-04-01T12:34:56.789+02:00"));
		assert.equal(vm.payload.issuedAt, "2026-04-01T12:34:56.789+02:00");
	});

	it("enforces max base64url encoded length before decoding in parseManifestHeader (L-2)", () => {
		const maxEncodedLen = Math.ceil((filesign.MAX_ENVELOPE_BYTES * 4) / 3);
		// Invalid base64url characters ("!") over the encoded-length limit must still fail with
		// envelope_too_large (proving length is checked before base64url validation/decoding).
		const oversizedInvalid = "!".repeat(maxEncodedLen + 1);
		assert.throws(
			() => filesign.parseManifestHeader(oversizedInvalid),
			(err: unknown) => err instanceof filesign.FileSignError && err.reason === "envelope_too_large",
		);

		// Valid base64url over MAX_ENVELOPE_BYTES also fails with envelope_too_large.
		const oversizedValid = Buffer.alloc(filesign.MAX_ENVELOPE_BYTES + 1, 0x61).toString("base64url");
		assert.throws(
			() => filesign.parseManifestHeader(oversizedValid),
			(err: unknown) => err instanceof filesign.FileSignError && err.reason === "envelope_too_large",
		);

		// Exact limit decodes cleanly.
		const exact = Buffer.alloc(filesign.MAX_ENVELOPE_BYTES, 0x61);
		const decoded = filesign.parseManifestHeader(exact.toString("base64url"));
		assert.equal(decoded.length, filesign.MAX_ENVELOPE_BYTES);
	});
});
