/**
 * The body the platform POSTs to a subscription's target for each dispatch
 * job, and a parser for it. Source of truth: the platform's delivery builder
 * (`buildPayloadWithGroup`).
 *
 * A subscription in data-only mode is different: its body is the raw payload
 * with no envelope at all, so `parseDelivery` is NOT for it (read
 * `X-Dispatch-Job-Id` / `X-Event-Type` from the headers instead).
 *
 * Verify the signature first (`verifyDeliverySignature`, over the raw bytes),
 * then hand the same raw body to `parseDelivery`.
 */
/** One key/value entry of a delivery's `contextData`. */
export interface ContextEntry {
    key: string;
    value: string;
}
export interface Delivery<T = unknown> {
    /** The dispatch job id. The same on every retry: use it as the idempotency key. */
    id: string;
    /** The event type / dispatch-job code, e.g. `orders:sales:order:placed`. */
    type: string;
    /** 1 on the first attempt, then 2, 3, ... */
    attemptNumber: number;
    /** When the job was created, RFC 3339 UTC with milliseconds. */
    time?: string;
    dataContentType?: string;
    source?: string;
    subject?: string;
    correlationId?: string;
    messageGroup?: string;
    clientId?: string;
    /** The client's code; present only together with `clientId`. */
    clientCode?: string;
    /**
     * The event's context data: the key/value entries its producer attached
     * (for a dispatch job created directly, the job's metadata), in the order
     * sent; a key may repeat. Always an array: empty when the envelope has none,
     * including from a platform older than 2026-12-10. Look a key up with
     * `contextValue`.
     */
    contextData: ContextEntry[];
    /**
     * The event payload. When the stored payload was not valid JSON this is a
     * string holding it. `T` is the caller's assertion: it is not validated.
     */
    data?: T;
}
export type DeliveryParseErrorCode = "invalid_json" | "not_an_object" | "missing_id" | "missing_type" | "invalid_attempt_number" | "invalid_member";
export declare class DeliveryParseError extends Error {
    readonly code: DeliveryParseErrorCode;
    constructor(code: DeliveryParseErrorCode, message: string);
}
/**
 * Parse and validate a delivery envelope from the raw request body.
 *
 * Validates the envelope's shape only (`id`, `type`, `attemptNumber` present
 * and well-typed; optional members strings when present; `contextData` a list
 * of `{key, value}` string pairs when present). It does NOT validate `data`:
 * `T` is your assertion about the payload. Optional members that are absent or
 * `null` are absent on the result (`contextData` is then `[]`); unknown members
 * are dropped.
 *
 * Not for data-only subscriptions: their body is the raw payload, with no
 * envelope.
 *
 * @throws DeliveryParseError on malformed input.
 */
export declare function parseDelivery<T = unknown>(rawBody: string | Uint8Array | ArrayBuffer): Delivery<T>;
/** The value of the first `contextData` entry named `key`, or `undefined`. */
export declare function contextValue(delivery: Pick<Delivery, "contextData">, key: string): string | undefined;
//# sourceMappingURL=delivery.d.ts.map