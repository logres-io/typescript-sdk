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
import { type CreatePushDto } from "../outbox/create-push-dto.js";
import type { DomainEvent } from "./domain-event.js";
import type { Repo } from "./repo.js";
import type { Aggregate, TxSession } from "./unit-of-work.js";
declare const PlanKind: unique symbol;
type PlanKind = typeof PlanKind;
/** A push to write with the plan: built up front, or from the committed event. */
export type PlannedPush<E extends DomainEvent = DomainEvent> = CreatePushDto | ((event: E) => CreatePushDto);
type PlanStep = {
    readonly kind: "save";
    readonly aggregate: Aggregate;
    readonly repo: Repo<Aggregate>;
    readonly event: DomainEvent;
} | {
    readonly kind: "delete";
    readonly aggregate: Aggregate;
    readonly repo: Repo<Aggregate>;
    readonly event: DomainEvent;
} | {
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
export declare const Plan: {
    /** Plan an aggregate upsert with its domain event (create / update). */
    save<A extends Aggregate, E extends DomainEvent>(aggregate: A, repo: Repo<A>, event: E): Plan<E>;
    /** Plan an aggregate deletion with its domain event. */
    delete<A extends Aggregate, E extends DomainEvent>(aggregate: A, repo: Repo<A>, event: E): Plan<E>;
    /** Plan a domain event with no aggregate change (e.g. UserLoggedIn). */
    emit<E extends DomainEvent>(event: E): Plan<E>;
    /** Append another aggregate save + event to an existing plan (immutable). */
    andSave<A extends Aggregate, E extends DomainEvent>(plan: Plan<E>, aggregate: A, repo: Repo<A>, event: DomainEvent): Plan<E>;
    /** Append another aggregate delete + event to an existing plan (immutable). */
    andDelete<A extends Aggregate, E extends DomainEvent>(plan: Plan<E>, aggregate: A, repo: Repo<A>, event: DomainEvent): Plan<E>;
    /** Append another domain event to an existing plan (immutable). */
    andEmit<E extends DomainEvent>(plan: Plan<E>, event: DomainEvent): Plan<E>;
    /**
     * Merge one or more other plans into `plan` in order, so all aggregate writes,
     * events, and pushes commit atomically in a single transaction returning
     * `plan.event`. Neither `plan` nor any merged plan is mutated.
     */
    merge<E extends DomainEvent>(plan: Plan<E>, ...others: ReadonlyArray<Plan<DomainEvent> | null | undefined>): Plan<E>;
    /** Return the plan's primary event (before commit). */
    event<E extends DomainEvent>(plan: Plan<E>): E;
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
    andPush<E extends DomainEvent>(plan: Plan<E>, ...pushes: Array<PlannedPush<E>>): Plan<E>;
};
/** True when `x` is a Plan (used by `run` to tell a Plan from a returned error). */
export declare function isPlan<E extends DomainEvent = DomainEvent>(x: unknown): x is Plan<E>;
/**
 * @internal — apply a Plan against the transaction-bound session. Only `run`
 * calls this, inside the transaction the TxRunner owns. Lives here so the
 * `PlanKind` discriminant never has to be exported.
 */
export declare function applyPlan<E extends DomainEvent>(session: TxSession, plan: Plan<E>, command: unknown): Promise<Result<E>>;
export {};
//# sourceMappingURL=plan.d.ts.map