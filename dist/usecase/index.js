/**
 * Use case infrastructure for SDK consumers.
 *
 * The supported authoring pattern is the **envelope**, mirroring the
 * FlowCatalyst platform / Go SDK:
 *
 *   const op: Operation<Cmd, Event> = {
 *     validate(cmd)            { ... },          // optional, pure
 *     authorize(cmd, ctx)      { return null; }, // resource-level, or publicAuthorize
 *     async execute(cmd, ctx)  { ...; return Plan.save(agg, repo, event); },
 *   };
 *   const result = await run(uow, op, cmd, ctx); // applies the Plan in one tx
 *
 * `execute` returns a sealed {@link Plan}; `run` is the only thing that applies
 * it, inside a transaction the {@link OutboxUnitOfWork} owns — so an operation
 * cannot reach the database without also emitting its event atomically.
 */
export { Result, isSuccess, isFailure } from "./result.js";
export { UseCaseError, } from "./errors.js";
export { DomainEvent, BaseDomainEvent, } from "./domain-event.js";
export { ExecutionContext } from "./execution-context.js";
export { SecuredUseCase } from "./use-case.js";
// The use-case envelope (the supported authoring API).
export { run, plan, planAuthorized, publicAuthorize } from "./operation.js";
export { Plan, isPlan } from "./plan.js";
export { OutboxUnitOfWork, TxScopedOutboxUnitOfWork, } from "./outbox-unit-of-work.js";
