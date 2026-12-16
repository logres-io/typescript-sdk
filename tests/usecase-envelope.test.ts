import { test } from "node:test";
import assert from "node:assert/strict";

import { usecase } from "../src/index.js";
import type { OutboxDriver, OutboxMessage } from "../src/outbox/index.js";

// ─── In-memory harness ───────────────────────────────────────────────────────
//
// A transaction is a buffer of deferred commit closures; insert/persist queue
// onto it; withTransaction flushes them on success and discards them on throw —
// modelling all-or-nothing atomicity without a real database.

type Tx = { ops: Array<() => void> };

class MemoryDriver implements OutboxDriver {
	committed: OutboxMessage[] = [];
	failEventInsert = false;

	async insert(message: OutboxMessage, tx?: unknown): Promise<void> {
		if (this.failEventInsert && message.type === "EVENT") {
			throw new Error("simulated outbox insert failure");
		}
		if (tx) (tx as Tx).ops.push(() => this.committed.push(message));
		else this.committed.push(message);
	}

	async insertBatch(messages: OutboxMessage[], tx?: unknown): Promise<void> {
		for (const m of messages) await this.insert(m, tx);
	}

	async withTransaction<T>(callback: (tx: unknown) => Promise<T>): Promise<T> {
		const tx: Tx = { ops: [] };
		const result = await callback(tx); // throw => ops discarded (rollback)
		for (const op of tx.ops) op(); // commit
		return result;
	}
}

interface Order extends usecase.Aggregate {
	readonly id: string;
	readonly totalCents: number;
}

class MemoryOrderRepo implements usecase.Repo<Order> {
	saved: Order[] = [];
	async persist(order: Order, tx: unknown): Promise<void> {
		(tx as Tx).ops.push(() => this.saved.push(order));
	}
	async delete(order: Order, tx: unknown): Promise<void> {
		(tx as Tx).ops.push(() => {
			this.saved = this.saved.filter((o) => o.id !== order.id);
		});
	}
}

class OrderPlaced extends usecase.BaseDomainEvent<{ orderId: string; totalCents: number }> {
	constructor(ctx: usecase.ExecutionContext, data: { orderId: string; totalCents: number }) {
		super(
			{
				eventType: "shop:orders:order:placed",
				specVersion: "1.0",
				source: "shop:orders",
				subject: usecase.DomainEvent.subject("orders", "order", data.orderId),
				messageGroup: usecase.DomainEvent.messageGroup("orders", "order", data.orderId),
			},
			ctx,
			data,
		);
	}
}

interface PlaceOrderCommand extends usecase.Command {
	totalCents: number;
}

// Records phase invocation order so the short-circuit tests can prove that a
// failing phase stops the ones after it.
function placeOrder(repo: MemoryOrderRepo, calls: string[]): usecase.Operation<PlaceOrderCommand, OrderPlaced> {
	return {
		name: "PlaceOrder",
		validate(cmd) {
			calls.push("validate");
			return cmd.totalCents > 0
				? null
				: usecase.UseCaseError.validation("TOTAL_INVALID", "totalCents must be positive");
		},
		authorize(_cmd, ctx) {
			calls.push("authorize");
			return ctx.principalId
				? null
				: usecase.UseCaseError.authorization("NO_PRINCIPAL", "no acting principal");
		},
		async execute(cmd, ctx) {
			calls.push("execute");
			const order: Order = { id: "ord_envelope_1", totalCents: cmd.totalCents };
			const event = new OrderPlaced(ctx, { orderId: order.id, totalCents: order.totalCents });
			return usecase.Plan.save(order, repo, event);
		},
	};
}

const ctx = () => usecase.ExecutionContext.create("prn_test");

// ─── Tests ───────────────────────────────────────────────────────────────────

test("run: happy path persists the aggregate AND writes one EVENT row, atomically", async () => {
	const driver = new MemoryDriver();
	const repo = new MemoryOrderRepo();
	const calls: string[] = [];
	const uow = usecase.OutboxUnitOfWork.fromDriver(driver, "cli_test");

	const result = await usecase.run(uow, placeOrder(repo, calls), { totalCents: 1500 }, ctx());

	assert.ok(usecase.Result.isSuccess(result), "expected success");
	assert.deepEqual(calls, ["validate", "authorize", "execute"], "phases run in order");
	assert.equal(repo.saved.length, 1, "aggregate persisted");
	assert.equal(repo.saved[0]?.id, "ord_envelope_1");
	assert.equal(driver.committed.length, 1, "exactly one outbox row");
	assert.equal(driver.committed[0]?.type, "EVENT");
	assert.equal(driver.committed[0]?.status, 0, "PENDING");
	const payload = JSON.parse(driver.committed[0]!.payload);
	assert.equal(payload.type, "shop:orders:order:placed");
});

test("run: outbox payload is byte-identical to the legacy commit() path (wire parity)", async () => {
	const c = ctx();
	const order: Order = { id: "ord_parity_1", totalCents: 999 };
	const event = new OrderPlaced(c, { orderId: order.id, totalCents: order.totalCents });
	const command = { totalCents: 999 };

	// Same event instance through both paths → payloads must match exactly.
	const viaEnvelope = new MemoryDriver();
	const repo = new MemoryOrderRepo();
	await usecase.run(
		usecase.OutboxUnitOfWork.fromDriver(viaEnvelope, "cli_test"),
		{
			authorize: usecase.publicAuthorize,
			async execute() {
				return usecase.Plan.save(order, repo, event);
			},
		} satisfies usecase.Operation<PlaceOrderCommand, OrderPlaced>,
		command,
		c,
	);

	const viaLegacy = new MemoryDriver();
	await usecase.OutboxUnitOfWork.fromDriver(viaLegacy, "cli_test").commit(event, command);

	assert.equal(viaEnvelope.committed.length, 1);
	assert.equal(viaLegacy.committed.length, 1);
	assert.deepEqual(
		JSON.parse(viaEnvelope.committed[0]!.payload),
		JSON.parse(viaLegacy.committed[0]!.payload),
		"the envelope must not change the outbox event payload",
	);
});

test("run: validation failure short-circuits before authorize/execute and writes nothing", async () => {
	const driver = new MemoryDriver();
	const repo = new MemoryOrderRepo();
	const calls: string[] = [];

	const result = await usecase.run(
		usecase.OutboxUnitOfWork.fromDriver(driver, "cli_test"),
		placeOrder(repo, calls),
		{ totalCents: 0 },
		ctx(),
	);

	assert.ok(usecase.Result.isFailure(result));
	assert.equal(usecase.Result.isFailure(result) && result.error.code, "TOTAL_INVALID");
	assert.deepEqual(calls, ["validate"], "authorize/execute must not run");
	assert.equal(driver.committed.length, 0);
	assert.equal(repo.saved.length, 0);
});

test("run: authorization failure short-circuits before execute and writes nothing", async () => {
	const driver = new MemoryDriver();
	const repo = new MemoryOrderRepo();
	const calls: string[] = [];
	// principalId "" fails the authorize check.
	const noPrincipal = usecase.ExecutionContext.create("");

	const result = await usecase.run(
		usecase.OutboxUnitOfWork.fromDriver(driver, "cli_test"),
		placeOrder(repo, calls),
		{ totalCents: 1500 },
		noPrincipal,
	);

	assert.ok(usecase.Result.isFailure(result));
	assert.equal(usecase.Result.isFailure(result) && result.error.code, "NO_PRINCIPAL");
	assert.deepEqual(calls, ["validate", "authorize"], "execute must not run");
	assert.equal(driver.committed.length, 0);
});

test("run: execute returning a UseCaseError fails without touching the outbox", async () => {
	const driver = new MemoryDriver();

	const result = await usecase.run(
		usecase.OutboxUnitOfWork.fromDriver(driver, "cli_test"),
		{
			authorize: usecase.publicAuthorize,
			async execute() {
				return usecase.UseCaseError.notFound("ORDER_NOT_FOUND", "no such order");
			},
		} satisfies usecase.Operation<PlaceOrderCommand, OrderPlaced>,
		{ totalCents: 1 },
		ctx(),
	);

	assert.ok(usecase.Result.isFailure(result));
	assert.equal(usecase.Result.isFailure(result) && result.error.code, "ORDER_NOT_FOUND");
	assert.equal(driver.committed.length, 0);
});

test("run: Plan.emit writes the event with no aggregate persist", async () => {
	const driver = new MemoryDriver();

	const result = await usecase.run(
		usecase.OutboxUnitOfWork.fromDriver(driver, "cli_test"),
		{
			authorize: usecase.publicAuthorize,
			async execute(_cmd, c) {
				return usecase.Plan.emit(new OrderPlaced(c, { orderId: "ord_emit_1", totalCents: 1 }));
			},
		} satisfies usecase.Operation<PlaceOrderCommand, OrderPlaced>,
		{ totalCents: 1 },
		ctx(),
	);

	assert.ok(usecase.Result.isSuccess(result));
	assert.equal(driver.committed.length, 1);
	assert.equal(driver.committed[0]?.type, "EVENT");
});

test("run: a failed event write rolls back the aggregate persist (atomicity)", async () => {
	const driver = new MemoryDriver();
	driver.failEventInsert = true; // the event insert throws inside the tx
	const repo = new MemoryOrderRepo();

	const result = await usecase.run(
		usecase.OutboxUnitOfWork.fromDriver(driver, "cli_test"),
		placeOrder(repo, []),
		{ totalCents: 1500 },
		ctx(),
	);

	assert.ok(usecase.Result.isFailure(result), "the write must fail");
	assert.equal(driver.committed.length, 0, "no event row committed");
	assert.equal(repo.saved.length, 0, "the aggregate persist must roll back with the event");
});

test("run: outbox carries clientCode (event) + applicationCode/clientCode (audit) when configured", async () => {
	const driver = new MemoryDriver();
	const repo = new MemoryOrderRepo();
	const uow = usecase.OutboxUnitOfWork.fromDriver(driver, "cli_test", {
		auditEnabled: true,
		applicationCode: "shop",
		clientCode: "acme",
	});

	const result = await usecase.run(uow, placeOrder(repo, []), { totalCents: 100 }, ctx());
	assert.ok(usecase.Result.isSuccess(result), "expected success");

	const event = driver.committed.find((m) => m.type === "EVENT");
	const audit = driver.committed.find((m) => m.type === "AUDIT_LOG");
	assert.ok(event && audit, "wrote one event + one audit row");
	const ep = JSON.parse(event!.payload);
	const ap = JSON.parse(audit!.payload);
	assert.equal(ep.clientCode, "acme", "event carries clientCode");
	assert.equal(ap.applicationCode, "shop", "audit carries applicationCode");
	assert.equal(ap.clientCode, "acme", "audit carries clientCode");
});

test("run: linkage codes are omitted from the payload when not configured", async () => {
	const driver = new MemoryDriver();
	const repo = new MemoryOrderRepo();
	const uow = usecase.OutboxUnitOfWork.fromDriver(driver, "cli_test", { auditEnabled: true });

	await usecase.run(uow, placeOrder(repo, []), { totalCents: 100 }, ctx());

	const ep = JSON.parse(driver.committed.find((m) => m.type === "EVENT")!.payload);
	const ap = JSON.parse(driver.committed.find((m) => m.type === "AUDIT_LOG")!.payload);
	assert.equal(ep.clientCode, undefined);
	assert.equal(ap.applicationCode, undefined);
	assert.equal(ap.clientCode, undefined);
});

test("plan + Plan.merge: composes multiple operations in one atomic transaction", async () => {
	const driver = new MemoryDriver();
	const repo = new MemoryOrderRepo();
	const uow = usecase.OutboxUnitOfWork.fromDriver(driver, "cli_test");

	const createSub = (id: string, requireAdmin: boolean): usecase.Operation<PlaceOrderCommand, OrderPlaced> => ({
		name: `Create-${id}`,
		validate(cmd) {
			return cmd.totalCents > 0
				? null
				: usecase.UseCaseError.validation("TOTAL_INVALID", "positive");
		},
		authorize() {
			return requireAdmin
				? usecase.UseCaseError.authorization("ADMIN_ONLY", "admin required")
				: null;
		},
		async execute(cmd, context) {
			const order: Order = { id, totalCents: cmd.totalCents };
			return usecase.Plan.save(order, repo, new OrderPlaced(context, { orderId: id, totalCents: cmd.totalCents }));
		},
	});

	const firstOp = createSub("ord_1", false);
	const secondOp = createSub("ord_2", true); // standalone authorize denies; outer command authorizes

	const composite: usecase.Operation<PlaceOrderCommand, OrderPlaced> = {
		name: "CreatePair",
		authorize: usecase.publicAuthorize,
		async execute(cmd, context) {
			const p1 = await usecase.plan(firstOp, cmd, context);
			if (!usecase.isPlan(p1)) return p1;
			// Enrich step 2 using step 1's planned event before any transaction opens
			const p2 = await usecase.plan(secondOp, { totalCents: p1.event.data.totalCents * 2 }, context);
			if (!usecase.isPlan(p2)) return p2;
			return usecase.Plan.merge(p1, p2);
		},
	};

	const result = await usecase.run(uow, composite, { totalCents: 500 }, ctx());
	assert.ok(usecase.Result.isSuccess(result), "expected success");
	assert.equal(result.value.data.orderId, "ord_1");
	assert.deepEqual(
		repo.saved.map((o) => [o.id, o.totalCents]),
		[
			["ord_1", 500],
			["ord_2", 1000],
		],
	);
	assert.equal(driver.committed.filter((m) => m.type === "EVENT").length, 2);

	// planAuthorized enforces the sub-operation's standalone authorize
	const denied = await usecase.planAuthorized(secondOp, { totalCents: 100 }, ctx());
	assert.equal(usecase.isPlan(denied), false);
	assert.equal((denied as usecase.UseCaseError).code, "ADMIN_ONLY");
});

test("Plan.merge: rolls back all merged steps if commit fails mid-plan", async () => {
	const driver = new MemoryDriver();
	const repo = new MemoryOrderRepo();
	const uow = usecase.OutboxUnitOfWork.fromDriver(driver, "cli_test");

	let eventCount = 0;
	const origInsert = driver.insert.bind(driver);
	driver.insert = async (msg, tx) => {
		if (msg.type === "EVENT" && ++eventCount === 2) {
			throw new Error("second event failed");
		}
		return origInsert(msg, tx);
	};

	const op: usecase.Operation<PlaceOrderCommand, OrderPlaced> = {
		name: "TwoSteps",
		authorize: usecase.publicAuthorize,
		async execute(cmd, context) {
			const e1 = new OrderPlaced(context, { orderId: "ord_a", totalCents: cmd.totalCents });
			const e2 = new OrderPlaced(context, { orderId: "ord_b", totalCents: cmd.totalCents });
			return usecase.Plan.save({ id: "ord_a", totalCents: cmd.totalCents }, repo, e1)
				? usecase.Plan.andSave(
						usecase.Plan.save({ id: "ord_a", totalCents: cmd.totalCents }, repo, e1),
						{ id: "ord_b", totalCents: cmd.totalCents },
						repo,
						e2,
					)
				: usecase.Plan.emit(e1);
		},
	};

	const result = await usecase.run(uow, op, { totalCents: 100 }, ctx());
	assert.ok(usecase.Result.isFailure(result));
	assert.equal(repo.saved.length, 0, "both aggregate saves rolled back");
	assert.equal(driver.committed.length, 0, "both events rolled back");
});
