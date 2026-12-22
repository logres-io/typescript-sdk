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
import { PushError } from "../outbox/create-push-dto.js";
const PlanKind = Symbol("logres.usecase.plan");
export const Plan = {
    /** Plan an aggregate upsert with its domain event (create / update). */
    save(aggregate, repo, event) {
        return {
            [PlanKind]: "plan",
            event,
            steps: [
                {
                    kind: "save",
                    aggregate,
                    repo: repo,
                    event,
                },
            ],
        };
    },
    /** Plan an aggregate deletion with its domain event. */
    delete(aggregate, repo, event) {
        return {
            [PlanKind]: "plan",
            event,
            steps: [
                {
                    kind: "delete",
                    aggregate,
                    repo: repo,
                    event,
                },
            ],
        };
    },
    /** Plan a domain event with no aggregate change (e.g. UserLoggedIn). */
    emit(event) {
        return {
            [PlanKind]: "plan",
            event,
            steps: [{ kind: "emit", event }],
        };
    },
    /** Append another aggregate save + event to an existing plan (immutable). */
    andSave(plan, aggregate, repo, event) {
        return {
            ...plan,
            steps: [
                ...plan.steps,
                {
                    kind: "save",
                    aggregate,
                    repo: repo,
                    event,
                },
            ],
        };
    },
    /** Append another aggregate delete + event to an existing plan (immutable). */
    andDelete(plan, aggregate, repo, event) {
        return {
            ...plan,
            steps: [
                ...plan.steps,
                {
                    kind: "delete",
                    aggregate,
                    repo: repo,
                    event,
                },
            ],
        };
    },
    /** Append another domain event to an existing plan (immutable). */
    andEmit(plan, event) {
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
    merge(plan, ...others) {
        const steps = [...plan.steps];
        const pushes = [...(plan.pushes ?? [])];
        for (const other of others) {
            if (!other)
                continue;
            steps.push(...other.steps);
            if (other.pushes)
                pushes.push(...other.pushes);
        }
        return pushes.length > 0
            ? { ...plan, steps, pushes }
            : { ...plan, steps };
    },
    /** Return the plan's primary event (before commit). */
    event(plan) {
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
    andPush(plan, ...pushes) {
        const bound = pushes.map((push) => ({
            event: plan.event,
            push: push,
        }));
        return {
            ...plan,
            pushes: [...(plan.pushes ?? []), ...bound],
        };
    },
};
/** True when `x` is a Plan (used by `run` to tell a Plan from a returned error). */
export function isPlan(x) {
    return typeof x === "object" && x !== null && PlanKind in x;
}
/**
 * @internal — apply a Plan against the transaction-bound session. Only `run`
 * calls this, inside the transaction the TxRunner owns. Lives here so the
 * `PlanKind` discriminant never has to be exported.
 */
export async function applyPlan(session, plan, command) {
    let primaryResult;
    for (let i = 0; i < plan.steps.length; i++) {
        const step = plan.steps[i];
        const res = await commitStep(session, step, command);
        if (!Result.isSuccess(res)) {
            return res;
        }
        if (i === 0) {
            primaryResult = res;
        }
    }
    if (!primaryResult) {
        return Result.failure(UseCaseError.infrastructure("EMPTY_PLAN", "plan has no steps"));
    }
    if (!plan.pushes || plan.pushes.length === 0)
        return primaryResult;
    // The push rows join the transaction the events were written in. A failure
    // here fails the plan; `run` then rolls the whole transaction back.
    const failure = await writePlannedPushes(session, plan.pushes);
    return failure ?? primaryResult;
}
function commitStep(session, step, command) {
    switch (step.kind) {
        case "save":
            return session.commit(step.event, command, () => session.withTx((tx) => step.repo.persist(step.aggregate, tx)));
        case "delete":
            return session.commit(step.event, command, () => session.withTx((tx) => step.repo.delete(step.aggregate, tx)));
        case "emit":
            return session.emitEvent(step.event, command);
    }
}
async function writePlannedPushes(session, pushes) {
    if (!session.emitPush) {
        return Result.failure(UseCaseError.infrastructure("PUSH_UNSUPPORTED", "this unit of work cannot write pushes (no emitPush)"));
    }
    try {
        for (const item of pushes) {
            const dto = typeof item.push === "function" ? item.push(item.event) : item.push;
            await session.emitPush(dto);
        }
        return null;
    }
    catch (err) {
        if (err instanceof PushError) {
            return Result.failure(UseCaseError.validation(err.code, err.message));
        }
        const message = err instanceof Error ? err.message : String(err);
        return Result.failure(UseCaseError.infrastructure("PUSH_FAILED", message, { cause: message }));
    }
}
