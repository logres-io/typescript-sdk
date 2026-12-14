import { test, describe } from "node:test";
import assert from "node:assert/strict";

import { CreateEventDto } from "../src/outbox/create-event-dto.js";

const T = "shop:orders:order:created";
const wire = (data: unknown): string =>
	JSON.stringify(CreateEventDto.create(T, data).toPayload("row1"));
const dataOf = (data: unknown): unknown =>
	(CreateEventDto.create(T, data).toPayload("row1") as { data?: unknown }).data;

describe("CreateEventDto data: any JSON value", () => {
	test("object is a string holding its JSON text", () => {
		assert.equal(dataOf({ a: 1 }), '{"a":1}');
	});
	test("nested object", () => {
		assert.equal(dataOf({ a: { b: [1, { c: null }] } }), '{"a":{"b":[1,{"c":null}]}}');
	});
	test("array is a string holding its JSON text", () => {
		assert.equal(dataOf([1, "x", { a: 2 }]), '[1,"x",{"a":2}]');
	});
	test("string is written as the string value", () => {
		assert.match(wire("hello"), /"data":"hello"/);
		assert.equal(dataOf("hello"), "hello");
	});
	test("a string of JSON text is still just the string (platform unwraps it)", () => {
		assert.equal(dataOf('{"a":1}'), '{"a":1}');
	});
	test("number", () => {
		assert.match(wire(42), /"data":42[,}]/);
		assert.equal(dataOf(0), 0);
	});
	test("booleans", () => {
		assert.match(wire(true), /"data":true/);
		assert.equal(dataOf(false), false);
	});
	test("null is kept, not filtered", () => {
		assert.match(wire(null), /"data":null/);
		assert.ok("data" in CreateEventDto.create(T, null).toPayload("r"));
	});
	test("data keeps its position after subject (key order)", () => {
		const keys = Object.keys(CreateEventDto.create(T, 1).withSubject("s").toPayload("r"));
		assert.deepEqual(keys.slice(0, 5), ["specVersion", "type", "subject", "data", "deduplicationId"]);
	});
	test("Date (toJSON) is written as its string value, not double-encoded", () => {
		assert.equal(dataOf(new Date("2026-01-02T03:04:05.000Z")), "2026-01-02T03:04:05.000Z");
	});
	test("with* methods preserve scalar data", () => {
		const dto = CreateEventDto.create(T, "hi").withSource("a:b").withHeaders({ x: "y" });
		assert.equal(dto.data, "hi");
	});

	describe("rejections (TypeError at create)", () => {
		const bad: Array<[string, unknown]> = [
			["undefined", undefined],
			["function", () => 1],
			["symbol", Symbol("s")],
			["bigint", 10n],
			["NaN", Number.NaN],
			["Infinity", Number.POSITIVE_INFINITY],
			["-Infinity", Number.NEGATIVE_INFINITY],
			["toJSON returning undefined", { toJSON: () => undefined }],
			["nested bigint", { a: 1n }],
			["cycle", (() => { const o: Record<string, unknown> = {}; o.self = o; return o; })()],
		];
		for (const [name, value] of bad) {
			test(name, () => {
				assert.throws(() => CreateEventDto.create(T, value), TypeError);
			});
		}
	});
});
