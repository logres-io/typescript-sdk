/**
 * DTO for creating an event in the outbox.
 *
 * Uses an immutable builder pattern - all `with*()` methods return a new instance.
 *
 * @example
 * ```typescript
 * const event = CreateEventDto
 *   .create('user.registered', { userId: '123', email: 'a@b.com' })
 *   .withSource('user-service')
 *   .withCorrelationId('corr-456');
 * ```
 *
 * `data` may be any JSON value: an object, array, string, number, boolean or
 * `null`. Objects and arrays are written as a string holding their JSON text;
 * scalars are written as the JSON value itself (`"data":"hello"`,
 * `"data":42`, `"data":null`).
 *
 * A string is a string value, NOT pre-serialised JSON (unlike the Laravel
 * SDK, which treats a PHP string as JSON text). Known cost: the platform
 * unwraps any string whose text is a JSON object or array, so
 * `create(type, '{"a":1}')` arrives as the object `{"a":1}`. Wrap such text
 * in an object to deliver it as text.
 *
 * Values JSON cannot represent (`undefined`, functions, symbols, bigint,
 * non-finite numbers, cycles) throw a `TypeError` from `create`.
 */
export declare class CreateEventDto {
    readonly type: string;
    readonly data: unknown;
    readonly source: string | null;
    readonly subject: string | null;
    readonly correlationId: string | null;
    readonly causationId: string | null;
    readonly deduplicationId: string | null;
    readonly messageGroup: string | null;
    /** FlowCatalyst client (by code) this event belongs to; the platform resolves it to a client_id at ingest. */
    readonly clientCode: string | null;
    readonly contextData: Array<{
        key: string;
        value: string;
    }>;
    readonly headers: Record<string, string>;
    private constructor();
    static create(type: string, data: unknown): CreateEventDto;
    withSource(source: string): CreateEventDto;
    withSubject(subject: string): CreateEventDto;
    withCorrelationId(correlationId: string): CreateEventDto;
    withCausationId(causationId: string): CreateEventDto;
    /**
     * Opt in to value deduplication. The event's id already makes a resend the
     * same event; set a deduplication id only when the same business fact may
     * be produced twice under different ids (a webhook delivered twice, an
     * import run again), e.g. `order-shipped:${orderId}`. The platform drops a
     * second event with the same deduplication id for the same client and the
     * same application (the event type's first segment) stored in the last 24 hours by default
     * (LOGRES_EVENT_DEDUPLICATION_WINDOW). An empty or blank string means none.
     */
    withDeduplicationId(deduplicationId: string): CreateEventDto;
    withMessageGroup(messageGroup: string): CreateEventDto;
    /**
     * Set the FlowCatalyst client (by code) this event belongs to. `_platform`
     * (`PLATFORM_CLIENT_CODE`) names no client: the payload leaves it out and
     * the credential decides.
     */
    withClientCode(clientCode: string): CreateEventDto;
    withHeaders(headers: Record<string, string>): CreateEventDto;
    withContextData(contextData: Array<{
        key: string;
        value: string;
    }>): CreateEventDto;
    /**
     * Build the event payload for the outbox. Filters out null values.
     *
     * `deduplicationId` is written only when it was set to a non-blank value.
     * Retry safety needs no deduplication id: the outbox processor sends the
     * outbox row's id as the event's id, so a batch sent again after a lost
     * response is the same event. `rowId` is accepted for the outbox manager's
     * call shape and no longer feeds `deduplicationId`.
     */
    toPayload(_rowId?: string): Record<string, unknown>;
    private toParams;
}
//# sourceMappingURL=create-event-dto.d.ts.map