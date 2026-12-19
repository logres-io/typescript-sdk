/**
 * Ordering behavior within a message group.
 * - IMMEDIATE: no ordering, jobs dispatch concurrently (platform default)
 * - NEXT_ON_ERROR: FIFO per message group; a failed job is retried later but the group moves on
 * - BLOCK_ON_ERROR: strict FIFO per message group; a failed job blocks the group until resolved
 */
export type DispatchMode = "IMMEDIATE" | "NEXT_ON_ERROR" | "BLOCK_ON_ERROR";
/** What the job is: `TASK` (a command for one target) or `EVENT` (fanned out from an event; the platform's default when no kind is sent). */
export type DispatchJobKind = "EVENT" | "TASK";
export declare class CreateDispatchJobDto {
    /** The job id (also the outbox row id), when chosen with {@link withId}. */
    readonly id: string | null;
    /** Set by {@link of} / {@link create}; `of` jobs are validated and written in the vector's member order. */
    private readonly entry;
    readonly kind: DispatchJobKind | null;
    readonly platformClientId: string | null;
    readonly clientCode: string | null;
    readonly subscriptionId: string | null;
    readonly serviceAccountId: string | null;
    readonly descriptor: string | null;
    readonly source: string;
    readonly code: string;
    readonly targetUrl: string;
    readonly payload: string;
    readonly dispatchPoolId: string | null;
    readonly subject: string | null;
    readonly correlationId: string | null;
    readonly eventId: string | null;
    /** Metadata pairs in the order they were added; sent in this order. */
    readonly metadataPairs: ReadonlyArray<readonly [string, string]>;
    /** @deprecated Not sent: the platform does not take per-job headers. */
    readonly headers: Record<string, string>;
    readonly payloadContentType: string;
    readonly dataOnly: boolean;
    readonly messageGroup: string | null;
    readonly mode: DispatchMode | null;
    readonly sequence: number | null;
    /** `null` when unset (an {@link of} job): the platform's default applies. */
    readonly timeoutSeconds: number | null;
    /** `null` when unset (an {@link of} job): the platform's default applies. */
    readonly maxRetries: number | null;
    /** @deprecated Not sent: the batch route does not take one. */
    readonly retryStrategy: string | null;
    /** @deprecated Not sent: the batch route does not take one. */
    readonly scheduledFor: Date | null;
    /** @deprecated Not sent: the batch route does not take one. */
    readonly expiresAt: Date | null;
    readonly idempotencyKey: string | null;
    readonly externalId: string | null;
    readonly connectionId: string | null;
    readonly queue: string | null;
    private constructor();
    /**
     * A job for `code` delivered to `targetUrl`, with the framework's write-path
     * defaults (see the class doc). Nothing is checked until {@link validate}
     * (the outbox manager calls it on write).
     *
     * @param code - `{application}:{rest}`, the application segment
     *   `[a-z][a-z0-9-]*`, at most 255 characters.
     * @param targetUrl - Absolute `http(s)` URL with a host and no user info.
     */
    static of(code: string, targetUrl: string): CreateDispatchJobDto;
    /**
     * Create a new dispatch job DTO (the original entry point; its defaults are
     * unchanged: `dataOnly` true, `timeoutSeconds` 30, `maxRetries` 5, no kind).
     *
     * @param code - Fully qualified `application:subdomain:aggregate:action`
     *   code — the platform facets on its segments and resolves delivery
     *   signing credentials from the application segment; bare codes are
     *   rejected.
     * @param payload - The payload string. If you have an object, JSON.stringify it first.
     */
    static create(source: string, code: string, targetUrl: string, payload: string | Record<string, unknown>, dispatchPoolId: string): CreateDispatchJobDto;
    /**
     * The job id: a canonical TSID (13 upper-case Crockford base-32 characters,
     * as the SDK's TSID generator makes them). In the outbox the row id is the job id;
     * when unset the outbox generates a TSID for both. The platform reads the
     * job's creation time from it and answers a repeated id with the job it
     * already made, so a batch the outbox processor sends again creates nothing.
     */
    withId(id: string): CreateDispatchJobDto;
    /** What the job is; unset, the platform takes `EVENT` (an {@link of} job starts as `TASK`). */
    withKind(kind: DispatchJobKind): CreateDispatchJobDto;
    /** 1 to 255 characters; an {@link of} job starts with the code's application segment. */
    withSource(source: string): CreateDispatchJobDto;
    /** The delivered body and its content type (1 to 100 characters). */
    withPayload(payload: string, contentType: string): CreateDispatchJobDto;
    /** The delivered body: `value` as JSON, `application/json`. */
    withJsonPayload(value: unknown): CreateDispatchJobDto;
    /**
     * The client by its platform id (the batch item's `clientId`, at most 17
     * characters). Set this or {@link withClientCode}, not both.
     */
    withPlatformClientId(platformClientId: string): CreateDispatchJobDto;
    /**
     * The client by its identifier (slug), which the platform resolves at ingest.
     * Trimmed when written. An {@link of} job that names no client takes the
     * outbox manager's `clientCode` (none under `_platform`).
     */
    withClientCode(clientCode: string): CreateDispatchJobDto;
    withSubscriptionId(subscriptionId: string): CreateDispatchJobDto;
    withServiceAccountId(serviceAccountId: string): CreateDispatchJobDto;
    /** The platform id of the dispatch pool; unset uses the platform's default pool. */
    withDispatchPoolId(dispatchPoolId: string): CreateDispatchJobDto;
    /** What the job is, in words, for the platform's dispatch-jobs grid (1 to 255 characters). */
    withDescriptor(descriptor: string): CreateDispatchJobDto;
    withSubject(subject: string): CreateDispatchJobDto;
    withCorrelationId(correlationId: string): CreateDispatchJobDto;
    withEventId(eventId: string): CreateDispatchJobDto;
    /** The metadata as an object (a view: JavaScript orders integer-like keys first). */
    get metadata(): Record<string, string>;
    /**
     * Add metadata. An existing key keeps its place and takes the new value; a
     * new key goes last. Pairs are sent in this order. Pass `(key, value)` to
     * control order exactly: an object's own key order puts integer-like keys
     * first.
     */
    withMetadata(key: string, value: string): CreateDispatchJobDto;
    withMetadata(metadata: Record<string, string>): CreateDispatchJobDto;
    /** @deprecated Not sent: the platform does not take per-job headers. Kept so existing callers compile. */
    withHeaders(headers: Record<string, string>): CreateDispatchJobDto;
    withPayloadContentType(payloadContentType: string): CreateDispatchJobDto;
    withDataOnly(dataOnly: boolean): CreateDispatchJobDto;
    withMessageGroup(messageGroup: string): CreateDispatchJobDto;
    /** Ordering behavior within the message group; unset defaults to NEXT_ON_ERROR on the platform (in-sequence, moving on past a failure). */
    withMode(mode: DispatchMode): CreateDispatchJobDto;
    withSequence(sequence: number): CreateDispatchJobDto;
    withTimeoutSeconds(timeoutSeconds: number): CreateDispatchJobDto;
    withMaxRetries(maxRetries: number): CreateDispatchJobDto;
    /** @deprecated Not sent: the batch route does not take one. Kept so existing callers compile. */
    withRetryStrategy(retryStrategy: string): CreateDispatchJobDto;
    /**
     * @deprecated Not sent: the batch route has no scheduledFor, so the job is
     * created for immediate dispatch. Kept so existing callers compile.
     */
    withScheduledFor(scheduledFor: Date): CreateDispatchJobDto;
    /** @deprecated Not sent: the batch route does not take one. Kept so existing callers compile. */
    withExpiresAt(expiresAt: Date): CreateDispatchJobDto;
    /**
     * Makes the create idempotent: the first job with a key, within its
     * application (the code's first segment) and client, wins it; a repeat
     * answers that job's id and creates nothing. At most 100 characters.
     */
    withIdempotencyKey(idempotencyKey: string): CreateDispatchJobDto;
    withExternalId(externalId: string): CreateDispatchJobDto;
    /**
     * The connection the job is delivered through: pausing it holds the job,
     * and (with no subscription) its service account signs the delivery.
     * Must be global or the job's client's, shared or the job's application's.
     */
    withConnectionId(connectionId: string): CreateDispatchJobDto;
    /**
     * The job's own dispatch priority: `DEFAULT` or `HIGH_PRIORITY`, matched
     * ignoring case. Unset stays absent — never silently defaulted — so "not
     * asked for" stays distinguishable from an explicit `DEFAULT`. Wins over
     * the target subscription's own priority at publish time when set.
     *
     * Not validated here: the platform rejects an invalid value, and
     * duplicating that check client-side would just be another place to drift.
     */
    withQueue(queue: string): CreateDispatchJobDto;
    /**
     * `outbox` manager use: the job with `code` as its client when it names none
     * (neither a platform client id nor a client code). Only an {@link of} job is
     * defaulted (a {@link create} job is written exactly as before); a blank code
     * or `_platform` leaves it as it is.
     */
    withDefaultClientCode(code: string | undefined): CreateDispatchJobDto;
    /**
     * Checks the job against the batch endpoint's rules (framework write-path
     * contract 7a).
     *
     * @throws Error naming the first rule broken
     */
    validate(): void;
    /**
     * Build the dispatch job payload for the outbox. Filters out null values.
     *
     * @param rowId the outbox row id: an {@link of} job writes it as the job's
     *   `id` (unless one was chosen with {@link withId}); a {@link create} job
     *   writes an `id` only when one was chosen.
     * @throws Error when an {@link of} job fails {@link validate}
     */
    toPayload(rowId?: string): Record<string, unknown>;
    private toParams;
}
//# sourceMappingURL=create-dispatch-job-dto.d.ts.map