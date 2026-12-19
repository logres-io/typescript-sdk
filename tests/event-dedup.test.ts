import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { CreateAuditLogDto } from "../src/outbox/create-audit-log-dto.js";
import { CreateEventDto } from "../src/outbox/create-event-dto.js";
import { PLATFORM_CLIENT_CODE } from "../src/outbox/create-push-dto.js";
import { OutboxManager } from "../src/outbox/outbox-manager.js";
import type { OutboxDriver, OutboxMessage } from "../src/outbox/types.js";
import { Effect } from "effect";
import { OutboxUnitOfWork as EffectOutboxUnitOfWork, UnitOfWork } from "../src/effect/usecase/index.js";
import { BaseDomainEvent, DomainEvent } from "../src/usecase/domain-event.js";
import type { DomainEvent as DomainEventType } from "../src/usecase/domain-event.js";
import { ExecutionContext } from "../src/usecase/execution-context.js";
import { OutboxUnitOfWork } from "../src/usecase/outbox-unit-of-work.js";
import { Result } from "../src/usecase/result.js";

// The Go SDK's copy of the shared outbox vector (the TypeScript SDK reads it in place). That copy
// is authoritative for the SDKs: its EVENT rows carry no deduplicationId (the outbox processor
// sends the row id as the event's id, so a resend is the same event without one), so it differs
// from the framework's conformance/outbox/outbox.json, which still carries one.
const vectorPath = fileURLToPath(
	new URL("../../../pkg/fcsdk/outbox/testdata/conformance/outbox.json", import.meta.url),
);

interface Ev {
	eventId: string;
	type: string;
	subjectId: string;
	messageGroup?: string;
	fields: Record<string, unknown>;
}
interface Ctx {
	client?: string;
	principal?: string;
	correlation?: string;
	causation?: string;
	execution?: string;
}
const vector = JSON.parse(readFileSync(vectorPath, "utf8")) as {
	cases: Array<{
		name: string;
		context: Ctx;
		events: Ev[];
		rows: Array<{ type: string; payloadText: string }>;
	}>;
};

function build(ev: Ev, ctx: Ctx): CreateEventDto {
	const seg = ev.type.split(":");
	const data: Record<string, unknown> = {};
	for (const [k, v] of Object.entries(ev.fields)) if (v !== null) data[k] = v;
	let dto = CreateEventDto.create(ev.type, data)
		.withSource(`${seg[0]}:${seg[1]}`)
		.withSubject(`${seg[1]}.${seg[2]}.${ev.subjectId}`)
		.withMessageGroup(ev.messageGroup ?? `${seg[1]}:${seg[2]}:${ev.subjectId}`);
	if (ctx.correlation) dto = dto.withCorrelationId(ctx.correlation);
	if (ctx.causation) dto = dto.withCausationId(ctx.causation);
	if (ctx.client) dto = dto.withClientCode(ctx.client);
	const cd: Array<{ key: string; value: string }> = [];
	if (ctx.principal) cd.push({ key: "principalId", value: ctx.principal });
	if (ctx.execution) cd.push({ key: "executionId", value: ctx.execution });
	return cd.length ? dto.withContextData(cd) : dto;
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

describe("outbox.json EVENT rows", () => {
	for (const c of vector.cases) {
		test(c.name, () => {
			const want = c.rows.filter((r) => r.type === "EVENT");
			assert.equal(want.length, c.events.length);
			c.events.forEach((ev, i) => {
				// The row id the vector pins is the event id; it does not become a dedup id.
				const got = JSON.stringify(build(ev, c.context).toPayload(ev.eventId));
				assert.equal(got, want[i]!.payloadText);
				// An empty deduplication id means none.
				const blank = build(ev, c.context).withDeduplicationId("");
				assert.equal(JSON.stringify(blank.toPayload("another-row")), want[i]!.payloadText);
			});
		});
	}
});

describe("deduplicationId", () => {
	test("none is written by default", async () => {
		const driver = new RecordingDriver();
		const outbox = new OutboxManager(driver, "cli_1");
		const id = await outbox.createEvent(CreateEventDto.create("shop:sales:order:placed", { a: 1 }));
		const [id2, id3] = await outbox.createEvents([
			CreateEventDto.create("shop:sales:order:placed", { a: 1 }),
			CreateEventDto.create("shop:sales:order:placed", { a: 1 }),
		]);
		const ids = [id, id2!, id3!];
		driver.rows.forEach((row, i) => {
			assert.equal(row.id, ids[i]);
			assert.equal("deduplicationId" in JSON.parse(row.payload), false, row.payload);
		});
		assert.equal(new Set(ids).size, 3, "two identical events are two rows, not one");
		assert.equal(CreateEventDto.create("shop:sales:order:placed", {}).toPayload().deduplicationId, undefined);
	});

	test("an explicit value is written as given; empty and blank mean none", async () => {
		const driver = new RecordingDriver();
		const outbox = new OutboxManager(driver, "cli_1");
		const base = CreateEventDto.create("shop:sales:order:shipped", {});
		await outbox.createEvent(base.withDeduplicationId("order-shipped:o1"));
		await outbox.createEvent(base.withDeduplicationId(""));
		await outbox.createEvent(base.withDeduplicationId("  "));
		assert.equal(JSON.parse(driver.rows[0]!.payload).deduplicationId, "order-shipped:o1");
		assert.equal("deduplicationId" in JSON.parse(driver.rows[1]!.payload), false);
		assert.equal("deduplicationId" in JSON.parse(driver.rows[2]!.payload), false);
	});
});

describe("clientCode", () => {
	// Write-path contract section 7: the platform's own context names no client.
	test("_platform is left out of an event and an audit log; any other code is kept", () => {
		const ev = CreateEventDto.create("shop:sales:order:placed", {});
		assert.equal(ev.withClientCode(PLATFORM_CLIENT_CODE).toPayload("r1").clientCode, undefined);
		assert.equal(ev.withClientCode("acme").toPayload("r1").clientCode, "acme");
		const audit = CreateAuditLogDto.create("Order", "o1", "place");
		assert.equal(audit.withClientCode(PLATFORM_CLIENT_CODE).toPayload().clientCode, undefined);
		assert.equal(audit.withClientCode("acme").toPayload().clientCode, "acme");
	});
});

// ─── The domain event's own deduplicationId, through both units of work ─────

class OrderShipped extends BaseDomainEvent<{ orderId: string }> {
	constructor(data: { orderId: string }) {
		super(
			{
				eventType: "shop:orders:order:shipped",
				specVersion: "1.0",
				source: "shop:orders",
				subject: DomainEvent.subject("orders", "order", data.orderId),
				messageGroup: DomainEvent.messageGroup("orders", "order", data.orderId),
			},
			ExecutionContext.create("prn_test"),
			data,
		);
	}
}

class OrderShippedOnce extends OrderShipped {
	readonly deduplicationId: string;

	constructor(data: { orderId: string }, deduplicationId: string) {
		super(data);
		this.deduplicationId = deduplicationId;
	}
}

class OrderShippedViaGetter extends OrderShipped {
	get deduplicationId(): string {
		return `order-shipped:${this.getData().orderId}`;
	}
}

const hookCases: Array<{ name: string; event: () => DomainEventType; want: string | undefined }> = [
	{ name: "a value is written as given", event: () => new OrderShippedOnce({ orderId: "o1" }, "order-shipped:o1"), want: "order-shipped:o1" },
	{ name: "a getter works too", event: () => new OrderShippedViaGetter({ orderId: "o2" }), want: "order-shipped:o2" },
	{ name: "empty means none", event: () => new OrderShippedOnce({ orderId: "o3" }, ""), want: undefined },
	{ name: "blank means none", event: () => new OrderShippedOnce({ orderId: "o4" }, "   "), want: undefined },
	{ name: "an event without one writes none", event: () => new OrderShipped({ orderId: "o5" }), want: undefined },
];

const writtenDedup = (driver: RecordingDriver): string | undefined => {
	assert.equal(driver.rows.length, 1);
	return JSON.parse(driver.rows[0]!.payload).deduplicationId;
};

describe("domain event deduplicationId — OutboxUnitOfWork", () => {
	for (const c of hookCases) {
		test(c.name, async () => {
			const driver = new RecordingDriver();
			const result = await OutboxUnitOfWork.fromDriver(driver, "cli_1").emitEvent(c.event(), {});
			assert.ok(Result.isSuccess(result));
			assert.equal(writtenDedup(driver), c.want);
		});
	}
});

describe("domain event deduplicationId — Effect OutboxUnitOfWork", () => {
	for (const c of hookCases) {
		test(c.name, async () => {
			const driver = new RecordingDriver();
			await Effect.runPromise(
				Effect.gen(function* () {
					const uow = yield* UnitOfWork;
					return yield* uow.emitEvent(c.event(), {});
				}).pipe(Effect.provide(EffectOutboxUnitOfWork.layerFromDriver(driver, "cli_1"))),
			);
			assert.equal(writtenDedup(driver), c.want);
		});
	}
});
