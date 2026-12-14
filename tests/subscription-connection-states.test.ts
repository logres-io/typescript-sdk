import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { FlowCatalystClient } from "../src/index.js";

// Subscriptions and connections each have two pairs of state routes: pause
// (hold: jobs are made and wait) with resume/activate, and disable (off: no
// jobs are made) with enable. Every one is a bodiless POST on the record.

interface Seen {
	method?: string;
	url?: string;
}

async function withServer(
	status: number,
	body: unknown,
	fn: (client: FlowCatalystClient, seen: Seen) => Promise<void>,
) {
	const seen: Seen = {};
	const server: Server = createServer((req, res) => {
		seen.method = req.method;
		seen.url = req.url;
		req.resume();
		req.on("end", () => {
			if (status === 204) {
				res.writeHead(204);
				res.end();
				return;
			}
			res.writeHead(status, { "content-type": "application/json" });
			res.end(JSON.stringify(body));
		});
	});
	await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
	const port = (server.address() as AddressInfo).port;
	try {
		await fn(
			new FlowCatalystClient({
				baseUrl: `http://127.0.0.1:${port}`,
				accessToken: "test-token",
				retryAttempts: 0,
			}),
			seen,
		);
	} finally {
		await new Promise<void>((r) => server.close(() => r()));
	}
}

test("subscription pause, resume, disable and enable POST their routes", async () => {
	await withServer(204, undefined, async (client, seen) => {
		const r = client.subscriptions();
		const cases: Array<[() => Promise<{ isOk(): boolean }>, string]> = [
			[async () => r.pause("sub_1"), "/api/subscriptions/sub_1/pause"],
			[async () => r.resume("sub_1"), "/api/subscriptions/sub_1/resume"],
			[async () => r.disable("sub_1"), "/api/subscriptions/sub_1/disable"],
			[async () => r.enable("sub_1"), "/api/subscriptions/sub_1/enable"],
		];
		for (const [call, url] of cases) {
			const res = await call();
			assert.ok(res.isOk(), url);
			assert.equal(seen.method, "POST");
			assert.equal(seen.url, url);
		}
	});
});

test("connection pause, activate, disable and enable POST their routes and return the connection", async () => {
	const cases: Array<["pause" | "activate" | "disable" | "enable", string]> = [
		["pause", "PAUSED"],
		["activate", "ACTIVE"],
		["disable", "DISABLED"],
		["enable", "ACTIVE"],
	];
	for (const [action, status] of cases) {
		await withServer(200, { id: "con_1", code: "c", name: "n", status }, async (client, seen) => {
			const res = await client.connections()[action]("con_1");
			assert.ok(res.isOk(), action);
			assert.equal(res._unsafeUnwrap().status, status);
			assert.equal(seen.method, "POST");
			assert.equal(seen.url, `/api/connections/con_1/${action}`);
		});
	}
});

test("a connection update may set DISABLED", async () => {
	await withServer(200, { id: "con_1", status: "DISABLED" }, async (client) => {
		const res = await client.connections().update("con_1", { status: "DISABLED" });
		assert.ok(res.isOk());
	});
});
