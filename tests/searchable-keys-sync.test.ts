import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { FlowCatalystClient } from "../src/index.js";
import { defineApplication } from "../src/sync/definitions.js";
import type { SyncOptions } from "../src/sync/definition-synchronizer.js";

type Req = { method?: string; url?: string; body: Record<string, unknown> };

async function withServer(
	respond: (url: string) => { status: number; body: unknown },
	run: (client: FlowCatalystClient, requests: Req[]) => Promise<void>,
): Promise<void> {
	const requests: Req[] = [];
	const server: Server = createServer((req, res) => {
		let raw = "";
		req.on("data", (c) => (raw += c));
		req.on("end", () => {
			requests.push({
				method: req.method,
				url: req.url,
				body: raw ? JSON.parse(raw) : {},
			});
			const { status, body } = respond(req.url ?? "");
			res.writeHead(status, { "content-type": "application/json" });
			res.end(JSON.stringify(body));
		});
	});
	await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
	const port = (server.address() as AddressInfo).port;
	try {
		const client = new FlowCatalystClient({
			baseUrl: `http://127.0.0.1:${port}`,
			accessToken: "test-token",
		});
		await run(client, requests);
	} finally {
		await new Promise<void>((r) => server.close(() => r()));
	}
}

const ok = (url: string) =>
	url.includes("/searchable-keys/")
		? {
				status: 200,
				body: {
					applicationCode: "acme",
					created: 1,
					updated: 0,
					deleted: 0,
					unchanged: 1,
					syncedCodes: ["order", "shipment"],
				},
			}
		: {
				status: 200,
				body: {
					applicationCode: "acme",
					created: 1,
					updated: 0,
					deleted: 0,
					syncedCodes: ["acme:a:b:c"],
				},
			};

const eventType = { code: "acme:a:b:c", name: "C" };
const keysPath = "/api/applications/acme/searchable-keys/sync";

test("searchable keys: one POST with exactly the keys and removeUnlisted, counts in the result", async () => {
	await withServer(ok, async (client, requests) => {
		const set = defineApplication("acme")
			.withSearchableKeys(["order", "shipment"])
			.build();
		const result = await client
			.definitions()
			.sync(set, { removeUnlisted: true });
		assert.ok(result.isOk(), JSON.stringify(result));
		assert.equal(requests.length, 1);
		assert.equal(requests[0].method, "POST");
		assert.equal(requests[0].url, `${keysPath}?removeUnlisted=true`);
		assert.deepEqual(requests[0].body, { keys: ["order", "shipment"] });
		const r = result._unsafeUnwrap().searchableKeys;
		assert.ok("created" in r);
		if ("created" in r) {
			assert.equal(r.created, 1);
			assert.equal(r.unchanged, 1);
			assert.deepEqual(r.syncedCodes, ["order", "shipment"]);
		}
	});
});

test("searchable keys: removeUnlisted defaults to false", async () => {
	await withServer(ok, async (client, requests) => {
		const set = defineApplication("acme").withSearchableKeys(["order"]).build();
		await client.definitions().sync(set);
		assert.equal(requests[0].url, `${keysPath}?removeUnlisted=false`);
	});
});

test("searchable keys: no keys or category off makes no request", async () => {
	await withServer(ok, async (client, requests) => {
		const empty = defineApplication("acme").withSearchableKeys([]).build();
		const none = defineApplication("acme").build();
		const off = defineApplication("acme").withSearchableKeys(["order"]).build();
		const a = await client.definitions().sync(empty);
		const b = await client.definitions().sync(none);
		const opts: SyncOptions = { skipSearchableKeys: true };
		const c = await client.definitions().sync(off, opts);
		for (const r of [a, b, c]) {
			assert.ok(r.isOk());
			assert.deepEqual(r._unsafeUnwrap().searchableKeys, { skipped: true });
		}
		assert.equal(requests.length, 0);
	});
});

test("searchable keys: duplicates are sent once", async () => {
	await withServer(ok, async (client, requests) => {
		const set = defineApplication("acme")
			.withSearchableKeys(["order", "order"])
			.withSearchableKeys(["shipment", "order"])
			.build();
		await client.definitions().sync(set);
		assert.deepEqual(requests[0].body, { keys: ["order", "shipment"] });
	});
});

for (const status of [400, 500]) {
	test(`searchable keys: a ${status} fails like an event-types failure`, async () => {
		const failing = (url: string) =>
			url.includes("/searchable-keys/")
				? { status, body: { error: "boom" } }
				: ok(url);
		const failingEvents = (url: string) =>
			url.includes("/event-types/")
				? { status, body: { error: "boom" } }
				: ok(url);
		let keysErr: unknown;
		let eventsErr: unknown;
		await withServer(failing, async (client) => {
			const set = defineApplication("acme").withSearchableKeys(["order"]).build();
			const r = await client.definitions().sync(set);
			assert.ok(r.isErr());
			keysErr = r._unsafeUnwrapErr();
		});
		await withServer(failingEvents, async (client) => {
			const set = defineApplication("acme").withEventTypes([eventType]).build();
			const r = await client.definitions().sync(set);
			assert.ok(r.isErr());
			eventsErr = r._unsafeUnwrapErr();
		});
		assert.equal(
			(keysErr as object).constructor,
			(eventsErr as object).constructor,
		);
		assert.equal((keysErr as { status?: number }).status, status);
		assert.equal((eventsErr as { status?: number }).status, status);
	});
}

test("searchable keys: a failure stops later categories, like event types", async () => {
	const failing = (url: string) =>
		url.includes("/searchable-keys/")
			? { status: 500, body: { error: "boom" } }
			: ok(url);
	await withServer(failing, async (client, requests) => {
		const set = defineApplication("acme")
			.withSearchableKeys(["order"])
			.withDispatchPools([{ code: "p", name: "P" }])
			.build();
		const r = await client.definitions().sync(set);
		assert.ok(r.isErr());
		assert.equal(requests.length, 1);
	});
});

test("searchable keys: runs after event types", async () => {
	await withServer(ok, async (client, requests) => {
		const set = defineApplication("acme")
			.withSearchableKeys(["order"])
			.withEventTypes([eventType])
			.build();
		await client.definitions().sync(set);
		assert.deepEqual(
			requests.map((r) => r.url?.split("?")[0]),
			["/api/applications/acme/event-types/sync", keysPath],
		);
	});
});

test("searchableKeys() resource calls the generated operation", async () => {
	await withServer(ok, async (client, requests) => {
		const r = await client.searchableKeys().sync("acme", ["order"], true);
		assert.ok(r.isOk());
		assert.equal(requests[0].url, `${keysPath}?removeUnlisted=true`);
		assert.deepEqual(requests[0].body, { keys: ["order"] });
	});
});
