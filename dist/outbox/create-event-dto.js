import { PLATFORM_CLIENT_CODE } from "./create-push-dto.js";
import { assertQualifiedCode } from "./qualified-code.js";
/**
 * Check `data` is a value JSON can represent and return its JSON text.
 * Throws TypeError for `undefined`, functions, symbols, bigint, non-finite
 * numbers, and anything `JSON.stringify` cannot serialise (cycles, nested
 * bigint, a `toJSON` that yields nothing).
 */
function encodeEventData(data) {
    switch (typeof data) {
        case "undefined":
            throw new TypeError("CreateEventDto: data must not be undefined (use null for an empty payload)");
        case "function":
        case "symbol":
        case "bigint":
            throw new TypeError(`CreateEventDto: data cannot be a ${typeof data}; it must be a JSON value`);
        case "number":
            if (!Number.isFinite(data)) {
                throw new TypeError(`CreateEventDto: data must be a finite number, got ${String(data)}`);
            }
            break;
    }
    let json;
    try {
        json = JSON.stringify(data);
    }
    catch (cause) {
        throw new TypeError(`CreateEventDto: data is not JSON-serialisable: ${cause instanceof Error ? cause.message : String(cause)}`);
    }
    if (json === undefined) {
        throw new TypeError("CreateEventDto: data serialises to nothing; it must be a JSON value");
    }
    return json;
}
/**
 * The value written to the batch item's `data` member. Objects and arrays are
 * sent as a string holding their JSON text (the platform unwraps one level of
 * that); strings, numbers, booleans and null are sent as the JSON value
 * itself, because the platform unwraps only an encoded object or array and an
 * encoded scalar would arrive double-quoted.
 */
function wireEventData(data) {
    const json = encodeEventData(data);
    const first = json.charCodeAt(0);
    // 0x7b "{", 0x5b "["
    return first === 0x7b || first === 0x5b ? json : JSON.parse(json);
}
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
export class CreateEventDto {
    constructor(params) {
        this.type = params.type;
        this.data = params.data;
        this.source = params.source ?? null;
        this.subject = params.subject ?? null;
        this.correlationId = params.correlationId ?? null;
        this.causationId = params.causationId ?? null;
        this.deduplicationId = params.deduplicationId ?? null;
        this.messageGroup = params.messageGroup ?? null;
        this.clientCode = params.clientCode ?? null;
        this.contextData = params.contextData ?? [];
        this.headers = params.headers ?? {};
    }
    static create(type, data) {
        assertQualifiedCode(type, "Event type");
        encodeEventData(data);
        return new CreateEventDto({ type, data });
    }
    withSource(source) {
        return new CreateEventDto({ ...this.toParams(), source });
    }
    withSubject(subject) {
        return new CreateEventDto({ ...this.toParams(), subject });
    }
    withCorrelationId(correlationId) {
        return new CreateEventDto({ ...this.toParams(), correlationId });
    }
    withCausationId(causationId) {
        return new CreateEventDto({ ...this.toParams(), causationId });
    }
    /**
     * Opt in to value deduplication. The event's id already makes a resend the
     * same event; set a deduplication id only when the same business fact may
     * be produced twice under different ids (a webhook delivered twice, an
     * import run again), e.g. `order-shipped:${orderId}`. The platform drops a
     * second event with the same deduplication id for the same client and the
     * same application (the event type's first segment) stored in the last 24 hours by default
     * (LOGRES_EVENT_DEDUPLICATION_WINDOW). An empty or blank string means none.
     */
    withDeduplicationId(deduplicationId) {
        return new CreateEventDto({ ...this.toParams(), deduplicationId });
    }
    withMessageGroup(messageGroup) {
        return new CreateEventDto({ ...this.toParams(), messageGroup });
    }
    /**
     * Set the FlowCatalyst client (by code) this event belongs to. `_platform`
     * (`PLATFORM_CLIENT_CODE`) names no client: the payload leaves it out and
     * the credential decides.
     */
    withClientCode(clientCode) {
        return new CreateEventDto({ ...this.toParams(), clientCode });
    }
    withHeaders(headers) {
        return new CreateEventDto({
            ...this.toParams(),
            headers: { ...this.headers, ...headers },
        });
    }
    withContextData(contextData) {
        return new CreateEventDto({
            ...this.toParams(),
            contextData: [...this.contextData, ...contextData],
        });
    }
    /**
     * Build the event payload for the outbox. Filters out null values.
     *
     * `deduplicationId` is written only when it was set to a non-blank value.
     * Retry safety needs no deduplication id: the outbox processor sends the
     * outbox row's id as the event's id, so a batch sent again after a lost
     * response is the same event. `rowId` is accepted for the outbox manager's
     * call shape and no longer feeds `deduplicationId`.
     */
    toPayload(_rowId) {
        return filterNulls({
            specVersion: "1.0",
            type: this.type,
            source: this.source,
            subject: this.subject,
            data: wireEventData(this.data),
            correlationId: this.correlationId,
            causationId: this.causationId,
            deduplicationId: this.deduplicationId === null || this.deduplicationId.trim() === ""
                ? null
                : this.deduplicationId,
            messageGroup: this.messageGroup,
            // The platform's own context names no client (write-path contract
            // section 7): "_platform" is no client's identifier, so it is left out.
            clientCode: this.clientCode === PLATFORM_CLIENT_CODE ? null : this.clientCode,
            contextData: this.contextData.length > 0 ? this.contextData : null,
        }, ["data"]);
    }
    toParams() {
        return {
            type: this.type,
            data: this.data,
            source: this.source,
            subject: this.subject,
            correlationId: this.correlationId,
            causationId: this.causationId,
            deduplicationId: this.deduplicationId,
            messageGroup: this.messageGroup,
            clientCode: this.clientCode,
            contextData: this.contextData,
            headers: this.headers,
        };
    }
}
function filterNulls(obj, keepNull = []) {
    const result = {};
    for (const [key, value] of Object.entries(obj)) {
        if ((value !== null && value !== undefined) || (value === null && keepNull.includes(key))) {
            result[key] = value;
        }
    }
    return result;
}
