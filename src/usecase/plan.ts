/**
 * Plan<E> — a pending change + the domain event it produces, built by an
 * {@link Operation}'s `execute` phase but NOT yet committed. `run` is the only
 * thing that applies a Plan, and it does so inside one transaction (aggregate
 * write + event + optional audit, atomically).
 *
 * Plan is sealed: its discriminant key is a module-private `unique symbol`
 * (the same airtight technique as `src/effect/usecase/seal.ts`), and the only
 * constructors are {@link Plan.save} / {@link Plan.delete} / {@link Plan.emit}.
 * External code can speak the *type* `Plan<E>` but cannot construct one — so an
 * operation cannot reach the database except by returning a Plan and letting
 * `run` apply it. The TypeScript analogue of the Go SDK's sealed `Plan[E]`.
 */

import { Result } from "./result.js";
import { UseCaseError } from "./errors.js";
import { PushError, type CreatePushDto } from "../outbox/create-push-dto.js";
import type { DomainEvent } from "./domain-event.js";
import type { Repo } from "./repo.js";
import type { Aggregate, TxSession } from "./unit-of-work.js";

const PlanKind: unique symbol = Symbol("flowcatalyst.usecase.plan");
type PlanKind = typeof PlanKind;

/** A push to write with the plan: built up front, or from the committed event. */
export type PlannedPush<E extends DomainEvent = DomainEvent> =
	| CreatePushDto
	| ((event: E) => CreatePushDto);

type PlanStep =
	| {
			readonly kind: "save";
			readonly aggregate: Aggregate;
			readonly repo: Repo<Aggregate>;
			readonly event: DomainEvent;
	  }
	| {
			readonly kind: "delete";
			readonly aggregate: Aggregate;
			readonly repo: Repo<Aggregate>;
			readonly event: DomainEvent;
	  }
	| {
			readonly kind: "emit";
			readonly event: DomainEvent;
	  };

interface BoundPush {
	readonly event: DomainEvent;
	readonly push: PlannedPush<DomainEvent>;
}

export interface Plan<E extends DomainEvent = DomainEvent> {
	readonly [PlanKind]: "plan";
	/** The primary result event returned when this plan commits. */
	readonly event: E;
	readonly steps: ReadonlyArray<PlanStep>;
	readonly pushes?: ReadonlyArray<BoundPush>;
}

export const Plan = {
	/** Plan an aggregate upsert with its domain event (create / update). */
	save<A extends Aggregate, E extends DomainEvent>(
		aggregate: A,
		repo: Repo<A>,
		event: E,
	): Plan<E> {
		return {
			[PlanKind]: "plan",
			event,
			steps: [
				{
					kind: "save",
					aggregate,
					repo: repo as unknown as Repo<Aggregate>,
					event,
				},
			],
		};
	},

	/** Plan an aggregate deletion with its domain event. */
	delete<A extends Aggregate, E extends DomainEvent>(
		aggregate: A,
		repo: Repo<A>,
		event: E,
	): Plan<E> {
		return {
			[PlanKind]: "plan",
			event,
			steps: [
				{
					kind: "delete",
					aggregate,
					repo: repo as unknown as Repo<Aggregate>,
					event,
				},
			],
		};
	},

	/** Plan a domain event with no aggregate change (e.g. UserLoggedIn). */
	emit<E extends DomainEvent>(event: E): Plan<E> {
		return {
			[PlanKind]: "plan",
			event,
			steps: [{ kind: "emit", event }],
		};
	},

	/** Append another aggregate save + event to an existing plan (immutable). */
	andSave<A extends Aggregate, E extends DomainEvent>(
		plan: Plan<E>,
		aggregate: A,
		repo: Repo<A>,
		event: DomainEvent,
	): Plan<E> {
		return {
			...plan,
			steps: [
				...plan.steps,
				{
					kind: "save",
					aggregate,
					repo: repo as unknown as Repo<Aggregate>,
					event,
				},
			],
		};
	},

	/** Append another aggregate delete + event to an existing plan (immutable). */
	andDelete<A extends Aggregate, E extends DomainEvent>(
		plan: Plan<E>,
		aggregate: A,
		repo: Repo<A>,
		event: DomainEvent,
	): Plan<E> {
		return {
			...plan,
			steps: [
				...plan.steps,
				{
					kind: "delete",
					aggregate,
					repo: repo as unknown as Repo<Aggregate>,
					event,
				},
			],
		};
	},

	/** Append another domain event to an existing plan (immutable). */
	andEmit<E extends DomainEvent>(plan: Plan<E>, event: DomainEvent): Plan<E> {
		return {
			...plan,
			steps: [...plan.steps, { kind: "emit", event }],
		};
	},

	/**
	 * Merge one or more other plans into `plan` in order, so all aggregate writes,
	 * events, and pushes commit atomically in a single transaction returning
	 * `plan.event`. Neither `plan` nor any merged plan is mutated.
	 */
	merge<E extends DomainEvent>(
		plan: Plan<E>,
		...others: ReadonlyArray<Plan<DomainEvent> | null | undefined>
	): Plan<E> {
		const steps: PlanStep[] = [...plan.steps];
		const pushes: BoundPush[] = [...(plan.pushes ?? [])];
		for (const other of others) {
			if (!other) continue;
			steps.push(...other.steps);
			if (other.pushes) pushes.push(...other.pushes);
		}
		return pushes.length > 0
			? { ...plan, steps, pushes }
			: { ...plan, steps };
	},

	/** Return the plan's primary event (before commit). */
	event<E extends DomainEvent>(plan: Plan<E>): E {
		return plan.event;
	},

	/**
	 * Add pushes to a plan: PUSH outbox rows written in the plan's transaction,
	 * after the aggregate and the event, so the clients are told of the change
	 * only if it commits. Each push is a {@link CreatePushDto}, or a function of
	 * the committed event.
	 *
	 *   return usecase.Plan.andPush(
	 *     usecase.Plan.save(order, repo, event),
	 *     CreatePushDto.create(`shop:orders:${order.id}`, "order.updated", { status: "placed" }),
	 *   );
	 *
	 * An invalid push fails the plan (a validation error, the transaction rolls
	 * back) and nothing is written.
	 */
	andPush<E extends DomainEvent>(
		plan: Plan<E>,
		...pushes: Array<PlannedPush<E>>
	): Plan<E> {
		const bound: BoundPush[] = pushes.map((push) => ({
			event: plan.event,
			push: push as PlannedPush<DomainEvent>,
		}));
		return {
			...plan,
			pushes: [...(plan.pushes ?? []), ...bound],
		};
	},
};

/** True when `x` is a Plan (used by `run` to tell a Plan from a returned error). */
export function isPlan<E extends DomainEvent = DomainEvent>(
	x: unknown,
): x is Plan<E> {
	return typeof x === "object" && x !== null && PlanKind in x;
}

/**
 * @internal — apply a Plan against the transaction-bound session. Only `run`
 * calls this, inside the transaction the TxRunner owns. Lives here so the
 * `PlanKind` discriminant never has to be exported.
 */
export async function applyPlan<E extends DomainEvent>(
	session: TxSession,
	plan: Plan<E>,
	command: unknown,
): Promise<Result<E>> {
	let primaryResult: Result<E> | undefined;
	for (let i = 0; i < plan.steps.length; i++) {
		const step = plan.steps[i]!;
		const res = await commitStep(session, step, command);
		if (!Result.isSuccess(res)) {
			return res as Result<E>;
		}
		if (i === 0) {
			primaryResult = res as Result<E>;
		}
	}
	if (!primaryResult) {
		return Result.failure<E>(
			UseCaseError.infrastructure("EMPTY_PLAN", "plan has no steps"),
		);
	}
	if (!plan.pushes || plan.pushes.length === 0) return primaryResult;
	// The push rows join the transaction the events were written in. A failure
	// here fails the plan; `run` then rolls the whole transaction back.
	const failure = await writePlannedPushes<E>(session, plan.pushes);
	return failure ?? primaryResult;
}

function commitStep(
	session: TxSession,
	step: PlanStep,
	command: unknown,
): Promise<Result<DomainEvent>> {
	switch (step.kind) {
		case "save":
			return session.commit(step.event, command, () =>
				session.withTx((tx) => step.repo.persist(step.aggregate, tx)),
			);
		case "delete":
			return session.commit(step.event, command, () =>
				session.withTx((tx) => step.repo.delete(step.aggregate, tx)),
			);
		case "emit":
			return session.emitEvent(step.event, command);
	}
}

async function writePlannedPushes<E extends DomainEvent>(
	session: TxSession,
	pushes: ReadonlyArray<BoundPush>,
): Promise<Result<E> | null> {
	if (!session.emitPush) {
		return Result.failure<E>(
			UseCaseError.infrastructure(
				"PUSH_UNSUPPORTED",
				"this unit of work cannot write pushes (no emitPush)",
			),
		);
	}
	try {
		for (const item of pushes) {
			const dto =
				typeof item.push === "function" ? item.push(item.event) : item.push;
			await session.emitPush(dto);
		}
		return null;
	} catch (err) {
		if (err instanceof PushError) {
			return Result.failure<E>(
				UseCaseError.validation(err.code, err.message),
			);
		}
		const message = err instanceof Error ? err.message : String(err);
		return Result.failure<E>(
			UseCaseError.infrastructure("PUSH_FAILED", message, { cause: message }),
		);
	}
}
