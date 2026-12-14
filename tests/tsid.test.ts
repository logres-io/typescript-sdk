import { test, describe, mock, afterEach } from "node:test";
import assert from "node:assert/strict";

import { generate, generateWithPrefix, isValid, toLong, fromLong } from "../src/outbox/tsid.js";

const msOf = (id: string): number => Number(toLong(id)! >> 22n);
const seqOf = (id: string): number => Number((toLong(id)! >> 10n) & 0xfffn);

afterEach(() => mock.restoreAll());

// Must run first: the generator's high-water millisecond only moves forward, so the tests
// below that push the clock ahead would otherwise make "now" look stale.
describe("TSID layout (Go/Java compatible)", () => {
	test("the upper 42 bits are Unix-epoch milliseconds", () => {
		const before = Date.now();
		const id = generate();
		const after = Date.now();
		assert.equal(id.length, 13);
		assert.ok(isValid(id));
		const ms = msOf(id);
		assert.ok(ms >= before && ms <= after + 50, `decoded ${ms} outside [${before}, ${after}]`);
	});

	test("typed ids carry the prefix and decode the same as raw", () => {
		const typed = generateWithPrefix("cmt");
		assert.match(typed, /^cmt_[0-9A-Z]{13}$/);
		assert.equal(toLong(typed), toLong(typed.slice(4)));
		assert.throws(() => generateWithPrefix(""));
		assert.throws(() => generateWithPrefix("a_b"));
	});

	test("encode vectors", () => {
		assert.equal(fromLong(0n), "0000000000000");
		assert.equal(fromLong(1n), "0000000000001");
		assert.equal(fromLong(31n), "000000000000Z");
		assert.equal(fromLong(32n), "0000000000010");
		assert.equal(fromLong((1n << 64n) - 1n), "FZZZZZZZZZZZZ");
		// 2026-10-08T10:15:30.123Z, sequence 5, random 7
		const ms = BigInt(Date.parse("2026-10-08T10:15:30.123Z"));
		const v = (ms << 22n) | (5n << 10n) | 7n;
		const s = fromLong(v);
		assert.equal(toLong(s), v);
		assert.equal(Number(v >> 22n), Date.parse("2026-10-08T10:15:30.123Z"));
		assert.equal(toLong("ABC"), undefined);
		assert.equal(toLong("IIIIIIIIIIIII"), undefined);
	});

	test("an id minted with the Go/Java layout decodes to a sane timestamp", () => {
		// Built the way pkg/fcsdk/tsid and the Java Tsid build them.
		const ms = 1_800_000_000_000n;
		const goStyle = fromLong(((ms & ((1n << 42n) - 1n)) << 22n) | (4000n << 10n) | 1023n);
		assert.equal(msOf(goStyle), 1_800_000_000_000);
		assert.equal(seqOf(goStyle), 4000);
	});

	test("20,000 ids are strictly increasing (string and BigInt order)", () => {
		let prev = generate();
		let prevN = toLong(prev)!;
		for (let i = 0; i < 20_000; i++) {
			const id = generate();
			const n = toLong(id)!;
			assert.ok(id > prev, `string order broke at ${i}: ${prev} then ${id}`);
			assert.ok(n > prevN, `numeric order broke at ${i}`);
			prev = id;
			prevN = n;
		}
	});

	test("the sequence increments within one millisecond", () => {
		const t = Date.now() + 1000;
		mock.method(Date, "now", () => t);
		const first = generate();
		const second = generate();
		const third = generate();
		assert.equal(msOf(first), t);
		const s1 = seqOf(first);
		// Wraps only if the random start was the last slot, in which case ms borrowed.
		if (s1 < 0xfff - 2) {
			assert.equal(seqOf(second), s1 + 1);
			assert.equal(seqOf(third), s1 + 2);
		}
		assert.ok(first < second && second < third);
	});

	test("more than 4096 ids in one millisecond borrow the next and stay increasing", () => {
		const t = Date.now() + 2000;
		mock.method(Date, "now", () => t);
		let prev = generate();
		const seen = new Set([prev]);
		let maxMs = msOf(prev);
		for (let i = 0; i < 9000; i++) {
			const id = generate();
			assert.ok(id > prev, `order broke at ${i}`);
			assert.ok(!seen.has(id));
			seen.add(id);
			maxMs = Math.max(maxMs, msOf(id));
			prev = id;
		}
		assert.ok(maxMs > t, "the generator did not borrow the next millisecond");
		assert.ok(maxMs <= t + 100, `borrowed too far ahead: ${maxMs - t}`);
	});

	test("a clock that steps backwards never makes ids go backwards", () => {
		const t = Date.now() + 5000;
		const now = mock.method(Date, "now", () => t);
		const before = generate();
		now.mock.mockImplementation(() => t - 3000);
		let prev = before;
		for (let i = 0; i < 50; i++) {
			const id = generate();
			assert.ok(id > prev, `went backwards at ${i}`);
			prev = id;
		}
		assert.ok(msOf(prev) >= t, "state should stay at the high-water millisecond");
	});
});
