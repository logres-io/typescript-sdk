/**
 * Verification for Logres-signed deliveries: scheduled-job firings and
 * dispatch webhooks both carry
 *
 *   X-Logres-Signature: hex(HMAC-SHA256(timestamp + rawBody, secret))
 *   X-Logres-Timestamp: 2026-08-07T09:32:12.123Z   (ms-precision ISO8601)
 *
 * (and legacy `X-FlowCatalyst-Signature` / `X-FlowCatalyst-Timestamp` headers).
 *
 * signed with your application service account's signing secret. Byte-format
 * matches the platform's router/dispatcher signers and the Laravel SDK's
 * WebhookValidator: 5-minute replay tolerance, 60-second future grace,
 * constant-time compare.
 *
 * The verifier is framework-agnostic — hand it the raw body and the two
 * header values from whatever HTTP framework hosts your runner. The body MUST
 * be the raw bytes as received (sign-then-parse; a re-serialised JSON body
 * will not verify).
 *
 *   // e.g. Fastify with a raw-body content-type parser
 *   verifyDeliverySignature({
 *     rawBody,
 *     ...extractWebhookHeaders(req.headers),
 *     secret: process.env.LOGRES_SIGNING_SECRET!,
 *   }); // throws WebhookSignatureError on any failure
 *   const result = await runner.process(JSON.parse(rawBody));
 *
 * For scheduled jobs prefer `runner.processSigned(rawBody, headers)` with a
 * `signingSecret` runner option: it does the verification above for you.
 */
export declare const LOGRES_SIGNATURE_HEADER = "x-logres-signature";
export declare const LOGRES_TIMESTAMP_HEADER = "x-logres-timestamp";
export declare const LEGACY_SIGNATURE_HEADER = "x-flowcatalyst-signature";
export declare const LEGACY_TIMESTAMP_HEADER = "x-flowcatalyst-timestamp";
/**
 * Extract webhook signature and timestamp from a header record, preferring
 * `X-Logres-*` and falling back to legacy `X-FlowCatalyst-*`.
 */
export declare function extractWebhookHeaders(headers: Record<string, string | string[] | undefined>): {
    signature: string | string[] | undefined;
    timestamp: string | string[] | undefined;
};
export type WebhookSignatureErrorCode = "missing_secret" | "missing_signature" | "missing_timestamp" | "invalid_timestamp" | "timestamp_expired" | "timestamp_in_future" | "invalid_signature" | "missing_bearer" | "invalid_bearer";
/** Verification failure; `code` says exactly what to fix. */
export declare class WebhookSignatureError extends Error {
    readonly code: WebhookSignatureErrorCode;
    constructor(code: WebhookSignatureErrorCode, message: string);
}
export interface VerifyDeliverySignatureParams {
    /** Raw request body, exactly as received. */
    rawBody: string | Uint8Array;
    /** Value of the X-Logres-Signature (or legacy X-FlowCatalyst-Signature) header. */
    signature: string | string[] | null | undefined;
    /** Value of the X-Logres-Timestamp (or legacy X-FlowCatalyst-Timestamp) header. */
    timestamp: string | string[] | null | undefined;
    /** Your application service account's signing secret. */
    secret: string;
    /** Max age in seconds before a delivery is considered a replay. Default 300. */
    toleranceSeconds?: number;
    /**
     * Optional second gate, AND-ed with the signature (never a substitute for
     * it): when set, the delivery's Authorization header must be exactly
     * `Bearer <expectedBearerToken>` — your service account's webhook auth
     * token, sent by the platform alongside the signature.
     */
    expectedBearerToken?: string;
    /** Value of the Authorization header (required when expectedBearerToken is set). */
    authorization?: string | string[] | null | undefined;
}
/**
 * Verify a signed delivery; throws {@link WebhookSignatureError} on any
 * failure (fail-closed — an empty secret is an error, not a bypass).
 */
export declare function verifyDeliverySignature(params: VerifyDeliverySignatureParams): void;
//# sourceMappingURL=signature.d.ts.map