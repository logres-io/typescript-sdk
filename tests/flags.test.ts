import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
	boolFlag,
	enumFlag,
	evaluate,
	evaluateClientExposed,
	isValidEnumValue,
	isValidKey,
	type EvalContext,
	type FlagDefinition,
	type FlagSnapshot,
	type FlagState,
} from "../src/flags/index.js";

const fixturePath = resolve(import.meta.dirname, "../../laravel-sdk/tests/Fixtures/flags-evaluation.json");
const vectors = JSON.parse(readFileSync(fixturePath, "utf8"));

describe("flags conformance vectors", () => {
	it("validates keys and enum variants", () => {
		for (const tc of vectors.keyCases) {
			assert.equal(isValidKey(tc.key), tc.valid, `key '${tc.key}'`);
		}
		for (const tc of vectors.enumValueCases) {
			assert.equal(isValidEnumValue(tc.value), tc.valid, `variant '${tc.value}'`);
		}
	});

	it("matches all deterministic 4-step evaluation vectors", () => {
		for (const tc of vectors.evalCases) {
			const f = tc.flag;
			const def: FlagDefinition =
				f.valueType === "BOOL"
					? boolFlag(f.key, f.defaultValue)
					: enumFlag(f.key, f.defaultValue, f.allowedValues);
			const res = evaluate(def, tc.state as FlagState | null, tc.evalCtx as EvalContext);
			assert.equal(res.value, tc.expect.value, `${tc.name}: value`);
			assert.equal(res.reason, tc.expect.reason, `${tc.name}: reason`);
			assert.equal(res.ruleId, tc.expect.ruleId ?? "", `${tc.name}: ruleId`);
		}
	});

	it("evaluates client-exposed flags only", () => {
		for (const ce of vectors.exposedCases) {
			const defs: FlagDefinition[] = ce.flags.map((f: any) =>
				f.valueType === "BOOL"
					? boolFlag(f.key, f.defaultValue, { exposeToClient: Boolean(f.exposeToClient) })
					: enumFlag(f.key, f.defaultValue, f.allowedValues, { exposeToClient: Boolean(f.exposeToClient) }),
			);
			const got = evaluateClientExposed(defs, ce.snapshot as FlagSnapshot, ce.evalCtx as EvalContext);
			assert.equal(got.revision, ce.snapshot.revision);
			assert.deepEqual(got.flags, ce.expect);
		}
	});
});
