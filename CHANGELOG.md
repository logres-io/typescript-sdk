# Changelog

Notable changes to `@flowcatalyst/sdk`. Releases are tagged
`typescript-sdk/vX.Y.Z` in the platform repository.

## Unreleased

### Fixed
- `FieldTokenVerifier` also accepts field access tokens with `typ` `logres-field+jwt` (as well as `fc-field+jwt`); every other check is unchanged.

### Changed
- An event no longer carries a `deduplicationId` unless you set one (owner
  ruling 2026-12-19). `CreateEventDto.toPayload(rowId)` no longer falls back to
  the outbox row id (the argument is still accepted and ignored), and both
  `OutboxUnitOfWork`s (plain and Effect) no longer set `${eventType}-${eventId}`.
  The event's id now makes a resend the same event: the outbox poller sends the
  row id as the event's id. `withDeduplicationId()` is opt-in value
  deduplication, for the same business fact produced twice under different ids
  (e.g. `` `order-shipped:${orderId}` ``); the platform drops a second event with
  the same value stored in the last 24 hours by default (`LOGRES_EVENT_DEDUPLICATION_WINDOW`). `withDeduplicationId("")` (or a
  blank string) means none. Release order: needs a platform and outbox poller
  from this release; an older poller does not send the row id as the event's
  id, so a resend through it is not deduplicated.

### Added
- A domain event can supply its own deduplication id: `DomainEvent` has an
  optional `deduplicationId` (a property or a getter). Both
  `OutboxUnitOfWork`s (plain and Effect) write a non-blank value as the event's
  `deduplicationId`; an empty or blank value, or none, writes nothing. The
  platform checks it against events of the same client and the same
  application stored in the last 24 hours by default (`LOGRES_EVENT_DEDUPLICATION_WINDOW`).

## 0.35.0

### Changed
- `subscriptions().pause(id)` now **holds** the subscription on a platform
  with the 2026-12-10 states: jobs are still created for its events and wait,
  pending, until `resume(id)`. Before, a paused subscription made no jobs; that
  is now `disable(id)`, and existing PAUSED subscriptions are migrated to
  DISABLED by the platform. `resume` refuses a DISABLED subscription (409
  `SUBSCRIPTION_DISABLED`).
- The outbox leaves `clientCode` out of an event or audit log whose client
  code is `_platform` (`PLATFORM_CLIENT_CODE`), as dispatch jobs and pushes
  already did: it is no client's identifier, and the platform skipped or
  refused such rows (the framework's write-path contract, section 7,
  2026-12-10). The pinned `outbox-push.json` is the framework's again.

### Added
- `subscriptions().disable(id)` / `enable(id)` (no jobs are made while
  disabled; replay stays available after enabling; `enable` refuses a PAUSED
  subscription with 409 `SUBSCRIPTION_PAUSED`).
- `connections().disable(id)` / `enable(id)`, returning the connection like
  `pause`/`activate`: a DISABLED connection's subscriptions make no jobs and a
  new dispatch job naming it is refused with 409 `CONNECTION_DISABLED`.
  `UpdateConnectionRequest.status` accepts `"DISABLED"`.
- `Delivery.contextData`: the envelope's `contextData` (the event's context data,
  or a directly created dispatch job's metadata) as `ContextEntry[]`
  (`{ key, value }`), in the order sent. Always an array: `[]` when absent (a
  platform older than 2026-12-10) or `null`, so a parsed delivery now has four
  members where it had three. `contextValue(delivery, key)` returns the first
  entry's value or `undefined`. A malformed `contextData` throws
  `DeliveryParseError` with `invalid_member`.
- Synthetic users, in the generated types the `principals()` resource uses:
  `CreateUserRequest` gains `synthetic` and `generatePassword`, a principal
  `synthetic` and, on the answer to a create that asked for one,
  `generatedPassword` (shown once; never log it). `ResetPasswordRequest`
  gains `generatePassword` and its `newPassword` is optional; the generated
  `ResetPasswordResponse` carries `generatedPassword` (`resetPassword` still
  resolves to `unknown`). `PrincipalFilters` gains `synthetic` (`"true"` or
  `"false"`). Needs a platform with synthetic users.

## 0.33.0

### Added
- Searchable keys in the definition sync: `defineApplication(...).withSearchableKeys(["order", "shipment"])`
  declares the tag keys the platform indexes; the sync posts them to
  `/api/applications/{appCode}/searchable-keys/sync` right after event types
  (honouring `removeUnlisted`; `skipSearchableKeys` opts out), the result gains
  `searchableKeys`, and `client.searchableKeys().sync(...)` is the resource call.
  Keys listed twice are sent once.

## 0.32.0

### Security
- `PgSessionStore` / `RedisSessionStore` now store only `h1:` + base64url
  SHA-256 of the session id (the `sid` column / Redis key), never the id the
  cookie carries. Existing raw-keyed sessions are re-keyed on first read
  (`acceptLegacySessionIds`, default `true`; set `false` one session lifetime
  after upgrading). The stored payload still holds access/refresh tokens in
  clear; protect the table/keyspace accordingly.

### Changed
- `CookieSessionStore.write()` throws `SessionCookieTooLargeError` and sets no
  cookie when the cookie's name and value would be over 4096 bytes
  (`MAX_COOKIE_BYTES`). Before, the oversized cookie was sent, the browser
  ignored it, and the user was sent round the login again. An ML-DSA-65
  access token (about 5 KB) never fits: use `PgSessionStore` or
  `RedisSessionStore` with those.
- Bearer and ID-token verification accepts ML-DSA-65 next to RS256 and EdDSA
  (Node.js >= 24.7.0 and jose >= 6.1.0; otherwise such a token is refused with
  an error that names the missing support). HS*, ES*, PS* and `none` are
  refused.

## 0.30.0

### Added
- `CreateDispatchJobDto.of(code, targetUrl)`: the framework write-path entry
  point the shared outbox conformance vector pins (kind `TASK`, source = the
  code's application segment, payload `{}` as `application/json`, `dataOnly`
  false, no `timeoutSeconds` / `maxRetries` unless set), written in the
  vector's member order and validated before it is written. New withers
  `withId`, `withKind`, `withSource`, `withPayload(text, contentType)`,
  `withJsonPayload`, `withPlatformClientId`, `withClientCode`,
  `withSubscriptionId`, `withServiceAccountId`, `withDispatchPoolId`,
  `withDescriptor`, plus `validate()`. A caller-chosen `id` is the job id and
  the outbox row id; `OutboxManager` returns it. An `of` job that names no
  client takes the manager's `clientCode` (none under `_platform`). Every
  DISPATCH_JOB row and refusal in the vector is now checked from this SDK.
  `create(source, code, targetUrl, payload, dispatchPoolId)` is unchanged:
  same defaults (`dataOnly` true, `timeoutSeconds` 30, `maxRetries` 5), same
  member order and bytes, same validation (qualified code only).
- `DispatchJobKind` type. `toLong` / `fromLong` helpers in the TSID module
  (BigInt) to decode / encode the 64-bit value.
- `Delivery<T>` and `parseDelivery(rawBody)`: a typed delivery envelope and a
  validating parser (`DeliveryParseError` with a `code`). Also exported from the
  package root. Not for data-only subscriptions (raw payload, no envelope).

### Changed
- TSID layout now matches the Go and Java SDKs: bits 63..22 are Unix-epoch
  milliseconds (42 bits), bits 21..10 a 12-bit sequence (random start in each
  new millisecond, +1 within it, borrowing the next millisecond after 4096, never
  going backwards if the clock does), bits 9..0 10 random bits from
  `crypto.getRandomValues`. Ids are now strictly increasing within a process
  (previously 22 random bits since 2020-01-01, unordered within a millisecond).
  Ordering note: the old layout counted milliseconds since 2020, the new one
  since 1970, so every old id is numerically smaller than every new one; new ids
  sort after all old ones and nothing breaks. `generate`, `generateWithPrefix`
  and `isValid` are unchanged.
- Type-only: `CreateDispatchJobDto.timeoutSeconds` / `maxRetries` are
  `number | null` and `dispatchPoolId` is `string | null` (null on `of` jobs,
  where the platform's defaults apply); `create` jobs always hold numbers/a pool.
- `CreateEventDto.create(type, data)` takes any JSON value for `data`, strings
  included (was `Record<string, unknown>`; object callers still type-check).
  Objects and arrays are encoded exactly as before; strings, numbers, booleans
  and `null` are written as the JSON value itself. A string is a string value,
  not pre-serialised JSON, and a string whose text is a JSON object or array
  arrives as that object (the platform unwraps it). `undefined`, functions,
  symbols, `bigint`, non-finite numbers and unserialisable values throw a
  `TypeError`.

## 0.26.0

Additive. These need a platform that has unlock keys (migration 129); the
generated client was also refreshed from the platform's current API document,
so it carries the routes added since 0.25.0 (credential publication, payload
offload members) as well.

### Added (field-worker unlock keys)
- **Unlock keys** (`docs/field-unlock-keys-spec.md`): `fieldWorkers().listUnlockKeys(id)`
  and `revokeUnlockKey(id, unlockKeyId)` (on an already revoked key it ends the
  sessions the key left); the device's `unlockKey` (`FieldUnlockKey | null`); types
  `FieldUnlockKey` and `FieldUnlockKeyListResponse`.
- The policy's `unlockKeysEnabled` and `unlockKeyAttestation` (`NONE` or
  `REQUIRED`); `pinReauthDays` accepts 0 (never) and defaults to 0.
- `fieldPolicies().update(clientId, change)` (reads the policy, applies `change`,
  writes every member back) and `toPutFieldPolicyRequest(policy)`.
- Events `platform:iam:field-unlock-key:registered` and `:revoked` exist on the
  platform; this SDK lists no platform event types, so nothing changes here.

### Policy updates
- A policy PUT replaces the policy. Before, `put(clientId, { requireAttestation: true })`
  set the unlock-key settings to nothing because there were none; now a request that
  leaves `unlockKeysEnabled` out switches unlock keys off, revokes the client's keys
  and signs those workers out. Use `update`, or `toPutFieldPolicyRequest(await get(...))`.
  `put` itself is unchanged and still sends exactly what it is given.

## 0.25.0

### Added (field-worker photos)
- **Photos** (`docs/field-worker-photo-spec.md`): `fieldWorkers().setPhoto`
  (the image as the request body, with its content type), `getPhoto` (bytes,
  `etag`, and `notModified` for a 304 to `ifNoneMatch`: the generated client reads an
  image as a Blob and treats a 304 as an error, so these are written by hand) and
  `removePhoto`; `fieldPolicies().deletePhotos(clientId)`; the worker's `photo`;
  the policy's `photosEnabled` and `workerMaySetOwnPhoto` (a PUT replaces the
  policy: a member left out takes its default, `photosEnabled` true and
  `workerMaySetOwnPhoto` false). They need a platform that has the photo routes.

## 0.24.0

Behaviour change: a platform token or DPoP proof re-spelled after it was
issued no longer verifies (below). Everything else is additive. The
field-worker additions need a platform that generates worker codes to take
effect (an older one refuses a creation without `workerCode` with 400); the
app-binary calls need a platform with their routes.

### Changed (token spelling)
- **A platform token or a DPoP proof verifies only in the spelling it was
  issued in** (`docs/wire-contract.md`, "Token spelling"). `FieldTokenVerifier`
  and the Fastify plugin's OIDC client (`verify` for bearer and exchanged
  access tokens, `verifyIdToken` for the platform's ID tokens) decoded with
  jose and `Buffer.from(s, "base64url")`, which ignore the spare bits of a
  segment's last character and accept `=` padding (Node's also `+`, `/` and
  whitespace), so one token had many spellings that verified. Now every
  segment, and a proof key's `x` and `y`, must be canonical base64url
  (URL-safe alphabet, no `=`, no whitespace, spare bits zero), checked on the
  text first: a re-spelled field token is `malformed`, a re-spelled proof, or
  one with whitespace around it, `invalid_proof`, and a re-spelled access or
  ID token is refused like a bad signature. Whitespace around the
  `Authorization` header value is still trimmed (the header's framing).
  Nothing the platform issues is affected: its tokens and the field
  libraries' proofs are written by standard encoders and are always
  canonical, and the shared vectors in `api/field-fixtures/cases.json`,
  minted before the change, all still verify. What stops working is only a
  token or proof someone re-spelled after it was issued, or a proof from a
  signer of your own with a non-standard base64url encoder.

### Added
- `fieldWorkers().ensure()` without `workerCode`: the platform generates the
  code (three letters, then the client policy's `workerCodeDigits` digits,
  e.g. `KTM482`) and the response's `workerCode` carries it. The generated
  `EnsureFieldWorkerRequest.workerCode` is now optional.
- `EnsureFieldWorkerRequest.idempotencyKey` (only without a code): a repeat
  with the same key answers the worker the first call made. `ensure()` marks
  such a request repeatable, so it is retried after a lost answer; a creation
  without a code and without a key is not, and ends with `outcome_unknown`. A
  request with a `workerCode` is sent exactly as before.
- `workerCodeDigits` (3 to 6, default 3) on `PutFieldPolicyRequest` and
  `FieldPolicyResponse`.
- Generated client refreshed from the platform spec: app binaries and install
  links (`putAppBinaryFile`, `getAppBinaryFile`, `publishAppBinary`,
  `listAppBinaries`, `getAppBinary`, `checkAppBinaryForRuntimeVersion`,
  `listAppInstallLinks`, `createAppInstallLink`, `replaceAppInstallLink`,
  `removeAppInstallLink` and their types), `requireBinary` on
  `PublishUpdateRequest` and `binariesOnBranch` on `AppUpdateResponse`.
  Additive; needs a platform with the routes for the new calls.

## 0.23.0

Breaking: the return type of `applications().provisionServiceAccount()`;
`applications().updateClientConfig()` is removed; a POST that may have been
applied is no longer sent again, and ends with the new `outcome_unknown` error
(a new member of `SdkError`). Needs a platform with
`GET /api/applications/{id}/service-account` for `getServiceAccount()`.

### Changed (breaking)
- `applications().provisionServiceAccount(id)` now resolves to the generated
  `ApplicationProvisionServiceAccountResponse`, the shape the platform sends:
  `{ message, serviceAccount: { principalId, name, oauthClient: { id, clientId, clientSecret }, webhook?: { authToken, signingSecret } } }`.
  It was typed as `{ serviceAccountId, clientId, clientSecret }`, which the
  platform never sent, so those fields were `undefined` at run time. Adapt:
  `res.clientId` becomes `res.serviceAccount.oauthClient.clientId`,
  `res.clientSecret` becomes `res.serviceAccount.oauthClient.clientSecret`,
  and `res.serviceAccountId` becomes `res.serviceAccount.principalId` (the
  SERVICE principal, `prn_…`). New: `res.serviceAccount.webhook.signingSecret`
  (what `verifyDeliverySignature` and `ScheduledJobRunner` verify with) and
  `.authToken`, shown this once.
- Generated client refreshed from the platform spec: the app-updates API
  (`listAppUpdateBranches`, `listAppUpdates`, `getAppUpdate`, `publishAppUpdate`,
  `republishAppUpdate`, `setAppUpdateRollout`, `rollbackAppUpdates`,
  `findMissingAppUpdateFiles`, `putAppUpdateFile` and their types), the optional
  `time` on `BatchEventItem`, `webhook` on `ApplicationServiceAccountCredentials`.
  The types `RawEventResponse`, `RawEventResponseWritable` and
  `RawDispatchJobResponse` are gone: no operation used them (they belonged to
  routes the spec does not publish). Also new: `getApplicationServiceAccount`.
- **Retries follow the request's repeatability.** Before, every request was
  retried on 408, 429, 502, 503 and 504 whatever its method, so a POST the
  platform had applied was sent again when a gateway lost its answer: a
  `provisionServiceAccount` retried after a 502 was refused
  `409 ALREADY_PROVISIONED` and the first answer's one-time secrets were gone;
  a create could make a duplicate. Now GET, HEAD, OPTIONS, PUT and DELETE, and
  the POSTs the SDK marks repeatable (the declarative syncs,
  `principals().syncUsers`, `fieldTokens().introspect`), are retried on
  502/503/504 and on a connection failure or timeout after sending; every
  other POST is sent once and ends with
  `{ type: "outcome_unknown", message, method, url, status?, body?, cause? }`.
  408 and 429 are still retried for every request, and a connection that was
  never made (DNS failure, refused, connect timeout) now is too (network
  errors were never retried before). A DELETE whose retry answers 404 after an
  unknown outcome succeeds. `retryAttempts` and `retryDelay` keep their names,
  defaults and meaning. Adapt: where you create or change something, handle
  `outcome_unknown` by reading the state (after a provisioning,
  `applications().getServiceAccount(id)`) before sending again; a POST that
  timed out or lost its connection now reports `outcome_unknown` (with the
  `timeout` or network error as `cause`) instead of `timeout` / `network`. An
  exhaustive `switch` on `SdkError["type"]` must add `"outcome_unknown"`.
  `client.request(fn, { repeatable: true })` marks a custom POST that is safe
  to send twice (`RequestOptions`, exported); a `fn` that calls `fetch` itself
  passes `{ method, path }` so the rule knows what it sent. README, "Retries".

### Fixed
- `applications().getServiceAccount(id)` called
  `GET /api/applications/{id}/service-account`, which the platform did not
  have (only the `POST` that attaches an account is there), so it always failed
  (405). The platform now has the route; the method calls it through the
  generated client and resolves to the generated `ServiceAccountResponse`, the
  body of `GET /api/service-accounts/{id}`: the account's own `id` (`sac_…`),
  `code`, `name`, `principalId` (the SERVICE principal, which is what the
  application's `serviceAccountId` holds), `oauthClientId` and the rest; never
  a secret. Its hand-written type had only `id`, `code`, `name`,
  `description`, `active`, `applicationId`, `createdAt`, so code using them
  compiles unchanged. An application without an account is `not_found`.
  Against a platform that predates the route it still fails, with 405.
- A test (`tests/wrapper-paths.test.ts`) now reads every hand-written wrapper
  and fails when one calls a path or method that is not in the spec the
  package carries.

### Removed (breaking)
- `applications().updateClientConfig(id, clientId, data)` and its
  `ClientConfigRequest` type: it sent `PUT /api/applications/{id}/clients/{clientId}`,
  which the platform has never had, so it could only fail. Adapt:
  `enableForClient(id, clientId)` / `disableForClient(id, clientId)` for
  `enabled`; the platform's API has no way to set `baseUrlOverride` or `config`
  (the Go SDK dropped the method for the same reason).

## 0.22.0 and earlier

These entries were written under "Unreleased" and shipped in the releases up
to `typescript-sdk/v0.22.0`.

Additive: no signature breaks (new parameters are optional).

### Security (behaviour changes)
- Fastify plugin: the `fc_oauth_state` cookie could be replayed as the session cookie and authenticated an anonymous caller. Cookie payloads now carry `purpose` and `cookie` (name) inside the encrypted JSON (envelope unchanged, so old and new versions interoperate during a rolling deploy); `CookieSessionStore` rejects a mismatched purpose or cookie name, and legacy payloads that are state-shaped (`principal.id === "_oauth_state"`) or have an empty access token. Two registrations sharing one secret no longer accept each other's newly written cookies. New optional `CookieSessionStoreOptions.purpose` (default `"session"`).
- `returnTo` and relative logout `redirectTo` are now validated as same-origin paths (single leading `/`, no backslash, no control characters, stays on origin); otherwise `/`. New option `allowedLogoutRedirectOrigins` (default unset = absolute logout targets still honoured). Exported `sanitizeReturnTo`/`isSafeLocalPath`/`resolveLogoutRedirect` from the plugin module.
- Bearer path: a token with no `token_use` that is ID-token-shaped (`nonce`, `auth_time`, `at_hash`, or `azp` equal to its single `aud`) is now rejected. New option `acceptIdTokenAsBearer` (default `false`) restores the old behaviour. The `expectedAudience` doc now states the real default (none: audience unchecked).
- `ScheduledJobRunner`: new `processSigned(rawBody, headers)` verifies the platform's HMAC signature (reusing `verifyDeliverySignature`). New options `signingSecret` and `requireSignature` (default `false`). With `signingSecret` set, `process(envelope)` returns 401 (use `processSigned`). With no secret, both run as before and log one warning per runner. `RunResult` status now includes `401`.

### Fixed
- Events written through `OutboxManager` now carry `deduplicationId` = the outbox row id unless `withDeduplicationId` sets one, so a batch the outbox processor sends again no longer creates duplicate events (as the Go and Java SDKs do). `CreateEventDto.toPayload(rowId?)` takes the row id.

### Push to clients (push gateway)
- `PUSH` outbox rows: `CreatePushDto` and `OutboxManager.createPush` /
  `createPushes`. Validated at write (`PushError`: `TOPIC_INVALID`,
  `TYPE_INVALID`, `TYPE_RESERVED`, `DATA_INVALID`, `DATA_NOT_OBJECT`,
  `DATA_TOO_LARGE`, ...), message group = topic unless `withMessageGroup` /
  `withUngrouped`, `pushId` = row id. `OutboxManager` takes an optional
  `{ clientCode }` (the default client of a push). Passes the shared
  `outbox-push.json` vector.
- `PgOutboxDriver` writes `PUSH` rows with `pg_notify('fc_outbox_push')` in the
  same statement, so the platform's outbox processor wakes at commit. Other
  drivers and databases fall back to the processor's poll.
- `usecase.Plan.andPush(plan, ...pushes)`: pushes written in the plan's
  transaction, after the event.
- `defineApplication(...).withPush({ rules, keys })`, `DefinitionSet.push`,
  `SyncOptions.skipPush`, `SyncResult.push` and
  `client.definitions().syncPush(appCode, push)`: topic rules and ticket keys,
  `POST /api/applications/{appCode}/push/sync` (a full replace).
- `TicketMinter` / `TicketKey`: mint push tickets from a `kid:base64url-seed`
  Ed25519 key and export the JWKS for sync. Reproduces the framework's
  `conformance/push/tickets.json` tickets byte for byte.
- Generated client refreshed from the platform spec (push sync, push settings).

### Dispatch jobs
- Fix: the outbox `DISPATCH_JOB` payload sends `metadata` as the platform's list
  of `{key, value}` (insertion order). It was sent as a JSON object, which the
  platform had to convert on forward.
- `connectionId` and `idempotencyKey` were already sent and are now honoured by
  the platform: the connection's service account signs a subscription-less job,
  and a repeated key answers the first job's id instead of creating another
  (within the job's application and client; at most 100 characters).
- Metadata keeps the order pairs were added in, integer-like keys included (an
  object reorders those first). New `withMetadata(key, value)` overload; an
  existing key keeps its place and takes the new value. `metadata` is now a
  read-only object view of the new `metadataPairs`.
- `headers`, `retryStrategy`, `scheduledFor` and `expiresAt` (and their withers)
  are deprecated and no longer sent: the batch route never honoured them.

### Field workers
- `FieldTokenVerifier` / `verifyFieldToken` and `FieldPrincipal`: offline
  verification of field-worker access tokens (RS256, `typ fc-field+jwt`,
  `token_use field`, `aud` = app code) and their DPoP proofs (ES256, RFC 7638
  `jkt` binding, `htm`/`htu`/`ath`, `iat` window). `FieldError.reason` is one of
  the shared `FieldReason` strings; `pcr` tokens are refused. Key discovery and
  caching use `jose`.
- Fastify: `fieldAuth` plugin (`@flowcatalyst/sdk/fastify`) decorates
  `request.fieldPrincipal` on routes using `app.fcField.require()`. It never
  writes `request.principal`. `pcr` -> `403 PIN_CHANGE_REQUIRED`, other
  refusals -> `401` + `WWW-Authenticate: DPoP error="invalid_token"`.
- Admin resources `fieldWorkers()`, `fieldDevices()`, `fieldPolicies()`,
  `fieldTokens()` and `introspectFieldToken(token)`.
- The Fastify bearer validator now enforces a `token_use` allowlist (`api`,
  `identity`, or absent): a field token, or any other plane's token, no longer
  authenticates as a platform principal even when no `expectedAudience` is set.

### Field workers: sign-in options
- `FieldPrincipal.deviceId` is `""` (and `deviceMode` `"UNENROLLED"`) when the
  token's key is not an enrolled device. New `FieldPrincipal.actor`
  (`FieldActor | null`: `{ id, type, name }` from the `act` claim; `type` is
  `field_worker` for a supervisor or `principal` for a platform user) and
  `FieldPrincipal.test`. Every other field is still the WORKER's, so an app
  records the worker as the subject of an action and `actor` as the operator.
  Passes the four new shared `api/field-fixtures` cases.
- `fieldWorkers()`: `issueBadge(id, { label? })`, `listBadges(id)`,
  `revokeBadge(id, badgeId)`, `bulkIssueBadges(workerIds)` (1 to 200, all or
  nothing) and `createSignInCode(id, appCode)`. Badge and sign-in-code secrets
  are returned once. `ensure`/`update` take `canImpersonate` and `isTest`;
  `list` filters on `isTest`.
- Regenerated client: policy `requireEnrolledDevice`, `unenrolledIdleSecs`,
  `badgeOnlyLogin`, `impersonationMaxSecs`; introspection `act` and `test`.

### Field workers: linked platform user
- `FieldPrincipal.linkedPrincipalId` (`string`, `""` when the worker is not
  linked, like `deviceId`): the platform user the worker is linked to, from the
  `linked_principal_id` claim. Audit correlation only: it grants nothing.
  Passes the shared `valid_linked` fixture case.
- `fieldWorkers()`: `link(id, principalId)` (422 `INVALID_LINK`, 409
  `LINK_EXISTS`) and `unlink(id)` (idempotent); worker responses carry
  `linkedPrincipal`; `list` filters on `linkedPrincipalId`.
- Regenerated client: link/unlink operations, `linkedPrincipal`, introspection
  `linkedPrincipalId`.

### Ingestions
- `Ingestion` gains `notices` (undismissed notices: failures the platform
  refused), `latestNotice`, `latestNoticeAt`, `warnings` (what the definition
  says that will not run as meant) and `save` (`IngestionSaveOutcome`: `outcome`
  `SAVED | MADE_LIVE | DRAFT | DRAFT_EXISTS | UNCHANGED`, `version`,
  `awaitingPromote`, `message`). Without the promote permission a create or
  update saves a draft (`save.outcome === "DRAFT"`), never a refusal.
- `IngestionVersion` gains `draft`, `digest` and `save` (on `saveVersion`'s
  answer).
- `IngestionFailure` gains `category` (`"payload" | "rejected"`; rejected is a
  notice), `createdAt`, `dismissedAt` and `dismissedBy`.
- `listFailures(id, filters?)` takes `FailureFilters` (`CursorPage` plus
  `category` and `undismissed`); existing `{ after, limit }` calls are unchanged.
- New `dismissFailure(id, failureId)` (`POST
  /api/ingestions/{id}/failures/{failureId}/dismiss`) and `listSecrets(id)`
  (`GET /api/ingestions/{id}/secrets`: the bound secret names and each runtime's
  last fetch; never a value).
- Typed `SftpIngestionSource`, with the new optional `acceptAnyHostKey`.

### Platform config
- `ConfigResponse` (list rows and get/set answers) gains optional
  `clientIdentifier`, the client's identifier beside the stored `clientId`, so
  a caller holding either can match a row.
- `set`, `delete` and `revealSecret` take an optional `onBehalfOf`
  (`PlatformConfigActorOptions`), sent as `X-On-Behalf-Of`: who a service
  account acts for, recorded in the audit row (honoured only from a service
  account; at most 256 printable characters, else `400 INVALID_ON_BEHALF_OF`).
- Docs: reveal needs `platform:admin:config:reveal` or
  `platform:application-service:config:reveal`; an application's service
  account is confined to the clients it is linked to. Writing `***` or an empty
  value to a SECRET is refused (`400 SECRET_VALUE_MASKED` /
  `SECRET_VALUE_REQUIRED`).

### Generated client
- `openapi/` refreshed from the platform (`make sdk-spec`) and `src/generated/`
  regenerated: adds the ingestion, ingestion-runtime and function-trace
  operations and types that were missing from the snapshot.
