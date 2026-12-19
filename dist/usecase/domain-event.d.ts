/**
 * DomainEvent — CloudEvents-style facts about what happened.
 *
 * Concrete events extend `BaseDomainEvent<TData>` — they supply the
 * type/source/subject/messageGroup base fields plus the data payload;
 * `BaseDomainEvent` populates eventId/correlation/causation/principal from
 * an `ExecutionContext`.
 */
import type { ExecutionContext } from "./execution-context.js";
export interface DomainEvent {
    readonly eventId: string;
    readonly eventType: string;
    readonly specVersion: string;
    readonly source: string;
    readonly subject: string;
    readonly time: Date;
    readonly executionId: string;
    readonly correlationId: string;
    readonly causationId: string | null;
    readonly principalId: string;
    readonly messageGroup: string;
    /**
     * Optional: opt in to value deduplication. The event id already makes a
     * resend the same event, so most events leave this out. Set it only when
     * the same business fact may be produced twice under different ids (a
     * webhook delivered twice, an import run again), e.g.
     * `order-shipped:${orderId}`: the platform drops a second event with the
     * same deduplication id for the same client and the same application (the
     * event type's first segment) stored in the last 24 hours by default (LOGRES_EVENT_DEDUPLICATION_WINDOW). Left out, empty
     * or blank means none. A plain property or a getter both work.
     */
    readonly deduplicationId?: string;
    /** JSON-serialized data payload (domain-specific fields). */
    toDataJson(): string;
}
export interface DomainEventBase {
    eventType: string;
    specVersion: string;
    source: string;
    subject: string;
    messageGroup: string;
}
export declare const DomainEvent: {
    /**
     * Generate an aggregate/entity id. Pass a short lowercase `prefix` to get a
     * branded id matching the platform convention (e.g. `"cmt"` → `cmt_…`);
     * omit it for a raw 13-char TSID.
     */
    generateId(prefix?: string): string;
    subject(domain: string, aggregate: string, id: string): string;
    messageGroup(domain: string, aggregate: string, id: string): string;
    eventType(app: string, domain: string, aggregate: string, action: string): string;
    /** "platform.eventtype.123" → "Eventtype" */
    extractAggregateType(subject: string): string;
    /** "platform.eventtype.123" → "123" */
    extractEntityId(subject: string): string | null;
};
/**
 * Base class for concrete domain events.
 *
 * @example
 * ```ts
 * class OrderShipped extends BaseDomainEvent<{ orderId: string; tracking: string }> {
 *   constructor(ctx: ExecutionContext, data: { orderId: string; tracking: string }) {
 *     super(
 *       {
 *         eventType: "shop:orders:order:shipped",
 *         specVersion: "1.0",
 *         source: "shop:orders",
 *         subject: DomainEvent.subject("orders", "order", data.orderId),
 *         messageGroup: DomainEvent.messageGroup("orders", "order", data.orderId),
 *       },
 *       ctx,
 *       data,
 *     );
 *   }
 * }
 * ```
 */
export declare abstract class BaseDomainEvent<TData extends object> implements DomainEvent {
    readonly eventId: string;
    readonly eventType: string;
    readonly specVersion: string;
    readonly source: string;
    readonly subject: string;
    readonly time: Date;
    readonly executionId: string;
    readonly correlationId: string;
    readonly causationId: string | null;
    readonly principalId: string;
    readonly messageGroup: string;
    protected readonly data: TData;
    constructor(base: DomainEventBase, ctx: ExecutionContext, data: TData);
    toDataJson(): string;
    getData(): TData;
}
//# sourceMappingURL=domain-event.d.ts.map