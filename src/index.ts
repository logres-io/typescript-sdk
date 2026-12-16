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

// Main client
export {
	LogresClient,
	type LogresConfig,
	FlowCatalystClient,
	type FlowCatalystConfig,
	type ClientCredentialsConfig,
	type UserTokenConfig,
	type RequestOptions,
} from "./client.js";

// Authentication
export { OidcTokenManager, type TokenManagerConfig } from "./auth.js";

// Error types
export type {
	SdkError,
	AuthenticationError,
	HttpError,
	ValidationError,
	NotFoundError,
	ForbiddenError,
	ConflictError,
	RateLimitError,
	OutcomeUnknownError,
	PartialFailureError,
} from "./errors.js";
export {
	authError,
	httpError,
	validationError,
	notFoundError,
	forbiddenError,
	conflictError,
	rateLimitError,
	outcomeUnknownError,
	mapHttpStatusToError,
	partialFailureError,
	isPartialFailureError,
} from "./errors.js";

// Field-worker token verification (offline; admin API is under Resource classes)
export {
	FieldTokenVerifier,
	verifyFieldToken,
	FieldError,
	FieldVerifierUnavailableError,
	FieldReason,
	type FieldReasonCode,
	type FieldPrincipal,
	type FieldActor,
	type FieldTokenVerifierConfig,
} from "./field/index.js";

// Resource classes
export {
	EventTypesResource,
	SearchableKeysResource,
	SubscriptionsResource,
	DispatchPoolsResource,
	ConnectionsResource,
	PlatformConfigResource,
	type RevealedSecret,
	RolesResource,
	PermissionsResource,
	ApplicationsResource,
	ClientsResource,
	PrincipalsResource,
	ScheduledJobsResource,
	AuditLogsResource,
	IngestionsResource,
	FieldWorkersResource,
	FieldDevicesResource,
	FieldPoliciesResource,
	FieldTokensResource,
	type FieldWorkerDto,
	type FieldWorkerListResponse,
	type FieldWorkerFilters,
	type EnsureFieldWorkerRequest,
	type UpdateFieldWorkerRequest,
	type ResetFieldWorkerPinRequest,
	type FieldWorkerPhotoImage,
	type FieldWorkerPhotoSize,
	type FieldUnlockKey,
	type FieldUnlockKeyListResponse,
	type FieldDeviceDto,
	type FieldDeviceListResponse,
	type FieldDeviceFilters,
	type CreateEnrolmentCodeRequest,
	type FieldEnrolmentCode,
	type FieldPolicyDto,
	type PutFieldPolicyRequest,
	toPutFieldPolicyRequest,
	type FieldTokenIntrospection,
	type Ingestion,
	type IngestionDefinition,
	type IngestionSource,
	type IngestionSplit,
	type IngestionTarget,
	type CreateIngestionRequest,
	type UpdateIngestionRequest,
	type SaveIngestionVersionRequest,
	type ApplyIngestionSetRequest,
	type TestIngestionRequest,
	type IngestionFailure,
	type IngestionSaveOutcome,
	type IngestionSecretList,
	type FailureFilters,
} from "./resources/index.js";

// Scheduled-job runner (handler registration + lock + completion callback).
export {
	ScheduledJobRunner,
	type ScheduledJobEnvelope,
	type Handler as ScheduledJobHandler,
	type HandlerContext as ScheduledJobHandlerContext,
	type RunnerOptions as ScheduledJobRunnerOptions,
	type RunResult as ScheduledJobRunResult,
	type SignedFiringHeaders as ScheduledJobSignedHeaders,
} from "./runner/scheduled-job-runner.js";
export {
	type LockProvider,
	type LockHandle,
	NoOpLockProvider,
	InMemoryLockProvider,
} from "./runner/lock-provider.js";
export {
	PgLockProvider,
	type PgLockProviderOptions,
} from "./runner/pg-lock-provider.js";
export {
	RedisLockProvider,
	type RedisLockCommandable,
	type RedisLockProviderOptions,
} from "./runner/redis-lock-provider.js";
export {
	CREATE_LOCK_TABLE_SQL,
	initLockSchema,
	initLockSchemaWithTable,
} from "./runner/lock-schema.js";

// Cache — pluggable key-value cache with required TTL. Three backends:
// MemoryCacheStore (default for tests/dev), PgCacheStore (node-postgres-
// compatible), RedisCacheStore (ioredis-compatible).
export {
	CacheError,
	type CacheStore,
	MemoryCacheStore,
	PgCacheStore,
	RedisCacheStore,
	type RedisCommandable,
	type RedisCacheStoreOptions,
	CREATE_CACHE_TABLE_SQL,
	initCacheSchema,
	initCacheSchemaWithTable,
} from "./cache/index.js";

// Scheduled-job DTOs (re-exported here so consumers don't need to drill in).
export type {
	ScheduledJob,
	ScheduledJobInstance,
	ScheduledJobInstanceLog,
	ScheduledJobStatus,
	TriggerKind,
	InstanceStatus,
	CompletionStatus,
	LogLevel,
	CreateScheduledJobRequest,
	UpdateScheduledJobRequest,
	ListJobsFilters,
	ListInstancesFilters,
	FireRequest,
	InstanceLogRequest,
	InstanceCompleteRequest,
	PaginatedJobs,
	PaginatedInstances,
} from "./resources/scheduled-jobs.js";

// Re-export generated types for convenience
export type * from "./generated/types.gen.js";

// Generated operation functions. The portal-user surface is re-exported by
// name (pass them to LogresClient.request(...)); the full generated
// surface is available under the `api` namespace — a namespace export
// rather than `export *` so generated names can never collide with (or be
// silently dropped by) the package root's own exports.
export {
	ensurePortalUser,
	listPortalUsers,
	activatePortalUser,
	deactivatePortalUser,
	deletePortalUser,
} from "./generated/sdk.gen.js";
export * as api from "./generated/sdk.gen.js";

// Outbox - transactional outbox pattern
export { OutboxManager, OutboxStatus } from "./outbox/index.js";
export type {
	OutboxDriver,
	OutboxMessage,
	OutboxStatusCode,
	MessageType,
} from "./outbox/index.js";
export { CreateEventDto } from "./outbox/index.js";
export { CreateDispatchJobDto, type DispatchMode } from "./outbox/index.js";
export type { DispatchJobKind } from "./outbox/index.js";
export { CreateAuditLogDto } from "./outbox/index.js";
export type { OutboxManagerOptions } from "./outbox/index.js";

// Push to clients through the push gateway — PUSH outbox rows, topic rules +
// ticket keys (synced with the other definitions), ticket minting.
export {
	CreatePushDto,
	PushError,
	PushErrorCode,
	type PushErrorCodeValue,
	type PushPayload,
	DEFAULT_PUSH_MAX_DATA_BYTES,
	MAX_PUSH_DATA_BYTES,
	PUSH_NOTIFY_CHANNEL,
	TicketKey,
	TicketMinter,
	TicketError,
	TICKET_AUDIENCE,
	MAX_TICKET_TTL_SECONDS,
	DEFAULT_TICKET_TTL_SECONDS,
	MAX_TICKET_TOPICS,
	pushKeysJwks,
	type MintTicketOptions,
	type TicketJwks,
	type TicketPublicJwk,
	type PushDefinition,
	type PushRuleDefinition,
} from "./push/index.js";
export { generateTsid, isValidTsid } from "./outbox/index.js";
export { PgOutboxDriver, PUSH_INSERT_SQL } from "./outbox/index.js";
export type {
	PgQueryable,
	PgPoolLike,
	PgPoolClientLike,
} from "./outbox/index.js";

// Use-case envelope — domain-driven write pattern with outbox dispatch.
// Exported as a namespace to avoid clashing with neverthrow's `Result` and the
// HTTP `ValidationError`/`NotFoundError` types. Typical usage:
//
//   import { usecase } from "@logres/sdk";
//   const shipOrder: usecase.Operation<ShipOrderCommand, OrderShipped> = {
//     authorize: usecase.publicAuthorize,
//     async execute(cmd, ctx) { ...; return usecase.Plan.save(order, orderRepo, event); },
//   };
//   const uow = new usecase.OutboxUnitOfWork({ outboxManager });
//   const result = await usecase.run(uow, shipOrder, cmd, ctx);
//
export * as usecase from "./usecase/index.js";

// Sync — declarative definitions (roles, event types, subscriptions,
// dispatch pools, principals) pushed to the platform per application.
// See `docs/syncing-definitions.md` for structure conventions.
//
//   import { sync, LogresClient } from "@logres/sdk";
//   const set = sync.defineApplication("orders").withRoles([...]).build();
//   await client.definitions().sync(set);
//
export * as sync from "./sync/index.js";

// Feature flags — deterministic evaluator & typed BOOL/ENUM declarations.
export * as flags from "./flags/index.js";

// File signing & verification — fc-file-sig/v1 (classical + opt-in ML-DSA-65 hybrid).
export * as filesign from "./filesign/index.js";

// Re-export neverthrow utilities for convenience
export { ok, err, Result, ResultAsync } from "neverthrow";

// Delivery-signature verification (scheduled-job firings + dispatch webhooks).
export {
	LOGRES_SIGNATURE_HEADER,
	LOGRES_TIMESTAMP_HEADER,
	LEGACY_SIGNATURE_HEADER,
	LEGACY_TIMESTAMP_HEADER,
	extractWebhookHeaders,
	verifyDeliverySignature,
	WebhookSignatureError,
	type WebhookSignatureErrorCode,
	type VerifyDeliverySignatureParams,
} from "./webhook/signature.js";
export {
	parseDelivery,
	contextValue,
	DeliveryParseError,
	type ContextEntry,
	type Delivery,
	type DeliveryParseErrorCode,
} from "./webhook/delivery.js";
