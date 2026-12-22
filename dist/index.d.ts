/**
 * Logres SDK for TypeScript/JavaScript
 *
 * A typed client library for the Logres platform with neverthrow
 * for explicit error handling.
 *
 * @example
 * ```typescript
 * import { LogresClient } from '@logres/sdk';
 *
 * const client = new LogresClient({
 *   baseUrl: 'https://your-instance.logres.io',
 *   clientId: 'your_client_id',
 *   clientSecret: 'your_client_secret',
 * });
 *
 * // All methods return ResultAsync for typed error handling
 * const result = await client.eventTypes().list();
 *
 * // Pattern matching on results
 * result.match(
 *   (eventTypes) => console.log('Success:', eventTypes),
 *   (error) => {
 *     switch (error.type) {
 *       case 'validation':
 *         console.error('Validation error:', error.errors);
 *         break;
 *       case 'not_found':
 *         console.error('Not found:', error.message);
 *         break;
 *       default:
 *         console.error('Error:', error.message);
 *     }
 *   }
 * );
 *
 * // Or use isOk/isErr guards
 * if (result.isOk()) {
 *   console.log('Event types:', result.value);
 * }
 * ```
 *
 * @packageDocumentation
 */
export { LogresClient, type LogresConfig, FlowCatalystClient, type FlowCatalystConfig, type ClientCredentialsConfig, type UserTokenConfig, type RequestOptions, } from "./client.js";
export { OidcTokenManager, type TokenManagerConfig } from "./auth.js";
export type { SdkError, AuthenticationError, HttpError, ValidationError, NotFoundError, ForbiddenError, ConflictError, RateLimitError, OutcomeUnknownError, PartialFailureError, } from "./errors.js";
export { authError, httpError, validationError, notFoundError, forbiddenError, conflictError, rateLimitError, outcomeUnknownError, mapHttpStatusToError, partialFailureError, isPartialFailureError, } from "./errors.js";
export { FieldTokenVerifier, verifyFieldToken, FieldError, FieldVerifierUnavailableError, FieldReason, type FieldReasonCode, type FieldPrincipal, type FieldActor, type FieldTokenVerifierConfig, } from "./field/index.js";
export { EventTypesResource, SearchableKeysResource, SubscriptionsResource, DispatchPoolsResource, ConnectionsResource, PlatformConfigResource, type RevealedSecret, RolesResource, PermissionsResource, ApplicationsResource, ClientsResource, PrincipalsResource, ScheduledJobsResource, AuditLogsResource, IngestionsResource, FieldWorkersResource, FieldDevicesResource, FieldPoliciesResource, FieldTokensResource, type FieldWorkerDto, type FieldWorkerListResponse, type FieldWorkerFilters, type EnsureFieldWorkerRequest, type UpdateFieldWorkerRequest, type ResetFieldWorkerPinRequest, type FieldWorkerPhotoImage, type FieldWorkerPhotoSize, type FieldUnlockKey, type FieldUnlockKeyListResponse, type FieldDeviceDto, type FieldDeviceListResponse, type FieldDeviceFilters, type CreateEnrolmentCodeRequest, type FieldEnrolmentCode, type FieldPolicyDto, type PutFieldPolicyRequest, toPutFieldPolicyRequest, type FieldTokenIntrospection, type Ingestion, type IngestionDefinition, type IngestionSource, type IngestionSplit, type IngestionTarget, type CreateIngestionRequest, type UpdateIngestionRequest, type SaveIngestionVersionRequest, type ApplyIngestionSetRequest, type TestIngestionRequest, type IngestionFailure, type IngestionSaveOutcome, type IngestionSecretList, type FailureFilters, } from "./resources/index.js";
export { ScheduledJobRunner, type ScheduledJobEnvelope, type Handler as ScheduledJobHandler, type HandlerContext as ScheduledJobHandlerContext, type RunnerOptions as ScheduledJobRunnerOptions, type RunResult as ScheduledJobRunResult, type SignedFiringHeaders as ScheduledJobSignedHeaders, } from "./runner/scheduled-job-runner.js";
export { type LockProvider, type LockHandle, NoOpLockProvider, InMemoryLockProvider, } from "./runner/lock-provider.js";
export { PgLockProvider, type PgLockProviderOptions, } from "./runner/pg-lock-provider.js";
export { RedisLockProvider, type RedisLockCommandable, type RedisLockProviderOptions, } from "./runner/redis-lock-provider.js";
export { CREATE_LOCK_TABLE_SQL, initLockSchema, initLockSchemaWithTable, } from "./runner/lock-schema.js";
export { CacheError, type CacheStore, MemoryCacheStore, PgCacheStore, RedisCacheStore, type RedisCommandable, type RedisCacheStoreOptions, CREATE_CACHE_TABLE_SQL, initCacheSchema, initCacheSchemaWithTable, } from "./cache/index.js";
export type { ScheduledJob, ScheduledJobInstance, ScheduledJobInstanceLog, ScheduledJobStatus, TriggerKind, InstanceStatus, CompletionStatus, LogLevel, CreateScheduledJobRequest, UpdateScheduledJobRequest, ListJobsFilters, ListInstancesFilters, FireRequest, InstanceLogRequest, InstanceCompleteRequest, PaginatedJobs, PaginatedInstances, } from "./resources/scheduled-jobs.js";
export type * from "./generated/types.gen.js";
export { ensurePortalUser, listPortalUsers, activatePortalUser, deactivatePortalUser, deletePortalUser, } from "./generated/sdk.gen.js";
export * as api from "./generated/sdk.gen.js";
export { OutboxManager, OutboxStatus } from "./outbox/index.js";
export type { OutboxDriver, OutboxMessage, OutboxStatusCode, MessageType, } from "./outbox/index.js";
export { CreateEventDto } from "./outbox/index.js";
export { CreateDispatchJobDto, type DispatchMode } from "./outbox/index.js";
export type { DispatchJobKind } from "./outbox/index.js";
export { CreateAuditLogDto } from "./outbox/index.js";
export type { OutboxManagerOptions } from "./outbox/index.js";
export { CreatePushDto, PushError, PushErrorCode, type PushErrorCodeValue, type PushPayload, DEFAULT_PUSH_MAX_DATA_BYTES, MAX_PUSH_DATA_BYTES, PUSH_NOTIFY_CHANNEL, TicketKey, TicketMinter, TicketError, TICKET_AUDIENCE, MAX_TICKET_TTL_SECONDS, DEFAULT_TICKET_TTL_SECONDS, MAX_TICKET_TOPICS, pushKeysJwks, type MintTicketOptions, type TicketJwks, type TicketPublicJwk, type PushDefinition, type PushRuleDefinition, } from "./push/index.js";
export { generateTsid, isValidTsid } from "./outbox/index.js";
export { PgOutboxDriver, PUSH_INSERT_SQL } from "./outbox/index.js";
export type { PgQueryable, PgPoolLike, PgPoolClientLike, } from "./outbox/index.js";
export * as usecase from "./usecase/index.js";
export * as sync from "./sync/index.js";
export * as flags from "./flags/index.js";
export * as filesign from "./filesign/index.js";
export { ok, err, Result, ResultAsync } from "neverthrow";
export { LOGRES_SIGNATURE_HEADER, LOGRES_TIMESTAMP_HEADER, LEGACY_SIGNATURE_HEADER, LEGACY_TIMESTAMP_HEADER, extractWebhookHeaders, verifyDeliverySignature, WebhookSignatureError, type WebhookSignatureErrorCode, type VerifyDeliverySignatureParams, } from "./webhook/signature.js";
export { parseDelivery, contextValue, DeliveryParseError, type ContextEntry, type Delivery, type DeliveryParseErrorCode, } from "./webhook/delivery.js";
//# sourceMappingURL=index.d.ts.map