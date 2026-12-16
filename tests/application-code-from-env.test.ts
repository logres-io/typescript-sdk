import { test } from "node:test";
import assert from "node:assert/strict";
import {
	APP_CODE_ENV,
	LEGACY_APP_CODE_ENV,
	defineApplication,
	defineApplicationFromEnv,
} from "../src/sync/definitions.js";

// An application code can be given directly or inherited from the environment.
// There is deliberately no per-definition override: the set a definition is
// built into IS its application, and a codebase owning several applications
// builds one set each and passes them to syncMany.

test("defineApplication takes the application code directly", () => {
	const set = defineApplication("orders").build();
	assert.equal(set.applicationCode, "orders");
});

function withEnv(
	overrides: Record<string, string | undefined>,
	fn: () => void,
): void {
	const saved: Record<string, string | undefined> = {};
	for (const key of Object.keys(overrides)) {
		saved[key] = process.env[key];
		const val = overrides[key];
		if (val === undefined) {
			delete process.env[key];
		} else {
			process.env[key] = val;
		}
	}
	try {
		fn();
	} finally {
		for (const [key, val] of Object.entries(saved)) {
			if (val === undefined) {
				delete process.env[key];
			} else {
				process.env[key] = val;
			}
		}
	}
}

test("APP_CODE_ENV is LOGRES_APP_CODE and LEGACY_APP_CODE_ENV is FLOWCATALYST_APP_CODE", () => {
	assert.equal(APP_CODE_ENV, "LOGRES_APP_CODE");
	assert.equal(LEGACY_APP_CODE_ENV, "FLOWCATALYST_APP_CODE");
});

test("defineApplicationFromEnv reads LOGRES_APP_CODE", () => {
	withEnv({ [APP_CODE_ENV]: "measurement", [LEGACY_APP_CODE_ENV]: undefined }, () => {
		const set = defineApplicationFromEnv().build();
		assert.equal(set.applicationCode, "measurement");
	});
});

test("defineApplicationFromEnv falls back to legacy FLOWCATALYST_APP_CODE when LOGRES_APP_CODE is unset", () => {
	withEnv({ [APP_CODE_ENV]: undefined, [LEGACY_APP_CODE_ENV]: "legacy-app" }, () => {
		const set = defineApplicationFromEnv().build();
		assert.equal(set.applicationCode, "legacy-app");
	});
});

test("defineApplicationFromEnv prefers LOGRES_APP_CODE over legacy FLOWCATALYST_APP_CODE", () => {
	withEnv({ [APP_CODE_ENV]: "canonical-app", [LEGACY_APP_CODE_ENV]: "legacy-app" }, () => {
		const set = defineApplicationFromEnv().build();
		assert.equal(set.applicationCode, "canonical-app");
	});
});

// A missing code must fail loudly here rather than becoming a request to
// /api/applications/undefined/... much later.
test("defineApplicationFromEnv throws when both variables are unset or empty", () => {
	withEnv({ [APP_CODE_ENV]: undefined, [LEGACY_APP_CODE_ENV]: undefined }, () => {
		assert.throws(() => defineApplicationFromEnv(), new RegExp(APP_CODE_ENV));
	});
	withEnv({ [APP_CODE_ENV]: "", [LEGACY_APP_CODE_ENV]: "" }, () => {
		assert.throws(() => defineApplicationFromEnv(), new RegExp(APP_CODE_ENV));
	});
});
