import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { CreateDispatchJobDto } from "../src/outbox/create-dispatch-job-dto.js";
import type { DispatchMode } from "../src/outbox/create-dispatch-job-dto.js";
import { OutboxManager } from "../src/outbox/outbox-manager.js";
import type { OutboxDriver, OutboxMessage } from "../src/outbox/types.js";

// The shared outbox vector (read in place, as event-dedup.test.ts does). Its DISPATCH_JOB rows
// are compared on payloadText, the same rule the EVENT rows use there.
const vectorPath = fileURLToPath(
	new URL("../../../pkg/fcsdk/outbox/testdata/conformance/outbox.json", import.meta.url),
);

type JobInput = Record<string, unknown> & { code: string; targetUrl: string };
interface Row {
	id: string;
	type: string;
	message_group: string | null;
	client_id: string;
	payloadText: string;
}
const vector = JSON.parse(readFileSync(vectorPath, "utf8")) as {
	cases: Array<{
		name: string;
		context: { client?: string; correlation?: string };
		dispatchJobs: JobInput[];
		rows: Row[];
	}>;
	invalidDispatchJobs: Array<JobInput & { error: string }>;
};

/** A dispatch job from a vector input, through CreateDispatchJobDto.of. */
function dispatchJob(input: JobInput): CreateDispatchJobDto {
	let job = CreateDispatchJobDto.of(input.code, input.targetUrl);
	for (const [k, v] of Object.entries(input)) {
		switch (k) {
			case "id": job = job.withId(v as string); break;
			case "kind": job = job.withKind(v as "EVENT" | "TASK"); break;
			case "source": job = job.withSource(v as string); break;
			case "subject": job = job.withSubject(v as string); break;
			case "externalId": job = job.withExternalId(v as string); break;
			case "eventId": job = job.withEventId(v as string); break;
			case "platformClientId": job = job.withPlatformClientId(v as string); break;
			case "subscriptionId": job = job.withSubscriptionId(v as string); break;
			case "serviceAccountId": job = job.withServiceAccountId(v as string); break;
			case "dispatchPoolId": job = job.withDispatchPoolId(v as string); break;
			case "messageGroup": job = job.withMessageGroup(v as string); break;
			case "mode": job = job.withMode(v as DispatchMode); break;
			case "queue": job = job.withQueue(v as string); break;
			case "descriptor": job = job.withDescriptor(v as string); break;
			case "connectionId": job = job.withConnectionId(v as string); break;
			case "idempotencyKey": job = job.withIdempotencyKey(v as string); break;
			case "dataOnly": job = job.withDataOnly(v as boolean); break;
			case "sequence": job = job.withSequence(v as number); break;
			case "timeoutSeconds": job = job.withTimeoutSeconds(v as number); break;
			case "maxRetries": job = job.withMaxRetries(v as number); break;
			case "payloadText": job = job.withPayload(v as string, input.contentType as string); break;
			case "jsonPayload": job = job.withJsonPayload(v); break;
			case "metadata":
				for (const [key, value] of v as Array<[string, string]>) job = job.withMetadata(key, value);
				break;
			case "code": case "targetUrl": case "contentType": case "error": break;
			default: assert.fail(`unknown dispatch-job vector member ${k}`);
		}
	}
	return job;
}

class RecordingDriver implements OutboxDriver {
	rows: OutboxMessage[] = [];
	async insert(m: OutboxMessage): Promise<void> {
		this.rows.push(m);
	}
	async insertBatch(ms: OutboxMessage[]): Promise<void> {
		this.rows.push(...ms);
	}
	// biome-ignore lint/suspicious/noExplicitAny: the other driver methods are not used here
	[k: string]: any;
}

describe("outbox.json DISPATCH_JOB rows", () => {
	const withJobs = vector.cases.filter((c) => c.dispatchJobs.length > 0);
	test("the vector has dispatch-job cases", () => {
		assert.ok(withJobs.length >= 2);
		assert.ok(withJobs.flatMap((c) => c.dispatchJobs).length >= 4);
	});

	for (const c of withJobs) {
		test(c.name, async () => {
			const want = c.rows.filter((r) => r.type === "DISPATCH_JOB");
			assert.equal(want.length, c.dispatchJobs.length);

			// Written one by one, as the framework does.
			const driver = new RecordingDriver();
			const outbox = new OutboxManager(driver, c.context.client ?? "", {
				clientCode: c.context.client,
			});
			for (const j of c.dispatchJobs) {
				let job = dispatchJob(j);
				if (c.context.correlation) job = job.withCorrelationId(c.context.correlation);
				await outbox.createDispatchJob(job);
			}
			assert.equal(driver.rows.length, want.length);
			driver.rows.forEach((row, i) => {
				const at = `${c.name} row ${i}`;
				assert.equal(row.id, want[i]!.id, `${at}: id`);
				assert.equal(row.type, "DISPATCH_JOB", `${at}: type`);
				assert.equal(row.message_group ?? null, want[i]!.message_group, `${at}: message_group`);
				assert.equal(row.client_id, want[i]!.client_id, `${at}: client_id`);
				assert.equal(row.payload, want[i]!.payloadText, `${at}: payload text`);
			});

			// The same jobs in one batch write the same rows.
			const batch = new RecordingDriver();
			await new OutboxManager(batch, c.context.client ?? "", {
				clientCode: c.context.client,
			}).createDispatchJobs(
				c.dispatchJobs.map((j) => {
					const job = dispatchJob(j);
					return c.context.correlation ? job.withCorrelationId(c.context.correlation) : job;
				}),
			);
			assert.deepEqual(
				batch.rows.map((r) => r.payload),
				want.map((r) => r.payloadText),
			);
		});
	}
});

describe("outbox.json invalidDispatchJobs", () => {
	test("the vector has refusals", () => {
		assert.ok(vector.invalidDispatchJobs.length >= 14);
	});
	for (const [i, input] of vector.invalidDispatchJobs.entries()) {
		test(`${i}: ${input.error}`, async () => {
			const job = dispatchJob(input);
			assert.throws(() => job.validate(), { message: input.error });
			const driver = new RecordingDriver();
			await assert.rejects(new OutboxManager(driver, "acme").createDispatchJob(job), {
				message: input.error,
			});
			await assert.rejects(new OutboxManager(driver, "acme").createDispatchJobs([job]));
			assert.equal(driver.rows.length, 0, "a refused job left a row");
		});
	}
});

describe("CreateDispatchJobDto.create keeps its original behaviour", () => {
	const base = () =>
		CreateDispatchJobDto.create("svc", "app:sub:agg:act", "https://x.example.com/h", '{"a":1}', "pool-1");

	test("the bytes written are the original ones (dataOnly true, timeoutSeconds 30, maxRetries 5)", () => {
		assert.equal(
			JSON.stringify(base().toPayload()),
			'{"source":"svc","code":"app:sub:agg:act","targetUrl":"https://x.example.com/h","payload":"{\\"a\\":1}","payloadContentType":"application/json","dispatchPoolId":"pool-1","dataOnly":true,"timeoutSeconds":30,"maxRetries":5}',
		);
		const full = base()
			.withSubject("s")
			.withCorrelationId("c")
			.withEventId("e")
			.withMetadata("k", "v")
			.withMessageGroup("g")
			.withMode("BLOCK_ON_ERROR")
			.withSequence(3)
			.withTimeoutSeconds(60)
			.withMaxRetries(2)
			.withIdempotencyKey("idem")
			.withExternalId("x")
			.withConnectionId("con_1")
			.withQueue("high_priority");
		assert.equal(
			JSON.stringify(full.toPayload()),
			'{"source":"svc","code":"app:sub:agg:act","targetUrl":"https://x.example.com/h","payload":"{\\"a\\":1}","payloadContentType":"application/json","dispatchPoolId":"pool-1","subject":"s","correlationId":"c","eventId":"e","metadata":[{"key":"k","value":"v"}],"dataOnly":true,"messageGroup":"g","mode":"BLOCK_ON_ERROR","sequence":3,"timeoutSeconds":60,"maxRetries":2,"idempotencyKey":"idem","externalId":"x","connectionId":"con_1","queue":"high_priority"}',
		);
	});

	test("the field defaults", () => {
		const j = base();
		assert.equal(j.dataOnly, true);
		assert.equal(j.timeoutSeconds, 30);
		assert.equal(j.maxRetries, 5);
		assert.equal(j.kind, null);
	});

	test("not validated beyond the qualified code, no id written, no default clientCode", async () => {
		// A target URL the vector would refuse is still written by create (as before).
		const odd = CreateDispatchJobDto.create("svc", "app:sub:agg:act", "not a url", "{}", "p");
		const driver = new RecordingDriver();
		const outbox = new OutboxManager(driver, "cli_1", { clientCode: "acme" });
		const id = await outbox.createDispatchJob(odd);
		const written = JSON.parse(driver.rows[0]!.payload);
		assert.equal(written.id, undefined);
		assert.equal(written.clientCode, undefined);
		assert.equal(driver.rows[0]!.id, id);
		assert.throws(() =>
			CreateDispatchJobDto.create("svc", "bare", "https://x", "{}", "p"),
		);
	});

	test("the new members are opt-in on a create job", () => {
		const p = base()
			.withId("0DJ0000000010")
			.withKind("TASK")
			.withClientCode(" acme ")
			.withSubscriptionId("sub_1")
			.withServiceAccountId("sa_1")
			.withDescriptor("d")
			.toPayload();
		assert.equal(p.id, "0DJ0000000010");
		assert.equal(p.kind, "TASK");
		assert.equal(p.clientCode, "acme");
		assert.equal(p.subscriptionId, "sub_1");
		assert.equal(p.serviceAccountId, "sa_1");
		assert.equal(p.descriptor, "d");
	});
});

describe("CreateDispatchJobDto.of", () => {
	test("defaults: TASK, source = application segment, {} json, dataOnly false, nothing else", () => {
		const j = CreateDispatchJobDto.of("shop:billing:run", "https://a.example.com");
		assert.equal(j.kind, "TASK");
		assert.equal(j.source, "shop");
		assert.equal(j.payload, "{}");
		assert.equal(j.payloadContentType, "application/json");
		assert.equal(j.dataOnly, false);
		assert.equal(j.timeoutSeconds, null);
		assert.equal(j.maxRetries, null);
		assert.equal(j.mode, null);
		assert.equal(j.sequence, null);
	});

	test("a chosen id wins over the row id, and the manager returns it", async () => {
		const driver = new RecordingDriver();
		const outbox = new OutboxManager(driver, "cli_1");
		const id = await outbox.createDispatchJob(
			CreateDispatchJobDto.of("shop:x", "https://a.example.com").withId("0DJ0000000011"),
		);
		assert.equal(id, "0DJ0000000011");
		assert.equal(driver.rows[0]!.id, "0DJ0000000011");
		assert.equal(JSON.parse(driver.rows[0]!.payload).id, "0DJ0000000011");
		const generated = await outbox.createDispatchJob(CreateDispatchJobDto.of("shop:x", "https://a.example.com"));
		assert.equal(JSON.parse(driver.rows[1]!.payload).id, generated);
	});

	test("an own client wins over the manager's clientCode; _platform leaves it out", async () => {
		const mk = async (cc: string, job: CreateDispatchJobDto) => {
			const d = new RecordingDriver();
			await new OutboxManager(d, "cli_1", { clientCode: cc }).createDispatchJob(job);
			return JSON.parse(d.rows[0]!.payload);
		};
		const of = () => CreateDispatchJobDto.of("shop:x", "https://a.example.com");
		assert.equal((await mk("acme", of())).clientCode, "acme");
		assert.equal((await mk("acme", of().withClientCode("other"))).clientCode, "other");
		assert.equal((await mk("acme", of().withPlatformClientId("0CLIENT"))).clientCode, undefined);
		assert.equal((await mk("_platform", of())).clientCode, undefined);
	});

	test("platformClientId and clientCode together are refused", () => {
		assert.throws(
			() => CreateDispatchJobDto.of("shop:x", "https://a.example.com").withPlatformClientId("a").withClientCode("b").validate(),
			/not both/,
		);
	});
});
