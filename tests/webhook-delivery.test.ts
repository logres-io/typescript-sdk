import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { parseDelivery, contextValue, DeliveryParseError } from "../src/webhook/delivery.js";
import * as root from "../src/index.js";

const golden = readFileSync(
	fileURLToPath(
		new URL("../../../internal/ui/pages/testdata/event_snippets/delivery.http.golden", import.meta.url),
	),
	"utf8",
);
const goldenBody = golden.slice(golden.indexOf("\n\n") + 2);

function code(body: string | Uint8Array): string {
	try {
		parseDelivery(body as string);
	} catch (e) {
		assert.ok(e instanceof DeliveryParseError);
		return e.code;
	}
	return "no error";
}

describe("parseDelivery", () => {
	test("full example body", () => {
		const d = parseDelivery<{ orderId: string; express: boolean }>(goldenBody);
		assert.equal(d.id, "0J0QNBQ5D4XKA");
		assert.equal(d.type, "orders:sales:order:placed");
		assert.equal(d.attemptNumber, 1);
		assert.equal(d.time, "2026-03-14T09:30:00.000Z");
		assert.equal(d.dataContentType, "application/json");
		assert.equal(d.source, "orders:sales");
		assert.equal(d.subject, "sales.order.ord_0HZXEQ5Y8JY5Z");
		assert.equal(d.messageGroup, "sales:order:ord_0HZXEQ5Y8JY5Z");
		assert.equal(d.clientId, "clt_0HZXEQ5Y8JY5Z");
		assert.equal(d.clientCode, "acme");
		assert.equal(d.data?.orderId, "ord_0HZXEQ5Y8JY5Z");
		assert.equal(d.data?.express, true);
		assert.deepEqual(d.contextData, []);
	});
	test("minimal body has only the three required members and an empty contextData", () => {
		const d = parseDelivery('{"id":"j1","type":"a:b:c:d","attemptNumber":3}');
		assert.deepEqual(d, { id: "j1", type: "a:b:c:d", attemptNumber: 3, contextData: [] });
		assert.ok(!("data" in d));
	});
	test("nulls are absent", () => {
		const d = parseDelivery(
			'{"id":"j","type":"t","attemptNumber":1,"time":null,"source":null,"subject":null,"clientId":null,"clientCode":null,"data":null}',
		);
		assert.deepEqual(d, { id: "j", type: "t", attemptNumber: 1, contextData: [] });
	});
	test("unknown members are ignored", () => {
		const d = parseDelivery('{"id":"j","type":"t","attemptNumber":1,"future":{"x":1}}');
		assert.deepEqual(d, { id: "j", type: "t", attemptNumber: 1, contextData: [] });
	});
	test("contextData in the order sent, with contextValue for the first entry of a key", () => {
		const d = parseDelivery(
			'{"id":"j","type":"t","attemptNumber":1,"data":{},"contextData":[' +
				'{"key":"sourceEventId","value":"legacy-42"},{"key":"tenant","value":"acme"},' +
				'{"key":"sourceEventId","value":"legacy-43"},{"key":"empty","value":"","extra":1}]}',
		);
		assert.deepEqual(d.contextData, [
			{ key: "sourceEventId", value: "legacy-42" },
			{ key: "tenant", value: "acme" },
			{ key: "sourceEventId", value: "legacy-43" },
			{ key: "empty", value: "" },
		]);
		assert.equal(contextValue(d, "sourceEventId"), "legacy-42");
		assert.equal(contextValue(d, "empty"), "");
		assert.equal(contextValue(d, "missing"), undefined);
	});
	test("contextData absent, null or empty is an empty list", () => {
		for (const extra of ["", ',"contextData":null', ',"contextData":[]']) {
			const d = parseDelivery('{"id":"j","type":"t","attemptNumber":1' + extra + "}");
			assert.deepEqual(d.contextData, []);
			assert.equal(contextValue(d, "sourceEventId"), undefined);
		}
		// A Delivery built by hand without it (typed loosely) does not crash the lookup.
		assert.equal(contextValue({} as Pick<root.Delivery, "contextData">, "x"), undefined);
	});
	test("non-JSON stored payload arrives as a string in data", () => {
		const d = parseDelivery('{"id":"j","type":"t","attemptNumber":1,"data":"not json {"}');
		assert.equal(d.data, "not json {");
	});
	test("Buffer, Uint8Array and ArrayBuffer input", () => {
		const text = '{"id":"j","type":"t","attemptNumber":2,"subject":"é"}';
		const bytes = new TextEncoder().encode(text);
		for (const input of [Buffer.from(text), bytes, bytes.buffer.slice(0) as ArrayBuffer]) {
			const d = parseDelivery(input);
			assert.equal(d.attemptNumber, 2);
			assert.equal(d.subject, "é");
		}
	});
	test("error codes", () => {
		assert.equal(code("{nope"), "invalid_json");
		assert.equal(code(""), "invalid_json");
		assert.equal(code("[1]"), "not_an_object");
		assert.equal(code("null"), "not_an_object");
		assert.equal(code('"s"'), "not_an_object");
		assert.equal(code('{"type":"t","attemptNumber":1}'), "missing_id");
		assert.equal(code('{"id":"","type":"t","attemptNumber":1}'), "missing_id");
		assert.equal(code('{"id":5,"type":"t","attemptNumber":1}'), "missing_id");
		assert.equal(code('{"id":"j","attemptNumber":1}'), "missing_type");
		assert.equal(code('{"id":"j","type":"t"}'), "invalid_attempt_number");
		assert.equal(code('{"id":"j","type":"t","attemptNumber":"1"}'), "invalid_attempt_number");
		assert.equal(code('{"id":"j","type":"t","attemptNumber":0}'), "invalid_attempt_number");
		assert.equal(code('{"id":"j","type":"t","attemptNumber":1.5}'), "invalid_attempt_number");
		assert.equal(code('{"id":"j","type":"t","attemptNumber":1,"source":7}'), "invalid_member");
		for (const cd of [
			'{"key":"a","value":"b"}',
			'"x"',
			'["a"]',
			"[null]",
			'[["a","b"]]',
			'[{"key":"a"}]',
			'[{"key":"a","value":1}]',
			'[{"key":null,"value":"b"}]',
		]) {
			assert.equal(code('{"id":"j","type":"t","attemptNumber":1,"contextData":' + cd + "}"), "invalid_member", cd);
		}
		assert.equal(code(new TextEncoder().encode("{")), "invalid_json");
	});
	test("exported from the package root", () => {
		assert.equal(root.parseDelivery, parseDelivery);
		assert.equal(root.contextValue, contextValue);
		assert.equal(root.DeliveryParseError, DeliveryParseError);
	});
});
