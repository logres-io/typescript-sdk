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
export class DeliveryParseError extends Error {
    constructor(code, message) {
        super(message);
        this.name = "DeliveryParseError";
        this.code = code;
    }
}
const OPTIONAL_STRINGS = [
    "time",
    "dataContentType",
    "source",
    "subject",
    "correlationId",
    "messageGroup",
    "clientId",
    "clientCode",
];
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
export function parseDelivery(rawBody) {
    const text = typeof rawBody === "string"
        ? rawBody
        : new TextDecoder().decode(rawBody instanceof ArrayBuffer ? new Uint8Array(rawBody) : rawBody);
    let parsed;
    try {
        parsed = JSON.parse(text);
    }
    catch (cause) {
        throw new DeliveryParseError("invalid_json", `delivery body is not valid JSON: ${cause instanceof Error ? cause.message : String(cause)}`);
    }
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new DeliveryParseError("not_an_object", "delivery body is not a JSON object");
    }
    const o = parsed;
    if (typeof o["id"] !== "string" || o["id"] === "") {
        throw new DeliveryParseError("missing_id", "delivery has no string `id`");
    }
    if (typeof o["type"] !== "string" || o["type"] === "") {
        throw new DeliveryParseError("missing_type", "delivery has no string `type`");
    }
    if (typeof o["attemptNumber"] !== "number" ||
        !Number.isInteger(o["attemptNumber"]) ||
        o["attemptNumber"] < 1) {
        throw new DeliveryParseError("invalid_attempt_number", "delivery `attemptNumber` is not a positive integer");
    }
    const out = {
        id: o["id"],
        type: o["type"],
        attemptNumber: o["attemptNumber"],
        contextData: parseContextData(o["contextData"]),
    };
    for (const key of OPTIONAL_STRINGS) {
        const v = o[key];
        if (v === undefined || v === null)
            continue;
        if (typeof v !== "string") {
            throw new DeliveryParseError("invalid_member", `delivery \`${key}\` is not a string`);
        }
        out[key] = v;
    }
    if (o["data"] !== undefined && o["data"] !== null)
        out.data = o["data"];
    return out;
}
function parseContextData(v) {
    if (v === undefined || v === null)
        return [];
    const malformed = () => new DeliveryParseError("invalid_member", "delivery `contextData` is not a list of objects with a string `key` and `value`");
    if (!Array.isArray(v))
        throw malformed();
    return v.map((e) => {
        if (e === null || typeof e !== "object" || Array.isArray(e))
            throw malformed();
        const { key, value } = e;
        if (typeof key !== "string" || typeof value !== "string")
            throw malformed();
        return { key, value };
    });
}
/** The value of the first `contextData` entry named `key`, or `undefined`. */
export function contextValue(delivery, key) {
    return (delivery.contextData ?? []).find((e) => e.key === key)?.value;
}
