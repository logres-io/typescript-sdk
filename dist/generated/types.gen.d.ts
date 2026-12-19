export type ClientOptions = {
    baseUrl: `${string}://${string}` | (string & {});
};
export type AccessListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<AccessResponse>;
};
export type AccessResponse = {
    applicationCode: string;
    canRead: boolean;
    canWrite: boolean;
    createdAt: string;
    id: string;
    roleCode: string;
};
export type AddNoteRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    category: string;
    text: string;
    [key: string]: unknown | string | undefined;
};
export type AddOriginRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    description?: string;
    /**
     * CORS-allowed origin (e.g. https://example.com)
     */
    origin: string;
    [key: string]: unknown | string | undefined;
};
export type AddRoleRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    role: string;
    [key: string]: unknown | string | undefined;
};
export type AddSchemaRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * JSON Schema document
     */
    schema: unknown;
    /**
     * Schema version (typically semver)
     */
    version: string;
    [key: string]: unknown | string | undefined;
};
export type AdjustmentRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The client's id or identifier
     */
    clientId: string;
    /**
     * The month corrected, YYYY-MM; the adjustment lands on its statement while that is open, else on the current month's
     */
    forPeriod?: string;
    /**
     * The meter's code
     */
    meter: string;
    /**
     * Non-zero, at most 1000000000000 either way; negative takes usage off
     */
    quantity: number;
    /**
     * 1 to 500 characters
     */
    reason: string;
    [key: string]: unknown | string | number | undefined;
};
export type AdjustmentResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    clientIdentifier?: string;
    createdAt?: string;
    createdBy?: string;
    forPeriod?: string;
    id: string;
    meter: string;
    /**
     * The statement it lands on, YYYY-MM
     */
    period: string;
    quantity: number;
    reason?: string;
    unit?: string;
};
export type AdjustmentsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    adjustments: Array<AdjustmentResponse>;
};
export type AliasResponse = {
    functionId: string;
    name: string;
    updatedAt: string;
    updatedBy?: string;
    version: number;
};
export type AllowedOriginResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    createdAt: string;
    createdBy?: string;
    description?: string;
    id: string;
    origin: string;
    updatedAt: string;
};
export type AnchorDomainListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<AnchorDomainResponse>;
};
export type AnchorDomainResponse = {
    createdAt: string;
    domain: string;
    id: string;
    updatedAt: string;
};
export type AnnounceOffboardingRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Every application enabled for the client now, one offboarding each
     */
    allApplications?: boolean;
    /**
     * The applications to offboard the client from; each must be enabled for it
     */
    applicationIds?: Array<string>;
    /**
     * By when the applications must have destroyed the client's data; at least the minimum notice ahead
     */
    offboardDate: string;
    [key: string]: unknown | string | boolean | Array<string> | undefined;
};
export type AppBinaryCheckResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    count: number;
    /**
     * The one with the highest version code
     */
    newest?: AppBinaryResponse;
    /**
     * A binary of this runtime version is published on the channel (any variant)
     */
    published: boolean;
};
export type AppBinaryFactsResponse = {
    /**
     * Signed with an Android debug keystore (certificate CN "Android Debug")
     */
    debugCertificate: boolean;
    /**
     * android:debuggable on the application
     */
    debuggable: boolean;
    /**
     * uses-sdk minSdkVersion; 0 when absent
     */
    minSdk: number;
    /**
     * The manifest's package (application id)
     */
    packageName: string;
    platform: 'android' | 'ios';
    /**
     * The runtime version the binary sends to the update routes (expo-updates); absent when it does not use expo-updates
     */
    runtimeVersion?: string;
    /**
     * SHA-256 of the signing certificate (v3's when present, else v2's), lower-case hex
     */
    signingCertificateSha256: string;
    signingCertificateSubject: string;
    /**
     * APK signature schemes that verified (2, 3)
     */
    signingSchemes: Array<number>;
    /**
     * The expo-channel-name request header the binary sends
     */
    updateChannel?: string;
    /**
     * The code-signing key id the binary expects updates to be signed with
     */
    updateKeyId?: string;
    /**
     * The binary's expo-updates URL
     */
    updateUrl?: string;
    /**
     * android:versionCode (with versionCodeMajor in the upper 32 bits)
     */
    versionCode: number;
    versionName?: string;
};
export type AppBinaryFileResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * false when the application had already uploaded this file
     */
    created: boolean;
    facts: AppBinaryFactsResponse;
    sha256: string;
    sizeBytes: number;
};
export type AppBinaryResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    appKey: string;
    applicationCode: string;
    applicationId: string;
    channel: string;
    createdAt: string;
    facts: AppBinaryFactsResponse;
    /**
     * The name it downloads under
     */
    fileName: string;
    id: string;
    message?: string;
    /**
     * The newest (highest version code) binary of its channel and variant: what an install link gives
     */
    newest: boolean;
    publishedBy: string;
    publishedByName?: string;
    sha256: string;
    sizeBytes: number;
    sourceCommit?: string;
    variant: string;
};
export type AppDocsGroup = {
    applicationCode: string;
    applicationName: string;
    docs: Array<DocSummary>;
};
export type AppInstallLinkResponse = {
    appKey: string;
    applicationCode: string;
    applicationId: string;
    channel: string;
    createdAt: string;
    createdBy: string;
    /**
     * 1 when created; one more at every replacement
     */
    generation: number;
    id: string;
    updatedAt: string;
    updatedBy: string;
};
export type AppInstallLinksResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    links: Array<AppInstallLinkResponse>;
};
export type AppUpdateAssetResponse = {
    contentType: string;
    fileExtension?: string;
    isLaunchAsset: boolean;
    /**
     * The manifest key (the file's MD5)
     */
    key: string;
    sha256: string;
};
export type AppUpdateBranchResponse = {
    appKey: string;
    channel: string;
    current: AppUpdateResponse;
    platform: 'android' | 'ios';
    /**
     * Served to the phones outside the current update's partial rollout
     */
    previous?: AppUpdateResponse;
    runtimeVersion: string;
    updateCount: number;
};
export type AppUpdateBranchesResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    branches: Array<AppUpdateBranchResponse>;
};
export type AppUpdateDetailResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    assets: Array<AppUpdateAssetResponse>;
    /**
     * Whether the manifest carries the app config (extra.expoClient)
     */
    hasExpoClient: boolean;
    totalBytes: number;
    update: AppUpdateResponse;
};
export type AppUpdateResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    appKey: string;
    applicationCode: string;
    applicationId: string;
    /**
     * Only in a publish's answer: how many binaries of this runtime version are published on the channel (0: no phone installed from this platform runs it)
     */
    binariesOnBranch?: number;
    channel: string;
    /**
     * The manifest's createdAt or the rollback's commitTime
     */
    createdAt: string;
    id: string;
    kind: 'UPDATE' | 'ROLLBACK_TO_EMBEDDED';
    /**
     * servedPercent > 0
     */
    live: boolean;
    /**
     * The manifest's UUID (updates only)
     */
    manifestId?: string;
    message?: string;
    platform: 'android' | 'ios';
    /**
     * The principal that published it
     */
    publishedBy: string;
    publishedByName?: string;
    republishedFrom?: string;
    rolloutPercent: number;
    runtimeVersion: string;
    /**
     * Share of the branch's phones this row is served to now: the newest row its rollout, the one before it the rest while the newest is partial, any other 0
     */
    servedPercent: number;
    sourceCommit?: string;
    updatedAt: string;
};
export type ApplicationAccessListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    allApplications: boolean;
    applications: Array<ApplicationAccessResponse>;
    total: number;
};
export type ApplicationAccessResponse = {
    applicationCode: string;
    applicationId: string;
    applicationName: string;
};
export type ApplicationFilterListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCodes: Array<string>;
};
export type ApplicationFlagListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    items: Array<FlagSummaryResponse>;
    revision: string;
};
export type ApplicationInvitation = {
    clientId: string;
    createdAt: string;
    email: string;
    expiresAt?: string;
    name: string;
    roles: Array<string>;
    status: string;
    userId: string;
};
export type ApplicationInvitationList = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    invitations: Array<ApplicationInvitation>;
    page: number;
    pageSize: number;
    total: number;
};
export type ApplicationListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applications: Array<ApplicationResponse>;
    total: number;
};
export type ApplicationLoginClientCredentials = {
    clientType: string;
    oauthClient: ApplicationOAuthClientCredentials;
    redirectUris: Array<string>;
};
export type ApplicationOAuthClientCredentials = {
    clientId: string;
    clientSecret?: string;
    id: string;
};
export type ApplicationProvisionLoginClientResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    loginClient: ApplicationLoginClientCredentials;
    message: string;
};
export type ApplicationProvisionServiceAccountResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    message: string;
    serviceAccount: ApplicationServiceAccountCredentials;
};
export type ApplicationResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    active: boolean;
    code: string;
    createdAt: string;
    defaultBaseUrl?: string;
    description?: string;
    hasLoginClient: boolean;
    iconUrl?: string;
    id: string;
    logo?: string;
    logoMimeType?: string;
    name: string;
    serviceAccountId?: string;
    type: string;
    updatedAt: string;
    website?: string;
};
export type ApplicationRolesResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    roles: Array<string>;
};
export type ApplicationServiceAccountCredentials = {
    name: string;
    oauthClient: ApplicationOAuthClientCredentials;
    principalId: string;
    /**
     * The account's webhook credentials, shown once: the bearer token the platform sends on deliveries to the application, and the HMAC-SHA256 signing secret it signs them with.
     */
    webhook?: ServiceAccountWebhookSecrets;
};
export type ApplicationUser = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    active: boolean;
    clientId: string;
    createdAt: string;
    email: string;
    id: string;
    idpType: string;
    invitation?: string;
    lastLoginAt?: string;
    name: string;
    roles: Array<string>;
};
export type ApplicationUserList = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    page: number;
    pageSize: number;
    total: number;
    users: Array<ApplicationUser>;
};
export type ApplyIngestionSetRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The files the items were read from, as they are in the repository; kept with the apply (at most 2 MB in all)
     */
    files?: Array<SetFile>;
    /**
     * The set's ingestions, no two of the same application, client and code
     */
    items: Array<IngestionSetItem>;
    [key: string]: unknown | string | Array<SetFile> | Array<IngestionSetItem> | undefined;
};
export type AssignApplicationAccessRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    allApplications?: boolean;
    applicationIds: Array<string>;
    confirmSelfRestriction?: boolean;
    [key: string]: unknown | string | boolean | Array<string> | undefined;
};
export type AssignPrincipalRolesRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    roles: Array<string>;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type AssignRolesRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    roles: Array<string>;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type AssignUnassignedBody = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    [key: string]: unknown | string | undefined;
};
export type AssignUnassignedResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    assigned: number;
    portalAppCode: string;
};
export type AttachServiceAccountRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    serviceAccountCode: string;
    serviceAccountId: string;
    [key: string]: unknown | string | undefined;
};
export type AttemptDto = {
    attemptNumber: number;
    attemptedAt: string;
    completedAt?: string;
    durationMillis?: number;
    errorMessage?: string;
    errorType?: string;
    request?: RequestSummary;
    responseBody?: string;
    responseCode?: number;
    success: boolean;
};
export type AuditLogApplicationIdsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationIds: Array<string>;
};
export type AuditLogClientIdsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientIds: Array<string>;
};
export type AuditLogEntityTypesResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    entityTypes: Array<string>;
};
export type AuditLogListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    auditLogs: Array<AuditLogResponse>;
    hasMore: boolean;
    nextCursor?: string;
};
export type AuditLogOperationsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    operations: Array<string>;
};
export type AuditLogResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationId?: string;
    clientId?: string;
    entityId: string;
    entityType: string;
    id: string;
    operation: string;
    operationJson?: string;
    performedAt: string;
    principalId?: string;
    principalName?: string;
};
export type AuthConfigListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<AuthConfigResponse>;
};
export type AuthConfigResponse = {
    additionalClientIds: Array<string>;
    authProvider: string;
    configType: string;
    createdAt: string;
    emailDomain: string;
    grantedClientIds: Array<string>;
    id: string;
    oidcClientId?: string;
    oidcClientSecretRef?: string;
    oidcIssuerPattern?: string;
    oidcIssuerUrl?: string;
    oidcMultiTenant: boolean;
    primaryClientId?: string;
    updatedAt: string;
};
export type AuthenticateBeginRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    email: string;
    [key: string]: unknown | string | undefined;
};
export type AuthenticateBeginResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    options: unknown;
    stateId: string;
};
export type AuthenticateCompleteRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    credential: unknown;
    oauthClientId?: string;
    redirectUri?: string;
    stateId: string;
    [key: string]: unknown | string | undefined;
};
export type BatchEventItem = {
    causationId?: string;
    clientCode?: string;
    clientId?: string;
    contextData?: Array<ContextEntryDto>;
    correlationId?: string;
    data?: unknown;
    /**
     * Optional value deduplication: an item whose deduplicationId is already stored on an event of the same client and application (the event type's first segment) in the last 24 hours by default (LOGRES_EVENT_DEDUPLICATION_WINDOW) is not stored again. Empty, or equal to the id (or to {type}-{id}), means none: the id is enough.
     */
    deduplicationId?: string;
    /**
     * The event's id. A TSID id also gives the event its createdAt, so an item sent again with the same id is the same event and is not stored twice. Absent: minted by the platform.
     */
    id?: string;
    messageGroup?: string;
    /**
     * Event source: who produced the event. When absent or blank, stored as unknown
     */
    source?: string;
    specVersion?: string;
    subject?: string;
    /**
     * When the event occurred, RFC 3339 (e.g. 2026-11-09T10:15:02.481Z). Optional; absent means the ingest time. At most 5 minutes ahead of the platform's clock. It does not set createdAt, which is the id's time for a TSID id and the ingest time otherwise.
     */
    time?: string;
    type?: string;
};
export type BatchRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<BatchEventItem>;
    [key: string]: unknown | string | Array<BatchEventItem> | undefined;
};
export type BatchResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    results: Array<BatchResultItem>;
};
export type BatchResultItem = {
    error?: string;
    id: string;
    status: string;
};
export type BudgetReport = {
    budgetBytes: number;
    compiledBytes: number;
    evictions: number;
    limitBytes: number;
    linearBytes: number;
    loaded: number;
    refused: number;
    reserveBytes: number;
    rssBytes?: number;
};
export type BulkImportRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Client all imported users are created under
     */
    clientId: string;
    users: Array<BulkImportUser>;
    [key: string]: unknown | string | Array<BulkImportUser> | undefined;
};
export type BulkImportResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    created: number;
    failed: number;
    results: Array<BulkImportResult>;
    skipped: number;
};
export type BulkImportResult = {
    email: string;
    message?: string;
    row: number;
    /**
     * created | exists | dropped | error
     */
    status: string;
};
export type BulkImportUser = {
    email: string;
    name: string;
    /**
     * Role names to assign (pipe-separated in the CSV)
     */
    roles?: Array<string>;
};
export type BulkIssueFieldBadgesRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * 1 to 200 workers, all in clients the caller can access; otherwise nothing is issued
     */
    workerIds: Array<string>;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type BulkIssueFieldBadgesResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    issued: Array<BulkIssuedFieldBadge>;
};
export type BulkIssuedFieldBadge = {
    badge: FieldBadgeResponse;
    name: string;
    token: string;
    workerCode: string;
    workerId: string;
};
export type CheckEmailDomainResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    allowedClientIds: Array<string>;
    authMethod: string;
    authProvider: string;
    derivedScope: string;
    domain: string;
    emailExists: boolean;
    hasIdpConfig: boolean;
    idpIssuer?: string;
    info: string | null;
    isAnchorDomain: boolean;
    loginUrl?: string;
    requiresClientId: boolean;
    warning: string | null;
};
export type CheckRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The client's identifier (or its clt_ id)
     */
    clientCode: string;
    /**
     * A synced meter of the caller's application
     */
    meter: string;
    /**
     * What the work would use, 1 to 1000000000000
     */
    quantity: number;
    [key: string]: unknown | string | number | undefined;
};
export type CheckResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    meter: string;
    outcome: 'ALLOWED' | 'EXCEEDED';
    quantity: number;
    /**
     * EXCEEDED: the window's quota
     */
    quota?: number;
    /**
     * ALLOWED: quota - used - quantity in the tightest window
     */
    remaining?: number;
    /**
     * EXCEEDED: what the client used in the window
     */
    used?: number;
    /**
     * The UTC window the answer is about
     */
    window?: 'HOUR' | 'DAY' | 'MONTH';
    /**
     * When the window ends: an EXCEEDED caller can retry then
     */
    windowEndsAt?: string;
};
export type ClaimOffboardingResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * With ACCEPTED: when it was first claimed
     */
    claimedAt?: string;
    /**
     * ACCEPTED: purge; CANCELLED: the operator cancelled it, do not purge; UNKNOWN: no such offboarding of this application
     */
    result: 'ACCEPTED' | 'CANCELLED' | 'UNKNOWN';
};
export type Clause = {
    attribute: string;
    op: string;
    values: Array<string>;
};
export type ClauseDto = {
    attribute: string;
    op: string;
    values: Array<string>;
};
export type ClientAccessGrantListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    grants: Array<ClientAccessGrantResponse>;
};
export type ClientAccessGrantResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    expiresAt?: string;
    grantedAt: string;
    id: string;
};
export type ClientApplicationResponse = {
    active: boolean;
    code: string;
    description?: string;
    enabledForClient: boolean;
    iconUrl?: string;
    id: string;
    name: string;
};
export type ClientApplicationsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applications: Array<ClientApplicationResponse>;
    total: number;
};
export type ClientAssociationRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Target client id, or "*" for anchor (all-client) access
     */
    clientId: string;
    /**
     * CHANGE_CLIENT | TO_PARTNER — required for a specific clientId, ignored for "*"
     */
    mode?: string;
    [key: string]: unknown | string | undefined;
};
export type ClientConfigListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<ClientConfigResponse>;
};
export type ClientConfigResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationId: string;
    baseUrlOverride?: string;
    clientId: string;
    configJson?: unknown;
    createdAt: string;
    enabled: boolean;
    id: string;
    updatedAt: string;
};
export type ClientFlagItemResponse = {
    allowedValues: Array<string>;
    applicationCode: string;
    applicationId: string;
    codeDefault: unknown;
    defaultOverride: unknown;
    description: string;
    effectiveReason: string;
    effectiveValue: unknown;
    governance: string;
    inCode: boolean;
    key: string;
    killed: boolean;
    lifecycle: string;
    override?: ClientOverrideResponse;
    valueType: string;
};
export type ClientFlagListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    clientIdentifier: string;
    items: Array<ClientFlagItemResponse>;
};
export type ClientListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clients: Array<ClientResponse>;
    total: number;
};
export type ClientOverrideResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    clientIdentifier?: string;
    clientName?: string;
    createdAt: string;
    flagId: string;
    id: string;
    locked: boolean;
    subRules: Array<RuleDto>;
    updatedAt: string;
    value: unknown;
    version: number;
};
export type ClientResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    createdAt: string;
    id: string;
    identifier: string;
    name: string;
    notes: Array<NoteResponse>;
    status: string;
    statusChangedAt?: string;
    statusReason?: string;
    updatedAt: string;
};
export type ClientStateListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<ClientStateResponse>;
};
export type ClientStateOffboarding = {
    /**
     * When the operator announced it
     */
    announcedAt: string;
    /**
     * When the application claimed it; absent before a claim
     */
    claimedAt?: string;
    /**
     * The offboarding's id (cof_...)
     */
    id: string;
    /**
     * By when the application must have destroyed the client's data and key
     */
    offboardDate: string;
};
export type ClientStateResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The client's id (clt_...)
     */
    clientId: string;
    /**
     * The application is enabled for the client
     */
    enabled: boolean;
    /**
     * When the entitlement row was created
     */
    entitledAt: string;
    /**
     * The client's identifier; it cannot be changed
     */
    identifier: string;
    /**
     * The open offboarding of this client for this application; absent when there is none, or once it is cancelled or reported
     */
    offboarding?: ClientStateOffboarding;
    /**
     * Rises with every change to any member of this answer; 0 when it has not changed since revisions began
     */
    revision: number;
    /**
     * The client's status
     */
    status: 'ACTIVE' | 'SUSPENDED' | 'INACTIVE';
};
export type CompleteInstanceRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    completionResult?: unknown;
    completionStatus?: string;
    /**
     * SDK alias for completionResult
     */
    result?: unknown;
    /**
     * COMPLETED|FAILED|… (instance status) or SUCCESS|FAILURE (completion outcome)
     */
    status?: string;
    [key: string]: unknown | string | undefined;
};
export type ConfigEntryDto = {
    key: string;
    value: string;
};
export type ConfigListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<ConfigResponse>;
};
export type ConfigResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    clientId?: string;
    clientIdentifier?: string;
    createdAt: string;
    description?: string;
    id: string;
    property: string;
    scope: string;
    section: string;
    updatedAt: string;
    value: string;
    valueType: string;
};
export type ConnectionListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    connections: Array<ConnectionResponse>;
    total: number;
};
export type ConnectionResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode?: string;
    clientId?: string;
    clientIdentifier?: string;
    code: string;
    createdAt: string;
    description?: string;
    externalId?: string;
    id: string;
    name: string;
    serviceAccountId: string;
    source: string;
    /**
     * ACTIVE; PAUSED (its jobs are made and held until activated); DISABLED (its subscriptions make no jobs and a new direct job naming it is refused)
     */
    status: string;
    updatedAt: string;
};
export type ContextEntryDto = {
    key: string;
    value: string;
};
export type CorsOriginListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    corsOrigins: Array<AllowedOriginResponse>;
    total: number;
};
export type CreateAnchorDomainRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    domain: string;
    [key: string]: unknown | string | undefined;
};
export type CreateApplicationRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Application code (lowercase, alphanumeric, hyphens)
     */
    code: string;
    defaultBaseUrl?: string;
    description?: string;
    iconUrl?: string;
    /**
     * Inline SVG logo content
     */
    logo?: string;
    logoMimeType?: string;
    name: string;
    /**
     * APPLICATION or INTEGRATION
     */
    type?: string;
    website?: string;
    [key: string]: unknown | string | undefined;
};
export type CreateAuthConfigRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    additionalClientIds?: Array<string>;
    authProvider: string;
    configType: string;
    emailDomain: string;
    grantedClientIds?: Array<string>;
    oidcClientId?: string;
    oidcClientSecretRef?: string;
    oidcIssuerPattern?: string;
    oidcIssuerUrl?: string;
    oidcMultiTenant: boolean;
    primaryClientId?: string;
    [key: string]: unknown | string | Array<string> | Array<string> | boolean | undefined;
};
export type CreateClientRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * URL-safe identifier (lowercase alphanumeric, hyphens)
     */
    identifier: string;
    name: string;
    [key: string]: unknown | string | undefined;
};
export type CreateConnectionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Optional application this connection belongs to. Omitted means shared (usable from any application).
     */
    applicationCode?: string;
    clientId?: string;
    /**
     * Connection code (lowercase, alphanumeric, hyphens)
     */
    code: string;
    description?: string;
    externalId?: string;
    name: string;
    serviceAccountId: string;
    [key: string]: unknown | string | undefined;
};
export type CreateDispatchJobDescriptorRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Dispatch job code: application:subdomain:aggregate:action
     */
    code: string;
    description?: string;
    /**
     * What a job of this code is, in words
     */
    name: string;
    [key: string]: unknown | string | string | string | undefined;
};
export type CreateDispatchPoolRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId?: string;
    /**
     * Pool code (lowercase, alphanumeric, hyphens)
     */
    code: string;
    /**
     * Max concurrent dispatches (default 10)
     */
    concurrency?: number;
    description?: string;
    name: string;
    /**
     * Messages per minute (nil = no rate limit)
     */
    rateLimit?: number;
    [key: string]: unknown | string | number | undefined;
};
export type CreateDomainRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Omitted claims a platform-owned zone (anchor only)
     */
    clientId?: string;
    /**
     * The claimed hostname zone (e.g. "acme.example.com")
     */
    zone: string;
    [key: string]: unknown | string | undefined;
};
export type CreateEnrolmentCodeRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    appCodes: Array<string>;
    /**
     * PERSONAL devices only
     */
    assignedWorkerId?: string;
    /**
     * A clt_ id or the client's identifier
     */
    clientId: string;
    label?: string;
    mode: 'PERSONAL' | 'SHARED';
    [key: string]: unknown | string | Array<string> | 'PERSONAL' | 'SHARED' | undefined;
};
export type CreateEventRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Causation ID - the event that caused this event
     */
    causationId?: string;
    /**
     * Client ID (optional, defaults to caller's client)
     */
    clientId?: string;
    /**
     * Context data for filtering/searching
     */
    contextData?: Array<ContextEntryDto>;
    /**
     * Correlation ID for request tracing
     */
    correlationId?: string;
    /**
     * Event payload data
     */
    data: unknown;
    /**
     * Optional value deduplication: an event whose deduplicationId is already stored on an event of the same client and application (the event type's first segment) in the last 24 hours by default (LOGRES_EVENT_DEDUPLICATION_WINDOW) is not stored again; the response is then that event, with isDuplicate true. Empty means none. Set it only when the same business fact may be produced under different event ids.
     */
    deduplicationId?: string;
    /**
     * Event type code (e.g., "orders:fulfillment:shipment:shipped")
     */
    eventType: string;
    /**
     * The event's id. A TSID id also gives the event its createdAt, so a request sent again with the same id is the same event: it is not stored twice and is answered with isDuplicate true. Absent: minted by the platform.
     */
    id?: string;
    /**
     * Message group for FIFO ordering
     */
    messageGroup?: string;
    /**
     * Event source URI: who produced the event. When absent or blank, stored as unknown
     */
    source?: string;
    /**
     * Event subject (optional context)
     */
    subject?: string;
    [key: string]: unknown | string | Array<ContextEntryDto> | undefined;
};
export type CreateEventResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Number of dispatch jobs created for matching subscriptions
     */
    dispatchJobCount: number;
    event: CreatedEvent;
    /**
     * True when nothing was stored: the same event (its id) was already stored, or an event with its deduplicationId, which is the event answered
     */
    isDuplicate: boolean;
};
export type CreateEventTypeRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Ignored. Event types are platform-wide and have no client; a value is accepted for compatibility and not stored (creating an event type needs anchor scope). Use clientScoped to mark events of this type as carried per client.
     */
    clientId?: string;
    /**
     * Events of this type are per-client
     */
    clientScoped?: boolean;
    /**
     * Event type code in application:subdomain:aggregate:event format
     */
    code: string;
    description?: string;
    /**
     * Human-readable event type name
     */
    name: string;
    /**
     * Optional JSON Schema for the initial spec version
     */
    schema?: unknown;
    /**
     * Storage mode: DURABLE (default) or STREAM (ephemeral telemetry)
     */
    storageMode?: string;
    [key: string]: unknown | string | boolean | undefined;
};
export type CreateFieldSignInCodeRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The application the worker is signed in to
     */
    appCode: string;
    [key: string]: unknown | string | undefined;
};
export type CreateFunctionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Owning application id
     */
    applicationId: string;
    clientId?: string;
    description?: string;
    limits?: LimitsDto;
    /**
     * Function name (lowercase, alphanumeric, hyphens; matches ^[a-z][a-z0-9-]{0,62}$)
     */
    name: string;
    /**
     * The runner pool that hosts the function (FC_FUNCTIONS_POOL on its runners); omitted means the default pool. Not the dispatch pool, which is always the function's own.
     */
    pool?: string;
    /**
     * Optional webhook verifier identity: a service account id OR code. Its signing secret is what this function's webhook endpoints verify deliveries with. Omitted means the application's service account.
     */
    serviceAccountId?: string;
    warm?: boolean;
    [key: string]: unknown | string | LimitsDto | boolean | undefined;
};
export type CreateIdentityProviderRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Email domains to route to this provider; mappings are created (or claimed from their current provider) in Email Domain management
     */
    allowedEmailDomains?: Array<string>;
    /**
     * Platform roles (by id) this provider may confer via role sync; empty = no restriction
     */
    allowedRoleIds?: Array<string>;
    /**
     * IDP code (e.g. internal, entra)
     */
    code: string;
    /**
     * Scope for email-domain mappings this request creates: ANCHOR (platform administrators) or CLIENT (requires primaryClientId). Required when the request creates a new mapping. Existing mappings keep their scope; with CLIENT the client is linked on any mapping that has no primary client yet.
     */
    mappingScope?: 'ANCHOR' | 'CLIENT';
    /**
     * Display name
     */
    name: string;
    /**
     * How the token request authenticates (OIDC only): CLIENT_SECRET (default), CERTIFICATE or FEDERATED. Certificates are generated in the console; a stored secret is kept when switching away.
     */
    oidcClientAuthMethod?: 'CLIENT_SECRET' | 'CERTIFICATE' | 'FEDERATED';
    oidcClientId?: string;
    oidcClientSecretRef?: string;
    oidcIssuerPattern?: string;
    oidcIssuerUrl?: string;
    oidcMultiTenant?: boolean;
    /**
     * Client to link on mappings that are new or not yet linked to a primary client
     */
    primaryClientId?: string;
    /**
     * Reconcile users' IDP_SYNC roles from the token's roles claim at login
     */
    syncRolesFromIdp?: boolean;
    /**
     * IDP type (INTERNAL or OIDC)
     */
    type: string;
    [key: string]: unknown | string | Array<string> | Array<string> | 'ANCHOR' | 'CLIENT' | 'CLIENT_SECRET' | 'CERTIFICATE' | 'FEDERATED' | boolean | undefined;
};
export type CreateIdpRoleMappingRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    idpRoleName: string;
    idpType: string;
    platformRoleName: string;
    [key: string]: unknown | string | undefined;
};
export type CreateIngestionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Code of the owning application, which must be of type INTEGRATION
     */
    application: string;
    /**
     * The client's id (clt_...) or identifier
     */
    client: string;
    /**
     * Lowercase letters, digits and hyphens, unique within the application and client
     */
    code: string;
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    /**
     * Make the first version live. Default true; without the promote permission the first version is saved as a draft whatever this says (the answer's save says so), and someone who holds promote makes it live. false always saves a draft.
     */
    live?: boolean;
    name: string;
    note?: string;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    target: Target;
    [key: string]: unknown | string | boolean | SignatureVerification | Target | undefined;
};
export type CreateInstallLinkRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    appKey: string;
    applicationCode: string;
    channel: string;
    [key: string]: unknown | string | undefined;
};
export type CreateJobsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    records: Array<JobRecord>;
    [key: string]: unknown | string | Array<JobRecord> | undefined;
};
export type CreateJobsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Jobs or events made by this request; records answered with an existing one are not counted
     */
    created: number;
    /**
     * What the ingestion's target makes of a record; results[].id is a dispatch job's id or an event's
     */
    kind: 'DISPATCH_JOB' | 'EVENT';
    results: Array<JobResult>;
};
export type CreateMailDomainRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The client whose domain it is (id or identifier); absent: the platform's own
     */
    clientId?: string;
    domain: string;
    [key: string]: unknown | string | undefined;
};
export type CreateMappingRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    additionalClientIds?: Array<string>;
    /**
     * Permitted 2FA methods (TOTP, EMAIL_PIN). ≥1 required when require2fa is set.
     */
    allowed2faMethods?: Array<string>;
    /**
     * Create a user on first SSO sign-in when the person has no account. Default false: users must be created or invited first.
     */
    autoCreateUsers?: boolean;
    /**
     * DNS-like email domain (e.g. example.com)
     */
    emailDomain: string;
    /**
     * Send OIDC prompt=login so the identity provider asks for credentials even when it already has a session. Default false.
     */
    forceIdpLogin?: boolean;
    grantedClientIds?: Array<string>;
    identityProviderId: string;
    /**
     * Refuse an SSO login when the identity provider returns a user other than the requested email (typed, or an app's login_hint). Default true.
     */
    matchRequestedEmail?: boolean;
    primaryClientId?: string;
    rememberDeviceDays?: number;
    rememberDeviceEnabled?: boolean;
    require2fa?: boolean;
    requiredOidcTenantId?: string;
    /**
     * Scope of mapping (ANCHOR, PARTNER, CLIENT)
     */
    scopeType: string;
    [key: string]: unknown | string | Array<string> | Array<string> | boolean | Array<string> | number | undefined;
};
export type CreateOAuthClientRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Algorithm that signs access tokens issued to this client. Omitted = the platform default (FC_JWT_ACCESS_TOKEN_ALG, RS256 unless overridden); ML-DSA-65 is post-quantum (FIPS 204). Choose ML-DSA-65 only when every service that verifies this client's access tokens can verify ML-DSA-65.
     */
    accessTokenSignedResponseAlg?: 'RS256' | 'ML-DSA-65';
    allowedOrigins?: Array<string>;
    apiAccess?: boolean;
    applicationIds?: Array<string>;
    clientName: string;
    /**
     * PUBLIC or CONFIDENTIAL
     */
    clientType: string;
    defaultScopes?: Array<string>;
    grantTypes?: Array<string>;
    /**
     * Algorithm that signs ID tokens issued to this client (OIDC id_token_signed_response_alg). Default RS256; EdDSA is Ed25519 (RFC 8037); ML-DSA-65 is post-quantum (FIPS 204).
     */
    idTokenSignedResponseAlg?: 'RS256' | 'EdDSA' | 'ML-DSA-65';
    pkceRequired?: boolean;
    portalAppId?: string;
    portalClientId?: string;
    postLogoutRedirectUris?: Array<string>;
    principalId?: string;
    /**
     * Replaces the template's path before the credential name; must lie under the platform's publishing prefix.
     */
    publishBasePath?: string;
    /**
     * Also publish the client id and secret to the configured store (Parameter Store). Omitted takes the platform default (never for a PUBLIC client or one belonging to a service account); true is refused 400 CREDENTIAL_PUBLISHING_UNAVAILABLE when publishing is not configured, CREDENTIAL_PUBLISHING_NOT_CONFIDENTIAL for a PUBLIC client, CREDENTIAL_PUBLISHING_LINKED for a service account's client.
     */
    publishCredentials?: boolean;
    redirectUris?: Array<string>;
    [key: string]: unknown | string | 'RS256' | 'ML-DSA-65' | Array<string> | boolean | Array<string> | Array<string> | Array<string> | 'RS256' | 'EdDSA' | 'ML-DSA-65' | Array<string> | Array<string> | undefined;
};
export type CreateOAuthClientResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    client: OAuthClientResponse;
    clientSecret?: string;
};
export type CreatePortalAppRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    clientType?: 'CONFIDENTIAL' | 'PUBLIC';
    code: string;
    description?: string;
    name: string;
    redirectUris?: Array<string>;
    [key: string]: unknown | string | 'CONFIDENTIAL' | 'PUBLIC' | Array<string> | undefined;
};
export type CreatePortalAppResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientSecret?: string;
    clientType: string;
    oauthClientId: string;
    oauthClientRowId: string;
    portalApp: PortalAppResponse;
};
export type CreatePrincipalRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId?: string;
    email: string;
    generatePassword?: boolean;
    idpType?: string;
    inviteRedirectUri?: string;
    name?: string;
    password?: string;
    returnInviteLink?: boolean;
    /**
     * Principal scope (ANCHOR, PARTNER, CLIENT)
     */
    scope: string;
    sendInvitation?: boolean;
    synthetic?: boolean;
    [key: string]: unknown | string | boolean | undefined;
};
export type CreatePrincipalResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    generatedPassword?: string;
    id: string;
    inviteLink?: string;
};
export type CreateProcessRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Process documentation body
     */
    body?: string;
    /**
     * Process code in application:subdomain:name format
     */
    code: string;
    description?: string;
    /**
     * Diagram syntax (e.g. mermaid)
     */
    diagramType?: string;
    name: string;
    tags?: Array<string>;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type CreateRoleRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Application code (e.g. platform, iam)
     */
    applicationCode: string;
    /**
     * Whether the role is managed at client scope
     */
    clientManaged: boolean;
    description?: string;
    /**
     * Human-readable role name
     */
    displayName: string;
    /**
     * Permission codes assigned to the role
     */
    permissions?: Array<string>;
    /**
     * Role name within the application
     */
    roleName: string;
    [key: string]: unknown | string | boolean | Array<string> | undefined;
};
export type CreateScheduledJobRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationId?: string;
    clientId?: string;
    code: string;
    /**
     * Passed to the receiver in the firing envelope but NOT enforced by the platform: the platform fires every tick on schedule regardless of earlier runs, and the receiving service is responsible for enforcing concurrency (false = it should skip or serialise an overlapping run).
     */
    concurrent: boolean;
    /**
     * 6-field, seconds-first cron expressions (sec min hour day-of-month month day-of-week); 5- and 7-field forms are rejected. A schedule faster than every 30 seconds is honoured.
     */
    crons: Array<string>;
    deliveryMaxAttempts?: number;
    description?: string;
    name: string;
    payload?: unknown;
    targetUrl?: string;
    /**
     * Passed to the receiver in the firing envelope and used as the HTTP timeout of the platform call (default 10s, bounded at 300s). Run-time limits beyond the call are the receiver's to enforce.
     */
    timeoutSeconds?: number;
    timezone?: string;
    tracksCompletion: boolean;
    [key: string]: unknown | string | boolean | Array<string> | number | undefined;
};
export type CreateServiceAccountRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    allApplications?: boolean;
    applicationId?: string;
    clientIds?: Array<string>;
    code: string;
    description?: string;
    name: string;
    /**
     * Replaces the template's path before the credential name; must lie under the platform's publishing prefix.
     */
    publishBasePath?: string;
    /**
     * Also publish the minted credentials to the configured store (Parameter Store). Omitted takes the platform default; true is refused 400 CREDENTIAL_PUBLISHING_UNAVAILABLE when publishing is not configured.
     */
    publishCredentials?: boolean;
    /**
     * Descriptive tier: ANCHOR (no clientIds), CLIENT (one) or PARTNER (several). Tokens follow the client links, so a scope that disagrees with them is refused 400 SCOPE_REACH_MISMATCH; change both together, or omit it.
     */
    scope?: string;
    webhookCredentials?: WebhookCredentialsDto;
    [key: string]: unknown | string | boolean | Array<string> | WebhookCredentialsDto | undefined;
};
export type CreateServiceAccountResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    oauth: ServiceAccountOAuthSecrets;
    principalId: string;
    serviceAccount: ServiceAccountResponse;
    webhook: ServiceAccountWebhookSecrets;
};
export type CreateSubscriptionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId?: string;
    /**
     * Subscribes to client-scoped event types. Omitted means false.
     */
    clientScoped?: boolean;
    code: string;
    connectionId?: string;
    customConfig?: Array<ConfigEntryDto>;
    dataOnly?: boolean;
    delaySeconds?: number;
    description?: string;
    dispatchPoolId?: string;
    /**
     * http(s) URL delivery target
     */
    endpoint: string;
    eventTypes?: Array<EventTypeBindingDto>;
    maxAgeSeconds?: number;
    maxRetries?: number;
    /**
     * Dispatch mode. Omitted means NEXT_ON_ERROR: a message group is delivered in sequence, one at a time, moving on past a failure. BLOCK_ON_ERROR stops the group at a failure instead; IMMEDIATE opts out of ordering entirely. Ordering applies only to messages that carry a message group.
     */
    mode?: string;
    name: string;
    /**
     * Dispatch priority: DEFAULT or HIGH_PRIORITY (matched ignoring case). Selects which of the client's two dispatch queues jobs raised from this subscription publish to. Omitted or blank leaves it unset, which publishes as DEFAULT.
     */
    queue?: string;
    /**
     * Orders this subscription's dispatch jobs within a message group, lower first. Omitted means 99. Not negative.
     */
    sequence?: number;
    serviceAccountId?: string;
    timeoutSeconds?: number;
    [key: string]: unknown | string | boolean | Array<ConfigEntryDto> | number | Array<EventTypeBindingDto> | undefined;
};
export type CreateUserRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId?: string;
    email: string;
    enforcePasswordComplexity?: boolean;
    generatePassword?: boolean;
    inviteRedirectUri?: string;
    name: string;
    password?: string;
    returnInviteLink?: boolean;
    scope?: 'ANCHOR' | 'PARTNER' | 'CLIENT';
    sendInvitation?: boolean;
    synthetic?: boolean;
    [key: string]: unknown | string | boolean | 'ANCHOR' | 'PARTNER' | 'CLIENT' | undefined;
};
export type CreatedEvent = {
    causationId?: string;
    clientId?: string;
    contextData?: Array<ContextEntryDto>;
    correlationId?: string;
    createdAt: string;
    data: unknown;
    deduplicationId?: string;
    eventType: string;
    id: string;
    messageGroup?: string;
    source: string;
    specVersion: string;
    subject?: string;
    time: string;
};
export type CreatedResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    id: string;
};
export type DnsRecord = {
    name: string;
    provider: string;
    purpose: string;
    type: string;
    value: string;
};
export type DeleteClientPhotosResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * How many photos were deleted; 0 when the client held none
     */
    removed: number;
};
export type DeliveryPlan = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    body: string;
    headers: {
        [key: string]: string;
    };
    request: RequestSummary;
};
export type Desired = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    auth: TokenAuth;
    functions: Array<Function>;
    pool: string;
    revision: number;
    routes?: Array<Route>;
};
export type DeveloperUserListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    principals: Array<PrincipalResponse>;
    total: number;
};
export type DisableFieldSharedWorkersResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    appCode: string;
    applicationId: string;
    clientId: string;
    revokedSessions: number;
};
export type Dispatch = {
    causationId?: string;
    code?: string;
    contentType?: string;
    correlationId?: string;
    dataOnly?: boolean;
    descriptor?: string;
    maxRetries?: number;
    messageGroup?: string;
    metadata?: Array<Kv>;
    mode?: string;
    path: string;
    subject?: string;
    target: string;
    timeoutSeconds?: number;
};
export type DispatchJobDescriptorListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<DispatchJobDescriptorResponse>;
    total: number;
};
export type DispatchJobDescriptorResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    code: string;
    createdAt: string;
    description?: string;
    id: string;
    name: string;
    updatedAt: string;
};
export type DispatchJobFilterOptionsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientIds: Array<string>;
    codes: Array<string>;
    dispatchPoolIds: Array<string>;
    eventTypes: Array<string>;
    kinds: Array<string>;
    statuses: Array<string>;
    subscriptionIds: Array<string>;
    window: WindowResponse;
};
export type DispatchJobRead = {
    aggregate?: string;
    application?: string;
    /**
     * Delivery attempts made, the final one included; deferrals (ack=false, 429) are not attempts
     */
    attemptCount: number;
    clientId?: string;
    clientIdentifier?: string;
    code: string;
    completedAt?: string;
    correlationId?: string;
    createdAt: string;
    descriptor?: string;
    dispatchMode?: string;
    eventId?: string;
    id: string;
    kind: string;
    lastAttemptAt?: string;
    messageGroup?: string;
    metadata?: Array<MetadataDto>;
    mode: string;
    priority?: number;
    scheduledFor?: string;
    serviceAccountId?: string;
    source?: string;
    status: string;
    subdomain?: string;
    subject?: string;
    subscriptionId?: string;
    targetUrl: string;
    updatedAt: string;
};
export type DispatchJobResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Delivery attempts made, the final one included; deferrals (ack=false, 429) are not attempts
     */
    attemptCount: number;
    attempts?: Array<AttemptDto>;
    clientId?: string;
    code: string;
    completedAt?: string;
    correlationId?: string;
    createdAt: string;
    dataOnly: boolean;
    descriptor?: string;
    dispatchPoolId?: string;
    durationMillis?: number;
    eventId?: string;
    expiresAt?: string;
    externalId?: string;
    id: string;
    idempotencyKey?: string;
    kind: string;
    lastAttemptAt?: string;
    lastError?: string;
    maxRetries: number;
    messageGroup?: string;
    metadata?: Array<MetadataDto>;
    mode: string;
    payload?: string;
    payloadContentType: string;
    /**
     * True when the job's payload could not be read from the payload store for this response (the store failed, or the payload is missing); payload is then absent. Absent otherwise.
     */
    payloadUnavailable?: boolean;
    protocol: string;
    retryStrategy: string;
    scheduledFor?: string;
    schemaId?: string;
    sequence: number;
    serviceAccountId?: string;
    source?: string;
    status: string;
    subject?: string;
    subscriptionId?: string;
    targetUrl: string;
    timeoutSeconds: number;
    updatedAt: string;
};
export type DispatchPoolListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    pools: Array<DispatchPoolResponse>;
    total: number;
};
export type DispatchPoolResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId?: string;
    clientIdentifier?: string;
    code: string;
    concurrency: number;
    createdAt: string;
    description?: string;
    id: string;
    name: string;
    rateLimit?: number;
    status: string;
    updatedAt: string;
};
export type DispatchRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    dispatch: Dispatch;
    functionId: string;
    invocationId?: string;
    payload: string;
    requestCorrelationId?: string;
    version: number;
    [key: string]: unknown | string | Dispatch | number | undefined;
};
export type DispatchResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    jobId: string;
};
export type DocListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applications: Array<AppDocsGroup>;
    platform: Array<DocSummary>;
};
export type DocResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    content: string;
    slug: string;
    title: string;
};
export type DocSummary = {
    slug: string;
    title: string;
};
export type DomainResponse = {
    clientId?: string;
    createdAt: string;
    createdBy?: string;
    id: string;
    updatedAt: string;
    zone: string;
};
export type EditPayloadRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The new payload text (UTF-8; at most the largest payload the deployment accepts: FC_PAYLOAD_MAX_BYTES while payloads are offloaded (a payload store with FC_PAYLOAD_TABLE_WRITES on), else FC_PAYLOAD_INLINE_MAX_BYTES (1 MiB by default), refused 400 PAYLOAD_TOO_LARGE; valid JSON when the content type is JSON)
     */
    payload: string;
    /**
     * New media type; omit to keep the job's
     */
    payloadContentType?: string;
    [key: string]: unknown | string | string | undefined;
};
export type EmitRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    data: string;
    event: Event;
    functionId: string;
    version: number;
    [key: string]: unknown | string | Event | number | undefined;
};
export type EmitResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    eventId: string;
};
export type EnableFieldSharedWorkersRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Must be true: confirms acknowledgement that shared accounts remove individual accountability, must be recorded in the Decision Register, and are audited
     */
    acknowledged: boolean;
    /**
     * Required Decision Register reference documenting approval for this exception
     */
    decisionRef: string;
    /**
     * Optional notes or context for the audit trail
     */
    reason?: string;
    [key: string]: unknown | string | boolean | undefined;
};
export type EnableRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Replaces the template's path before the credential name; must start and end with '/' and lie under the deployment's prefix. Omitted takes the template.
     */
    basePath?: string;
    [key: string]: unknown | string | undefined;
};
export type EnableTraceRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Stay on until switched off, at most the context's indefiniteMaxDays (then it closes by itself); minutes is ignored. Needs platform:function:trace:indefinite; never for http (400 TRACE_INDEFINITE_NOT_ALLOWED)
     */
    indefinite?: boolean;
    /**
     * How long the window stays open, from 1 up to the context's maxMinutes. Required unless indefinite.
     */
    minutes?: number;
    /**
     * Capture one invocation in N (1 to 1000). Default 1: all.
     */
    sampleRate?: number;
    [key: string]: unknown | string | boolean | number | undefined;
};
export type EnsureFieldWorkerRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Applications the worker may sign in to; granted additively
     */
    appCodes?: Array<string>;
    /**
     * New worker only; needs the impersonate permission
     */
    canImpersonate?: boolean;
    /**
     * A clt_ id or the client's identifier
     */
    clientId: string;
    email?: string;
    /**
     * Only without workerCode: the caller's key for this creation, unique within the client (at most 100 characters). Repeating the request with the same key answers the worker the first one made (200, created false) instead of making another. Without a key a creation without a code is not safe to repeat
     */
    idempotencyKey?: string;
    /**
     * New worker only: a shared (non-individual) device account; requires shared accounts enabled for every listed application
     */
    isShared?: boolean;
    /**
     * New worker only: a test identity
     */
    isTest?: boolean;
    name: string;
    /**
     * Optional contact number, stored as entered; new worker only
     */
    phone?: string;
    pin?: string;
    /**
     * The code the worker types to sign in, unique within the client and stored in upper case (at most 64 characters); an existing code only gains the applications. Omit it and the platform generates one: three letters then the client's policy's workerCodeDigits digits (e.g. KTM482), returned as workerCode
     */
    workerCode?: string;
    [key: string]: unknown | string | Array<string> | boolean | string | undefined;
};
export type ErrorModel = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    details?: {
        [key: string]: unknown;
    };
    error: string;
    message: string;
};
export type Event = {
    causationId?: string;
    contentType?: string;
    correlationId?: string;
    dedupId: string;
    messageGroup?: string;
    source?: string;
    subject?: string;
    type: string;
};
export type EventFilterOption = {
    label: string;
    value: string;
};
export type EventFilterOptionsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applications: Array<EventFilterOption>;
    eventTypes: Array<EventFilterOption>;
    subdomains: Array<EventFilterOption>;
};
export type EventRead = {
    aggregate?: string;
    application?: string;
    clientId?: string;
    correlationId?: string;
    /**
     * True when a list left the data out because it is held in the payload store; the event's detail route returns it. Absent otherwise.
     */
    dataOffloaded?: boolean;
    /**
     * The data's length in bytes, whether it is held in the database or in the payload store. Absent when the event has no data.
     */
    dataSize?: number;
    id: string;
    messageGroup?: string;
    projectedAt: string;
    source: string;
    subdomain?: string;
    subject?: string;
    time: string;
    type: string;
};
export type EventResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    aggregate?: string;
    application?: string;
    causationId?: string;
    clientId?: string;
    contextData?: Array<ContextEntryDto>;
    correlationId?: string;
    createdAt: string;
    data?: unknown;
    /**
     * The data's length in bytes, whether it is held in the database or in the payload store. Absent when the event has no data.
     */
    dataSize?: number;
    /**
     * True when the data could not be read from the payload store for this response (the store failed, or the payload is missing); data is then absent. Absent otherwise.
     */
    dataUnavailable?: boolean;
    deduplicationId: string;
    id: string;
    messageGroup?: string;
    projectedAt?: string;
    source: string;
    specVersion: string;
    subdomain?: string;
    subject: string;
    time: string;
    type: string;
};
export type EventTypeBindingDto = {
    eventTypeCode: string;
    eventTypeId?: string;
    /**
     * Not supported. Must be absent or empty; a non-empty filter is refused with 400 FILTER_NOT_SUPPORTED (filters were never applied: a binding receives every event of its type).
     */
    filter?: string;
    specVersion?: string;
};
export type EventTypeListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<EventTypeResponse>;
};
export type EventTypeResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    aggregate: string;
    application: string;
    clientId?: string;
    code: string;
    createdAt: string;
    createdBy?: string;
    description?: string;
    eventName: string;
    id: string;
    name: string;
    source: string;
    specVersions: Array<SpecVersionResponse>;
    status: string;
    storageMode: string;
    subdomain: string;
    updatedAt: string;
};
export type ExchangeWindow = {
    completed: number;
    dispatchJobs: number;
    failed: number;
    from: string;
    ingestionId: string;
    /**
     * When the last poll in the window ended
     */
    lastPollAt?: string;
    /**
     * Polls finished in the window, empty ones included
     */
    polls?: number;
    records: number;
    to: string;
    [key: string]: unknown | number | string | undefined;
};
export type Failure = {
    /**
     * How many of the payload's records were read before it failed
     */
    afterRecords?: number;
    at: string;
    /**
     * payload (the default): a record or payload the runtime could not take. rejected: the platform refused the runtime's jobs request permanently; the ingestion shows it as a notice until someone dismisses it.
     */
    category?: 'payload' | 'rejected';
    /**
     * The start of what it failed on; the platform keeps it only for an ingestion that keeps failed payloads
     */
    excerpt?: string;
    ingestionId: string;
    kind: 'REJECTED' | 'NOT_DISPATCHED' | 'SOURCE' | 'AUTH';
    message: string;
    version: number;
    [key: string]: unknown | number | string | 'payload' | 'rejected' | string | 'REJECTED' | 'NOT_DISPATCHED' | 'SOURCE' | 'AUTH' | string | undefined;
};
export type FieldAppRef = {
    code: string;
    id: string;
    name: string;
};
export type FieldBadgeIssuedResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    badge: FieldBadgeResponse;
    token: string;
};
export type FieldBadgeListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    badges: Array<FieldBadgeResponse>;
};
export type FieldBadgeResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    createdAt: string;
    createdBy?: string;
    id: string;
    label?: string;
    lastUsedAt?: string;
    revokedAt?: string;
    status: 'ACTIVE' | 'REVOKED';
    workerId: string;
};
export type FieldDeviceListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    devices: Array<FieldDeviceResponse>;
    page: number;
    size: number;
    total: number;
};
export type FieldDeviceResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    activeSessions: number;
    apps: Array<FieldAppRef>;
    assignedWorkerId?: string;
    attestationLevel: 'STRONGBOX' | 'TEE' | 'SOFTWARE' | 'NONE';
    clientId: string;
    enrolledAt: string;
    id: string;
    /**
     * RFC 7638 thumbprint of the device key
     */
    jkt: string;
    label?: string;
    lastSeenAt?: string;
    mode: 'PERSONAL' | 'SHARED';
    model?: string;
    platform?: string;
    status: 'ACTIVE' | 'SUSPENDED' | 'REVOKED';
    unlockKey: FieldUnlockKeyResponse;
};
export type FieldEnrolmentCodeResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    code: string;
    expiresAt: string;
    qrPayload: string;
};
export type FieldError = {
    code: string;
    field: string;
    message: string;
};
export type FieldLinkedPrincipalRef = {
    email: string;
    id: string;
    name: string;
};
export type FieldPolicyApplicationResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    appCode: string;
    applicationId: string;
    clientId: string;
    effective: FieldPolicyResponse;
    members: FieldPolicyMembers;
    /**
     * When the override last changed; absent when the application has none
     */
    updatedAt?: string;
    updatedBy?: string;
};
export type FieldPolicyBoolMember = {
    effective: boolean;
    /**
     * The client does not let its applications override this member (set by platform administrators)
     */
    locked: boolean;
    /**
     * The application's own value; null when it follows the client
     */
    override: boolean | null;
    /**
     * The application has an override that does not apply: the client locked the member, or the application is not active and enabled for the client
     */
    overruled: boolean;
    /**
     * DEFAULT: the client has no policy of its own; CLIENT: the client's policy; APPLICATION: this application's override
     */
    source: 'DEFAULT' | 'CLIENT' | 'APPLICATION';
};
export type FieldPolicyIntMember = {
    effective: number;
    locked: boolean;
    /**
     * The application's own value; null when it follows the client
     */
    override: number | null;
    overruled: boolean;
    source: 'DEFAULT' | 'CLIENT' | 'APPLICATION';
};
export type FieldPolicyMembers = {
    badgeOnlyLogin: FieldPolicyBoolMember;
    personalIdleSecs: FieldPolicyIntMember;
    photosEnabled: FieldPolicyBoolMember;
    requireEnrolledDevice: FieldPolicyBoolMember;
    sharedIdleSecs: FieldPolicyIntMember;
    shiftMaxSecs: FieldPolicyIntMember;
    unenrolledIdleSecs: FieldPolicyIntMember;
    unlockKeysEnabled: FieldPolicyBoolMember;
};
export type FieldPolicyOverrideListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applications: Array<FieldPolicyOverrideSummary>;
};
export type FieldPolicyOverrideSummary = {
    appCode: string;
    applicationId: string;
    overrides: FieldPolicyOverrideValues;
    /**
     * Members it overrides that do not apply: locked by the client, or the application is not active and enabled for the client
     */
    overruled: Array<string>;
    updatedAt: string;
    updatedBy?: string;
};
export type FieldPolicyOverrideValues = {
    badgeOnlyLogin?: boolean;
    /**
     * 60 to 86400
     */
    personalIdleSecs?: number;
    photosEnabled?: boolean;
    requireEnrolledDevice?: boolean;
    /**
     * 60 to 86400
     */
    sharedIdleSecs?: number;
    /**
     * 3600 to 86400
     */
    shiftMaxSecs?: number;
    /**
     * 60 to 86400
     */
    unenrolledIdleSecs?: number;
    unlockKeysEnabled?: boolean;
};
export type FieldPolicyResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    badgeOnlyLogin: boolean;
    clientId: string;
    hardLockThreshold: number;
    impersonationMaxSecs: number;
    isDefault: boolean;
    lockedMembers: Array<'unlockKeysEnabled' | 'requireEnrolledDevice' | 'badgeOnlyLogin' | 'sharedIdleSecs' | 'personalIdleSecs' | 'shiftMaxSecs' | 'unenrolledIdleSecs' | 'photosEnabled'>;
    personalIdleSecs: number;
    photosEnabled: boolean;
    pinMinLength: number;
    pinReauthDays: number;
    requireAttestation: boolean;
    requireEnrolledDevice: boolean;
    sharedIdleSecs: number;
    shiftMaxSecs: number;
    softLockSecs: number;
    softLockThreshold: number;
    unenrolledIdleSecs: number;
    unlockKeyAttestation: 'NONE' | 'REQUIRED';
    unlockKeysEnabled: boolean;
    updatedAt?: string;
    workerCodeDigits: number;
    workerMaySetOwnPhoto: boolean;
};
export type FieldSharedWorkerAppResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    appCode: string;
    appName: string;
    applicationId: string;
    clientId: string;
    decisionRef: string;
    enabledAt: string;
    enabledBy: string;
    reason?: string;
};
export type FieldSharedWorkerAppsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applications: Array<FieldSharedWorkerAppResponse>;
};
export type FieldSignInCodeResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    appCode: string;
    code: string;
    expiresAt: string;
    workerId: string;
};
export type FieldTokenActor = {
    sub: string;
    typ: string;
};
export type FieldTokenIntrospectRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    token: string;
    [key: string]: unknown | string | undefined;
};
export type FieldTokenIntrospectResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    act?: FieldTokenActor;
    active: boolean;
    amr?: Array<string>;
    appCode?: string;
    authTime?: string;
    clientId?: string;
    deviceId?: string;
    exp?: string;
    linkedPrincipalId?: string;
    shared?: boolean;
    sub?: string;
    test?: boolean;
    workerCode?: string;
};
export type FieldUnlockKeyAttestation = {
    attestationSecurityLevel?: 'STRONGBOX' | 'TEE' | 'SOFTWARE';
    attestationVersion?: number;
    /**
     * Secure hardware requires user authentication for every use of the key
     */
    authPerUse: boolean;
    /**
     * Only a strong biometric unlocks the key (no device PIN or pattern)
     */
    biometricOnly: boolean;
    /**
     * The attestation was made for the session that registered the key
     */
    challengeMatches: boolean;
    /**
     * When the chain was checked (the registration)
     */
    checkedAt?: string;
    /**
     * The chain's certificates were within their validity at registration (checked once)
     */
    dates?: 'VALID' | 'INVALID';
    datesProblem?: string;
    format: 'ANDROID_KEY' | 'NONE';
    meetsRequirement: boolean;
    /**
     * Why a chain is MALFORMED
     */
    problem?: string;
    /**
     * How the attestation key reached the phone: FACTORY (expired certificates still trusted) or REMOTE (Remote Key Provisioning, dates always checked)
     */
    provisioning?: 'FACTORY' | 'REMOTE';
    /**
     * What the attestation key status list said at registration
     */
    revocation?: 'CLEAR' | 'REVOKED' | 'SUSPENDED' | 'NOT_CHECKED_OFF' | 'NOT_CHECKED_UNAVAILABLE';
    /**
     * Hex SHA-256 of the chain root's public key
     */
    rootFingerprint?: string;
    /**
     * Where Android says the key lives
     */
    securityLevel?: 'STRONGBOX' | 'TEE' | 'SOFTWARE';
    /**
     * A P-256 signing key in secure hardware
     */
    signP256: boolean;
    /**
     * NONE: no chain was sent (iOS has none). MALFORMED: the chain could not be checked. UNTRUSTED: well formed, root not configured. TRUSTED: the root is one of FC_FIELD_ATTESTATION_ROOTS
     */
    verdict: 'NONE' | 'MALFORMED' | 'UNTRUSTED' | 'TRUSTED';
};
export type FieldUnlockKeyListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    unlockKeys: Array<FieldUnlockKeyResponse>;
};
export type FieldUnlockKeyResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    attestation: FieldUnlockKeyAttestation;
    createdAt: string;
    deviceId: string;
    id: string;
    lastUsedAt?: string;
    /**
     * Sessions this key signed in that are still live; revoking the key (also a revoked one) ends them
     */
    liveSessions: number;
    pinRequiredBy?: string;
    /**
     * The last time the worker proved their PIN on the device
     */
    pinVerifiedAt: string;
    revokedAt?: string;
    revokedBy?: string;
    revokedReason?: 'REPLACED' | 'PIN_CHANGED' | 'PIN_RESET' | 'WORKER_SUSPENDED' | 'WORKER_LOCKED' | 'DEVICE_REVOKED' | 'POLICY_DISABLED' | 'POLICY_CHANGED' | 'ADMIN' | 'DEVICE' | 'ATTESTATION_REVOKED';
    status: 'ACTIVE' | 'REVOKED';
    workerId: string;
};
export type FieldWorkerAppRef = {
    code: string;
    grantedAt: string;
    id: string;
    name: string;
    source: string;
};
export type FieldWorkerBadgeRef = {
    createdAt: string;
    id: string;
    lastUsedAt?: string;
    status: 'ACTIVE' | 'REVOKED';
};
export type FieldWorkerListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    page: number;
    size: number;
    total: number;
    workers: Array<FieldWorkerResponse>;
};
export type FieldWorkerPhoto = {
    updatedAt: string;
    /**
     * Changes whenever the photo does; 16 hex characters
     */
    version: string;
};
export type FieldWorkerResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    apps: Array<FieldWorkerAppRef>;
    badge: FieldWorkerBadgeRef;
    canImpersonate: boolean;
    clientId: string;
    created?: boolean;
    createdAt: string;
    email?: string;
    failedSinceSuccess: number;
    hardLocked: boolean;
    hasPin: boolean;
    id: string;
    isShared: boolean;
    isTest: boolean;
    lastLoginAt?: string;
    linkedPrincipal: FieldLinkedPrincipalRef;
    locked: boolean;
    lockedUntil?: string;
    name: string;
    phone?: string;
    photo: FieldWorkerPhoto;
    pinChangeRequired: boolean;
    status: 'ACTIVE' | 'DISABLED';
    updatedAt: string;
    workerCode: string;
};
export type FieldWorkerSignInListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    page: number;
    signIns: Array<FieldWorkerSignInResponse>;
    size: number;
    total: number;
};
export type FieldWorkerSignInResponse = {
    actorId?: string;
    appCode?: string;
    attemptedAt: string;
    authMethod: string;
    deviceId?: string;
    failureReason?: string;
    id: string;
    ipAddress?: string;
    outcome: 'SUCCESS' | 'FAILURE';
};
export type FileStoredResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * false when the application had already stored this file
     */
    created: boolean;
    sha256: string;
    sizeBytes: number;
};
export type FireNowRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    correlationId?: string;
    [key: string]: unknown | string | undefined;
};
export type FireNowResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    id: string;
    instanceId: string;
    scheduledJobId: string;
};
export type FlagDetailResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    allowedValues: Array<string>;
    applicationCode: string;
    applicationId: string;
    clientOverrides: Array<ClientOverrideResponse>;
    codeDefault: unknown;
    createdAt: string;
    defaultOverride: unknown;
    description: string;
    exposeToClient: boolean;
    governance: string;
    id: string;
    inCode: boolean;
    key: string;
    killed: boolean;
    lifecycle: string;
    pastReview: boolean;
    reviewAfter?: string;
    rules: Array<RuleDto>;
    salt: string;
    updatedAt: string;
    valueType: string;
    version: number;
};
export type FlagListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<FlagSummaryResponse>;
};
export type FlagSummaryResponse = {
    allowedValues: Array<string>;
    applicationCode: string;
    applicationId: string;
    codeDefault: unknown;
    createdAt: string;
    defaultOverride: unknown;
    description: string;
    exposeToClient: boolean;
    governance: string;
    id: string;
    inCode: boolean;
    key: string;
    killed: boolean;
    lifecycle: string;
    overrideCount: number;
    pastReview: boolean;
    reviewAfter?: string;
    ruleCount: number;
    updatedAt: string;
    valueType: string;
    version: number;
};
export type Function = {
    address: string;
    applicationId: string;
    clientId?: string;
    config?: {
        [key: string]: string;
    };
    db?: {
        [key: string]: string;
    };
    id: string;
    limits: Limits;
    secrets?: {
        [key: string]: string;
    };
    trace?: Array<TraceState>;
    versions: Array<Version>;
    warm: boolean;
    webhookSecret?: string;
};
export type FunctionResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    address: string;
    applicationCode: string;
    applicationId: string;
    clientId?: string;
    createdAt: string;
    createdBy?: string;
    description?: string;
    id: string;
    limits: LimitsDto;
    name: string;
    pool?: string;
    serviceAccountCode?: string;
    serviceAccountId?: string;
    updatedAt: string;
    warm: boolean;
};
export type FunctionTokenRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    functionId: string;
    version: number;
    [key: string]: unknown | string | number | undefined;
};
export type FunctionTokenResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    accessToken: string;
    expiresIn: number;
    tokenType: string;
};
export type GrantAccessRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    canWrite: boolean;
    roleCode: string;
    [key: string]: unknown | string | boolean | undefined;
};
export type GrantClientAccessRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    [key: string]: unknown | string | undefined;
};
export type GrantFieldWorkerAppRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    appCode: string;
    [key: string]: unknown | string | undefined;
};
export type GrantPermissionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    permission: string;
    [key: string]: unknown | string | undefined;
};
export type Heartbeat = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    budget: BudgetReport;
    capabilities?: RunnerCapabilities;
    pool: string;
    revision: number;
    runnerId: string;
    startedAt: string;
    versions: Array<VersionReport>;
    [key: string]: unknown | string | BudgetReport | RunnerCapabilities | number | Array<VersionReport> | undefined;
};
export type IdResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    id: string;
};
export type IdentityProviderListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    identityProviders: Array<IdentityProviderResponse>;
    total: number;
};
export type IdentityProviderResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Domains currently routed to this provider (derived from email-domain mappings)
     */
    allowedEmailDomains: Array<string>;
    allowedRoleIds: Array<string>;
    code: string;
    createdAt: string;
    hasClientSecret: boolean;
    id: string;
    name: string;
    oidcClientAuthMethod: 'CLIENT_SECRET' | 'CERTIFICATE' | 'FEDERATED';
    oidcClientId?: string;
    oidcIssuerPattern?: string;
    oidcIssuerUrl?: string;
    oidcMultiTenant: boolean;
    syncRolesFromIdp: boolean;
    type: string;
    updatedAt: string;
};
export type IdpRoleMappingListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<IdpRoleMappingResponse>;
};
export type IdpRoleMappingResponse = {
    createdAt: string;
    id: string;
    idpRoleName: string;
    idpType: string;
    platformRoleName: string;
    updatedAt: string;
};
export type IngestionConfigDeletedResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The codes of every ingestion that names the entry; each is now MISSING and does not run until the entry is set again
     */
    ingestions: Array<string>;
    key: string;
};
export type IngestionConfigResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The entry's key; absent while the settings are inline
     */
    key?: string;
    /**
     * Why the entry is INVALID
     */
    problems?: Array<FieldError>;
    /**
     * A value is checked against the kind's schema when written: always for a built-in kind, for an extension's only while a live runtime reports its settings
     */
    schemaChecked: boolean;
    /**
     * The secret settings of the entry, for a caller who can update ingestions: the path of each setting, the name of its secret and whether the secret has a value. Never a value. Write a value with secretFields (by field) or secrets (by name)
     */
    secrets?: Array<IngestionConfigSecret>;
    status: 'INLINE' | 'SET' | 'MISSING' | 'INVALID';
    updatedAt?: string;
    /**
     * The entry: the kind's settings as an inline source holds them (an extension kind's settings are the object itself), and optionally targetUrl. Absent when there is no entry, when it is not an object, and when valueHidden
     */
    value?: {
        [key: string]: unknown;
    };
    /**
     * The entry exists but its value is withheld: it is shown only to a caller who can update ingestions (ingestion:update). The status and problems are shown regardless
     */
    valueHidden?: boolean;
};
export type IngestionConfigSecret = {
    /**
     * The path of the setting in the entry, such as password or auth.clientSecret
     */
    field: string;
    /**
     * The name of the secret the entry gives the setting; absent when it names none
     */
    name?: string;
    /**
     * The secret has a value at this client
     */
    set: boolean;
    /**
     * When the value was last set, RFC 3339; absent when not set
     */
    updatedAt?: string;
};
export type IngestionConfigStatus = {
    /**
     * The entry's key; absent while the settings are inline
     */
    key?: string;
    /**
     * Why the entry is INVALID
     */
    problems?: Array<FieldError>;
    status: 'INLINE' | 'SET' | 'MISSING' | 'INVALID';
    updatedAt?: string;
};
export type IngestionConfigWritten = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The codes of every ingestion of the application and client that names the entry, which the value was checked against
     */
    ingestions: Array<string>;
    /**
     * The entry's key; absent while the settings are inline
     */
    key?: string;
    /**
     * Why the entry is INVALID
     */
    problems?: Array<FieldError>;
    /**
     * A value is checked against the kind's schema when written: always for a built-in kind, for an extension's only while a live runtime reports its settings
     */
    schemaChecked: boolean;
    /**
     * The secret settings of the entry, for a caller who can update ingestions: the path of each setting, the name of its secret and whether the secret has a value. Never a value. Write a value with secretFields (by field) or secrets (by name)
     */
    secrets?: Array<IngestionConfigSecret>;
    status: 'INLINE' | 'SET' | 'MISSING' | 'INVALID';
    updatedAt?: string;
    /**
     * The entry: the kind's settings as an inline source holds them (an extension kind's settings are the object itself), and optionally targetUrl. Absent when there is no entry, when it is not an object, and when valueHidden
     */
    value?: {
        [key: string]: unknown;
    };
    /**
     * The entry exists but its value is withheld: it is shown only to a caller who can update ingestions (ingestion:update). The status and problems are shown regardless
     */
    valueHidden?: boolean;
    /**
     * SCHEMA_UNCHECKED when no live runtime reports the kind's settings, so the value was not checked against them
     */
    warnings?: Array<string>;
};
export type IngestionDefinition = {
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    name: string;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    target: Target;
};
export type IngestionEnableTraceRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * A runtime starts a capture at most this often, 1 to 60 seconds (default 5). 400 TRACE_SAMPLE_INVALID otherwise.
     */
    sampleEverySecs?: number;
    /**
     * How long each runtime captures: 60, 300 or 900 (default 60). 400 TRACE_WINDOW_INVALID otherwise.
     */
    windowSecs?: number;
    [key: string]: unknown | string | number | undefined;
};
export type IngestionFailureListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    failures: Array<IngestionFailureResponse>;
    hasMore: boolean;
    /**
     * Pass as after to read the next page; absent on the last
     */
    nextCursor?: string;
};
export type IngestionFailureResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    afterRecords: number;
    /**
     * payload: a record or payload the runtime could not take. rejected: a notice, the platform refused the runtime's jobs permanently
     */
    category: 'payload' | 'rejected';
    createdAt: string;
    dismissedAt?: string;
    /**
     * The principal who dismissed it
     */
    dismissedBy?: string;
    /**
     * The start of the payload, only for an ingestion that keeps failed payloads
     */
    excerpt?: string;
    id: string;
    kind: string;
    message: string;
    occurredAt: string;
    runtimeId?: string;
    version?: number;
};
export type IngestionHistoryEntry = {
    /**
     * The command the operation ran with
     */
    details?: unknown;
    id: string;
    operation: string;
    performedAt: string;
    principalId?: string;
    principalName?: string;
};
export type IngestionHistoryResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    entries: Array<IngestionHistoryEntry>;
    hasMore: boolean;
};
export type IngestionListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    hasMore: boolean;
    ingestions: Array<IngestionResponse>;
    /**
     * Pass as after to read the next page; absent on the last
     */
    nextCursor?: string;
};
export type IngestionResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    applicationId: string;
    clientId: string;
    clientIdentifier: string;
    code: string;
    /**
     * Where the settings stand: INLINE (in the definition), or the config entry the source names: SET, MISSING (the ingestion does not run until it is set) or INVALID
     */
    config: IngestionConfigStatus;
    createdAt: string;
    id: string;
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    /**
     * The newest undismissed notice's message
     */
    latestNotice?: string;
    latestNoticeAt?: string;
    latestVersion: number;
    /**
     * Id of the set that owns the ingestion; it is read-only until the set is released
     */
    managedBy?: string;
    name: string;
    /**
     * Undismissed notices: rejected failures (GET .../failures?category=rejected&undismissed=true)
     */
    notices: number;
    /**
     * Set while a running ingestion runs nowhere: 'no runtime carries this kind', or, for a polled source, 'not running: no runtime has held it since <RFC 3339 time>' once no runtime has held its lease for a lease and two minutes
     */
    runtimeNotice?: string;
    /**
     * What this create or update did: saved and made live, made an existing version live, saved as a draft awaiting promote, matched an existing draft, or changed nothing
     */
    save?: IngestionSaveOutcome;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    status: 'ACTIVE' | 'PAUSED';
    target: Target;
    updatedAt: string;
    version: number;
    /**
     * What the definition says that will not run as meant, such as an sftp source that neither names the server's host key nor accepts any
     */
    warnings?: Array<string>;
};
export type IngestionSaveOutcome = {
    /**
     * The definition is in a version that is not live; someone who holds platform:ingestion:ingestion:promote makes it live
     */
    awaitingPromote: boolean;
    message: string;
    /**
     * UNCHANGED: the live version already says it, nothing written. SAVED: saved as a new version and made live. MADE_LIVE: a saved version that was not live already says it and was made live, nothing new saved. DRAFT: saved as a new version that is not live. DRAFT_EXISTS: a saved version that is not live already says it, nothing saved
     */
    outcome: 'UNCHANGED' | 'SAVED' | 'MADE_LIVE' | 'DRAFT' | 'DRAFT_EXISTS';
    /**
     * The live version (UNCHANGED, SAVED, MADE_LIVE) or the draft (DRAFT, DRAFT_EXISTS)
     */
    version: number;
};
export type IngestionSecretFetchResponse = {
    /**
     * How many times this runtime has fetched it
     */
    fetchCount: number;
    lastFetchedAt: string;
    /**
     * The runtime's service account that made it
     */
    principalId?: string;
    runtimeId: string;
    /**
     * The live version the last fetch was made under
     */
    version: number;
};
export type IngestionSecretListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The source's settings are in a config entry and the secret names it binds are withheld: they are shown only to a caller who can update ingestions (ingestion:update)
     */
    namesHidden?: boolean;
    secrets: Array<IngestionSecretResponse>;
};
export type IngestionSecretResponse = {
    /**
     * The live definition names it, so its runtime may fetch it; false for a name only fetched under an earlier live version
     */
    bound: boolean;
    /**
     * Per runtime, newest first; empty when no runtime has fetched it
     */
    fetches: Array<IngestionSecretFetchResponse>;
    name: string;
};
export type IngestionSetApplyListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applies: Array<IngestionSetApplyResponse>;
};
export type IngestionSetApplyResponse = {
    appliedAt: string;
    appliedBy?: string;
    changes: Array<SetChange>;
    /**
     * How many files they were read from
     */
    files: number;
    /**
     * The earlier apply it applied again
     */
    goingBackTo?: string;
    id: string;
    /**
     * How many items it was given
     */
    items: number;
    set: string;
};
export type IngestionSetArchiveResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    appliedAt: string;
    appliedBy: string;
    applyId: string;
    files: Array<SetFile>;
    goingBackTo?: string;
    items: Array<IngestionSetItem>;
    set: string;
};
export type IngestionSetItem = {
    /**
     * Whether the ingestion runs. When omitted: a new ingestion whose source names a config entry is created paused (set the entry and its secrets, then resume), any other is created active, and one that exists keeps its state, so a pause made since stays. When given, an apply enforces it.
     */
    active?: boolean;
    /**
     * Code of the owning application, which must be of type INTEGRATION
     */
    application: string;
    /**
     * The client's id (clt_...) or identifier, or * for every client: one ingestion per client there is when the set is applied (needs a caller that reaches every client)
     */
    client: string;
    code: string;
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    name: string;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    target: Target;
};
export type IngestionSetListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    sets: Array<IngestionSetResponse>;
};
export type IngestionSetPlanResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The recorded apply; absent for a dry run and for an apply that changed nothing
     */
    applyId?: string;
    /**
     * Each item of the set, then each ingestion removed from it
     */
    changes: Array<SetChange>;
    dryRun: boolean;
    name: string;
};
export type IngestionSetReleaseResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    name: string;
    released: number;
};
export type IngestionSetResponse = {
    createdAt: string;
    id: string;
    ingestions: number;
    name: string;
    updatedAt: string;
};
export type IngestionSourceKindListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    kinds: Array<IngestionSourceKindResponse>;
};
export type IngestionSourceKindResponse = {
    builtIn: boolean;
    description?: string;
    kind: string;
    /**
     * Creating or changing an ingestion of this kind needs this permission
     */
    requiredPermission?: string;
    /**
     * The kind's settings, as the runtime describes them for the form
     */
    settings?: unknown;
    singleOwner: boolean;
};
export type IngestionTestResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    completedAt?: string;
    createdAt: string;
    /**
     * The start of the answer, only for an ingestion that keeps failed payloads
     */
    excerpt?: string;
    expiresAt: string;
    id: string;
    ingestionId?: string;
    kind: string;
    /**
     * Set while no live runtime carries the kind: the test waits, nothing has failed
     */
    notice?: string;
    outcome?: 'RESULTS' | 'NO_RESULTS' | 'REFUSED' | 'FAILED' | 'NOT_SUPPORTED';
    /**
     * How many records the split makes of the answer, when it answered
     */
    records?: number;
    runtimeId?: string;
    /**
     * PENDING until a runtime takes it, RUNNING while it tries, DONE with its result, EXPIRED when none answered in time
     */
    status: 'PENDING' | 'RUNNING' | 'DONE' | 'EXPIRED';
    /**
     * What the runtime did, step by step, for a person
     */
    steps?: Array<string>;
};
export type IngestionTraceAck = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    accepted: number;
    dropped: number;
};
export type IngestionTraceBatch = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    records: Array<IngestionTraceRecord>;
    runtimeId: string;
    [key: string]: unknown | string | Array<IngestionTraceRecord> | string | undefined;
};
export type IngestionTraceLogResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Pass as cursor to fetch the next (older) page; null on the last page
     */
    nextCursor: string | null;
    records: Array<IngestionTraceRecordResponse>;
};
export type IngestionTraceRecord = {
    /**
     * Unix milliseconds, the runtime's clock
     */
    at: number;
    /**
     * Shared by the records of one capture
     */
    captureId: string;
    /**
     * Cut to a stub over 80 KiB
     */
    data?: unknown;
    id?: string;
    ingestionId: string;
    /**
     * poll, exchange, http or error
     */
    kind: string;
    /**
     * info, warn or error
     */
    level: string;
    /**
     * One line; cut to 1000 characters
     */
    message: string;
    version: number;
    windowId: string;
    [key: string]: unknown | number | string | number | undefined;
};
export type IngestionTraceRecordResponse = {
    at: string;
    /**
     * Shared by the records of one capture: a poll cycle or one exchange
     */
    captureId: string;
    /**
     * The record's data, by kind
     */
    data: unknown;
    id: string;
    kind: 'poll' | 'exchange' | 'http' | 'error';
    level: string;
    message: string;
    /**
     * Sensitive parts withheld (no platform:ingestion:trace:view-bodies): an http record keeps the client, method, URL path, status, sizes, duration, attempt and failure; an exchange record its counts and outcome; a poll record all but its error; an error record nothing in data. The message of an http, exchange or error record is then rebuilt from what stays.
     */
    redacted?: boolean;
    runtimeId: string;
    version: number;
    windowId: string;
};
export type IngestionTraceStateResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    enabledAt: string | null;
    enabledBy: string | null;
    /**
     * No runtime captures past this; switching off sets it to the switch-off time
     */
    hardStop: string | null;
    /**
     * The window is open now (hardStop is in the future)
     */
    live: boolean;
    /**
     * The longest window that may be switched on
     */
    maxWindowSecs: number;
    /**
     * A runtime starts a capture of this ingestion at most this often
     */
    sampleEverySecs: number | null;
    /**
     * A new id every time tracing is switched on
     */
    windowId: string | null;
    /**
     * How long each runtime captures, counted from when it first sees the window
     */
    windowSecs: number | null;
};
export type IngestionVersionListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    versions: Array<IngestionVersionResponse>;
};
export type IngestionVersionResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Id of the set apply that produced the version
     */
    appliedFrom?: string;
    createdAt: string;
    createdBy?: string;
    /**
     * sha256 (hex) of the definition's canonical form; a save whose definition has the digest of a saved version reuses that version
     */
    digest?: string;
    /**
     * A version saved after the live one (or while none is live) that is not live: it waits for someone who holds promote to make it live
     */
    draft: boolean;
    id: string;
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    live: boolean;
    name: string;
    note?: string;
    /**
     * What this save did (the answer of POST .../versions only)
     */
    save?: IngestionSaveOutcome;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    target: Target;
    version: number;
    /**
     * What the saved definition says that will not run as meant, such as CONFIG_MISSING for a config entry that is not set (the answer of POST .../versions only)
     */
    warnings?: Array<string>;
};
export type InstallLinkWithTokenResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    link: AppInstallLinkResponse;
    /**
     * The token in the address. Shown once.
     */
    token: string;
    /**
     * The address to send: anyone holding it can download the channel's binaries. Shown once.
     */
    url: string;
};
export type InviteApplicationUserRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    email: string;
    inviteRedirectUri?: string;
    name: string;
    returnInviteLink?: boolean;
    roles: Array<string>;
    sendInvitation?: boolean;
    [key: string]: unknown | string | boolean | Array<string> | undefined;
};
export type InviteApplicationUserResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    id: string;
    invitationSent: boolean;
    inviteLink?: string;
};
export type IssueFieldBadgeRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * A note for the printed badge (at most 255 characters)
     */
    label?: string;
    [key: string]: unknown | string | undefined;
};
export type ItemResponse = {
    attempts: number;
    /**
     * client-id, client-secret, auth-token or signing-secret
     */
    credential: string;
    lastError?: string;
    nextAttemptAt?: string;
    /**
     * The full parameter name
     */
    path: string;
    publishedAt?: string;
    /**
     * The secret reference a function or ingestion uses to read it back
     */
    reference: string;
    state: 'PENDING_PUT' | 'PUBLISHED' | 'PENDING_DELETE' | 'NOT_PUBLISHABLE';
};
export type JobRecord = {
    /**
     * At most 100 characters
     */
    correlationId?: string;
    /**
     * The record's idempotency key within the ingestion, at most 100 characters (the runtime sends the sha256 hex of the record's source identity, 64): sending it again answers the job it made first, and of two records in one request with the same key the first makes the job
     */
    externalId?: string;
    /**
     * Orders the jobs of a group within the target's mode; at most 200 characters
     */
    messageGroup?: string;
    /**
     * The record, as text
     */
    payload: string;
    /**
     * Defaults to application/json; at most 100 characters
     */
    payloadContentType?: string;
    /**
     * At most 500 characters
     */
    subject?: string;
};
export type JobResult = {
    error?: string;
    existing?: boolean;
    id?: string;
    index: number;
};
export type Kv = {
    key: string;
    value: string;
};
export type Limits = {
    maxBodyBytes: number;
    maxConcurrency: number;
    memoryMb: number;
    timeoutMs: number;
};
export type LimitsDto = {
    maxBodyBytes?: number;
    maxConcurrency?: number;
    memoryMb?: number;
    timeoutMs?: number;
};
export type LinkFieldWorkerRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The platform user (a USER, active, able to access the worker's client)
     */
    principalId: string;
    [key: string]: unknown | string | undefined;
};
export type LinkedOAuthClient = {
    clientId: string;
    clientName: string;
    id: string;
};
export type ListOutputBody = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    requests: Array<RequestDto>;
};
export type ListResourcesOutputBody = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    resources: Array<OAuthResourceResponse>;
};
export type LoginAttemptListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    hasMore: boolean;
    items: Array<LoginAttemptResponse>;
    nextCursor?: string;
};
export type LoginAttemptResponse = {
    attemptType: string;
    attemptedAt: string;
    failureReason: string | null;
    id: string;
    identifier: string;
    idpClaims?: {
        [key: string]: string;
    };
    ipAddress: string | null;
    oauthClientId?: string;
    outcome: string;
    principalId: string | null;
    redirectUri?: string;
    requestedIdentifier?: string;
    userAgent: string | null;
};
export type MailAddress = {
    address?: string;
    name?: string;
    [key: string]: unknown | string | undefined;
};
export type MailBatchRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<MailItem>;
    [key: string]: unknown | string | Array<MailItem> | undefined;
};
export type MailBatchResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    results: Array<MailResult>;
};
export type MailDeliveriesResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    deliveries: Array<MailDeliveryResponse>;
};
export type MailDeliveryResponse = {
    attempts: number;
    bouncedAt?: string;
    clientId?: string;
    createdAt: string;
    deliveredAt?: string;
    droppedAt?: string;
    id: string;
    lastError?: string;
    messageId: string;
    provider?: string;
    reason?: string;
    recipient: string;
    reference?: string;
    role: string;
    sentAt?: string;
    status: string;
    subject: string;
    type: string;
};
export type MailDomainResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    checkedAt?: string;
    /**
     * Absent: a domain of the platform's own
     */
    clientId?: string;
    domain: string;
    id: string;
    ownershipFound: boolean;
    /**
     * Each provider's status for the domain
     */
    providers: {
        [key: string]: string;
    };
    /**
     * The DNS records to publish
     */
    records: Array<DnsRecord>;
    status: 'PENDING' | 'VERIFIED';
    verifiedAt?: string;
};
export type MailDomainsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    domains: Array<MailDomainResponse>;
};
export type MailItem = {
    bcc?: Array<MailAddress>;
    cc?: Array<MailAddress>;
    /**
     * The client's identifier (or its clt_ id); absent: a mail with no client
     */
    clientCode?: string;
    /**
     * 1 to 100 characters
     */
    correlationId?: string;
    /**
     * RFC 3339: a delivery not sent by then is dropped EXPIRED
     */
    expiresAt?: string;
    html?: string;
    /**
     * The message's id, 1 to 64 characters [0-9A-Za-z_-]: an item whose id the application already sent is answered DUPLICATE
     */
    id?: string;
    /**
     * Optional, at most 100 bytes: a second item with the key is DUPLICATE
     */
    idempotencyKey?: string;
    /**
     * Optional, at most 255 characters, no line break
     */
    reference?: string;
    replyTo?: string;
    /**
     * A sender code of the application ([a-z][a-z0-9-]*); default when absent
     */
    sender?: string;
    /**
     * 1 to 255 characters, no line break
     */
    subject?: string;
    text?: string;
    /**
     * At least one; to, cc and bcc together at most 50
     */
    to?: Array<MailAddress>;
    /**
     * A synced mail type of an application the caller reaches
     */
    type?: string;
    [key: string]: unknown | Array<MailAddress> | Array<MailAddress> | string | Array<MailAddress> | undefined;
};
export type MailLimitResponse = {
    action: string;
    applicationId?: string;
    /**
     * Absent: every client, each counted on its own
     */
    clientId?: string;
    id: string;
    level: string;
    perDay: number | null;
    perHour: number | null;
    perMonth: number | null;
    subdomain?: string;
    typeId?: string;
    updatedAt: string;
};
export type MailLimitsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    limits: Array<MailLimitResponse>;
};
export type MailPauseResponse = {
    applicationId: string;
    clientId?: string;
    createdAt: string;
    id: string;
    reason: 'OPERATOR' | 'SURGE';
    typeId?: string;
};
export type MailPausesResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    pauses: Array<MailPauseResponse>;
};
export type MailResult = {
    code: 'ACCEPTED' | 'DUPLICATE' | 'TYPE_NOT_FOUND' | 'TYPE_NOT_OWNED' | 'SENDER_NOT_FOUND' | 'CLIENT_NOT_FOUND' | 'CLIENT_FORBIDDEN' | 'INVALID_ITEM';
    error?: string;
    id: string;
    status: 'SUCCESS' | 'BAD_REQUEST' | 'FORBIDDEN';
};
export type MailSenderResponse = {
    applicationId: string;
    clientId?: string;
    code: string;
    displayName?: string;
    domainId: string;
    id: string;
    localPart: string;
};
export type MailSendersResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    senders: Array<MailSenderResponse>;
};
export type MailSettings = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Default 500
     */
    ingestBurst: number | null;
    /**
     * Answer 429 to the application's MAIL batches (its outbox keeps the rows)
     */
    ingestPaused: boolean;
    /**
     * Messages a second, per process (default 50)
     */
    ingestRate: number | null;
    /**
     * Deliveries to one address a day (default 100)
     */
    recipientPerDay: number | null;
    /**
     * Deliveries to one address an hour (default 20)
     */
    recipientPerHour: number | null;
    [key: string]: unknown | string | number | null | boolean | number | null | number | null | number | null | undefined;
};
export type MailSuppressionResponse = {
    address: string;
    /**
     * Empty for mail with no client
     */
    clientId: string;
    createdAt: string;
    deliveryId?: string;
    id: string;
    provider?: string;
    reason: 'BOUNCE' | 'COMPLAINT';
};
export type MailSuppressionsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    suppressions: Array<MailSuppressionResponse>;
};
export type MailTypeResponse = {
    applicationCode: string;
    code: string;
    declaredRepeatWindowSeconds: number;
    description?: string;
    essential: boolean;
    id: string;
    meterId: string;
    name: string;
    /**
     * The operator's window; null: the declared one is in force
     */
    repeatWindowSeconds: number | null;
};
export type MailTypeSettingsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Skips the per-recipient cap and the limits (and nothing else)
     */
    essential: boolean;
    /**
     * 0 to 86400; null returns to the declared window; 0 turns repeat protection off
     */
    repeatWindowSeconds: number | null;
    [key: string]: unknown | string | boolean | number | null | undefined;
};
export type MailTypesResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    types: Array<MailTypeResponse>;
};
export type MappingListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    mappings: Array<MappingResponse>;
    total: number;
};
export type MappingResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    additionalClientIds: Array<string>;
    allowed2faMethods: Array<string>;
    autoCreateUsers: boolean;
    createdAt: string;
    emailDomain: string;
    forceIdpLogin: boolean;
    grantedClientIds: Array<string>;
    id: string;
    identityProviderId: string;
    identityProviderName?: string;
    matchRequestedEmail: boolean;
    primaryClientId?: string;
    rememberDeviceDays: number;
    rememberDeviceEnabled: boolean;
    require2fa: boolean;
    requiredOidcTenantId?: string;
    scopeType: string;
    updatedAt: string;
};
export type MatchEmailsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Addresses (each entry is parsed like text)
     */
    emails?: Array<string>;
    /**
     * Pasted address list: commas, semicolons, whitespace or 'Name <addr>' entries
     */
    text?: string;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type MatchEmailsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    invalid: Array<string>;
    matches: Array<PrincipalResponse>;
    unmatched: Array<string>;
};
export type MetadataDto = {
    key: string;
    value: string;
};
export type MeterResponse = {
    applicationCode: string;
    code: string;
    description?: string;
    id: string;
    name: string;
    retired: boolean;
    subdomain: string;
    unit: string;
    updatedAt: string;
};
export type MetersResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    meters: Array<MeterResponse>;
};
export type MissingFilesRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Lower-case hex SHA-256 of each file (at most 5000)
     */
    sha256: Array<string>;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type MissingFilesResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The SHA-256 of every file the application has not stored
     */
    missing: Array<string>;
};
export type MoveProviderRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Target identity provider id
     */
    identityProviderId: string;
    [key: string]: unknown | string | undefined;
};
export type MoveProviderResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    emailDomain: string;
    fromIdentityProviderId: string;
    mappingId: string;
    toIdentityProviderId: string;
    /**
     * OIDC-provisioned users converted back to internal auth (0 when moving to an OIDC provider)
     */
    usersReset: number;
};
export type NoteResponse = {
    addedAt: string;
    addedBy?: string;
    category: string;
    text: string;
};
export type OAuthClientApplicationRef = {
    id: string;
    name: string;
};
export type OAuthClientListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clients: Array<OAuthClientResponse>;
};
export type OAuthClientResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Algorithm that signs access tokens issued to this client; absent = the platform default.
     */
    accessTokenSignedResponseAlg?: 'RS256' | 'ML-DSA-65';
    active: boolean;
    allowedOrigins: Array<string>;
    apiAccess: boolean;
    applicationIds: Array<string>;
    applications: Array<OAuthClientApplicationRef>;
    clientId: string;
    clientName: string;
    clientType: string;
    createdAt: string;
    defaultScopes: Array<string>;
    grantTypes: Array<string>;
    id: string;
    /**
     * Algorithm that signs ID tokens issued to this client (OIDC id_token_signed_response_alg).
     */
    idTokenSignedResponseAlg: 'RS256' | 'EdDSA' | 'ML-DSA-65';
    pkceRequired: boolean;
    portalAppId?: string;
    portalClientId?: string;
    postLogoutRedirectUris: Array<string>;
    previousSecretExpiresAt?: string;
    previousSecretLastUsedAt?: string;
    redirectUris: Array<string>;
    serviceAccountPrincipalId?: string;
    updatedAt: string;
};
export type OAuthResourceResponse = {
    applicationCode: string;
    applicationId: string;
    createdAt: string;
    id: string;
    name: string;
    updatedAt: string;
    uri: string;
};
export type OffboardingListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<OffboardingResponse>;
};
export type OffboardingResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    announcedAt: string;
    /**
     * The operator who announced it
     */
    announcedBy?: string;
    /**
     * The application's code; absent when the application no longer exists
     */
    applicationCode?: string;
    applicationId: string;
    cancelledAt?: string;
    cancelledBy?: string;
    claimedAt?: string;
    clientId: string;
    /**
     * When the platform removed the entitlement and the application's values for the client
     */
    entitlementRemovedAt?: string;
    /**
     * The offboarding's id (cof_...)
     */
    id: string;
    keyDestroyedAt?: string;
    noCopyAfter?: string;
    /**
     * By when the application must have destroyed the client's data and key
     */
    offboardDate: string;
    purgeStartedAt?: string;
    purgedAt?: string;
    reportedAt?: string;
    status: 'OPEN' | 'CLAIMED' | 'CANCELLED' | 'REPORTED';
};
export type OffsetPageAppBinaryResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    data: Array<AppBinaryResponse>;
    page: number;
    size: number;
    total: number;
    total_pages: number;
};
export type OffsetPageAppUpdateResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    data: Array<AppUpdateResponse>;
    page: number;
    size: number;
    total: number;
    total_pages: number;
};
export type OffsetPageFunctionResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    data: Array<FunctionResponse>;
    page: number;
    size: number;
    total: number;
    total_pages: number;
};
export type OffsetPageScheduledJobInstanceResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    data: Array<ScheduledJobInstanceResponse>;
    page: number;
    size: number;
    total: number;
    total_pages: number;
};
export type OffsetPageScheduledJobResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    data: Array<ScheduledJobResponse>;
    page: number;
    size: number;
    total: number;
    total_pages: number;
};
export type PatchFieldPolicyOverrideRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Members that follow the client again
     */
    clear?: Array<'unlockKeysEnabled' | 'requireEnrolledDevice' | 'badgeOnlyLogin' | 'sharedIdleSecs' | 'personalIdleSecs' | 'shiftMaxSecs' | 'unenrolledIdleSecs' | 'photosEnabled'>;
    set?: FieldPolicyOverrideValues;
    [key: string]: unknown | string | Array<'unlockKeysEnabled' | 'requireEnrolledDevice' | 'badgeOnlyLogin' | 'sharedIdleSecs' | 'personalIdleSecs' | 'shiftMaxSecs' | 'unenrolledIdleSecs' | 'photosEnabled'> | FieldPolicyOverrideValues | undefined;
};
export type PauseMailRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The application (or give typeCode)
     */
    applicationCode?: string;
    /**
     * Only this client (its id or identifier)
     */
    clientId?: string;
    /**
     * Pause only this type (the application receives platform:mail:type:paused)
     */
    typeCode?: string;
    [key: string]: unknown | string | undefined;
};
export type PermissionListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    permissions: Array<PermissionResponse>;
    total: number;
};
export type PermissionResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    category?: string;
    description?: string;
    name: string;
    permission: string;
};
export type PollRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The built-in source kinds the runtime carries (http, sftp, s3, sqs, rabbitmq, database-poll, api-poll); absent is all of them. Only ingestions of a kind the runtime carries are listed to it, and a polled kind's fair share counts only the runtimes that carry it.
     */
    builtinKinds?: Array<string>;
    /**
     * The contract version the runtime speaks; the platform serves the current one and the one before it
     */
    contractVersion: number;
    /**
     * The runtime process, new on every start (a random UUID). While another instance that polled as this runtimeId is live (polled within one lease and has not said goodbye since), the poll is refused with 409 RUNTIME_ID_IN_USE and changes nothing. Absent: no check.
     */
    instanceId?: string;
    /**
     * The kinds the runtime's extensions add (and camel-route)
     */
    kinds?: Array<RuntimeKind>;
    /**
     * The asking runtime; unique among running runtimes. The first poll registers the id to the calling service account; a call naming it from another account is refused with 403 RUNTIME_ID_NOT_OWNED on every runtime route.
     */
    runtimeId: string;
    /**
     * Where the runtime can be reached; informational, the platform never calls it
     */
    url?: string;
    [key: string]: unknown | string | Array<string> | number | string | Array<RuntimeKind> | string | string | undefined;
};
export type PollResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * When the platform read them
     */
    asOf: string;
    /**
     * Live versions only: every shared ingestion of a kind the runtime carries, and the polled ones whose lease it holds
     */
    ingestions: Array<RuntimeIngestion>;
    leaseFor: string;
    /**
     * Pending test requests for kinds the runtime carries
     */
    tests: Array<RuntimeTest>;
    /**
     * The open trace windows (hardStop in the future) of the ingestions listed above, for this runtime; absent when none. A windowId seen for the first time starts the runtime's own window of windowSecs, ending no later than hardStop; the same windowId again changes nothing; a different one replaces the window; an ingestion no longer listed has none.
     */
    traces?: Array<RuntimeTrace>;
};
export type PoolConfig = {
    code: string;
    concurrency: number;
    rateLimitPerMinute?: number;
};
export type PortalAppListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    portalApps: Array<PortalAppResponse>;
    unassignedUsers?: number;
};
export type PortalAppResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    active: boolean;
    clientId: string;
    code: string;
    createdAt: string;
    description?: string;
    id: string;
    name: string;
    oauthClients: Array<LinkedOAuthClient>;
    updatedAt: string;
    userCount: number;
};
export type PortalUserAppGrantBody = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    portalAppCode: string;
    [key: string]: unknown | string | undefined;
};
export type PortalUserAppRef = {
    code: string;
    grantedAt: string;
    id: string;
    name: string;
    source: string;
};
export type PortalUserClientBody = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    [key: string]: unknown | string | undefined;
};
export type PortalUserListItem = {
    apps: Array<PortalUserAppRef>;
    createdAt: string;
    email: string;
    hasPassword: boolean;
    identityId: string;
    inviteExpiresAt?: string;
    invitedAt?: string;
    lastLoginAt?: string;
    name: string;
    source: string;
    state: 'INVITED' | 'INVITE_EXPIRED' | 'ACTIVE' | 'SUSPENDED';
    status: string;
    updatedAt: string;
};
export type PortalUserListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    page: number;
    portalUsers: Array<PortalUserListItem>;
    size: number;
    total: number;
};
export type PortalUserRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    email: string;
    name?: string;
    portalAppCode?: string;
    redirectUri?: string;
    returnInviteLink?: boolean;
    [key: string]: unknown | string | boolean | undefined;
};
export type PortalUserResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    created: boolean;
    hasPassword: boolean;
    identityId: string;
    inviteUrl?: string;
    invited: boolean;
    portalAppCode?: string;
    ssoManaged?: boolean;
    state: 'INVITED' | 'INVITE_EXPIRED' | 'ACTIVE' | 'SUSPENDED';
};
export type PrincipalAvailableApplication = {
    code: string;
    id: string;
    name: string;
};
export type PrincipalAvailableApplicationsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applications: Array<PrincipalAvailableApplication>;
};
export type PrincipalListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    principals: Array<PrincipalResponse>;
    total: number;
};
export type PrincipalResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    active: boolean;
    clientId?: string;
    createdAt: string;
    developerCredentialUpdatedAt?: string;
    email?: string;
    generatedPassword?: string;
    grantedClientIds: Array<string>;
    hasDeveloperCredential: boolean;
    id: string;
    idpType?: string;
    inviteLink?: string;
    isAnchorUser: boolean;
    name: string;
    passwordChangeRequired?: boolean;
    roles: Array<string>;
    scope: string;
    serviceAccountId?: string;
    sharedAccount: boolean;
    synthetic: boolean;
    twoFactorMethods?: Array<string>;
    type: string;
    updatedAt: string;
};
export type PrincipalRoleAssignmentDto = {
    assignedAt: string;
    assignmentSource: string;
    id: string;
    roleName: string;
};
export type PrincipalRoleListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    roles: Array<PrincipalRoleAssignmentDto>;
};
export type PrincipalVersionResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    updatedAt: string;
};
export type ProcessListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<ProcessResponse>;
};
export type ProcessResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    application: string;
    body: string;
    code: string;
    createdAt: string;
    createdBy?: string;
    description?: string;
    diagramType: string;
    id: string;
    name: string;
    processName: string;
    source: string;
    status: string;
    subdomain: string;
    tags: Array<string>;
    updatedAt: string;
};
export type ProvisionLoginClientRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    allowedOrigins?: Array<string>;
    /**
     * PUBLIC (default) or CONFIDENTIAL
     */
    clientType?: string;
    redirectUris: Array<string>;
    [key: string]: unknown | string | Array<string> | Array<string> | undefined;
};
export type ProvisionServiceAccountRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Replaces the template's path before the credential name; must lie under the platform's publishing prefix.
     */
    publishBasePath?: string;
    /**
     * Also publish the provisioned credentials to the configured store (Parameter Store). Omitted takes the platform default; true is refused 400 CREDENTIAL_PUBLISHING_UNAVAILABLE when publishing is not configured.
     */
    publishCredentials?: boolean;
    [key: string]: unknown | string | boolean | undefined;
};
export type PruneVersionsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Report what would be pruned and change nothing
     */
    dryRun?: boolean;
    /**
     * Untagged versions to keep (>= 1); omitted uses the platform setting FC_FUNCTIONS_KEEP_VERSIONS (default 20)
     */
    keep?: number;
    [key: string]: unknown | string | boolean | number | undefined;
};
export type PruneVersionsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Stored artifacts removed because no remaining version references them
     */
    artifactsDeleted: number;
    dryRun: boolean;
    keep: number;
    /**
     * Versions deleted (would be deleted, on a dry run), oldest first
     */
    pruned: Array<PrunedVersionResponse>;
    /**
     * Untagged versions before pruning
     */
    untagged: number;
};
export type PrunedVersionResponse = {
    digest: string;
    number: number;
};
export type PublicAllowedResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    origins: Array<string>;
};
export type PublicationResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Whether this platform is configured to publish credentials at all
     */
    available: boolean;
    basePath?: string;
    enabled: boolean;
    enabledAt?: string;
    enabledBy?: string;
    items: Array<ItemResponse>;
    /**
     * OAuth clients only: set when the client belongs to a service account, whose publication carries its credentials
     */
    linkedServiceAccountId?: string;
    store?: string;
};
export type PublishAssetRequest = {
    /**
     * The extension the phone saves it under (png or .png): the expo export metadata's ext
     */
    fileExtension: string;
    /**
     * Lower-case hex SHA-256 of a stored file
     */
    sha256: string;
};
export type PublishBinaryRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The phone app (lower-case letters, digits, hyphens; at most 40)
     */
    appKey: string;
    applicationCode: string;
    /**
     * The channel; when the binary names its expo-channel-name it must be this
     */
    channel: string;
    message?: string;
    /**
     * Only android: an iOS app cannot be installed from a link
     */
    platform: 'android';
    /**
     * Lower-case hex SHA-256 of the uploaded file
     */
    sha256: string;
    sourceCommit?: string;
    /**
     * release (the build real users get: not debuggable, not signed with a debug keystore), debug, or another name
     */
    variant: string;
    [key: string]: unknown | string | 'android' | undefined;
};
export type PublishBinaryResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    binary: AppBinaryResponse;
    /**
     * false when this file was already published to this channel and variant (nothing changed)
     */
    created: boolean;
};
export type PublishLaunchAssetRequest = {
    /**
     * Lower-case hex SHA-256 of the stored bundle (the expo export metadata's bundle)
     */
    sha256: string;
};
export type PublishUpdateRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The phone app (lower-case letters, digits, hyphens; at most 40)
     */
    appKey: string;
    applicationCode: string;
    /**
     * Every other file, in the export's order
     */
    assets: Array<PublishAssetRequest>;
    /**
     * The channel the app sends in its expo-channel-name header
     */
    channel: string;
    /**
     * The public app config (npx expo config --type public --json), served as the manifest's extra.expoClient
     */
    expoClient?: unknown;
    launchAsset: PublishLaunchAssetRequest;
    message?: string;
    platform: 'android' | 'ios';
    /**
     * Refuse (409 NO_BINARY_FOR_RUNTIME_VERSION) unless a binary of this runtime version is published on the channel; default false
     */
    requireBinary?: boolean;
    /**
     * Share of the branch's phones that receive it; omitted is 100
     */
    rolloutPercent?: number;
    /**
     * The runtime version of the binaries this update is for
     */
    runtimeVersion: string;
    sourceCommit?: string;
    [key: string]: unknown | string | Array<PublishAssetRequest> | PublishLaunchAssetRequest | 'android' | 'ios' | boolean | number | undefined;
};
export type PublishVersionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Lowercase hex sha256 of a previously-uploaded artifact
     */
    digest: string;
    /**
     * "wasm" (default), "js" or "jvm" (a jar)
     */
    runtime?: string;
    [key: string]: unknown | string | undefined;
};
export type PushSettings = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Largest push data, in bytes (default 16,384; at most 65,536)
     */
    maxDataBytes?: number;
    /**
     * Open streams that listen to the application's topics (default 20,000)
     */
    maxStreams?: number;
    /**
     * Ingest answers 429 for the application until unpaused; open streams stay connected
     */
    paused: boolean;
    /**
     * Burst of the publish rate (default 2,000; at least the rate)
     */
    publishBurst?: number;
    /**
     * Pushes per second per gateway task (default 500)
     */
    publishRate?: number;
    [key: string]: unknown | string | number | boolean | undefined;
};
export type PushSettingsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    effective: PushSettingsResponseEffectiveStruct;
    settings: PushSettings;
    updatedAt?: string;
    updatedBy?: string;
};
export type PushSettingsResponseEffectiveStruct = {
    maxDataBytes: number;
    maxStreams: number;
    publishBurst: number;
    publishRate: number;
};
export type PushSyncCounts = {
    created: number;
    deleted: number;
    updated: number;
};
export type PushSyncResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    keys: PushSyncCounts;
    rules: PushSyncCounts;
    syncedKids: Array<string>;
    syncedPatterns: Array<string>;
};
export type PutAliasRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    version: number;
    [key: string]: unknown | string | number | undefined;
};
export type PutAliasResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    alias: AliasResponse;
    wiring?: WiringResponse;
};
export type PutFieldPolicyLocksRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The members applications may not override; an existing override of one is kept and does not apply
     */
    lockedMembers: Array<'unlockKeysEnabled' | 'requireEnrolledDevice' | 'badgeOnlyLogin' | 'sharedIdleSecs' | 'personalIdleSecs' | 'shiftMaxSecs' | 'unenrolledIdleSecs' | 'photosEnabled'>;
    [key: string]: unknown | string | Array<'unlockKeysEnabled' | 'requireEnrolledDevice' | 'badgeOnlyLogin' | 'sharedIdleSecs' | 'personalIdleSecs' | 'shiftMaxSecs' | 'unenrolledIdleSecs' | 'photosEnabled'> | undefined;
};
export type PutFieldPolicyRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Let a badge sign in without a PIN on an enrolled device (default false)
     */
    badgeOnlyLogin?: boolean;
    /**
     * softLockThreshold to 50 (default 10)
     */
    hardLockThreshold?: number;
    /**
     * 300 to 43200 (default 14400)
     */
    impersonationMaxSecs?: number;
    /**
     * 60 to 86400 (default 7200)
     */
    personalIdleSecs?: number;
    /**
     * Field-worker photos for this client (default true). False hides them: none can be set and none is shown, but the stored photos are kept (DELETE /api/field-policies/{clientId}/photos deletes them)
     */
    photosEnabled?: boolean;
    /**
     * 4 to 12 (default 6)
     */
    pinMinLength?: number;
    /**
     * 0 to 90 (default 0): the days an unlock key signs a worker in after they last entered their PIN on the device; 0 forces no periodic PIN
     */
    pinReauthDays?: number;
    requireAttestation: boolean;
    /**
     * Refuse sign-in from a key that is not an enrolled device (default false)
     */
    requireEnrolledDevice?: boolean;
    /**
     * 60 to 86400 (default 900)
     */
    sharedIdleSecs?: number;
    /**
     * 3600 to 86400 (default 50400)
     */
    shiftMaxSecs?: number;
    /**
     * 30 to 86400 (default 900)
     */
    softLockSecs?: number;
    /**
     * 1 to 20 (default 5)
     */
    softLockThreshold?: number;
    /**
     * 60 to 86400 (default 900)
     */
    unenrolledIdleSecs?: number;
    /**
     * NONE (default): an unlock key's attestation is recorded, not enforced. REQUIRED: only a key with a trusted Android key attestation (secure hardware, strong biometric for every use) may be registered; needs FC_FIELD_ATTESTATION_ROOTS, and switching to it revokes the client's keys that do not meet it
     */
    unlockKeyAttestation?: 'NONE' | 'REQUIRED';
    /**
     * Let a worker register an unlock key on a PERSONAL device and sign in again with a fingerprint or face (default false). Switching it off revokes every unlock key of the client
     */
    unlockKeysEnabled?: boolean;
    /**
     * Digits after the three letters of a worker code the platform generates, 3 to 6 (default 3); applies to codes generated afterwards only
     */
    workerCodeDigits?: number;
    /**
     * Let a signed-in worker set and remove their own photo from the device (default false)
     */
    workerMaySetOwnPhoto?: boolean;
    [key: string]: unknown | string | boolean | number | 'NONE' | 'REQUIRED' | undefined;
};
export type PutRouteRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * An existing alias name to route to; omitted routes to live
     */
    alias?: string;
    /**
     * Opt-in alias prefixes: for each prefix p, "p-<hostname>" serves alias p (live routes only; no hyphens)
     */
    aliasPrefixes?: Array<string>;
    /**
     * A lowercase DNS hostname covered by a claimed zone (no port, no wildcard)
     */
    hostname: string;
    /**
     * The path prefix routed to this function, e.g. "/" or "/webhooks"
     */
    pathPrefix: string;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type PutSettingRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    value: string;
    [key: string]: unknown | string | undefined;
};
export type QueueConfig = {
    connections: number;
    queueName: string;
    queueUri: string;
    visibilityTimeout: number;
};
export type QuotaResponse = {
    clientId: string;
    clientIdentifier: string;
    clientName: string;
    id: string;
    meter: string;
    meterName: string;
    perDay?: number;
    perHour?: number;
    perMonth?: number;
    unit: string;
    updatedAt: string;
    updatedBy?: string;
};
export type QuotaSetResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    id: string;
};
export type QuotasResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    quotas: Array<QuotaResponse>;
};
export type RegenerateAuthTokenResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    authToken?: string;
    id: string;
};
export type RegenerateSigningSecretResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    id: string;
    signingSecret?: string;
};
export type RegisterBeginRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    displayName?: string;
    [key: string]: unknown | string | undefined;
};
export type RegisterBeginResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    options: unknown;
    stateId: string;
};
export type RegisterCompleteRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    credential: unknown;
    name?: string;
    stateId: string;
    [key: string]: unknown | string | undefined;
};
export type RegisterCompleteResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    credentialId: string;
};
export type ReleaseRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The runtime is shutting down: it stops counting as live at once, for fair shares and for the instance guard.
     */
    goodbye: boolean;
    /**
     * Single-owner ingestions whose routes have stopped; their leases end now. One the runtime does not hold is ignored.
     */
    ingestionIds: Array<string>;
    /**
     * The runtime process, as on poll. When it differs from the instance stored for runtimeId the release is refused with 409 RUNTIME_ID_IN_USE and changes nothing.
     */
    instanceId?: string;
    /**
     * The releasing runtime, which must belong to the caller's account (else 403 RUNTIME_ID_NOT_OWNED)
     */
    runtimeId: string;
    [key: string]: unknown | string | boolean | Array<string> | string | string | undefined;
};
export type ReleaseResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * How many of the named leases the runtime held and now has ended
     */
    released: number;
};
export type ReportOffboardingRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * When the client's data key was destroyed; absent when the application held none
     */
    keyDestroyedAt?: string;
    /**
     * After this no copy of the data remains (backups included)
     */
    noCopyAfter: string;
    /**
     * When the purge began
     */
    purgeStartedAt: string;
    /**
     * When the last of the client's rows was removed
     */
    purgedAt: string;
    [key: string]: unknown | string | undefined;
};
export type ReportOffboardingResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * When the platform recorded the report; a repeat answers the first
     */
    reportedAt: string;
};
export type ReportRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    failures?: Array<Failure>;
    metrics?: Array<ExchangeWindow>;
    routes?: Array<RouteState>;
    runtimeId: string;
    tests?: Array<TestAnswer>;
    [key: string]: unknown | string | Array<Failure> | Array<ExchangeWindow> | Array<RouteState> | string | Array<TestAnswer> | undefined;
};
export type RepublishRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    message?: string;
    [key: string]: unknown | string | undefined;
};
export type RequestDto = {
    clientId?: string;
    createdAt: string;
    email: string;
    expiresAt: string;
    id: string;
    name: string;
    principalId: string;
};
export type RequestSummary = {
    bearer: boolean;
    headers?: Array<string>;
    signature: boolean;
    signedBy?: string;
    target?: string;
    timestamp?: string;
    unsignedReason?: string;
};
export type RequeueByFilterPreviewRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * CSV of aggregates
     */
    aggregates?: string;
    /**
     * CSV of application codes
     */
    applications?: string;
    clientId?: string;
    /**
     * CSV of client ids
     */
    clientIds?: string;
    code?: string;
    /**
     * CSV of codes
     */
    codes?: string;
    /**
     * Connection code, exact; a trailing * makes it a prefix. Resolved to connection ids first (400 TOO_MANY_MATCHES past 50); a code that matches nothing lists no jobs.
     */
    connectionCode?: string;
    /**
     * Jobs delivered through this connection: the jobs of its subscriptions and the jobs that name the connection themselves (function dispatch).
     */
    connectionId?: string;
    dispatchPoolId?: string;
    /**
     * Exact event type. A job's code is its event type for a job raised by an event (and the caller's own job code for an SDK or function-dispatched job), so this filters the same column as code, by an index that also orders by createdAt. Combines with eventTypes and codes (all must hold).
     */
    eventType?: string;
    /**
     * CSV of event types (at most 10; more is 400 TOO_MANY_EVENT_TYPES)
     */
    eventTypes?: string;
    /**
     * Message group, exact; a trailing * makes it a prefix. A bare exact event group also matches its per-subscription fan-out form (<group>:<subscriptionId>) across subscriptions.
     */
    messageGroup?: string;
    /**
     * RFC3339 timestamp
     */
    since?: string;
    /**
     * Free-text source filter
     */
    source?: string;
    status?: string;
    /**
     * CSV of statuses
     */
    statuses?: string;
    /**
     * CSV of subdomains
     */
    subdomains?: string;
    /**
     * Subscription code, exact; a trailing * makes it a prefix. Resolved to subscription ids first (400 TOO_MANY_MATCHES past 200); a code that matches nothing lists no jobs.
     */
    subscriptionCode?: string;
    subscriptionId?: string;
    /**
     * CSV of subscription ids (at most 50; more is 400 TOO_MANY_SUBSCRIPTION_IDS). Combines with subscriptionId.
     */
    subscriptionIds?: string;
    /**
     * Subscription name, exact and case-insensitive; a trailing * makes it a prefix. Resolved like subscriptionCode.
     */
    subscriptionName?: string;
    /**
     * RFC3339 timestamp
     */
    until?: string;
    [key: string]: unknown | string | undefined;
};
export type RequeueByFilterPreviewResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * count broken down by status
     */
    byStatus: {
        [key: string]: number;
    };
    /**
     * COMPLETED jobs the filter matches that the caller can see. A requeue skips them; they are redriven only with redriveCompleted and confirmRedriveCompleted
     */
    completedCount: number;
    /**
     * Jobs the filter matches in the window that the caller can see
     */
    count: number;
    /**
     * How many of them a requeue would reset for this caller (not COMPLETED, not in flight); send it back as confirmCount
     */
    eligibleCount: number;
    /**
     * QUEUED or PROCESSING jobs the filter matches; a requeue never resets them
     */
    inFlightCount: number;
    /**
     * eligibleCount + completedCount: the confirmCount of a request that also redrives COMPLETED jobs
     */
    redriveEligibleCount: number;
    /**
     * The created_at window the counts cover
     */
    window: WindowResponse;
};
export type RequeueByFilterRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * CSV of aggregates
     */
    aggregates?: string;
    /**
     * CSV of application codes
     */
    applications?: string;
    clientId?: string;
    /**
     * CSV of client ids
     */
    clientIds?: string;
    code?: string;
    /**
     * CSV of codes
     */
    codes?: string;
    /**
     * The eligibleCount the caller was shown (redriveEligibleCount when redriveCompleted). If more jobs would be reset now, nothing is reset and the response is 409 FILTER_MATCH_CHANGED.
     */
    confirmCount: number;
    /**
     * The literal REDRIVE, confirming redriveCompleted.
     */
    confirmRedriveCompleted?: string;
    /**
     * Connection code, exact; a trailing * makes it a prefix. Resolved to connection ids first (400 TOO_MANY_MATCHES past 50); a code that matches nothing lists no jobs.
     */
    connectionCode?: string;
    /**
     * Jobs delivered through this connection: the jobs of its subscriptions and the jobs that name the connection themselves (function dispatch).
     */
    connectionId?: string;
    dispatchPoolId?: string;
    /**
     * Exact event type. A job's code is its event type for a job raised by an event (and the caller's own job code for an SDK or function-dispatched job), so this filters the same column as code, by an index that also orders by createdAt. Combines with eventTypes and codes (all must hold).
     */
    eventType?: string;
    /**
     * CSV of event types (at most 10; more is 400 TOO_MANY_EVENT_TYPES)
     */
    eventTypes?: string;
    /**
     * Most jobs to reset in this request (default and maximum 10000)
     */
    limit?: number;
    /**
     * Message group, exact; a trailing * makes it a prefix. A bare exact event group also matches its per-subscription fan-out form (<group>:<subscriptionId>) across subscriptions.
     */
    messageGroup?: string;
    /**
     * Also re-deliver the COMPLETED jobs the filter matches. Needs confirmRedriveCompleted=REDRIVE and the dispatch-job:redrive-completed permission (403 without it). Without both fields COMPLETED jobs are skipped and counted in skippedCompleted.
     */
    redriveCompleted?: boolean;
    /**
     * RFC3339 timestamp
     */
    since?: string;
    /**
     * Free-text source filter
     */
    source?: string;
    status?: string;
    /**
     * CSV of statuses
     */
    statuses?: string;
    /**
     * CSV of subdomains
     */
    subdomains?: string;
    /**
     * Subscription code, exact; a trailing * makes it a prefix. Resolved to subscription ids first (400 TOO_MANY_MATCHES past 200); a code that matches nothing lists no jobs.
     */
    subscriptionCode?: string;
    subscriptionId?: string;
    /**
     * CSV of subscription ids (at most 50; more is 400 TOO_MANY_SUBSCRIPTION_IDS). Combines with subscriptionId.
     */
    subscriptionIds?: string;
    /**
     * Subscription name, exact and case-insensitive; a trailing * makes it a prefix. Resolved like subscriptionCode.
     */
    subscriptionName?: string;
    /**
     * RFC3339 timestamp
     */
    until?: string;
    [key: string]: unknown | string | number | number | boolean | undefined;
};
export type RequeueByFilterResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * How many of them were COMPLETED jobs re-delivered
     */
    redriven: number;
    /**
     * Eligible jobs still matching after the run; run again to continue
     */
    remaining: number;
    /**
     * Jobs reset to PENDING (redriven COMPLETED jobs included)
     */
    requeued: number;
    /**
     * COMPLETED matches left alone because the redrive was not requested and confirmed
     */
    skippedCompleted: number;
    /**
     * QUEUED or PROCESSING matches left alone (never reset)
     */
    skippedInFlight: number;
    /**
     * The run stopped at its limit (or at confirmCount) with eligible jobs left
     */
    truncated: boolean;
    /**
     * The created_at window the run was held to
     */
    window: WindowResponse;
};
export type RequeueRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The literal REDRIVE, confirming redriveCompleted. Without both fields, COMPLETED jobs are skipped.
     */
    confirmRedriveCompleted?: string;
    /**
     * Dispatch job ids to reset to PENDING for re-dispatch. QUEUED and PROCESSING jobs are never reset; COMPLETED jobs only with redriveCompleted and confirmRedriveCompleted. Skipped jobs are reported, not an error.
     */
    ids: Array<string>;
    /**
     * Also re-deliver COMPLETED jobs. Needs confirmRedriveCompleted=REDRIVE and the dispatch-job:redrive-completed permission (403 without it).
     */
    redriveCompleted?: boolean;
    [key: string]: unknown | string | Array<string> | boolean | undefined;
};
export type RequeueResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * How many of them were COMPLETED jobs re-delivered (0 unless the request redrove)
     */
    redriven: number;
    /**
     * Jobs reset to PENDING (redriven COMPLETED jobs included)
     */
    requeued: number;
    /**
     * The skipped jobs, with the reason
     */
    skipped: Array<SkippedJobResponse>;
    /**
     * COMPLETED jobs left alone because the redrive was not requested and confirmed
     */
    skippedCompleted: number;
    /**
     * QUEUED or PROCESSING jobs left alone
     */
    skippedInFlight: number;
};
export type ResendInvitationRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    inviteRedirectUri?: string;
    returnInviteLink?: boolean;
    sendInvitation?: boolean;
    [key: string]: unknown | string | boolean | undefined;
};
export type ResendInvitationResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    expiresAt?: string;
    inviteLink?: string;
};
export type ResetFieldWorkerPinRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    pin?: string;
    [key: string]: unknown | string | undefined;
};
export type ResetFieldWorkerPinResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    pinChangeRequired: boolean;
    temporaryPin?: string;
};
export type ResetPasswordRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    enforcePasswordComplexity?: boolean;
    generatePassword?: boolean;
    newPassword?: string;
    requirePasswordChange?: boolean;
    [key: string]: unknown | string | boolean | undefined;
};
export type ResetPasswordResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    generatedPassword?: string;
    message: string;
};
export type RoleAssignmentDto = {
    assignedAt: string;
    assignedBy?: string;
    assignmentSource?: string;
    clientId?: string;
    roleName: string;
};
export type RoleListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    roles: Array<RoleResponse>;
    total: number;
};
export type RolePermissionListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    permissions: Array<string>;
};
export type RoleResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    applicationId?: string;
    clientManaged: boolean;
    createdAt: string;
    description?: string;
    displayName: string;
    id: string;
    name: string;
    permissions: Array<string>;
    source: string;
    updatedAt: string;
};
export type RolesAssignedResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    added: Array<string>;
    removed: Array<string>;
    roles: Array<PrincipalRoleAssignmentDto>;
};
export type RollbackRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    appKey: string;
    applicationCode: string;
    channel: string;
    message?: string;
    platform: 'android' | 'ios';
    runtimeVersion: string;
    /**
     * PREVIOUS republishes the update before the current one; EMBEDDED tells phones to run their embedded bundle
     */
    to: 'PREVIOUS' | 'EMBEDDED';
    [key: string]: unknown | string | 'android' | 'ios' | 'PREVIOUS' | 'EMBEDDED' | undefined;
};
export type RollbackResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * false when the branch was already rolled back to the embedded bundle
     */
    created: boolean;
    /**
     * The branch's newest row after the rollback
     */
    update: AppUpdateResponse;
};
export type Rollout = {
    bucketBy?: string;
    percent: number;
};
export type RolloutDto = {
    bucketBy?: string;
    percent: number;
};
export type RotateOAuthClientSecretRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    graceSeconds?: number;
    [key: string]: unknown | string | number | undefined;
};
export type RotateOAuthClientSecretResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    clientSecret?: string;
    previousSecretExpiresAt?: string;
};
export type Route = {
    address: string;
    alias?: string;
    aliasPrefixes?: Array<string>;
    hostname: string;
    pathPrefix: string;
};
export type RouteResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    alias?: string;
    aliasPrefixes: Array<string>;
    createdAt: string;
    createdBy?: string;
    functionId: string;
    hostname: string;
    id: string;
    pathPrefix: string;
    updatedAt: string;
};
export type RouteState = {
    error?: string;
    ingestionId: string;
    /**
     * STARTED is running, FAILING is running but the source keeps failing, FAILED could not be built or started
     */
    status: 'STARTED' | 'FAILING' | 'FAILED';
    version: number;
    [key: string]: unknown | string | string | 'STARTED' | 'FAILING' | 'FAILED' | number | undefined;
};
export type RouterConfig = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    processingPools: Array<PoolConfig>;
    queues: Array<QueueConfig>;
};
export type Rule = {
    clauses: Array<Clause>;
    id: string;
    rollout?: Rollout;
    value: unknown;
};
export type RuleDto = {
    clauses: Array<ClauseDto>;
    id: string;
    rollout?: RolloutDto;
    value: unknown;
};
export type RunnerCapabilities = {
    extra?: {
        [key: string]: unknown;
    };
    protocol: number;
    runnerKind?: string;
    runtimes: Array<string>;
    version?: string;
};
export type RuntimeIngestion = {
    applicationCode: string;
    clientId: string;
    clientIdentifier: string;
    code: string;
    id: string;
    keepFailedPayloads: boolean;
    name: string;
    signatureVerification?: SignatureVerification;
    source: unknown;
    split: unknown;
    target: Target;
    /**
     * The live version; a runtime rebuilds the route when it differs
     */
    version: number;
};
export type RuntimeKind = {
    description?: string;
    kind: string;
    requiredPermission?: string;
    settings?: unknown;
    [key: string]: unknown | string | string | string | undefined;
};
export type RuntimeTest = {
    expiresAt: string;
    /**
     * Answer it in the next report under tests
     */
    id: string;
    ingestion: RuntimeIngestion;
};
export type RuntimeTrace = {
    /**
     * The runtime never captures past this, and the platform refuses records dated after it (plus a short grace)
     */
    hardStop: string;
    ingestionId: string;
    /**
     * The runtime starts a capture of this ingestion at most this often
     */
    sampleEverySecs: number;
    /**
     * A new id every time tracing is switched on
     */
    windowId: string;
    /**
     * How long the runtime captures, counted from when it first sees this windowId
     */
    windowSecs: number;
};
export type SaveIngestionVersionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    /**
     * Also make the saved version live (needs the promote permission). Default false.
     */
    live?: boolean;
    name: string;
    note?: string;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    target: Target;
    [key: string]: unknown | string | boolean | SignatureVerification | Target | undefined;
};
export type ScheduledJobInstanceLogResponse = {
    clientId?: string;
    createdAt: string;
    id: string;
    instanceId: string;
    level: string;
    message: string;
    metadata?: unknown;
    scheduledJobId?: string;
};
export type ScheduledJobInstanceResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId?: string;
    completedAt?: string;
    completionResult?: unknown;
    completionStatus?: string;
    correlationId?: string;
    createdAt: string;
    deliveredAt?: string;
    deliveryAttempts: number;
    deliveryError?: string;
    firedAt: string;
    id: string;
    jobCode: string;
    scheduledFor?: string;
    scheduledJobId: string;
    status: string;
    triggerKind: string;
};
export type ScheduledJobResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationId?: string;
    clientId?: string;
    code: string;
    /**
     * Passed to the receiver in the firing envelope but NOT enforced by the platform: the platform fires every tick on schedule regardless of earlier runs, and the receiving service is responsible for enforcing concurrency (false = it should skip or serialise an overlapping run).
     */
    concurrent: boolean;
    createdAt: string;
    createdBy?: string;
    /**
     * 6-field, seconds-first cron expressions (sec min hour day-of-month month day-of-week); 5- and 7-field forms are rejected. A schedule faster than every 30 seconds is honoured.
     */
    crons: Array<string>;
    deliveryMaxAttempts: number;
    description?: string;
    hasActiveInstance: boolean;
    id: string;
    lastFiredAt?: string;
    name: string;
    payload?: unknown;
    status: string;
    targetUrl?: string;
    /**
     * Passed to the receiver in the firing envelope and used as the HTTP timeout of the platform call (default 10s, bounded at 300s). Run-time limits beyond the call are the receiver's to enforce.
     */
    timeoutSeconds?: number;
    timezone: string;
    tracksCompletion: boolean;
    updatedAt: string;
    updatedBy?: string;
    version: number;
};
export type SearchClientRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    term: string;
    [key: string]: unknown | string | undefined;
};
export type SecretRef = {
    name: string;
};
export type SecretResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    clientId?: string;
    property: string;
    section: string;
    /**
     * The value's version: it changes whenever the secret is set. Use it to detect rotation.
     */
    updatedAt: string;
    value: string;
};
export type SecretValue = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    updatedAt: string;
    value: string;
};
export type SendPasswordResetInputBody = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    reset2fa?: boolean;
    [key: string]: unknown | string | boolean | undefined;
};
export type ServiceAccountListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    serviceAccounts: Array<ServiceAccountResponse>;
    total: number;
};
export type ServiceAccountOAuthSecrets = {
    clientId: string;
    clientSecret: string;
};
export type ServiceAccountResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    active: boolean;
    applicationId?: string;
    authType: string;
    clientIds: Array<string>;
    code: string;
    createdAt: string;
    description?: string;
    id: string;
    lastUsedAt?: string;
    name: string;
    oauthClientId?: string;
    principalId?: string;
    roles: Array<string>;
    scope?: string;
    updatedAt: string;
};
export type ServiceAccountRoleListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    roles: Array<RoleAssignmentDto>;
};
export type ServiceAccountRolesAssignedResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    addedRoles: Array<string>;
    removedRoles: Array<string>;
    roles: Array<RoleAssignmentDto>;
};
export type ServiceAccountTokenResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    accessToken: string;
    expiresIn: number;
    scope?: string;
    tokenType: string;
};
export type ServiceAccountWebhookSecrets = {
    authToken: string;
    signingSecret: string;
};
export type SetApplicationAccessResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    added: number;
    allApplications: boolean;
    applications: Array<ApplicationAccessResponse>;
    removed: number;
};
export type SetChange = {
    action: 'CREATE' | 'CHANGE' | 'ADOPT' | 'UNCHANGED' | 'REMOVE';
    application: string;
    changed: Array<string>;
    client: string;
    code: string;
    ingestionId?: string;
    warnings?: Array<string>;
};
export type SetClientOverrideRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clearValue?: boolean;
    locked?: boolean;
    subRules?: Array<RuleDto>;
    value?: unknown;
    [key: string]: unknown | string | boolean | Array<RuleDto> | undefined;
};
export type SetDeveloperCredentialResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientSecret?: string;
    id: string;
};
export type SetFile = {
    content: string;
    path: string;
};
export type SetIngestionConfigRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Secret values by the path of the setting they belong to (password, credential.secretAccessKey, auth.clientSecret). The platform names the secret: the name the value gives the setting, else the one the entry has now, else the entry's key and the path in kebab case (mix-positions-client-secret), writes the name into the value and the secret under it
     */
    secretFields?: {
        [key: string]: string;
    };
    /**
     * Secret values by secret name, written with the entry as SECRET values of the application's secrets section at the ingestion's client. Each name must be one the value names. Needs no bind-secrets permission for a name the write gives a value
     */
    secrets?: {
        [key: string]: string;
    };
    /**
     * The entry: the kind's settings as an inline source holds them, and optionally targetUrl. A secret setting holds the secret's name
     */
    value: {
        [key: string]: unknown;
    };
    [key: string]: unknown | string | {
        [key: string]: string;
    } | {
        [key: string]: string;
    } | {
        [key: string]: unknown;
    } | undefined;
};
export type SetMailLimitRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * DROP (the default) or HOLD until the window allows it
     */
    action?: 'DROP' | 'HOLD';
    /**
     * APPLICATION and SUBDOMAIN
     */
    applicationCode?: string;
    /**
     * The client's id or identifier; absent: every client, each counted on its own
     */
    clientId?: string;
    level: 'CLIENT' | 'APPLICATION' | 'SUBDOMAIN' | 'TYPE';
    perDay?: number;
    perHour?: number;
    perMonth?: number;
    /**
     * SUBDOMAIN
     */
    subdomain?: string;
    /**
     * TYPE
     */
    typeCode?: string;
    [key: string]: unknown | string | 'DROP' | 'HOLD' | 'CLIENT' | 'APPLICATION' | 'SUBDOMAIN' | 'TYPE' | number | undefined;
};
export type SetMailSenderRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    /**
     * The client (id or identifier); absent: the platform sender, on a platform domain
     */
    clientId?: string;
    /**
     * [a-z][a-z0-9-]*; default is the default sender
     */
    code: string;
    displayName?: string;
    domainId: string;
    localPart: string;
    [key: string]: unknown | string | undefined;
};
export type SetPropertyRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId?: string;
    description?: string;
    value: string;
    /**
     * PLAIN or SECRET
     */
    valueType?: string;
    [key: string]: unknown | string | undefined;
};
export type SetQuotaRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The client's id or identifier
     */
    clientId: string;
    /**
     * The meter's code
     */
    meter: string;
    /**
     * The limit per UTC day; omitted is none
     */
    perDay?: number;
    /**
     * The limit per UTC hour; omitted is none
     */
    perHour?: number;
    /**
     * The limit per UTC calendar month; omitted is none
     */
    perMonth?: number;
    [key: string]: unknown | string | number | undefined;
};
export type SetRolloutRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    rolloutPercent: number;
    [key: string]: unknown | string | number | undefined;
};
export type SettingResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    key: string;
    kind: string;
    updatedAt: string;
    value?: string;
};
export type SignatureVerification = {
    /**
     * For cms/pgp: allow legacy SHA-1 digests (off by default)
     */
    allowLegacySha1?: boolean;
    /**
     * True for self-contained signed bundles (signed ZIP for fcsig-v1, .p7m for cms, inline message for pgp); false for detached sidecars
     */
    attached?: boolean;
    /**
     * Detached signature file suffix for file sources when attached is false (e.g. .p7s, .fcsig.json, .asc)
     */
    detachedSuffix?: string;
    /**
     * For fcsig-v1: required manifest issuer claim
     */
    expectedIssuer?: string;
    /**
     * For fcsig-v1: required manifest purpose claim
     */
    expectedPurpose?: string;
    /**
     * Signature format: fcsig-v1, cms (SAP SSF/STRUST PKCS#7), or pgp (OpenPGP)
     */
    format: 'fcsig-v1' | 'cms' | 'pgp';
    /**
     * JWKS URL for fcsig-v1 verification (https)
     */
    jwksUrl?: string;
    /**
     * Optional signer fingerprint pin (64-char SHA-256 hex for cms, 40-char hex for pgp)
     */
    pinFingerprint?: string;
    /**
     * fcsig-v1 algorithm policy: classical (default), hybrid (classical + ML-DSA-65), or pq
     */
    policy?: 'classical' | 'hybrid' | 'pq';
    /**
     * For cms: treat trustSecret PEM as CA roots instead of pinned leaf certificates
     */
    trustAsCa?: boolean;
    /**
     * Bound secret holding trust material (JWKS JSON for fcsig-v1, PEM cert/CA for cms, armored keyring for pgp)
     */
    trustSecret?: SecretRef;
};
export type SkippedJobResponse = {
    id: string;
    /**
     * IN_FLIGHT: QUEUED or PROCESSING, never reset. COMPLETED_REDRIVE_NOT_CONFIRMED: completed jobs are redriven only with redriveCompleted and confirmRedriveCompleted.
     */
    reason: 'IN_FLIGHT' | 'COMPLETED_REDRIVE_NOT_CONFIRMED';
    status: string;
};
export type Snapshot = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    application?: string;
    flags: Array<SnapshotFlagState>;
    revision: string;
};
export type SnapshotClientOverride = {
    clientIdentifier?: string;
    locked?: boolean;
    subRules?: Array<Rule>;
    value: unknown;
};
export type SnapshotFlagState = {
    clientOverrides?: {
        [key: string]: SnapshotClientOverride;
    };
    defaultValue: unknown;
    key: string;
    killed: boolean;
    rules?: Array<Rule>;
    salt?: string;
    valueType: string;
};
export type SpecVersionResponse = {
    createdAt: string;
    schema: unknown;
    status: string;
    version: string;
};
export type StateValue = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    value: string;
    [key: string]: unknown | string | string | undefined;
};
export type StatementLineResponse = {
    /**
     * The sum of the adjustments landed on this statement, apart from quantity
     */
    adjustmentQuantity: number;
    adjustments: number;
    applicationCode: string;
    entries: number;
    lateEntries: number;
    /**
     * The part of quantity that arrived late (it happened in an earlier, closed month, or too far ahead)
     */
    lateQuantity: number;
    meter: string;
    meterName: string;
    /**
     * Counted in the month, late entries included
     */
    quantity: number;
    subdomain: string;
    unit: string;
};
export type StatementResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId: string;
    clientIdentifier: string;
    closedAt?: string;
    /**
     * Set when CLOSED
     */
    id?: string;
    lines: Array<StatementLineResponse>;
    /**
     * YYYY-MM (UTC)
     */
    period: string;
    status: 'OPEN' | 'CLOSING' | 'CLOSED';
};
export type StatementSummary = {
    clientId: string;
    clientIdentifier: string;
    clientName: string;
    closedAt: string;
    id: string;
    lines: number;
    period: string;
};
export type StatementsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    statements: Array<StatementSummary>;
};
export type StatusChangeRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    reason: string;
    [key: string]: unknown | string | undefined;
};
export type StatusChangeResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    message: string;
};
export type SubscriptionListResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    subscriptions: Array<SubscriptionResponse>;
    total: number;
};
export type SubscriptionResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode?: string;
    clientId?: string;
    clientIdentifier?: string;
    clientScoped: boolean;
    code: string;
    connectionId?: string;
    createdAt: string;
    createdBy?: string;
    customConfig: Array<ConfigEntryDto>;
    dataOnly: boolean;
    delaySeconds: number;
    description?: string;
    dispatchPoolCode?: string;
    dispatchPoolId?: string;
    endpoint: string;
    eventTypes: Array<EventTypeBindingDto>;
    id: string;
    maxAgeSeconds: number;
    maxRetries: number;
    mode: string;
    name: string;
    queue?: string;
    sequence: number;
    serviceAccountId?: string;
    source: string;
    /**
     * ACTIVE; PAUSED (its jobs are made and held until resumed); DISABLED (its events make no jobs until enabled)
     */
    status: string;
    timeoutSeconds: number;
    updatedAt: string;
};
export type SuccessResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    message?: string;
    success: boolean;
};
export type SuspendClientRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    reason: string;
    [key: string]: unknown | string | undefined;
};
export type SyncConnectionInputRequest = {
    code: string;
    description?: string;
    externalId?: string;
    name: string;
};
export type SyncConnectionsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId?: string;
    connections: Array<SyncConnectionInputRequest>;
    [key: string]: unknown | string | Array<SyncConnectionInputRequest> | undefined;
};
export type SyncDispatchPoolInputRequest = {
    code: string;
    concurrency?: number;
    description?: string;
    name: string;
    /**
     * Messages per minute; omit for concurrency-only
     */
    rateLimit?: number;
};
export type SyncDispatchPoolsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    pools: Array<SyncDispatchPoolInputRequest>;
    [key: string]: unknown | string | Array<SyncDispatchPoolInputRequest> | undefined;
};
export type SyncDocInputRequest = {
    /**
     * The page body, Markdown (Mermaid fences render as diagrams)
     */
    content: string;
    /**
     * URL-safe page id, unique within the application (kebab-case)
     */
    slug: string;
    title?: string;
};
export type SyncDocsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    docs: Array<SyncDocInputRequest>;
    [key: string]: unknown | string | Array<SyncDocInputRequest> | undefined;
};
export type SyncEventTypeInputRequest = {
    /**
     * Full code (application:subdomain:aggregate:event)
     */
    code: string;
    description?: string;
    name: string;
    /**
     * Storage mode: DURABLE (default) or STREAM
     */
    storageMode?: string;
};
export type SyncEventTypesRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    eventTypes: Array<SyncEventTypeInputRequest>;
    [key: string]: unknown | string | Array<SyncEventTypeInputRequest> | undefined;
};
export type SyncFlagRequestItem = {
    allowedValues?: Array<string>;
    defaultValue: unknown;
    description?: string;
    exposeToClient?: boolean;
    governance?: string;
    key: string;
    lifecycle?: string;
    reviewAfter?: string;
    valueType: string;
};
export type SyncFlagsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    flags: Array<SyncFlagRequestItem>;
    [key: string]: unknown | string | Array<SyncFlagRequestItem> | undefined;
};
export type SyncFlagsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    created: number;
    orphaned: number;
    revision: string;
    syncedKeys: Array<string>;
    updated: number;
};
export type SyncMailTypeRequest = {
    /**
     * {application}:{subdomain}:{aggregate}:{message}; the first segment is the application of the path
     */
    code: string;
    /**
     * At most 1000 characters
     */
    description?: string;
    /**
     * 1 to 100 characters, shown on the operator's pages
     */
    name: string;
    /**
     * The declared repeat window, 0 (off) to 86400; an operator's value overrides it and is kept
     */
    repeatWindowSeconds: number;
};
export type SyncMailTypesRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    mailTypes: Array<SyncMailTypeRequest>;
    [key: string]: unknown | string | Array<SyncMailTypeRequest> | undefined;
};
export type SyncMeterRequest = {
    /**
     * {application}:{subdomain}:{aggregate}:{meter}; the first segment is the application of the path
     */
    code: string;
    /**
     * At most 1000 characters
     */
    description?: string;
    /**
     * 1 to 100 characters, shown on the operator's pages and statements
     */
    name: string;
    /**
     * [a-z][a-z0-9-]{0,31}, such as count, bytes or seconds; never changes once synced
     */
    unit: string;
};
export type SyncMetersRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    meters: Array<SyncMeterRequest>;
    [key: string]: unknown | string | Array<SyncMeterRequest> | undefined;
};
export type SyncOpenApiSpecResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    archivedPriorVersion?: string;
    hasBreaking: boolean;
    specId: string;
    status: string;
    unchanged: boolean;
    version: string;
};
export type SyncOpenapiRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The OpenAPI document (OpenAPI 3.x or Swagger 2.x)
     */
    spec: unknown;
    [key: string]: unknown | string | undefined;
};
export type SyncPrincipalInputRequest = {
    /**
     * Whether the user is active (default true)
     */
    active?: boolean;
    /**
     * User's email address (unique identifier for matching)
     */
    email: string;
    name: string;
    /**
     * Pre-hashed password (bcrypt/argon2i/argon2id), stored verbatim on a user the sync creates; migrated on first login. Never applied to an existing user (reported in passwordHashIgnored).
     */
    passwordHash?: string;
    /**
     * Role names, the application's own (app:role, matched case-insensitively and not prefixed by the platform). A name that is not a role is not assigned and is reported in skippedRoles; another application's role refuses the sync (403 ROLE_APP_FORBIDDEN).
     */
    roles?: Array<string>;
};
export type SyncPrincipalsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    principals: Array<SyncPrincipalInputRequest>;
    [key: string]: unknown | string | Array<SyncPrincipalInputRequest> | undefined;
};
export type SyncProcessInputRequest = {
    /**
     * Diagram body (typically Mermaid source)
     */
    body?: string;
    /**
     * Full code (application:subdomain:process-name)
     */
    code: string;
    description?: string;
    diagramType?: string;
    name: string;
    tags?: Array<string>;
};
export type SyncProcessesByBodyRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Application code (carried in the body for /api/processes/sync)
     */
    applicationCode: string;
    processes: Array<SyncProcessInputRequest>;
    [key: string]: unknown | string | Array<SyncProcessInputRequest> | undefined;
};
export type SyncProcessesRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    processes: Array<SyncProcessInputRequest>;
    [key: string]: unknown | string | Array<SyncProcessInputRequest> | undefined;
};
export type SyncPushKeyRequest = {
    alg?: string;
    /**
     * Ed25519
     */
    crv: string;
    /**
     * The key id tickets name in their header
     */
    kid: string;
    /**
     * OKP
     */
    kty: string;
    use?: string;
    /**
     * The public key, base64url
     */
    x: string;
};
export type SyncPushKeysRequest = {
    /**
     * At most 4 public Ed25519 keys: the current and the previous during a rotation
     */
    keys: Array<SyncPushKeyRequest>;
};
export type SyncPushRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    keys: SyncPushKeysRequest;
    rules: Array<SyncPushRuleRequest>;
    [key: string]: unknown | string | SyncPushKeysRequest | Array<SyncPushRuleRequest> | undefined;
};
export type SyncPushRuleRequest = {
    /**
     * {application}:{segment}(:{segment})*, the first segment the application's own code; a segment may be a {placeholder}
     */
    pattern: string;
    /**
     * A deliberately open topic: anyone may subscribe, with or without credentials. Required for a rule with neither {principal} nor requires.
     */
    public?: boolean;
    /**
     * Permissions the subscriber must all hold
     */
    requires?: Array<string>;
};
export type SyncResourceRequest = {
    /**
     * 1 to 100 characters, shown on the page where a person approves an agent
     */
    name: string;
    /**
     * The resource's URI, such as the application's MCP endpoint: https (http only on a loopback host), no query, no fragment. Stored and compared in canonical form (lower-case scheme and host, no default port)
     */
    uri: string;
};
export type SyncResourcesRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    resources: Array<SyncResourceRequest>;
    [key: string]: unknown | string | Array<SyncResourceRequest> | undefined;
};
export type SyncResultResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    created: number;
    deleted: number;
    /**
     * Principal sync only: emails whose passwordHash was ignored because the user already exists (omitted when none)
     */
    passwordHashIgnored?: Array<string>;
    /**
     * Principal sync only: role names that are not roles and so were not assigned to anyone (lower-cased, each once, in payload order; omitted when none). The rest of the sync applied.
     */
    skippedRoles?: Array<string>;
    syncedCodes: Array<string>;
    updated: number;
};
export type SyncRoleInputRequest = {
    clientManaged?: boolean;
    description?: string;
    displayName?: string;
    name: string;
    permissions?: Array<string>;
};
export type SyncRolesRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    roles: Array<SyncRoleInputRequest>;
    [key: string]: unknown | string | Array<SyncRoleInputRequest> | undefined;
};
export type SyncScheduledJobInputRequest = {
    code: string;
    concurrent?: boolean;
    crons: Array<string>;
    /**
     * Default 3 when omitted
     */
    deliveryMaxAttempts?: number;
    description?: string;
    name: string;
    payload?: unknown;
    targetUrl?: string;
    timeoutSeconds?: number;
    /**
     * IANA timezone (default UTC)
     */
    timezone?: string;
    tracksCompletion?: boolean;
};
export type SyncScheduledJobsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    archiveUnlisted?: boolean;
    clientId?: string;
    jobs: Array<SyncScheduledJobInputRequest>;
    [key: string]: unknown | string | boolean | Array<SyncScheduledJobInputRequest> | undefined;
};
export type SyncScheduledJobsResultResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    archived: Array<string>;
    created: Array<string>;
    updated: Array<string>;
};
export type SyncSearchableKeysRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The searchable keys: each 1 to 100 characters with no leading or trailing space; at most 20 per application counting those declared in the console; a key listed twice is one key
     */
    keys: Array<string>;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type SyncSearchableKeysResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode: string;
    created: number;
    /**
     * Keys removed (removeUnlisted)
     */
    deleted: number;
    /**
     * The listed keys, each once, in payload order
     */
    syncedCodes: Array<string>;
    /**
     * Listed keys that were already declared
     */
    unchanged: number;
    /**
     * Always 0: a key has nothing to update
     */
    updated: number;
};
export type SyncSubscriptionEventTypeRequest = {
    eventTypeCode: string;
    /**
     * Not supported. Must be absent or empty; a non-empty filter is refused with 400 FILTER_NOT_SUPPORTED (filters were never applied: a binding receives every event of its type).
     */
    filter?: string;
};
export type SyncSubscriptionInputRequest = {
    code: string;
    /**
     * Connection code — stable across environments, unlike connectionId. By default resolves a connection owned by THIS application; set sharedConnection to resolve it among the shared (application-less) connections instead. Within either namespace, a client-scoped sync (clientId set) prefers its own client's connection, falling back to a global one; a client-less sync only resolves a global connection.
     */
    connectionCode?: string;
    connectionId?: string;
    dataOnly?: boolean;
    description?: string;
    dispatchPoolCode?: string;
    eventTypes: Array<SyncSubscriptionEventTypeRequest>;
    maxRetries?: number;
    mode?: string;
    name: string;
    /**
     * Resolve connectionCode among the shared (application-less) connections instead of this application's own. Requires connectionCode.
     */
    sharedConnection?: boolean;
    target: string;
    timeoutSeconds?: number;
};
export type SyncSubscriptionsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientId?: string;
    subscriptions: Array<SyncSubscriptionInputRequest>;
    [key: string]: unknown | string | Array<SyncSubscriptionInputRequest> | undefined;
};
export type SyncUserInput = {
    /**
     * Whether the user is active (default true)
     */
    active?: boolean;
    /**
     * User's email address (unique identifier for matching)
     */
    email: string;
    /**
     * Display name
     */
    name: string;
    /**
     * Pre-hashed password (bcrypt/argon2i/argon2id), stored verbatim on a user the sync creates; migrated on first login. Never applied to an existing user (reported in passwordHashIgnored).
     */
    passwordHash?: string;
    /**
     * Role names to assign (SDK_SYNC source; replaces this source's prior set)
     */
    roles?: Array<string>;
};
export type SyncUsersRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    principals: Array<SyncUserInput>;
    [key: string]: unknown | string | Array<SyncUserInput> | undefined;
};
export type SyncUsersResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    created: number;
    deleted: number;
    /**
     * Emails whose passwordHash was ignored because the user already exists (omitted when none)
     */
    passwordHashIgnored?: Array<string>;
    syncedEmails: Array<string>;
    updated: number;
};
export type Target = {
    batchSize: number;
    /**
     * A dispatch job's code, application:subdomain:aggregate:action; for an EVENT target, the code of an existing event type
     */
    code: string;
    connection?: string;
    /**
     * DISPATCH_JOB only: deliver the record as it is, with its own content type, instead of the platform envelope
     */
    dataOnly?: boolean;
    /**
     * What each record becomes; DISPATCH_JOB when absent
     */
    kind?: 'DISPATCH_JOB' | 'EVENT';
    /**
     * Not for an EVENT target
     */
    mode?: string;
    /**
     * Not for an EVENT target
     */
    pool?: string;
    serviceAccount?: string;
    /**
     * The delivery URL. May be left out only when the source names a config entry whose value gives it (exactly one of the two). Not for an EVENT target
     */
    targetUrl?: string;
    /**
     * EVENT only: deliver a record that is not JSON as {contentType, body}. Required unless the records are known to be JSON
     */
    wrapNonJson?: boolean;
};
export type TestAnswer = {
    /**
     * The start of the answer; the platform keeps it only if the tested definition keeps failed payloads
     */
    excerpt?: string;
    id: string;
    outcome: 'RESULTS' | 'NO_RESULTS' | 'REFUSED' | 'FAILED' | 'NOT_SUPPORTED';
    records?: number;
    /**
     * What happened, step by step, for a person; no secret or token
     */
    steps: Array<string>;
    [key: string]: unknown | string | string | 'RESULTS' | 'NO_RESULTS' | 'REFUSED' | 'FAILED' | 'NOT_SUPPORTED' | number | Array<string> | undefined;
};
export type TestIngestionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * With definition: code of the owning application, which must be of type INTEGRATION
     */
    application?: string;
    /**
     * With definition: the client's id (clt_...) or identifier
     */
    client?: string;
    /**
     * With definition: the ingestion's code, which is the config entry's key for a source that says config: true
     */
    code?: string;
    /**
     * A definition to test without saving it
     */
    definition?: IngestionDefinition;
    /**
     * Test this saved ingestion's live definition
     */
    ingestionId?: string;
    [key: string]: unknown | string | IngestionDefinition | undefined;
};
export type TokenAuth = {
    audience: string;
    issuer: string;
};
export type TraceAck = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    accepted: number;
    dropped: number;
};
export type TraceBatch = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    pool: string;
    records: Array<TraceRecord>;
    runnerId: string;
    [key: string]: unknown | string | Array<TraceRecord> | undefined;
};
export type TraceContextResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * True for the built-in http context
     */
    builtIn: boolean;
    description: string;
    enabledUntil: string | null;
    /**
     * Live and switched on until switched off; enabledUntil is then its hard ceiling (indefiniteMaxDays after it was switched on), when it closes by itself
     */
    indefinite: boolean;
    /**
     * The ceiling, in days, of an until-switched-off window for this context; 0 when the context cannot take one (http)
     */
    indefiniteMaxDays: number;
    /**
     * The window is open now (enabledUntil is in the future)
     */
    live: boolean;
    /**
     * The longest timed window this context may be enabled for
     */
    maxMinutes: number;
    name: string;
    /**
     * One invocation in N is captured; 1 = all
     */
    sampleRate: number;
};
export type TraceContextsResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    contexts: Array<TraceContextResponse>;
};
export type TraceLogResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Pass as cursor to fetch the next (older) page; null on the last page
     */
    nextCursor: string | null;
    records: Array<TraceRecordResponse>;
};
export type TraceRecord = {
    address: string;
    at: number;
    context: string;
    correlationId?: string;
    data?: unknown;
    id?: string;
    invocationId: string;
    kind: string;
    level: string;
    message: string;
    reference?: string;
    version: number;
    [key: string]: unknown | string | number | undefined;
};
export type TraceRecordResponse = {
    at: string;
    bodiesRedacted?: boolean;
    context: string;
    correlationId: string | null;
    /**
     * The record's data. For kind http: request, response, durationMs, outcome. For kind outbound (a call the function made): client, request (with url), response, durationMs, attempt, failure.
     */
    data: unknown;
    id: string;
    invocationId: string;
    kind: 'trace' | 'http' | 'log' | 'outbound';
    level: string;
    message: string;
    /**
     * Sensitive parts withheld (no platform:function:trace:view-bodies): an http record keeps only method, path without query, status, duration, outcome and body sizes; a log record its metadata (message empty, no data); a trace record its message (no data)
     */
    redacted?: boolean;
    reference: string | null;
    runnerId: string | null;
    version: number;
};
export type TraceState = {
    context: string;
    enabledUntilMs: number;
    sampleRate: number;
};
export type UpdateAnchorDomainRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    domain: string;
    [key: string]: unknown | string | undefined;
};
export type UpdateApplicationRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    defaultBaseUrl?: string;
    description?: string;
    iconUrl?: string;
    logo?: string;
    logoMimeType?: string;
    name?: string;
    /**
     * APPLICATION or INTEGRATION
     */
    type?: string;
    website?: string;
    [key: string]: unknown | string | undefined;
};
export type UpdateAuthConfigRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    additionalClientIds?: Array<string>;
    authProvider?: string;
    grantedClientIds?: Array<string>;
    oidcClientId?: string;
    oidcClientSecretRef?: string;
    oidcIssuerPattern?: string;
    oidcIssuerUrl?: string;
    oidcMultiTenant?: boolean;
    primaryClientId?: string;
    [key: string]: unknown | string | Array<string> | Array<string> | boolean | undefined;
};
export type UpdateClientApplicationsRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    enabledApplicationIds: Array<string>;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type UpdateClientRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    name?: string;
    [key: string]: unknown | string | undefined;
};
export type UpdateConnectionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    applicationCode?: string;
    description?: string;
    externalId?: string;
    name: string;
    serviceAccountId?: string;
    /**
     * ACTIVE, PAUSED or DISABLED. Superseded by the pause, activate, disable and enable routes; kept for compatibility.
     */
    status?: string;
    [key: string]: unknown | string | undefined;
};
export type UpdateDispatchJobDescriptorRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Omitted leaves it; blank clears it.
     */
    description?: string;
    name?: string;
    [key: string]: unknown | string | string | undefined;
};
export type UpdateDispatchPoolRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    concurrency?: number;
    /**
     * Omitted leaves it; blank clears it.
     */
    description?: string;
    name?: string;
    /**
     * Messages per minute. Omitted leaves it; 0 clears it (no limit).
     */
    rateLimit?: number;
    [key: string]: unknown | string | number | undefined;
};
export type UpdateEventTypeRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Events of this type are per-client; absent leaves it unchanged
     */
    clientScoped?: boolean;
    description?: string;
    name: string;
    /**
     * Storage mode: DURABLE or STREAM; absent leaves it unchanged
     */
    storageMode?: string;
    [key: string]: unknown | string | boolean | undefined;
};
export type UpdateFieldWorkerRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Changing it needs the impersonate permission; clearing it ends the sessions the worker holds as an actor
     */
    canImpersonate?: boolean;
    email?: string;
    isTest?: boolean;
    name: string;
    /**
     * Omit to leave unchanged; an empty string clears it
     */
    phone?: string;
    [key: string]: unknown | string | boolean | undefined;
};
export type UpdateFlagRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clearDefaultOverride?: boolean;
    defaultOverride?: unknown;
    killed?: boolean;
    rotateSalt?: boolean;
    rules?: Array<RuleDto>;
    [key: string]: unknown | string | boolean | Array<RuleDto> | undefined;
};
export type UpdateFunctionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Set true to move the function back to the default runner pool
     */
    clearPool?: boolean;
    /**
     * Set true to return the function to its application's service account
     */
    clearServiceAccount?: boolean;
    description?: string;
    limits?: LimitsDto;
    pool?: string;
    /**
     * Set the webhook verifier service account (id or code); must exist, be active and be reachable by the caller
     */
    serviceAccountId?: string;
    warm?: boolean;
    [key: string]: unknown | string | boolean | LimitsDto | undefined;
};
export type UpdateIdentityProviderRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Desired set of domains routed to this provider; additions are mapped/claimed, removals fall back to internal auth
     */
    allowedEmailDomains?: Array<string>;
    allowedRoleIds?: Array<string>;
    /**
     * Scope for email-domain mappings this request creates: ANCHOR (platform administrators) or CLIENT (requires primaryClientId). Required when the request creates a new mapping. Existing mappings keep their scope; with CLIENT the client is linked on any mapping that has no primary client yet.
     */
    mappingScope?: 'ANCHOR' | 'CLIENT';
    name?: string;
    /**
     * How the token request authenticates (OIDC only): CLIENT_SECRET (default), CERTIFICATE or FEDERATED. Certificates are generated in the console; a stored secret is kept when switching away.
     */
    oidcClientAuthMethod?: 'CLIENT_SECRET' | 'CERTIFICATE' | 'FEDERATED';
    oidcClientId?: string;
    oidcClientSecretRef?: string;
    oidcIssuerPattern?: string;
    oidcIssuerUrl?: string;
    oidcMultiTenant?: boolean;
    /**
     * Client to link on mappings that are new or not yet linked to a primary client
     */
    primaryClientId?: string;
    syncRolesFromIdp?: boolean;
    [key: string]: unknown | string | Array<string> | Array<string> | 'ANCHOR' | 'CLIENT' | 'CLIENT_SECRET' | 'CERTIFICATE' | 'FEDERATED' | boolean | undefined;
};
export type UpdateIngestionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * The live version the caller read (0 when none is live); a different current version is a 409
     */
    expectedVersion: number;
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    name: string;
    note?: string;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    target: Target;
    [key: string]: unknown | string | number | boolean | SignatureVerification | Target | undefined;
};
export type UpdateMappingRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    additionalClientIds?: Array<string>;
    allowed2faMethods?: Array<string>;
    /**
     * Create a user on first SSO sign-in when the person has no account. Absent leaves it unchanged.
     */
    autoCreateUsers?: boolean;
    /**
     * Send OIDC prompt=login to the identity provider. Absent leaves it unchanged.
     */
    forceIdpLogin?: boolean;
    grantedClientIds?: Array<string>;
    /**
     * Refuse an SSO login when the identity provider returns a user other than the requested email. Absent leaves it unchanged.
     */
    matchRequestedEmail?: boolean;
    primaryClientId?: string;
    rememberDeviceDays?: number;
    rememberDeviceEnabled?: boolean;
    require2fa?: boolean;
    requiredOidcTenantId?: string;
    [key: string]: unknown | string | Array<string> | Array<string> | boolean | Array<string> | number | undefined;
};
export type UpdateOAuthClientRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Algorithm that signs access tokens issued to this client: RS256 or ML-DSA-65. Empty string resets to the platform default; omitted keeps the current value. Choose ML-DSA-65 only when every service that verifies this client's access tokens can verify ML-DSA-65.
     */
    accessTokenSignedResponseAlg?: string;
    allowedOrigins?: Array<string>;
    apiAccess?: boolean;
    applicationIds?: Array<string>;
    clientName?: string;
    defaultScopes?: Array<string>;
    grantTypes?: Array<string>;
    /**
     * Algorithm that signs ID tokens issued to this client: RS256, EdDSA or ML-DSA-65. Empty string resets to the default (RS256); omitted keeps the current value.
     */
    idTokenSignedResponseAlg?: string;
    pkceRequired?: boolean;
    portalAppId?: string;
    portalClientId?: string;
    postLogoutRedirectUris?: Array<string>;
    redirectUris?: Array<string>;
    [key: string]: unknown | string | Array<string> | boolean | Array<string> | Array<string> | Array<string> | Array<string> | Array<string> | undefined;
};
export type UpdatePortalAppRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    active?: boolean;
    clientId: string;
    description?: string;
    name?: string;
    [key: string]: unknown | string | boolean | undefined;
};
export type UpdatePrincipalRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    active?: boolean;
    /**
     * Optional; asserted against the stored email — a different value is rejected, not treated as a rename
     */
    email?: string;
    name?: string;
    /**
     * A user several people sign in as. Every SSO sign-in to it asks the identity provider for fresh credentials (prompt=login). Absent leaves it unchanged.
     */
    sharedAccount?: boolean;
    [key: string]: unknown | string | boolean | undefined;
};
export type UpdateProcessRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    body?: string;
    description?: string;
    diagramType?: string;
    name?: string;
    tags?: Array<string>;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type UpdateRoleRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    clientManaged?: boolean;
    description?: string;
    displayName?: string;
    permissions?: Array<string>;
    [key: string]: unknown | string | boolean | Array<string> | undefined;
};
export type UpdateScheduledJobRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Passed to the receiver in the firing envelope but NOT enforced by the platform: the platform fires every tick on schedule regardless of earlier runs, and the receiving service is responsible for enforcing concurrency (false = it should skip or serialise an overlapping run).
     */
    concurrent?: boolean;
    /**
     * 6-field, seconds-first cron expressions (sec min hour day-of-month month day-of-week); 5- and 7-field forms are rejected. A schedule faster than every 30 seconds is honoured.
     */
    crons?: Array<string>;
    deliveryMaxAttempts?: number;
    description?: string;
    name?: string;
    payload?: unknown;
    targetUrl?: string;
    /**
     * Passed to the receiver in the firing envelope and used as the HTTP timeout of the platform call (default 10s, bounded at 300s). Run-time limits beyond the call are the receiver's to enforce.
     */
    timeoutSeconds?: number;
    timezone?: string;
    tracksCompletion?: boolean;
    [key: string]: unknown | string | boolean | Array<string> | number | undefined;
};
export type UpdateServiceAccountRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Client links; replaces the set when present (an empty array clears it). Their count decides the token tier.
     */
    clientIds?: Array<string>;
    description?: string;
    name?: string;
    /**
     * Descriptive tier: ANCHOR (no clientIds), CLIENT (one) or PARTNER (several). Tokens follow the client links, so a scope that disagrees with them is refused 400 SCOPE_REACH_MISMATCH; change both together, or omit it.
     */
    scope?: string;
    webhookCredentials?: WebhookCredentialsDto;
    [key: string]: unknown | string | Array<string> | WebhookCredentialsDto | undefined;
};
export type UpdateSubscriptionRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    connectionId?: string;
    customConfig?: Array<ConfigEntryDto>;
    dataOnly?: boolean;
    delaySeconds?: number;
    description?: string;
    dispatchPoolId?: string;
    endpoint?: string;
    eventTypes?: Array<EventTypeBindingDto>;
    maxAgeSeconds?: number;
    maxRetries?: number;
    mode?: string;
    name?: string;
    /**
     * Dispatch priority: DEFAULT or HIGH_PRIORITY (matched ignoring case). Omitted leaves the stored value alone; an explicit blank clears it, which publishes as DEFAULT.
     */
    queue?: string;
    serviceAccountId?: string;
    timeoutSeconds?: number;
    [key: string]: unknown | string | Array<ConfigEntryDto> | boolean | number | Array<EventTypeBindingDto> | undefined;
};
export type UsageBatchRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    items: Array<UsageItem>;
    [key: string]: unknown | string | Array<UsageItem> | undefined;
};
export type UsageBatchResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    results: Array<UsageResult>;
};
export type UsageItem = {
    /**
     * The client's identifier (or its clt_ id); the caller must reach it and the meter's application serve it
     */
    clientCode?: string;
    /**
     * 1 to 100 characters
     */
    correlationId?: string;
    /**
     * The entry's id, 1 to 64 characters [0-9A-Za-z_-]: an item whose id and occurredAt the application already sent is answered DUPLICATE and counted once
     */
    id?: string;
    /**
     * A synced meter of the caller's application, {application}:{subdomain}:{aggregate}:{meter}
     */
    meter?: string;
    /**
     * RFC 3339; decides the UTC hour, day and month the usage is counted in
     */
    occurredAt?: string;
    /**
     * A JSON integer from 1 to 1000000000000
     */
    quantity?: unknown;
    /**
     * Optional, at most 200 characters: the id of the thing the usage is for, never personal data
     */
    reference?: string;
    [key: string]: unknown | string | undefined;
};
export type UsageResult = {
    code: 'ACCEPTED' | 'DUPLICATE' | 'METER_NOT_FOUND' | 'METER_NOT_OWNED' | 'CLIENT_NOT_FOUND' | 'CLIENT_FORBIDDEN' | 'INVALID_ITEM';
    error?: string;
    id: string;
    status: 'SUCCESS' | 'BAD_REQUEST' | 'FORBIDDEN';
};
export type VerifySignatureRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Optional filename for manifest entry matching (detached fcsig-v1 or multi-file signed ZIP extraction)
     */
    filename?: string;
    /**
     * Base64-encoded payload bytes (or attached signed bundle: signed ZIP, .p7m, or inline PGP message)
     */
    payloadBase64: string;
    /**
     * Base64-encoded detached signature (.fcsig.json, .p7s, or .asc/.sig) when signatureVerification.attached is false
     */
    signatureBase64?: string;
    [key: string]: unknown | string | undefined;
};
export type VerifySignatureResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * Cryptographic algorithms verified
     */
    algorithms?: Array<string>;
    /**
     * Base64-encoded extracted inner content for attached bundles (.p7m, inline PGP, or attached fcsig-v1 signed ZIP)
     */
    contentBase64?: string;
    /**
     * Signature format that was verified (fcsig-v1, cms, or pgp)
     */
    format: string;
    /**
     * True when both a classical and post-quantum (ML-DSA-65) signature verified
     */
    hybrid?: boolean;
    /**
     * Verified signer identity (manifest issuer, X.509 subject, or OpenPGP identity/fingerprint)
     */
    signerIdentity?: string;
    /**
     * True when the cryptographic signature and policy checks succeeded
     */
    valid: boolean;
};
export type Version = {
    abi: number;
    describe: unknown;
    digest: string;
    number: number;
    roles: Array<string>;
    runtime?: string;
};
export type VersionReport = {
    functionId: string;
    number: number;
    reason?: string;
    state: string;
};
export type VersionResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    abi: number;
    createdAt: string;
    describe: unknown;
    digest: string;
    failure?: unknown;
    functionId: string;
    id: string;
    number: number;
    publishedBy?: string;
    readyAt?: string;
    runtime: string;
    sizeBytes: number;
    status: string;
};
export type WebauthnAuthenticateCompleteResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    email: string | null;
    name: string;
    principalId: string;
    roles: Array<string>;
};
export type WebauthnCredentialSummary = {
    createdAt: string;
    id: string;
    lastUsedAt?: string;
    name?: string;
};
export type WebhookCredentialsDto = {
    authType: string;
    headerName?: string;
    password?: string;
    signatureHeader?: string;
    signingAlgorithm?: string;
    signingSecret?: string;
    token?: string;
    username?: string;
};
export type WindowResponse = {
    /**
     * true when the server supplied a bound the request did not (no since/until: the last 24 hours)
     */
    defaulted: boolean;
    /**
     * Start of the window (inclusive)
     */
    from: string;
    /**
     * End of the window; now when the request gave no until
     */
    to: string;
};
export type WiringResponse = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    dispatchPoolCode?: string;
    schedulesCreated?: number;
    schedulesDeleted?: number;
    schedulesUpdated?: number;
    subscriptionsCreated?: number;
    subscriptionsDeleted?: number;
    subscriptionsUpdated?: number;
};
export type WriteInstanceLogRequest = {
    /**
     * A URL to the JSON Schema for this object.
     */
    readonly $schema?: string;
    /**
     * DEBUG | INFO | WARN | ERROR
     */
    level: string;
    message: string;
    metadata?: unknown;
    [key: string]: unknown | string | undefined;
};
export type AccessListResponseWritable = {
    items: Array<AccessResponse>;
};
export type AddNoteRequestWritable = {
    category: string;
    text: string;
    [key: string]: unknown | string;
};
export type AddOriginRequestWritable = {
    description?: string;
    /**
     * CORS-allowed origin (e.g. https://example.com)
     */
    origin: string;
    [key: string]: unknown | string | undefined;
};
export type AddRoleRequestWritable = {
    role: string;
    [key: string]: unknown | string;
};
export type AddSchemaRequestWritable = {
    /**
     * JSON Schema document
     */
    schema: unknown;
    /**
     * Schema version (typically semver)
     */
    version: string;
    [key: string]: unknown | string;
};
export type AdjustmentRequestWritable = {
    /**
     * The client's id or identifier
     */
    clientId: string;
    /**
     * The month corrected, YYYY-MM; the adjustment lands on its statement while that is open, else on the current month's
     */
    forPeriod?: string;
    /**
     * The meter's code
     */
    meter: string;
    /**
     * Non-zero, at most 1000000000000 either way; negative takes usage off
     */
    quantity: number;
    /**
     * 1 to 500 characters
     */
    reason: string;
    [key: string]: unknown | string | number | undefined;
};
export type AdjustmentResponseWritable = {
    clientId: string;
    clientIdentifier?: string;
    createdAt?: string;
    createdBy?: string;
    forPeriod?: string;
    id: string;
    meter: string;
    /**
     * The statement it lands on, YYYY-MM
     */
    period: string;
    quantity: number;
    reason?: string;
    unit?: string;
};
export type AdjustmentsResponseWritable = {
    adjustments: Array<AdjustmentResponseWritable>;
};
export type AllowedOriginResponseWritable = {
    createdAt: string;
    createdBy?: string;
    description?: string;
    id: string;
    origin: string;
    updatedAt: string;
};
export type AnchorDomainListResponseWritable = {
    items: Array<AnchorDomainResponse>;
};
export type AnnounceOffboardingRequestWritable = {
    /**
     * Every application enabled for the client now, one offboarding each
     */
    allApplications?: boolean;
    /**
     * The applications to offboard the client from; each must be enabled for it
     */
    applicationIds?: Array<string>;
    /**
     * By when the applications must have destroyed the client's data; at least the minimum notice ahead
     */
    offboardDate: string;
    [key: string]: unknown | boolean | Array<string> | string | undefined;
};
export type AppBinaryCheckResponseWritable = {
    count: number;
    /**
     * The one with the highest version code
     */
    newest?: AppBinaryResponseWritable;
    /**
     * A binary of this runtime version is published on the channel (any variant)
     */
    published: boolean;
};
export type AppBinaryFileResponseWritable = {
    /**
     * false when the application had already uploaded this file
     */
    created: boolean;
    facts: AppBinaryFactsResponse;
    sha256: string;
    sizeBytes: number;
};
export type AppBinaryResponseWritable = {
    appKey: string;
    applicationCode: string;
    applicationId: string;
    channel: string;
    createdAt: string;
    facts: AppBinaryFactsResponse;
    /**
     * The name it downloads under
     */
    fileName: string;
    id: string;
    message?: string;
    /**
     * The newest (highest version code) binary of its channel and variant: what an install link gives
     */
    newest: boolean;
    publishedBy: string;
    publishedByName?: string;
    sha256: string;
    sizeBytes: number;
    sourceCommit?: string;
    variant: string;
};
export type AppInstallLinksResponseWritable = {
    links: Array<AppInstallLinkResponse>;
};
export type AppUpdateBranchResponseWritable = {
    appKey: string;
    channel: string;
    current: AppUpdateResponseWritable;
    platform: 'android' | 'ios';
    /**
     * Served to the phones outside the current update's partial rollout
     */
    previous?: AppUpdateResponseWritable;
    runtimeVersion: string;
    updateCount: number;
};
export type AppUpdateBranchesResponseWritable = {
    branches: Array<AppUpdateBranchResponseWritable>;
};
export type AppUpdateDetailResponseWritable = {
    assets: Array<AppUpdateAssetResponse>;
    /**
     * Whether the manifest carries the app config (extra.expoClient)
     */
    hasExpoClient: boolean;
    totalBytes: number;
    update: AppUpdateResponseWritable;
};
export type AppUpdateResponseWritable = {
    appKey: string;
    applicationCode: string;
    applicationId: string;
    /**
     * Only in a publish's answer: how many binaries of this runtime version are published on the channel (0: no phone installed from this platform runs it)
     */
    binariesOnBranch?: number;
    channel: string;
    /**
     * The manifest's createdAt or the rollback's commitTime
     */
    createdAt: string;
    id: string;
    kind: 'UPDATE' | 'ROLLBACK_TO_EMBEDDED';
    /**
     * servedPercent > 0
     */
    live: boolean;
    /**
     * The manifest's UUID (updates only)
     */
    manifestId?: string;
    message?: string;
    platform: 'android' | 'ios';
    /**
     * The principal that published it
     */
    publishedBy: string;
    publishedByName?: string;
    republishedFrom?: string;
    rolloutPercent: number;
    runtimeVersion: string;
    /**
     * Share of the branch's phones this row is served to now: the newest row its rollout, the one before it the rest while the newest is partial, any other 0
     */
    servedPercent: number;
    sourceCommit?: string;
    updatedAt: string;
};
export type ApplicationAccessListResponseWritable = {
    allApplications: boolean;
    applications: Array<ApplicationAccessResponse>;
    total: number;
};
export type ApplicationFilterListResponseWritable = {
    applicationCodes: Array<string>;
};
export type ApplicationFlagListResponseWritable = {
    applicationCode: string;
    items: Array<FlagSummaryResponse>;
    revision: string;
};
export type ApplicationInvitationListWritable = {
    invitations: Array<ApplicationInvitation>;
    page: number;
    pageSize: number;
    total: number;
};
export type ApplicationListResponseWritable = {
    applications: Array<ApplicationResponseWritable>;
    total: number;
};
export type ApplicationProvisionLoginClientResponseWritable = {
    loginClient: ApplicationLoginClientCredentials;
    message: string;
};
export type ApplicationProvisionServiceAccountResponseWritable = {
    message: string;
    serviceAccount: ApplicationServiceAccountCredentials;
};
export type ApplicationResponseWritable = {
    active: boolean;
    code: string;
    createdAt: string;
    defaultBaseUrl?: string;
    description?: string;
    hasLoginClient: boolean;
    iconUrl?: string;
    id: string;
    logo?: string;
    logoMimeType?: string;
    name: string;
    serviceAccountId?: string;
    type: string;
    updatedAt: string;
    website?: string;
};
export type ApplicationRolesResponseWritable = {
    roles: Array<string>;
};
export type ApplicationUserWritable = {
    active: boolean;
    clientId: string;
    createdAt: string;
    email: string;
    id: string;
    idpType: string;
    invitation?: string;
    lastLoginAt?: string;
    name: string;
    roles: Array<string>;
};
export type ApplicationUserListWritable = {
    page: number;
    pageSize: number;
    total: number;
    users: Array<ApplicationUserWritable>;
};
export type ApplyIngestionSetRequestWritable = {
    /**
     * The files the items were read from, as they are in the repository; kept with the apply (at most 2 MB in all)
     */
    files?: Array<SetFile>;
    /**
     * The set's ingestions, no two of the same application, client and code
     */
    items: Array<IngestionSetItem>;
    [key: string]: unknown | Array<SetFile> | Array<IngestionSetItem> | undefined;
};
export type AssignApplicationAccessRequestWritable = {
    allApplications?: boolean;
    applicationIds: Array<string>;
    confirmSelfRestriction?: boolean;
    [key: string]: unknown | boolean | Array<string> | undefined;
};
export type AssignPrincipalRolesRequestWritable = {
    roles: Array<string>;
    [key: string]: unknown | Array<string>;
};
export type AssignRolesRequestWritable = {
    roles: Array<string>;
    [key: string]: unknown | Array<string>;
};
export type AssignUnassignedBodyWritable = {
    clientId: string;
    [key: string]: unknown | string;
};
export type AssignUnassignedResponseWritable = {
    assigned: number;
    portalAppCode: string;
};
export type AttachServiceAccountRequestWritable = {
    serviceAccountCode: string;
    serviceAccountId: string;
    [key: string]: unknown | string;
};
export type AuditLogApplicationIdsResponseWritable = {
    applicationIds: Array<string>;
};
export type AuditLogClientIdsResponseWritable = {
    clientIds: Array<string>;
};
export type AuditLogEntityTypesResponseWritable = {
    entityTypes: Array<string>;
};
export type AuditLogListResponseWritable = {
    auditLogs: Array<AuditLogResponseWritable>;
    hasMore: boolean;
    nextCursor?: string;
};
export type AuditLogOperationsResponseWritable = {
    operations: Array<string>;
};
export type AuditLogResponseWritable = {
    applicationId?: string;
    clientId?: string;
    entityId: string;
    entityType: string;
    id: string;
    operation: string;
    operationJson?: string;
    performedAt: string;
    principalId?: string;
    principalName?: string;
};
export type AuthConfigListResponseWritable = {
    items: Array<AuthConfigResponse>;
};
export type AuthenticateBeginRequestWritable = {
    email: string;
    [key: string]: unknown | string;
};
export type AuthenticateBeginResponseWritable = {
    options: unknown;
    stateId: string;
};
export type AuthenticateCompleteRequestWritable = {
    credential: unknown;
    oauthClientId?: string;
    redirectUri?: string;
    stateId: string;
    [key: string]: unknown | string | undefined;
};
export type BatchRequestWritable = {
    items: Array<BatchEventItem>;
    [key: string]: unknown | Array<BatchEventItem>;
};
export type BatchResponseWritable = {
    results: Array<BatchResultItem>;
};
export type BulkImportRequestWritable = {
    /**
     * Client all imported users are created under
     */
    clientId: string;
    users: Array<BulkImportUser>;
    [key: string]: unknown | string | Array<BulkImportUser>;
};
export type BulkImportResponseWritable = {
    created: number;
    failed: number;
    results: Array<BulkImportResult>;
    skipped: number;
};
export type BulkIssueFieldBadgesRequestWritable = {
    /**
     * 1 to 200 workers, all in clients the caller can access; otherwise nothing is issued
     */
    workerIds: Array<string>;
    [key: string]: unknown | Array<string>;
};
export type BulkIssueFieldBadgesResponseWritable = {
    issued: Array<BulkIssuedFieldBadgeWritable>;
};
export type BulkIssuedFieldBadgeWritable = {
    badge: FieldBadgeResponseWritable;
    name: string;
    token: string;
    workerCode: string;
    workerId: string;
};
export type CheckEmailDomainResponseWritable = {
    allowedClientIds: Array<string>;
    authMethod: string;
    authProvider: string;
    derivedScope: string;
    domain: string;
    emailExists: boolean;
    hasIdpConfig: boolean;
    idpIssuer?: string;
    info: string | null;
    isAnchorDomain: boolean;
    loginUrl?: string;
    requiresClientId: boolean;
    warning: string | null;
};
export type CheckRequestWritable = {
    /**
     * The client's identifier (or its clt_ id)
     */
    clientCode: string;
    /**
     * A synced meter of the caller's application
     */
    meter: string;
    /**
     * What the work would use, 1 to 1000000000000
     */
    quantity: number;
    [key: string]: unknown | string | number;
};
export type CheckResponseWritable = {
    meter: string;
    outcome: 'ALLOWED' | 'EXCEEDED';
    quantity: number;
    /**
     * EXCEEDED: the window's quota
     */
    quota?: number;
    /**
     * ALLOWED: quota - used - quantity in the tightest window
     */
    remaining?: number;
    /**
     * EXCEEDED: what the client used in the window
     */
    used?: number;
    /**
     * The UTC window the answer is about
     */
    window?: 'HOUR' | 'DAY' | 'MONTH';
    /**
     * When the window ends: an EXCEEDED caller can retry then
     */
    windowEndsAt?: string;
};
export type ClaimOffboardingResponseWritable = {
    /**
     * With ACCEPTED: when it was first claimed
     */
    claimedAt?: string;
    /**
     * ACCEPTED: purge; CANCELLED: the operator cancelled it, do not purge; UNKNOWN: no such offboarding of this application
     */
    result: 'ACCEPTED' | 'CANCELLED' | 'UNKNOWN';
};
export type ClientAccessGrantListResponseWritable = {
    grants: Array<ClientAccessGrantResponseWritable>;
};
export type ClientAccessGrantResponseWritable = {
    clientId: string;
    expiresAt?: string;
    grantedAt: string;
    id: string;
};
export type ClientApplicationsResponseWritable = {
    applications: Array<ClientApplicationResponse>;
    total: number;
};
export type ClientAssociationRequestWritable = {
    /**
     * Target client id, or "*" for anchor (all-client) access
     */
    clientId: string;
    /**
     * CHANGE_CLIENT | TO_PARTNER — required for a specific clientId, ignored for "*"
     */
    mode?: string;
    [key: string]: unknown | string | undefined;
};
export type ClientConfigListResponseWritable = {
    items: Array<ClientConfigResponseWritable>;
};
export type ClientConfigResponseWritable = {
    applicationId: string;
    baseUrlOverride?: string;
    clientId: string;
    configJson?: unknown;
    createdAt: string;
    enabled: boolean;
    id: string;
    updatedAt: string;
};
export type ClientFlagItemResponseWritable = {
    allowedValues: Array<string>;
    applicationCode: string;
    applicationId: string;
    codeDefault: unknown;
    defaultOverride: unknown;
    description: string;
    effectiveReason: string;
    effectiveValue: unknown;
    governance: string;
    inCode: boolean;
    key: string;
    killed: boolean;
    lifecycle: string;
    override?: ClientOverrideResponseWritable;
    valueType: string;
};
export type ClientFlagListResponseWritable = {
    clientId: string;
    clientIdentifier: string;
    items: Array<ClientFlagItemResponseWritable>;
};
export type ClientListResponseWritable = {
    clients: Array<ClientResponseWritable>;
    total: number;
};
export type ClientOverrideResponseWritable = {
    clientId: string;
    clientIdentifier?: string;
    clientName?: string;
    createdAt: string;
    flagId: string;
    id: string;
    locked: boolean;
    subRules: Array<RuleDto>;
    updatedAt: string;
    value: unknown;
    version: number;
};
export type ClientResponseWritable = {
    createdAt: string;
    id: string;
    identifier: string;
    name: string;
    notes: Array<NoteResponse>;
    status: string;
    statusChangedAt?: string;
    statusReason?: string;
    updatedAt: string;
};
export type ClientStateListResponseWritable = {
    items: Array<ClientStateResponseWritable>;
};
export type ClientStateResponseWritable = {
    /**
     * The client's id (clt_...)
     */
    clientId: string;
    /**
     * The application is enabled for the client
     */
    enabled: boolean;
    /**
     * When the entitlement row was created
     */
    entitledAt: string;
    /**
     * The client's identifier; it cannot be changed
     */
    identifier: string;
    /**
     * The open offboarding of this client for this application; absent when there is none, or once it is cancelled or reported
     */
    offboarding?: ClientStateOffboarding;
    /**
     * Rises with every change to any member of this answer; 0 when it has not changed since revisions began
     */
    revision: number;
    /**
     * The client's status
     */
    status: 'ACTIVE' | 'SUSPENDED' | 'INACTIVE';
};
export type CompleteInstanceRequestWritable = {
    completionResult?: unknown;
    completionStatus?: string;
    /**
     * SDK alias for completionResult
     */
    result?: unknown;
    /**
     * COMPLETED|FAILED|… (instance status) or SUCCESS|FAILURE (completion outcome)
     */
    status?: string;
    [key: string]: unknown | string | undefined;
};
export type ConfigListResponseWritable = {
    items: Array<ConfigResponseWritable>;
};
export type ConfigResponseWritable = {
    applicationCode: string;
    clientId?: string;
    clientIdentifier?: string;
    createdAt: string;
    description?: string;
    id: string;
    property: string;
    scope: string;
    section: string;
    updatedAt: string;
    value: string;
    valueType: string;
};
export type ConnectionListResponseWritable = {
    connections: Array<ConnectionResponseWritable>;
    total: number;
};
export type ConnectionResponseWritable = {
    applicationCode?: string;
    clientId?: string;
    clientIdentifier?: string;
    code: string;
    createdAt: string;
    description?: string;
    externalId?: string;
    id: string;
    name: string;
    serviceAccountId: string;
    source: string;
    /**
     * ACTIVE; PAUSED (its jobs are made and held until activated); DISABLED (its subscriptions make no jobs and a new direct job naming it is refused)
     */
    status: string;
    updatedAt: string;
};
export type CorsOriginListResponseWritable = {
    corsOrigins: Array<AllowedOriginResponseWritable>;
    total: number;
};
export type CreateAnchorDomainRequestWritable = {
    domain: string;
    [key: string]: unknown | string;
};
export type CreateApplicationRequestWritable = {
    /**
     * Application code (lowercase, alphanumeric, hyphens)
     */
    code: string;
    defaultBaseUrl?: string;
    description?: string;
    iconUrl?: string;
    /**
     * Inline SVG logo content
     */
    logo?: string;
    logoMimeType?: string;
    name: string;
    /**
     * APPLICATION or INTEGRATION
     */
    type?: string;
    website?: string;
    [key: string]: unknown | string | undefined;
};
export type CreateAuthConfigRequestWritable = {
    additionalClientIds?: Array<string>;
    authProvider: string;
    configType: string;
    emailDomain: string;
    grantedClientIds?: Array<string>;
    oidcClientId?: string;
    oidcClientSecretRef?: string;
    oidcIssuerPattern?: string;
    oidcIssuerUrl?: string;
    oidcMultiTenant: boolean;
    primaryClientId?: string;
    [key: string]: unknown | Array<string> | string | Array<string> | boolean | undefined;
};
export type CreateClientRequestWritable = {
    /**
     * URL-safe identifier (lowercase alphanumeric, hyphens)
     */
    identifier: string;
    name: string;
    [key: string]: unknown | string;
};
export type CreateConnectionRequestWritable = {
    /**
     * Optional application this connection belongs to. Omitted means shared (usable from any application).
     */
    applicationCode?: string;
    clientId?: string;
    /**
     * Connection code (lowercase, alphanumeric, hyphens)
     */
    code: string;
    description?: string;
    externalId?: string;
    name: string;
    serviceAccountId: string;
    [key: string]: unknown | string | undefined;
};
export type CreateDispatchJobDescriptorRequestWritable = {
    /**
     * Dispatch job code: application:subdomain:aggregate:action
     */
    code: string;
    description?: string;
    /**
     * What a job of this code is, in words
     */
    name: string;
    [key: string]: unknown | string | string | string | undefined;
};
export type CreateDispatchPoolRequestWritable = {
    clientId?: string;
    /**
     * Pool code (lowercase, alphanumeric, hyphens)
     */
    code: string;
    /**
     * Max concurrent dispatches (default 10)
     */
    concurrency?: number;
    description?: string;
    name: string;
    /**
     * Messages per minute (nil = no rate limit)
     */
    rateLimit?: number;
    [key: string]: unknown | string | number | undefined;
};
export type CreateDomainRequestWritable = {
    /**
     * Omitted claims a platform-owned zone (anchor only)
     */
    clientId?: string;
    /**
     * The claimed hostname zone (e.g. "acme.example.com")
     */
    zone: string;
    [key: string]: unknown | string | undefined;
};
export type CreateEnrolmentCodeRequestWritable = {
    appCodes: Array<string>;
    /**
     * PERSONAL devices only
     */
    assignedWorkerId?: string;
    /**
     * A clt_ id or the client's identifier
     */
    clientId: string;
    label?: string;
    mode: 'PERSONAL' | 'SHARED';
    [key: string]: unknown | Array<string> | string | 'PERSONAL' | 'SHARED' | undefined;
};
export type CreateEventRequestWritable = {
    /**
     * Causation ID - the event that caused this event
     */
    causationId?: string;
    /**
     * Client ID (optional, defaults to caller's client)
     */
    clientId?: string;
    /**
     * Context data for filtering/searching
     */
    contextData?: Array<ContextEntryDto>;
    /**
     * Correlation ID for request tracing
     */
    correlationId?: string;
    /**
     * Event payload data
     */
    data: unknown;
    /**
     * Optional value deduplication: an event whose deduplicationId is already stored on an event of the same client and application (the event type's first segment) in the last 24 hours by default (LOGRES_EVENT_DEDUPLICATION_WINDOW) is not stored again; the response is then that event, with isDuplicate true. Empty means none. Set it only when the same business fact may be produced under different event ids.
     */
    deduplicationId?: string;
    /**
     * Event type code (e.g., "orders:fulfillment:shipment:shipped")
     */
    eventType: string;
    /**
     * The event's id. A TSID id also gives the event its createdAt, so a request sent again with the same id is the same event: it is not stored twice and is answered with isDuplicate true. Absent: minted by the platform.
     */
    id?: string;
    /**
     * Message group for FIFO ordering
     */
    messageGroup?: string;
    /**
     * Event source URI: who produced the event. When absent or blank, stored as unknown
     */
    source?: string;
    /**
     * Event subject (optional context)
     */
    subject?: string;
    [key: string]: unknown | string | Array<ContextEntryDto> | undefined;
};
export type CreateEventResponseWritable = {
    /**
     * Number of dispatch jobs created for matching subscriptions
     */
    dispatchJobCount: number;
    event: CreatedEvent;
    /**
     * True when nothing was stored: the same event (its id) was already stored, or an event with its deduplicationId, which is the event answered
     */
    isDuplicate: boolean;
};
export type CreateEventTypeRequestWritable = {
    /**
     * Ignored. Event types are platform-wide and have no client; a value is accepted for compatibility and not stored (creating an event type needs anchor scope). Use clientScoped to mark events of this type as carried per client.
     */
    clientId?: string;
    /**
     * Events of this type are per-client
     */
    clientScoped?: boolean;
    /**
     * Event type code in application:subdomain:aggregate:event format
     */
    code: string;
    description?: string;
    /**
     * Human-readable event type name
     */
    name: string;
    /**
     * Optional JSON Schema for the initial spec version
     */
    schema?: unknown;
    /**
     * Storage mode: DURABLE (default) or STREAM (ephemeral telemetry)
     */
    storageMode?: string;
    [key: string]: unknown | string | boolean | undefined;
};
export type CreateFieldSignInCodeRequestWritable = {
    /**
     * The application the worker is signed in to
     */
    appCode: string;
    [key: string]: unknown | string;
};
export type CreateFunctionRequestWritable = {
    /**
     * Owning application id
     */
    applicationId: string;
    clientId?: string;
    description?: string;
    limits?: LimitsDto;
    /**
     * Function name (lowercase, alphanumeric, hyphens; matches ^[a-z][a-z0-9-]{0,62}$)
     */
    name: string;
    /**
     * The runner pool that hosts the function (FC_FUNCTIONS_POOL on its runners); omitted means the default pool. Not the dispatch pool, which is always the function's own.
     */
    pool?: string;
    /**
     * Optional webhook verifier identity: a service account id OR code. Its signing secret is what this function's webhook endpoints verify deliveries with. Omitted means the application's service account.
     */
    serviceAccountId?: string;
    warm?: boolean;
    [key: string]: unknown | string | LimitsDto | boolean | undefined;
};
export type CreateIdentityProviderRequestWritable = {
    /**
     * Email domains to route to this provider; mappings are created (or claimed from their current provider) in Email Domain management
     */
    allowedEmailDomains?: Array<string>;
    /**
     * Platform roles (by id) this provider may confer via role sync; empty = no restriction
     */
    allowedRoleIds?: Array<string>;
    /**
     * IDP code (e.g. internal, entra)
     */
    code: string;
    /**
     * Scope for email-domain mappings this request creates: ANCHOR (platform administrators) or CLIENT (requires primaryClientId). Required when the request creates a new mapping. Existing mappings keep their scope; with CLIENT the client is linked on any mapping that has no primary client yet.
     */
    mappingScope?: 'ANCHOR' | 'CLIENT';
    /**
     * Display name
     */
    name: string;
    /**
     * How the token request authenticates (OIDC only): CLIENT_SECRET (default), CERTIFICATE or FEDERATED. Certificates are generated in the console; a stored secret is kept when switching away.
     */
    oidcClientAuthMethod?: 'CLIENT_SECRET' | 'CERTIFICATE' | 'FEDERATED';
    oidcClientId?: string;
    oidcClientSecretRef?: string;
    oidcIssuerPattern?: string;
    oidcIssuerUrl?: string;
    oidcMultiTenant?: boolean;
    /**
     * Client to link on mappings that are new or not yet linked to a primary client
     */
    primaryClientId?: string;
    /**
     * Reconcile users' IDP_SYNC roles from the token's roles claim at login
     */
    syncRolesFromIdp?: boolean;
    /**
     * IDP type (INTERNAL or OIDC)
     */
    type: string;
    [key: string]: unknown | Array<string> | Array<string> | string | 'ANCHOR' | 'CLIENT' | 'CLIENT_SECRET' | 'CERTIFICATE' | 'FEDERATED' | boolean | undefined;
};
export type CreateIdpRoleMappingRequestWritable = {
    idpRoleName: string;
    idpType: string;
    platformRoleName: string;
    [key: string]: unknown | string;
};
export type CreateIngestionRequestWritable = {
    /**
     * Code of the owning application, which must be of type INTEGRATION
     */
    application: string;
    /**
     * The client's id (clt_...) or identifier
     */
    client: string;
    /**
     * Lowercase letters, digits and hyphens, unique within the application and client
     */
    code: string;
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    /**
     * Make the first version live. Default true; without the promote permission the first version is saved as a draft whatever this says (the answer's save says so), and someone who holds promote makes it live. false always saves a draft.
     */
    live?: boolean;
    name: string;
    note?: string;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    target: Target;
    [key: string]: unknown | string | boolean | SignatureVerification | Target | undefined;
};
export type CreateInstallLinkRequestWritable = {
    appKey: string;
    applicationCode: string;
    channel: string;
    [key: string]: unknown | string;
};
export type CreateJobsRequestWritable = {
    records: Array<JobRecord>;
    [key: string]: unknown | Array<JobRecord>;
};
export type CreateJobsResponseWritable = {
    /**
     * Jobs or events made by this request; records answered with an existing one are not counted
     */
    created: number;
    /**
     * What the ingestion's target makes of a record; results[].id is a dispatch job's id or an event's
     */
    kind: 'DISPATCH_JOB' | 'EVENT';
    results: Array<JobResult>;
};
export type CreateMailDomainRequestWritable = {
    /**
     * The client whose domain it is (id or identifier); absent: the platform's own
     */
    clientId?: string;
    domain: string;
    [key: string]: unknown | string | undefined;
};
export type CreateMappingRequestWritable = {
    additionalClientIds?: Array<string>;
    /**
     * Permitted 2FA methods (TOTP, EMAIL_PIN). ≥1 required when require2fa is set.
     */
    allowed2faMethods?: Array<string>;
    /**
     * Create a user on first SSO sign-in when the person has no account. Default false: users must be created or invited first.
     */
    autoCreateUsers?: boolean;
    /**
     * DNS-like email domain (e.g. example.com)
     */
    emailDomain: string;
    /**
     * Send OIDC prompt=login so the identity provider asks for credentials even when it already has a session. Default false.
     */
    forceIdpLogin?: boolean;
    grantedClientIds?: Array<string>;
    identityProviderId: string;
    /**
     * Refuse an SSO login when the identity provider returns a user other than the requested email (typed, or an app's login_hint). Default true.
     */
    matchRequestedEmail?: boolean;
    primaryClientId?: string;
    rememberDeviceDays?: number;
    rememberDeviceEnabled?: boolean;
    require2fa?: boolean;
    requiredOidcTenantId?: string;
    /**
     * Scope of mapping (ANCHOR, PARTNER, CLIENT)
     */
    scopeType: string;
    [key: string]: unknown | Array<string> | Array<string> | boolean | string | Array<string> | number | undefined;
};
export type CreateOAuthClientRequestWritable = {
    /**
     * Algorithm that signs access tokens issued to this client. Omitted = the platform default (FC_JWT_ACCESS_TOKEN_ALG, RS256 unless overridden); ML-DSA-65 is post-quantum (FIPS 204). Choose ML-DSA-65 only when every service that verifies this client's access tokens can verify ML-DSA-65.
     */
    accessTokenSignedResponseAlg?: 'RS256' | 'ML-DSA-65';
    allowedOrigins?: Array<string>;
    apiAccess?: boolean;
    applicationIds?: Array<string>;
    clientName: string;
    /**
     * PUBLIC or CONFIDENTIAL
     */
    clientType: string;
    defaultScopes?: Array<string>;
    grantTypes?: Array<string>;
    /**
     * Algorithm that signs ID tokens issued to this client (OIDC id_token_signed_response_alg). Default RS256; EdDSA is Ed25519 (RFC 8037); ML-DSA-65 is post-quantum (FIPS 204).
     */
    idTokenSignedResponseAlg?: 'RS256' | 'EdDSA' | 'ML-DSA-65';
    pkceRequired?: boolean;
    portalAppId?: string;
    portalClientId?: string;
    postLogoutRedirectUris?: Array<string>;
    principalId?: string;
    /**
     * Replaces the template's path before the credential name; must lie under the platform's publishing prefix.
     */
    publishBasePath?: string;
    /**
     * Also publish the client id and secret to the configured store (Parameter Store). Omitted takes the platform default (never for a PUBLIC client or one belonging to a service account); true is refused 400 CREDENTIAL_PUBLISHING_UNAVAILABLE when publishing is not configured, CREDENTIAL_PUBLISHING_NOT_CONFIDENTIAL for a PUBLIC client, CREDENTIAL_PUBLISHING_LINKED for a service account's client.
     */
    publishCredentials?: boolean;
    redirectUris?: Array<string>;
    [key: string]: unknown | 'RS256' | 'ML-DSA-65' | Array<string> | boolean | Array<string> | string | Array<string> | Array<string> | 'RS256' | 'EdDSA' | 'ML-DSA-65' | Array<string> | Array<string> | undefined;
};
export type CreateOAuthClientResponseWritable = {
    client: OAuthClientResponseWritable;
    clientSecret?: string;
};
export type CreatePortalAppRequestWritable = {
    clientId: string;
    clientType?: 'CONFIDENTIAL' | 'PUBLIC';
    code: string;
    description?: string;
    name: string;
    redirectUris?: Array<string>;
    [key: string]: unknown | string | 'CONFIDENTIAL' | 'PUBLIC' | Array<string> | undefined;
};
export type CreatePortalAppResponseWritable = {
    clientSecret?: string;
    clientType: string;
    oauthClientId: string;
    oauthClientRowId: string;
    portalApp: PortalAppResponseWritable;
};
export type CreatePrincipalRequestWritable = {
    clientId?: string;
    email: string;
    generatePassword?: boolean;
    idpType?: string;
    inviteRedirectUri?: string;
    name?: string;
    password?: string;
    returnInviteLink?: boolean;
    /**
     * Principal scope (ANCHOR, PARTNER, CLIENT)
     */
    scope: string;
    sendInvitation?: boolean;
    synthetic?: boolean;
    [key: string]: unknown | string | boolean | undefined;
};
export type CreatePrincipalResponseWritable = {
    generatedPassword?: string;
    id: string;
    inviteLink?: string;
};
export type CreateProcessRequestWritable = {
    /**
     * Process documentation body
     */
    body?: string;
    /**
     * Process code in application:subdomain:name format
     */
    code: string;
    description?: string;
    /**
     * Diagram syntax (e.g. mermaid)
     */
    diagramType?: string;
    name: string;
    tags?: Array<string>;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type CreateRoleRequestWritable = {
    /**
     * Application code (e.g. platform, iam)
     */
    applicationCode: string;
    /**
     * Whether the role is managed at client scope
     */
    clientManaged: boolean;
    description?: string;
    /**
     * Human-readable role name
     */
    displayName: string;
    /**
     * Permission codes assigned to the role
     */
    permissions?: Array<string>;
    /**
     * Role name within the application
     */
    roleName: string;
    [key: string]: unknown | string | boolean | Array<string> | undefined;
};
export type CreateScheduledJobRequestWritable = {
    applicationId?: string;
    clientId?: string;
    code: string;
    /**
     * Passed to the receiver in the firing envelope but NOT enforced by the platform: the platform fires every tick on schedule regardless of earlier runs, and the receiving service is responsible for enforcing concurrency (false = it should skip or serialise an overlapping run).
     */
    concurrent: boolean;
    /**
     * 6-field, seconds-first cron expressions (sec min hour day-of-month month day-of-week); 5- and 7-field forms are rejected. A schedule faster than every 30 seconds is honoured.
     */
    crons: Array<string>;
    deliveryMaxAttempts?: number;
    description?: string;
    name: string;
    payload?: unknown;
    targetUrl?: string;
    /**
     * Passed to the receiver in the firing envelope and used as the HTTP timeout of the platform call (default 10s, bounded at 300s). Run-time limits beyond the call are the receiver's to enforce.
     */
    timeoutSeconds?: number;
    timezone?: string;
    tracksCompletion: boolean;
    [key: string]: unknown | string | boolean | Array<string> | number | undefined;
};
export type CreateServiceAccountRequestWritable = {
    allApplications?: boolean;
    applicationId?: string;
    clientIds?: Array<string>;
    code: string;
    description?: string;
    name: string;
    /**
     * Replaces the template's path before the credential name; must lie under the platform's publishing prefix.
     */
    publishBasePath?: string;
    /**
     * Also publish the minted credentials to the configured store (Parameter Store). Omitted takes the platform default; true is refused 400 CREDENTIAL_PUBLISHING_UNAVAILABLE when publishing is not configured.
     */
    publishCredentials?: boolean;
    /**
     * Descriptive tier: ANCHOR (no clientIds), CLIENT (one) or PARTNER (several). Tokens follow the client links, so a scope that disagrees with them is refused 400 SCOPE_REACH_MISMATCH; change both together, or omit it.
     */
    scope?: string;
    webhookCredentials?: WebhookCredentialsDto;
    [key: string]: unknown | boolean | string | Array<string> | WebhookCredentialsDto | undefined;
};
export type CreateServiceAccountResponseWritable = {
    oauth: ServiceAccountOAuthSecrets;
    principalId: string;
    serviceAccount: ServiceAccountResponseWritable;
    webhook: ServiceAccountWebhookSecrets;
};
export type CreateSubscriptionRequestWritable = {
    clientId?: string;
    /**
     * Subscribes to client-scoped event types. Omitted means false.
     */
    clientScoped?: boolean;
    code: string;
    connectionId?: string;
    customConfig?: Array<ConfigEntryDto>;
    dataOnly?: boolean;
    delaySeconds?: number;
    description?: string;
    dispatchPoolId?: string;
    /**
     * http(s) URL delivery target
     */
    endpoint: string;
    eventTypes?: Array<EventTypeBindingDto>;
    maxAgeSeconds?: number;
    maxRetries?: number;
    /**
     * Dispatch mode. Omitted means NEXT_ON_ERROR: a message group is delivered in sequence, one at a time, moving on past a failure. BLOCK_ON_ERROR stops the group at a failure instead; IMMEDIATE opts out of ordering entirely. Ordering applies only to messages that carry a message group.
     */
    mode?: string;
    name: string;
    /**
     * Dispatch priority: DEFAULT or HIGH_PRIORITY (matched ignoring case). Selects which of the client's two dispatch queues jobs raised from this subscription publish to. Omitted or blank leaves it unset, which publishes as DEFAULT.
     */
    queue?: string;
    /**
     * Orders this subscription's dispatch jobs within a message group, lower first. Omitted means 99. Not negative.
     */
    sequence?: number;
    serviceAccountId?: string;
    timeoutSeconds?: number;
    [key: string]: unknown | string | boolean | Array<ConfigEntryDto> | number | Array<EventTypeBindingDto> | undefined;
};
export type CreateUserRequestWritable = {
    clientId?: string;
    email: string;
    enforcePasswordComplexity?: boolean;
    generatePassword?: boolean;
    inviteRedirectUri?: string;
    name: string;
    password?: string;
    returnInviteLink?: boolean;
    scope?: 'ANCHOR' | 'PARTNER' | 'CLIENT';
    sendInvitation?: boolean;
    synthetic?: boolean;
    [key: string]: unknown | string | boolean | 'ANCHOR' | 'PARTNER' | 'CLIENT' | undefined;
};
export type CreatedResponseWritable = {
    id: string;
};
export type DeleteClientPhotosResponseWritable = {
    /**
     * How many photos were deleted; 0 when the client held none
     */
    removed: number;
};
export type DeliveryPlanWritable = {
    body: string;
    headers: {
        [key: string]: string;
    };
    request: RequestSummary;
};
export type DesiredWritable = {
    auth: TokenAuth;
    functions: Array<Function>;
    pool: string;
    revision: number;
    routes?: Array<Route>;
};
export type DeveloperUserListResponseWritable = {
    principals: Array<PrincipalResponseWritable>;
    total: number;
};
export type DisableFieldSharedWorkersResponseWritable = {
    appCode: string;
    applicationId: string;
    clientId: string;
    revokedSessions: number;
};
export type DispatchJobDescriptorListResponseWritable = {
    items: Array<DispatchJobDescriptorResponseWritable>;
    total: number;
};
export type DispatchJobDescriptorResponseWritable = {
    applicationCode: string;
    code: string;
    createdAt: string;
    description?: string;
    id: string;
    name: string;
    updatedAt: string;
};
export type DispatchJobFilterOptionsResponseWritable = {
    clientIds: Array<string>;
    codes: Array<string>;
    dispatchPoolIds: Array<string>;
    eventTypes: Array<string>;
    kinds: Array<string>;
    statuses: Array<string>;
    subscriptionIds: Array<string>;
    window: WindowResponse;
};
export type DispatchJobResponseWritable = {
    /**
     * Delivery attempts made, the final one included; deferrals (ack=false, 429) are not attempts
     */
    attemptCount: number;
    attempts?: Array<AttemptDto>;
    clientId?: string;
    code: string;
    completedAt?: string;
    correlationId?: string;
    createdAt: string;
    dataOnly: boolean;
    descriptor?: string;
    dispatchPoolId?: string;
    durationMillis?: number;
    eventId?: string;
    expiresAt?: string;
    externalId?: string;
    id: string;
    idempotencyKey?: string;
    kind: string;
    lastAttemptAt?: string;
    lastError?: string;
    maxRetries: number;
    messageGroup?: string;
    metadata?: Array<MetadataDto>;
    mode: string;
    payload?: string;
    payloadContentType: string;
    /**
     * True when the job's payload could not be read from the payload store for this response (the store failed, or the payload is missing); payload is then absent. Absent otherwise.
     */
    payloadUnavailable?: boolean;
    protocol: string;
    retryStrategy: string;
    scheduledFor?: string;
    schemaId?: string;
    sequence: number;
    serviceAccountId?: string;
    source?: string;
    status: string;
    subject?: string;
    subscriptionId?: string;
    targetUrl: string;
    timeoutSeconds: number;
    updatedAt: string;
};
export type DispatchPoolListResponseWritable = {
    pools: Array<DispatchPoolResponseWritable>;
    total: number;
};
export type DispatchPoolResponseWritable = {
    clientId?: string;
    clientIdentifier?: string;
    code: string;
    concurrency: number;
    createdAt: string;
    description?: string;
    id: string;
    name: string;
    rateLimit?: number;
    status: string;
    updatedAt: string;
};
export type DispatchRequestWritable = {
    dispatch: Dispatch;
    functionId: string;
    invocationId?: string;
    payload: string;
    requestCorrelationId?: string;
    version: number;
    [key: string]: unknown | Dispatch | string | number | undefined;
};
export type DispatchResponseWritable = {
    jobId: string;
};
export type DocListResponseWritable = {
    applications: Array<AppDocsGroup>;
    platform: Array<DocSummary>;
};
export type DocResponseWritable = {
    content: string;
    slug: string;
    title: string;
};
export type EditPayloadRequestWritable = {
    /**
     * The new payload text (UTF-8; at most the largest payload the deployment accepts: FC_PAYLOAD_MAX_BYTES while payloads are offloaded (a payload store with FC_PAYLOAD_TABLE_WRITES on), else FC_PAYLOAD_INLINE_MAX_BYTES (1 MiB by default), refused 400 PAYLOAD_TOO_LARGE; valid JSON when the content type is JSON)
     */
    payload: string;
    /**
     * New media type; omit to keep the job's
     */
    payloadContentType?: string;
    [key: string]: unknown | string | string | undefined;
};
export type EmitRequestWritable = {
    data: string;
    event: Event;
    functionId: string;
    version: number;
    [key: string]: unknown | string | Event | number;
};
export type EmitResponseWritable = {
    eventId: string;
};
export type EnableFieldSharedWorkersRequestWritable = {
    /**
     * Must be true: confirms acknowledgement that shared accounts remove individual accountability, must be recorded in the Decision Register, and are audited
     */
    acknowledged: boolean;
    /**
     * Required Decision Register reference documenting approval for this exception
     */
    decisionRef: string;
    /**
     * Optional notes or context for the audit trail
     */
    reason?: string;
    [key: string]: unknown | boolean | string | undefined;
};
export type EnableRequestWritable = {
    /**
     * Replaces the template's path before the credential name; must start and end with '/' and lie under the deployment's prefix. Omitted takes the template.
     */
    basePath?: string;
    [key: string]: unknown | string | undefined;
};
export type EnableTraceRequestWritable = {
    /**
     * Stay on until switched off, at most the context's indefiniteMaxDays (then it closes by itself); minutes is ignored. Needs platform:function:trace:indefinite; never for http (400 TRACE_INDEFINITE_NOT_ALLOWED)
     */
    indefinite?: boolean;
    /**
     * How long the window stays open, from 1 up to the context's maxMinutes. Required unless indefinite.
     */
    minutes?: number;
    /**
     * Capture one invocation in N (1 to 1000). Default 1: all.
     */
    sampleRate?: number;
    [key: string]: unknown | boolean | number | undefined;
};
export type EnsureFieldWorkerRequestWritable = {
    /**
     * Applications the worker may sign in to; granted additively
     */
    appCodes?: Array<string>;
    /**
     * New worker only; needs the impersonate permission
     */
    canImpersonate?: boolean;
    /**
     * A clt_ id or the client's identifier
     */
    clientId: string;
    email?: string;
    /**
     * Only without workerCode: the caller's key for this creation, unique within the client (at most 100 characters). Repeating the request with the same key answers the worker the first one made (200, created false) instead of making another. Without a key a creation without a code is not safe to repeat
     */
    idempotencyKey?: string;
    /**
     * New worker only: a shared (non-individual) device account; requires shared accounts enabled for every listed application
     */
    isShared?: boolean;
    /**
     * New worker only: a test identity
     */
    isTest?: boolean;
    name: string;
    /**
     * Optional contact number, stored as entered; new worker only
     */
    phone?: string;
    pin?: string;
    /**
     * The code the worker types to sign in, unique within the client and stored in upper case (at most 64 characters); an existing code only gains the applications. Omit it and the platform generates one: three letters then the client's policy's workerCodeDigits digits (e.g. KTM482), returned as workerCode
     */
    workerCode?: string;
    [key: string]: unknown | Array<string> | boolean | string | string | undefined;
};
export type ErrorModelWritable = {
    details?: {
        [key: string]: unknown;
    };
    error: string;
    message: string;
};
export type EventFilterOptionsResponseWritable = {
    applications: Array<EventFilterOption>;
    eventTypes: Array<EventFilterOption>;
    subdomains: Array<EventFilterOption>;
};
export type EventResponseWritable = {
    aggregate?: string;
    application?: string;
    causationId?: string;
    clientId?: string;
    contextData?: Array<ContextEntryDto>;
    correlationId?: string;
    createdAt: string;
    data?: unknown;
    /**
     * The data's length in bytes, whether it is held in the database or in the payload store. Absent when the event has no data.
     */
    dataSize?: number;
    /**
     * True when the data could not be read from the payload store for this response (the store failed, or the payload is missing); data is then absent. Absent otherwise.
     */
    dataUnavailable?: boolean;
    deduplicationId: string;
    id: string;
    messageGroup?: string;
    projectedAt?: string;
    source: string;
    specVersion: string;
    subdomain?: string;
    subject: string;
    time: string;
    type: string;
};
export type EventTypeListResponseWritable = {
    items: Array<EventTypeResponseWritable>;
};
export type EventTypeResponseWritable = {
    aggregate: string;
    application: string;
    clientId?: string;
    code: string;
    createdAt: string;
    createdBy?: string;
    description?: string;
    eventName: string;
    id: string;
    name: string;
    source: string;
    specVersions: Array<SpecVersionResponse>;
    status: string;
    storageMode: string;
    subdomain: string;
    updatedAt: string;
};
export type FieldBadgeIssuedResponseWritable = {
    badge: FieldBadgeResponseWritable;
    token: string;
};
export type FieldBadgeListResponseWritable = {
    badges: Array<FieldBadgeResponseWritable>;
};
export type FieldBadgeResponseWritable = {
    createdAt: string;
    createdBy?: string;
    id: string;
    label?: string;
    lastUsedAt?: string;
    revokedAt?: string;
    status: 'ACTIVE' | 'REVOKED';
    workerId: string;
};
export type FieldDeviceListResponseWritable = {
    devices: Array<FieldDeviceResponseWritable>;
    page: number;
    size: number;
    total: number;
};
export type FieldDeviceResponseWritable = {
    activeSessions: number;
    apps: Array<FieldAppRef>;
    assignedWorkerId?: string;
    attestationLevel: 'STRONGBOX' | 'TEE' | 'SOFTWARE' | 'NONE';
    clientId: string;
    enrolledAt: string;
    id: string;
    /**
     * RFC 7638 thumbprint of the device key
     */
    jkt: string;
    label?: string;
    lastSeenAt?: string;
    mode: 'PERSONAL' | 'SHARED';
    model?: string;
    platform?: string;
    status: 'ACTIVE' | 'SUSPENDED' | 'REVOKED';
    unlockKey: FieldUnlockKeyResponseWritable;
};
export type FieldEnrolmentCodeResponseWritable = {
    code: string;
    expiresAt: string;
    qrPayload: string;
};
export type FieldPolicyApplicationResponseWritable = {
    appCode: string;
    applicationId: string;
    clientId: string;
    effective: FieldPolicyResponseWritable;
    members: FieldPolicyMembers;
    /**
     * When the override last changed; absent when the application has none
     */
    updatedAt?: string;
    updatedBy?: string;
};
export type FieldPolicyOverrideListResponseWritable = {
    applications: Array<FieldPolicyOverrideSummary>;
};
export type FieldPolicyResponseWritable = {
    badgeOnlyLogin: boolean;
    clientId: string;
    hardLockThreshold: number;
    impersonationMaxSecs: number;
    isDefault: boolean;
    lockedMembers: Array<'unlockKeysEnabled' | 'requireEnrolledDevice' | 'badgeOnlyLogin' | 'sharedIdleSecs' | 'personalIdleSecs' | 'shiftMaxSecs' | 'unenrolledIdleSecs' | 'photosEnabled'>;
    personalIdleSecs: number;
    photosEnabled: boolean;
    pinMinLength: number;
    pinReauthDays: number;
    requireAttestation: boolean;
    requireEnrolledDevice: boolean;
    sharedIdleSecs: number;
    shiftMaxSecs: number;
    softLockSecs: number;
    softLockThreshold: number;
    unenrolledIdleSecs: number;
    unlockKeyAttestation: 'NONE' | 'REQUIRED';
    unlockKeysEnabled: boolean;
    updatedAt?: string;
    workerCodeDigits: number;
    workerMaySetOwnPhoto: boolean;
};
export type FieldSharedWorkerAppResponseWritable = {
    appCode: string;
    appName: string;
    applicationId: string;
    clientId: string;
    decisionRef: string;
    enabledAt: string;
    enabledBy: string;
    reason?: string;
};
export type FieldSharedWorkerAppsResponseWritable = {
    applications: Array<FieldSharedWorkerAppResponseWritable>;
};
export type FieldSignInCodeResponseWritable = {
    appCode: string;
    code: string;
    expiresAt: string;
    workerId: string;
};
export type FieldTokenIntrospectRequestWritable = {
    token: string;
    [key: string]: unknown | string;
};
export type FieldTokenIntrospectResponseWritable = {
    act?: FieldTokenActor;
    active: boolean;
    amr?: Array<string>;
    appCode?: string;
    authTime?: string;
    clientId?: string;
    deviceId?: string;
    exp?: string;
    linkedPrincipalId?: string;
    shared?: boolean;
    sub?: string;
    test?: boolean;
    workerCode?: string;
};
export type FieldUnlockKeyListResponseWritable = {
    unlockKeys: Array<FieldUnlockKeyResponseWritable>;
};
export type FieldUnlockKeyResponseWritable = {
    attestation: FieldUnlockKeyAttestation;
    createdAt: string;
    deviceId: string;
    id: string;
    lastUsedAt?: string;
    /**
     * Sessions this key signed in that are still live; revoking the key (also a revoked one) ends them
     */
    liveSessions: number;
    pinRequiredBy?: string;
    /**
     * The last time the worker proved their PIN on the device
     */
    pinVerifiedAt: string;
    revokedAt?: string;
    revokedBy?: string;
    revokedReason?: 'REPLACED' | 'PIN_CHANGED' | 'PIN_RESET' | 'WORKER_SUSPENDED' | 'WORKER_LOCKED' | 'DEVICE_REVOKED' | 'POLICY_DISABLED' | 'POLICY_CHANGED' | 'ADMIN' | 'DEVICE' | 'ATTESTATION_REVOKED';
    status: 'ACTIVE' | 'REVOKED';
    workerId: string;
};
export type FieldWorkerListResponseWritable = {
    page: number;
    size: number;
    total: number;
    workers: Array<FieldWorkerResponseWritable>;
};
export type FieldWorkerResponseWritable = {
    apps: Array<FieldWorkerAppRef>;
    badge: FieldWorkerBadgeRef;
    canImpersonate: boolean;
    clientId: string;
    created?: boolean;
    createdAt: string;
    email?: string;
    failedSinceSuccess: number;
    hardLocked: boolean;
    hasPin: boolean;
    id: string;
    isShared: boolean;
    isTest: boolean;
    lastLoginAt?: string;
    linkedPrincipal: FieldLinkedPrincipalRef;
    locked: boolean;
    lockedUntil?: string;
    name: string;
    phone?: string;
    photo: FieldWorkerPhoto;
    pinChangeRequired: boolean;
    status: 'ACTIVE' | 'DISABLED';
    updatedAt: string;
    workerCode: string;
};
export type FieldWorkerSignInListResponseWritable = {
    page: number;
    signIns: Array<FieldWorkerSignInResponse>;
    size: number;
    total: number;
};
export type FileStoredResponseWritable = {
    /**
     * false when the application had already stored this file
     */
    created: boolean;
    sha256: string;
    sizeBytes: number;
};
export type FireNowRequestWritable = {
    correlationId?: string;
    [key: string]: unknown | string | undefined;
};
export type FireNowResponseWritable = {
    id: string;
    instanceId: string;
    scheduledJobId: string;
};
export type FlagDetailResponseWritable = {
    allowedValues: Array<string>;
    applicationCode: string;
    applicationId: string;
    clientOverrides: Array<ClientOverrideResponseWritable>;
    codeDefault: unknown;
    createdAt: string;
    defaultOverride: unknown;
    description: string;
    exposeToClient: boolean;
    governance: string;
    id: string;
    inCode: boolean;
    key: string;
    killed: boolean;
    lifecycle: string;
    pastReview: boolean;
    reviewAfter?: string;
    rules: Array<RuleDto>;
    salt: string;
    updatedAt: string;
    valueType: string;
    version: number;
};
export type FlagListResponseWritable = {
    items: Array<FlagSummaryResponse>;
};
export type FunctionResponseWritable = {
    address: string;
    applicationCode: string;
    applicationId: string;
    clientId?: string;
    createdAt: string;
    createdBy?: string;
    description?: string;
    id: string;
    limits: LimitsDto;
    name: string;
    pool?: string;
    serviceAccountCode?: string;
    serviceAccountId?: string;
    updatedAt: string;
    warm: boolean;
};
export type FunctionTokenRequestWritable = {
    functionId: string;
    version: number;
    [key: string]: unknown | string | number;
};
export type FunctionTokenResponseWritable = {
    accessToken: string;
    expiresIn: number;
    tokenType: string;
};
export type GrantAccessRequestWritable = {
    canWrite: boolean;
    roleCode: string;
    [key: string]: unknown | boolean | string;
};
export type GrantClientAccessRequestWritable = {
    clientId: string;
    [key: string]: unknown | string;
};
export type GrantFieldWorkerAppRequestWritable = {
    appCode: string;
    [key: string]: unknown | string;
};
export type GrantPermissionRequestWritable = {
    permission: string;
    [key: string]: unknown | string;
};
export type HeartbeatWritable = {
    budget: BudgetReport;
    capabilities?: RunnerCapabilities;
    pool: string;
    revision: number;
    runnerId: string;
    startedAt: string;
    versions: Array<VersionReport>;
    [key: string]: unknown | BudgetReport | RunnerCapabilities | string | number | Array<VersionReport> | undefined;
};
export type IdResponseWritable = {
    id: string;
};
export type IdentityProviderListResponseWritable = {
    identityProviders: Array<IdentityProviderResponseWritable>;
    total: number;
};
export type IdentityProviderResponseWritable = {
    /**
     * Domains currently routed to this provider (derived from email-domain mappings)
     */
    allowedEmailDomains: Array<string>;
    allowedRoleIds: Array<string>;
    code: string;
    createdAt: string;
    hasClientSecret: boolean;
    id: string;
    name: string;
    oidcClientAuthMethod: 'CLIENT_SECRET' | 'CERTIFICATE' | 'FEDERATED';
    oidcClientId?: string;
    oidcIssuerPattern?: string;
    oidcIssuerUrl?: string;
    oidcMultiTenant: boolean;
    syncRolesFromIdp: boolean;
    type: string;
    updatedAt: string;
};
export type IdpRoleMappingListResponseWritable = {
    items: Array<IdpRoleMappingResponse>;
};
export type IngestionConfigDeletedResponseWritable = {
    /**
     * The codes of every ingestion that names the entry; each is now MISSING and does not run until the entry is set again
     */
    ingestions: Array<string>;
    key: string;
};
export type IngestionConfigResponseWritable = {
    /**
     * The entry's key; absent while the settings are inline
     */
    key?: string;
    /**
     * Why the entry is INVALID
     */
    problems?: Array<FieldError>;
    /**
     * A value is checked against the kind's schema when written: always for a built-in kind, for an extension's only while a live runtime reports its settings
     */
    schemaChecked: boolean;
    /**
     * The secret settings of the entry, for a caller who can update ingestions: the path of each setting, the name of its secret and whether the secret has a value. Never a value. Write a value with secretFields (by field) or secrets (by name)
     */
    secrets?: Array<IngestionConfigSecret>;
    status: 'INLINE' | 'SET' | 'MISSING' | 'INVALID';
    updatedAt?: string;
    /**
     * The entry: the kind's settings as an inline source holds them (an extension kind's settings are the object itself), and optionally targetUrl. Absent when there is no entry, when it is not an object, and when valueHidden
     */
    value?: {
        [key: string]: unknown;
    };
    /**
     * The entry exists but its value is withheld: it is shown only to a caller who can update ingestions (ingestion:update). The status and problems are shown regardless
     */
    valueHidden?: boolean;
};
export type IngestionConfigWrittenWritable = {
    /**
     * The codes of every ingestion of the application and client that names the entry, which the value was checked against
     */
    ingestions: Array<string>;
    /**
     * The entry's key; absent while the settings are inline
     */
    key?: string;
    /**
     * Why the entry is INVALID
     */
    problems?: Array<FieldError>;
    /**
     * A value is checked against the kind's schema when written: always for a built-in kind, for an extension's only while a live runtime reports its settings
     */
    schemaChecked: boolean;
    /**
     * The secret settings of the entry, for a caller who can update ingestions: the path of each setting, the name of its secret and whether the secret has a value. Never a value. Write a value with secretFields (by field) or secrets (by name)
     */
    secrets?: Array<IngestionConfigSecret>;
    status: 'INLINE' | 'SET' | 'MISSING' | 'INVALID';
    updatedAt?: string;
    /**
     * The entry: the kind's settings as an inline source holds them (an extension kind's settings are the object itself), and optionally targetUrl. Absent when there is no entry, when it is not an object, and when valueHidden
     */
    value?: {
        [key: string]: unknown;
    };
    /**
     * The entry exists but its value is withheld: it is shown only to a caller who can update ingestions (ingestion:update). The status and problems are shown regardless
     */
    valueHidden?: boolean;
    /**
     * SCHEMA_UNCHECKED when no live runtime reports the kind's settings, so the value was not checked against them
     */
    warnings?: Array<string>;
};
export type IngestionEnableTraceRequestWritable = {
    /**
     * A runtime starts a capture at most this often, 1 to 60 seconds (default 5). 400 TRACE_SAMPLE_INVALID otherwise.
     */
    sampleEverySecs?: number;
    /**
     * How long each runtime captures: 60, 300 or 900 (default 60). 400 TRACE_WINDOW_INVALID otherwise.
     */
    windowSecs?: number;
    [key: string]: unknown | number | undefined;
};
export type IngestionFailureListResponseWritable = {
    failures: Array<IngestionFailureResponseWritable>;
    hasMore: boolean;
    /**
     * Pass as after to read the next page; absent on the last
     */
    nextCursor?: string;
};
export type IngestionFailureResponseWritable = {
    afterRecords: number;
    /**
     * payload: a record or payload the runtime could not take. rejected: a notice, the platform refused the runtime's jobs permanently
     */
    category: 'payload' | 'rejected';
    createdAt: string;
    dismissedAt?: string;
    /**
     * The principal who dismissed it
     */
    dismissedBy?: string;
    /**
     * The start of the payload, only for an ingestion that keeps failed payloads
     */
    excerpt?: string;
    id: string;
    kind: string;
    message: string;
    occurredAt: string;
    runtimeId?: string;
    version?: number;
};
export type IngestionHistoryResponseWritable = {
    entries: Array<IngestionHistoryEntry>;
    hasMore: boolean;
};
export type IngestionListResponseWritable = {
    hasMore: boolean;
    ingestions: Array<IngestionResponseWritable>;
    /**
     * Pass as after to read the next page; absent on the last
     */
    nextCursor?: string;
};
export type IngestionResponseWritable = {
    applicationCode: string;
    applicationId: string;
    clientId: string;
    clientIdentifier: string;
    code: string;
    /**
     * Where the settings stand: INLINE (in the definition), or the config entry the source names: SET, MISSING (the ingestion does not run until it is set) or INVALID
     */
    config: IngestionConfigStatus;
    createdAt: string;
    id: string;
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    /**
     * The newest undismissed notice's message
     */
    latestNotice?: string;
    latestNoticeAt?: string;
    latestVersion: number;
    /**
     * Id of the set that owns the ingestion; it is read-only until the set is released
     */
    managedBy?: string;
    name: string;
    /**
     * Undismissed notices: rejected failures (GET .../failures?category=rejected&undismissed=true)
     */
    notices: number;
    /**
     * Set while a running ingestion runs nowhere: 'no runtime carries this kind', or, for a polled source, 'not running: no runtime has held it since <RFC 3339 time>' once no runtime has held its lease for a lease and two minutes
     */
    runtimeNotice?: string;
    /**
     * What this create or update did: saved and made live, made an existing version live, saved as a draft awaiting promote, matched an existing draft, or changed nothing
     */
    save?: IngestionSaveOutcome;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    status: 'ACTIVE' | 'PAUSED';
    target: Target;
    updatedAt: string;
    version: number;
    /**
     * What the definition says that will not run as meant, such as an sftp source that neither names the server's host key nor accepts any
     */
    warnings?: Array<string>;
};
export type IngestionSecretListResponseWritable = {
    /**
     * The source's settings are in a config entry and the secret names it binds are withheld: they are shown only to a caller who can update ingestions (ingestion:update)
     */
    namesHidden?: boolean;
    secrets: Array<IngestionSecretResponse>;
};
export type IngestionSetApplyListResponseWritable = {
    applies: Array<IngestionSetApplyResponse>;
};
export type IngestionSetArchiveResponseWritable = {
    appliedAt: string;
    appliedBy: string;
    applyId: string;
    files: Array<SetFile>;
    goingBackTo?: string;
    items: Array<IngestionSetItem>;
    set: string;
};
export type IngestionSetListResponseWritable = {
    sets: Array<IngestionSetResponse>;
};
export type IngestionSetPlanResponseWritable = {
    /**
     * The recorded apply; absent for a dry run and for an apply that changed nothing
     */
    applyId?: string;
    /**
     * Each item of the set, then each ingestion removed from it
     */
    changes: Array<SetChange>;
    dryRun: boolean;
    name: string;
};
export type IngestionSetReleaseResponseWritable = {
    name: string;
    released: number;
};
export type IngestionSourceKindListResponseWritable = {
    kinds: Array<IngestionSourceKindResponse>;
};
export type IngestionTestResponseWritable = {
    completedAt?: string;
    createdAt: string;
    /**
     * The start of the answer, only for an ingestion that keeps failed payloads
     */
    excerpt?: string;
    expiresAt: string;
    id: string;
    ingestionId?: string;
    kind: string;
    /**
     * Set while no live runtime carries the kind: the test waits, nothing has failed
     */
    notice?: string;
    outcome?: 'RESULTS' | 'NO_RESULTS' | 'REFUSED' | 'FAILED' | 'NOT_SUPPORTED';
    /**
     * How many records the split makes of the answer, when it answered
     */
    records?: number;
    runtimeId?: string;
    /**
     * PENDING until a runtime takes it, RUNNING while it tries, DONE with its result, EXPIRED when none answered in time
     */
    status: 'PENDING' | 'RUNNING' | 'DONE' | 'EXPIRED';
    /**
     * What the runtime did, step by step, for a person
     */
    steps?: Array<string>;
};
export type IngestionTraceAckWritable = {
    accepted: number;
    dropped: number;
};
export type IngestionTraceBatchWritable = {
    records: Array<IngestionTraceRecord>;
    runtimeId: string;
    [key: string]: unknown | Array<IngestionTraceRecord> | string;
};
export type IngestionTraceLogResponseWritable = {
    /**
     * Pass as cursor to fetch the next (older) page; null on the last page
     */
    nextCursor: string | null;
    records: Array<IngestionTraceRecordResponse>;
};
export type IngestionTraceStateResponseWritable = {
    enabledAt: string | null;
    enabledBy: string | null;
    /**
     * No runtime captures past this; switching off sets it to the switch-off time
     */
    hardStop: string | null;
    /**
     * The window is open now (hardStop is in the future)
     */
    live: boolean;
    /**
     * The longest window that may be switched on
     */
    maxWindowSecs: number;
    /**
     * A runtime starts a capture of this ingestion at most this often
     */
    sampleEverySecs: number | null;
    /**
     * A new id every time tracing is switched on
     */
    windowId: string | null;
    /**
     * How long each runtime captures, counted from when it first sees the window
     */
    windowSecs: number | null;
};
export type IngestionVersionListResponseWritable = {
    versions: Array<IngestionVersionResponseWritable>;
};
export type IngestionVersionResponseWritable = {
    /**
     * Id of the set apply that produced the version
     */
    appliedFrom?: string;
    createdAt: string;
    createdBy?: string;
    /**
     * sha256 (hex) of the definition's canonical form; a save whose definition has the digest of a saved version reuses that version
     */
    digest?: string;
    /**
     * A version saved after the live one (or while none is live) that is not live: it waits for someone who holds promote to make it live
     */
    draft: boolean;
    id: string;
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    live: boolean;
    name: string;
    note?: string;
    /**
     * What this save did (the answer of POST .../versions only)
     */
    save?: IngestionSaveOutcome;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    target: Target;
    version: number;
    /**
     * What the saved definition says that will not run as meant, such as CONFIG_MISSING for a config entry that is not set (the answer of POST .../versions only)
     */
    warnings?: Array<string>;
};
export type InstallLinkWithTokenResponseWritable = {
    link: AppInstallLinkResponse;
    /**
     * The token in the address. Shown once.
     */
    token: string;
    /**
     * The address to send: anyone holding it can download the channel's binaries. Shown once.
     */
    url: string;
};
export type InviteApplicationUserRequestWritable = {
    clientId: string;
    email: string;
    inviteRedirectUri?: string;
    name: string;
    returnInviteLink?: boolean;
    roles: Array<string>;
    sendInvitation?: boolean;
    [key: string]: unknown | string | boolean | Array<string> | undefined;
};
export type InviteApplicationUserResponseWritable = {
    id: string;
    invitationSent: boolean;
    inviteLink?: string;
};
export type IssueFieldBadgeRequestWritable = {
    /**
     * A note for the printed badge (at most 255 characters)
     */
    label?: string;
    [key: string]: unknown | string | undefined;
};
export type LinkFieldWorkerRequestWritable = {
    /**
     * The platform user (a USER, active, able to access the worker's client)
     */
    principalId: string;
    [key: string]: unknown | string;
};
export type ListOutputBodyWritable = {
    requests: Array<RequestDto>;
};
export type ListResourcesOutputBodyWritable = {
    resources: Array<OAuthResourceResponse>;
};
export type LoginAttemptListResponseWritable = {
    hasMore: boolean;
    items: Array<LoginAttemptResponse>;
    nextCursor?: string;
};
export type MailBatchRequestWritable = {
    items: Array<MailItem>;
    [key: string]: unknown | Array<MailItem>;
};
export type MailBatchResponseWritable = {
    results: Array<MailResult>;
};
export type MailDeliveriesResponseWritable = {
    deliveries: Array<MailDeliveryResponse>;
};
export type MailDomainResponseWritable = {
    checkedAt?: string;
    /**
     * Absent: a domain of the platform's own
     */
    clientId?: string;
    domain: string;
    id: string;
    ownershipFound: boolean;
    /**
     * Each provider's status for the domain
     */
    providers: {
        [key: string]: string;
    };
    /**
     * The DNS records to publish
     */
    records: Array<DnsRecord>;
    status: 'PENDING' | 'VERIFIED';
    verifiedAt?: string;
};
export type MailDomainsResponseWritable = {
    domains: Array<MailDomainResponseWritable>;
};
export type MailLimitsResponseWritable = {
    limits: Array<MailLimitResponse>;
};
export type MailPausesResponseWritable = {
    pauses: Array<MailPauseResponse>;
};
export type MailSendersResponseWritable = {
    senders: Array<MailSenderResponse>;
};
export type MailSettingsWritable = {
    /**
     * Default 500
     */
    ingestBurst: number | null;
    /**
     * Answer 429 to the application's MAIL batches (its outbox keeps the rows)
     */
    ingestPaused: boolean;
    /**
     * Messages a second, per process (default 50)
     */
    ingestRate: number | null;
    /**
     * Deliveries to one address a day (default 100)
     */
    recipientPerDay: number | null;
    /**
     * Deliveries to one address an hour (default 20)
     */
    recipientPerHour: number | null;
    [key: string]: unknown | number | null | boolean | number | null | number | null | number | null;
};
export type MailSuppressionsResponseWritable = {
    suppressions: Array<MailSuppressionResponse>;
};
export type MailTypeSettingsRequestWritable = {
    /**
     * Skips the per-recipient cap and the limits (and nothing else)
     */
    essential: boolean;
    /**
     * 0 to 86400; null returns to the declared window; 0 turns repeat protection off
     */
    repeatWindowSeconds: number | null;
    [key: string]: unknown | boolean | number | null;
};
export type MailTypesResponseWritable = {
    types: Array<MailTypeResponse>;
};
export type MappingListResponseWritable = {
    mappings: Array<MappingResponseWritable>;
    total: number;
};
export type MappingResponseWritable = {
    additionalClientIds: Array<string>;
    allowed2faMethods: Array<string>;
    autoCreateUsers: boolean;
    createdAt: string;
    emailDomain: string;
    forceIdpLogin: boolean;
    grantedClientIds: Array<string>;
    id: string;
    identityProviderId: string;
    identityProviderName?: string;
    matchRequestedEmail: boolean;
    primaryClientId?: string;
    rememberDeviceDays: number;
    rememberDeviceEnabled: boolean;
    require2fa: boolean;
    requiredOidcTenantId?: string;
    scopeType: string;
    updatedAt: string;
};
export type MatchEmailsRequestWritable = {
    /**
     * Addresses (each entry is parsed like text)
     */
    emails?: Array<string>;
    /**
     * Pasted address list: commas, semicolons, whitespace or 'Name <addr>' entries
     */
    text?: string;
    [key: string]: unknown | Array<string> | string | undefined;
};
export type MatchEmailsResponseWritable = {
    invalid: Array<string>;
    matches: Array<PrincipalResponseWritable>;
    unmatched: Array<string>;
};
export type MetersResponseWritable = {
    meters: Array<MeterResponse>;
};
export type MissingFilesRequestWritable = {
    /**
     * Lower-case hex SHA-256 of each file (at most 5000)
     */
    sha256: Array<string>;
    [key: string]: unknown | Array<string>;
};
export type MissingFilesResponseWritable = {
    /**
     * The SHA-256 of every file the application has not stored
     */
    missing: Array<string>;
};
export type MoveProviderRequestWritable = {
    /**
     * Target identity provider id
     */
    identityProviderId: string;
    [key: string]: unknown | string;
};
export type MoveProviderResponseWritable = {
    emailDomain: string;
    fromIdentityProviderId: string;
    mappingId: string;
    toIdentityProviderId: string;
    /**
     * OIDC-provisioned users converted back to internal auth (0 when moving to an OIDC provider)
     */
    usersReset: number;
};
export type OAuthClientListResponseWritable = {
    clients: Array<OAuthClientResponseWritable>;
};
export type OAuthClientResponseWritable = {
    /**
     * Algorithm that signs access tokens issued to this client; absent = the platform default.
     */
    accessTokenSignedResponseAlg?: 'RS256' | 'ML-DSA-65';
    active: boolean;
    allowedOrigins: Array<string>;
    apiAccess: boolean;
    applicationIds: Array<string>;
    applications: Array<OAuthClientApplicationRef>;
    clientId: string;
    clientName: string;
    clientType: string;
    createdAt: string;
    defaultScopes: Array<string>;
    grantTypes: Array<string>;
    id: string;
    /**
     * Algorithm that signs ID tokens issued to this client (OIDC id_token_signed_response_alg).
     */
    idTokenSignedResponseAlg: 'RS256' | 'EdDSA' | 'ML-DSA-65';
    pkceRequired: boolean;
    portalAppId?: string;
    portalClientId?: string;
    postLogoutRedirectUris: Array<string>;
    previousSecretExpiresAt?: string;
    previousSecretLastUsedAt?: string;
    redirectUris: Array<string>;
    serviceAccountPrincipalId?: string;
    updatedAt: string;
};
export type OffboardingListResponseWritable = {
    items: Array<OffboardingResponseWritable>;
};
export type OffboardingResponseWritable = {
    announcedAt: string;
    /**
     * The operator who announced it
     */
    announcedBy?: string;
    /**
     * The application's code; absent when the application no longer exists
     */
    applicationCode?: string;
    applicationId: string;
    cancelledAt?: string;
    cancelledBy?: string;
    claimedAt?: string;
    clientId: string;
    /**
     * When the platform removed the entitlement and the application's values for the client
     */
    entitlementRemovedAt?: string;
    /**
     * The offboarding's id (cof_...)
     */
    id: string;
    keyDestroyedAt?: string;
    noCopyAfter?: string;
    /**
     * By when the application must have destroyed the client's data and key
     */
    offboardDate: string;
    purgeStartedAt?: string;
    purgedAt?: string;
    reportedAt?: string;
    status: 'OPEN' | 'CLAIMED' | 'CANCELLED' | 'REPORTED';
};
export type OffsetPageAppBinaryResponseWritable = {
    data: Array<AppBinaryResponseWritable>;
    page: number;
    size: number;
    total: number;
    total_pages: number;
};
export type OffsetPageAppUpdateResponseWritable = {
    data: Array<AppUpdateResponseWritable>;
    page: number;
    size: number;
    total: number;
    total_pages: number;
};
export type OffsetPageFunctionResponseWritable = {
    data: Array<FunctionResponseWritable>;
    page: number;
    size: number;
    total: number;
    total_pages: number;
};
export type OffsetPageScheduledJobInstanceResponseWritable = {
    data: Array<ScheduledJobInstanceResponseWritable>;
    page: number;
    size: number;
    total: number;
    total_pages: number;
};
export type OffsetPageScheduledJobResponseWritable = {
    data: Array<ScheduledJobResponseWritable>;
    page: number;
    size: number;
    total: number;
    total_pages: number;
};
export type PatchFieldPolicyOverrideRequestWritable = {
    /**
     * Members that follow the client again
     */
    clear?: Array<'unlockKeysEnabled' | 'requireEnrolledDevice' | 'badgeOnlyLogin' | 'sharedIdleSecs' | 'personalIdleSecs' | 'shiftMaxSecs' | 'unenrolledIdleSecs' | 'photosEnabled'>;
    set?: FieldPolicyOverrideValues;
    [key: string]: unknown | Array<'unlockKeysEnabled' | 'requireEnrolledDevice' | 'badgeOnlyLogin' | 'sharedIdleSecs' | 'personalIdleSecs' | 'shiftMaxSecs' | 'unenrolledIdleSecs' | 'photosEnabled'> | FieldPolicyOverrideValues | undefined;
};
export type PauseMailRequestWritable = {
    /**
     * The application (or give typeCode)
     */
    applicationCode?: string;
    /**
     * Only this client (its id or identifier)
     */
    clientId?: string;
    /**
     * Pause only this type (the application receives platform:mail:type:paused)
     */
    typeCode?: string;
    [key: string]: unknown | string | undefined;
};
export type PermissionListResponseWritable = {
    permissions: Array<PermissionResponseWritable>;
    total: number;
};
export type PermissionResponseWritable = {
    category?: string;
    description?: string;
    name: string;
    permission: string;
};
export type PollRequestWritable = {
    /**
     * The built-in source kinds the runtime carries (http, sftp, s3, sqs, rabbitmq, database-poll, api-poll); absent is all of them. Only ingestions of a kind the runtime carries are listed to it, and a polled kind's fair share counts only the runtimes that carry it.
     */
    builtinKinds?: Array<string>;
    /**
     * The contract version the runtime speaks; the platform serves the current one and the one before it
     */
    contractVersion: number;
    /**
     * The runtime process, new on every start (a random UUID). While another instance that polled as this runtimeId is live (polled within one lease and has not said goodbye since), the poll is refused with 409 RUNTIME_ID_IN_USE and changes nothing. Absent: no check.
     */
    instanceId?: string;
    /**
     * The kinds the runtime's extensions add (and camel-route)
     */
    kinds?: Array<RuntimeKind>;
    /**
     * The asking runtime; unique among running runtimes. The first poll registers the id to the calling service account; a call naming it from another account is refused with 403 RUNTIME_ID_NOT_OWNED on every runtime route.
     */
    runtimeId: string;
    /**
     * Where the runtime can be reached; informational, the platform never calls it
     */
    url?: string;
    [key: string]: unknown | Array<string> | number | string | Array<RuntimeKind> | string | string | undefined;
};
export type PollResponseWritable = {
    /**
     * When the platform read them
     */
    asOf: string;
    /**
     * Live versions only: every shared ingestion of a kind the runtime carries, and the polled ones whose lease it holds
     */
    ingestions: Array<RuntimeIngestion>;
    leaseFor: string;
    /**
     * Pending test requests for kinds the runtime carries
     */
    tests: Array<RuntimeTest>;
    /**
     * The open trace windows (hardStop in the future) of the ingestions listed above, for this runtime; absent when none. A windowId seen for the first time starts the runtime's own window of windowSecs, ending no later than hardStop; the same windowId again changes nothing; a different one replaces the window; an ingestion no longer listed has none.
     */
    traces?: Array<RuntimeTrace>;
};
export type PortalAppListResponseWritable = {
    portalApps: Array<PortalAppResponseWritable>;
    unassignedUsers?: number;
};
export type PortalAppResponseWritable = {
    active: boolean;
    clientId: string;
    code: string;
    createdAt: string;
    description?: string;
    id: string;
    name: string;
    oauthClients: Array<LinkedOAuthClient>;
    updatedAt: string;
    userCount: number;
};
export type PortalUserAppGrantBodyWritable = {
    clientId: string;
    portalAppCode: string;
    [key: string]: unknown | string;
};
export type PortalUserClientBodyWritable = {
    clientId: string;
    [key: string]: unknown | string;
};
export type PortalUserListResponseWritable = {
    page: number;
    portalUsers: Array<PortalUserListItem>;
    size: number;
    total: number;
};
export type PortalUserRequestWritable = {
    clientId: string;
    email: string;
    name?: string;
    portalAppCode?: string;
    redirectUri?: string;
    returnInviteLink?: boolean;
    [key: string]: unknown | string | boolean | undefined;
};
export type PortalUserResponseWritable = {
    created: boolean;
    hasPassword: boolean;
    identityId: string;
    inviteUrl?: string;
    invited: boolean;
    portalAppCode?: string;
    ssoManaged?: boolean;
    state: 'INVITED' | 'INVITE_EXPIRED' | 'ACTIVE' | 'SUSPENDED';
};
export type PrincipalAvailableApplicationsResponseWritable = {
    applications: Array<PrincipalAvailableApplication>;
};
export type PrincipalListResponseWritable = {
    principals: Array<PrincipalResponseWritable>;
    total: number;
};
export type PrincipalResponseWritable = {
    active: boolean;
    clientId?: string;
    createdAt: string;
    developerCredentialUpdatedAt?: string;
    email?: string;
    generatedPassword?: string;
    grantedClientIds: Array<string>;
    hasDeveloperCredential: boolean;
    id: string;
    idpType?: string;
    inviteLink?: string;
    isAnchorUser: boolean;
    name: string;
    passwordChangeRequired?: boolean;
    roles: Array<string>;
    scope: string;
    serviceAccountId?: string;
    sharedAccount: boolean;
    synthetic: boolean;
    twoFactorMethods?: Array<string>;
    type: string;
    updatedAt: string;
};
export type PrincipalRoleListResponseWritable = {
    roles: Array<PrincipalRoleAssignmentDto>;
};
export type PrincipalVersionResponseWritable = {
    updatedAt: string;
};
export type ProcessListResponseWritable = {
    items: Array<ProcessResponseWritable>;
};
export type ProcessResponseWritable = {
    application: string;
    body: string;
    code: string;
    createdAt: string;
    createdBy?: string;
    description?: string;
    diagramType: string;
    id: string;
    name: string;
    processName: string;
    source: string;
    status: string;
    subdomain: string;
    tags: Array<string>;
    updatedAt: string;
};
export type ProvisionLoginClientRequestWritable = {
    allowedOrigins?: Array<string>;
    /**
     * PUBLIC (default) or CONFIDENTIAL
     */
    clientType?: string;
    redirectUris: Array<string>;
    [key: string]: unknown | Array<string> | string | Array<string> | undefined;
};
export type ProvisionServiceAccountRequestWritable = {
    /**
     * Replaces the template's path before the credential name; must lie under the platform's publishing prefix.
     */
    publishBasePath?: string;
    /**
     * Also publish the provisioned credentials to the configured store (Parameter Store). Omitted takes the platform default; true is refused 400 CREDENTIAL_PUBLISHING_UNAVAILABLE when publishing is not configured.
     */
    publishCredentials?: boolean;
    [key: string]: unknown | string | boolean | undefined;
};
export type PruneVersionsRequestWritable = {
    /**
     * Report what would be pruned and change nothing
     */
    dryRun?: boolean;
    /**
     * Untagged versions to keep (>= 1); omitted uses the platform setting FC_FUNCTIONS_KEEP_VERSIONS (default 20)
     */
    keep?: number;
    [key: string]: unknown | boolean | number | undefined;
};
export type PruneVersionsResponseWritable = {
    /**
     * Stored artifacts removed because no remaining version references them
     */
    artifactsDeleted: number;
    dryRun: boolean;
    keep: number;
    /**
     * Versions deleted (would be deleted, on a dry run), oldest first
     */
    pruned: Array<PrunedVersionResponse>;
    /**
     * Untagged versions before pruning
     */
    untagged: number;
};
export type PublicAllowedResponseWritable = {
    origins: Array<string>;
};
export type PublicationResponseWritable = {
    /**
     * Whether this platform is configured to publish credentials at all
     */
    available: boolean;
    basePath?: string;
    enabled: boolean;
    enabledAt?: string;
    enabledBy?: string;
    items: Array<ItemResponse>;
    /**
     * OAuth clients only: set when the client belongs to a service account, whose publication carries its credentials
     */
    linkedServiceAccountId?: string;
    store?: string;
};
export type PublishBinaryRequestWritable = {
    /**
     * The phone app (lower-case letters, digits, hyphens; at most 40)
     */
    appKey: string;
    applicationCode: string;
    /**
     * The channel; when the binary names its expo-channel-name it must be this
     */
    channel: string;
    message?: string;
    /**
     * Only android: an iOS app cannot be installed from a link
     */
    platform: 'android';
    /**
     * Lower-case hex SHA-256 of the uploaded file
     */
    sha256: string;
    sourceCommit?: string;
    /**
     * release (the build real users get: not debuggable, not signed with a debug keystore), debug, or another name
     */
    variant: string;
    [key: string]: unknown | string | 'android' | undefined;
};
export type PublishBinaryResponseWritable = {
    binary: AppBinaryResponseWritable;
    /**
     * false when this file was already published to this channel and variant (nothing changed)
     */
    created: boolean;
};
export type PublishUpdateRequestWritable = {
    /**
     * The phone app (lower-case letters, digits, hyphens; at most 40)
     */
    appKey: string;
    applicationCode: string;
    /**
     * Every other file, in the export's order
     */
    assets: Array<PublishAssetRequest>;
    /**
     * The channel the app sends in its expo-channel-name header
     */
    channel: string;
    /**
     * The public app config (npx expo config --type public --json), served as the manifest's extra.expoClient
     */
    expoClient?: unknown;
    launchAsset: PublishLaunchAssetRequest;
    message?: string;
    platform: 'android' | 'ios';
    /**
     * Refuse (409 NO_BINARY_FOR_RUNTIME_VERSION) unless a binary of this runtime version is published on the channel; default false
     */
    requireBinary?: boolean;
    /**
     * Share of the branch's phones that receive it; omitted is 100
     */
    rolloutPercent?: number;
    /**
     * The runtime version of the binaries this update is for
     */
    runtimeVersion: string;
    sourceCommit?: string;
    [key: string]: unknown | string | Array<PublishAssetRequest> | PublishLaunchAssetRequest | 'android' | 'ios' | boolean | number | undefined;
};
export type PublishVersionRequestWritable = {
    /**
     * Lowercase hex sha256 of a previously-uploaded artifact
     */
    digest: string;
    /**
     * "wasm" (default), "js" or "jvm" (a jar)
     */
    runtime?: string;
    [key: string]: unknown | string | undefined;
};
export type PushSettingsWritable = {
    /**
     * Largest push data, in bytes (default 16,384; at most 65,536)
     */
    maxDataBytes?: number;
    /**
     * Open streams that listen to the application's topics (default 20,000)
     */
    maxStreams?: number;
    /**
     * Ingest answers 429 for the application until unpaused; open streams stay connected
     */
    paused: boolean;
    /**
     * Burst of the publish rate (default 2,000; at least the rate)
     */
    publishBurst?: number;
    /**
     * Pushes per second per gateway task (default 500)
     */
    publishRate?: number;
    [key: string]: unknown | number | boolean | undefined;
};
export type PushSettingsResponseWritable = {
    applicationCode: string;
    effective: PushSettingsResponseEffectiveStruct;
    settings: PushSettingsWritable;
    updatedAt?: string;
    updatedBy?: string;
};
export type PushSyncResponseWritable = {
    applicationCode: string;
    keys: PushSyncCounts;
    rules: PushSyncCounts;
    syncedKids: Array<string>;
    syncedPatterns: Array<string>;
};
export type PutAliasRequestWritable = {
    version: number;
    [key: string]: unknown | number;
};
export type PutAliasResponseWritable = {
    alias: AliasResponse;
    wiring?: WiringResponseWritable;
};
export type PutFieldPolicyLocksRequestWritable = {
    /**
     * The members applications may not override; an existing override of one is kept and does not apply
     */
    lockedMembers: Array<'unlockKeysEnabled' | 'requireEnrolledDevice' | 'badgeOnlyLogin' | 'sharedIdleSecs' | 'personalIdleSecs' | 'shiftMaxSecs' | 'unenrolledIdleSecs' | 'photosEnabled'>;
    [key: string]: unknown | Array<'unlockKeysEnabled' | 'requireEnrolledDevice' | 'badgeOnlyLogin' | 'sharedIdleSecs' | 'personalIdleSecs' | 'shiftMaxSecs' | 'unenrolledIdleSecs' | 'photosEnabled'>;
};
export type PutFieldPolicyRequestWritable = {
    /**
     * Let a badge sign in without a PIN on an enrolled device (default false)
     */
    badgeOnlyLogin?: boolean;
    /**
     * softLockThreshold to 50 (default 10)
     */
    hardLockThreshold?: number;
    /**
     * 300 to 43200 (default 14400)
     */
    impersonationMaxSecs?: number;
    /**
     * 60 to 86400 (default 7200)
     */
    personalIdleSecs?: number;
    /**
     * Field-worker photos for this client (default true). False hides them: none can be set and none is shown, but the stored photos are kept (DELETE /api/field-policies/{clientId}/photos deletes them)
     */
    photosEnabled?: boolean;
    /**
     * 4 to 12 (default 6)
     */
    pinMinLength?: number;
    /**
     * 0 to 90 (default 0): the days an unlock key signs a worker in after they last entered their PIN on the device; 0 forces no periodic PIN
     */
    pinReauthDays?: number;
    requireAttestation: boolean;
    /**
     * Refuse sign-in from a key that is not an enrolled device (default false)
     */
    requireEnrolledDevice?: boolean;
    /**
     * 60 to 86400 (default 900)
     */
    sharedIdleSecs?: number;
    /**
     * 3600 to 86400 (default 50400)
     */
    shiftMaxSecs?: number;
    /**
     * 30 to 86400 (default 900)
     */
    softLockSecs?: number;
    /**
     * 1 to 20 (default 5)
     */
    softLockThreshold?: number;
    /**
     * 60 to 86400 (default 900)
     */
    unenrolledIdleSecs?: number;
    /**
     * NONE (default): an unlock key's attestation is recorded, not enforced. REQUIRED: only a key with a trusted Android key attestation (secure hardware, strong biometric for every use) may be registered; needs FC_FIELD_ATTESTATION_ROOTS, and switching to it revokes the client's keys that do not meet it
     */
    unlockKeyAttestation?: 'NONE' | 'REQUIRED';
    /**
     * Let a worker register an unlock key on a PERSONAL device and sign in again with a fingerprint or face (default false). Switching it off revokes every unlock key of the client
     */
    unlockKeysEnabled?: boolean;
    /**
     * Digits after the three letters of a worker code the platform generates, 3 to 6 (default 3); applies to codes generated afterwards only
     */
    workerCodeDigits?: number;
    /**
     * Let a signed-in worker set and remove their own photo from the device (default false)
     */
    workerMaySetOwnPhoto?: boolean;
    [key: string]: unknown | boolean | number | 'NONE' | 'REQUIRED' | undefined;
};
export type PutRouteRequestWritable = {
    /**
     * An existing alias name to route to; omitted routes to live
     */
    alias?: string;
    /**
     * Opt-in alias prefixes: for each prefix p, "p-<hostname>" serves alias p (live routes only; no hyphens)
     */
    aliasPrefixes?: Array<string>;
    /**
     * A lowercase DNS hostname covered by a claimed zone (no port, no wildcard)
     */
    hostname: string;
    /**
     * The path prefix routed to this function, e.g. "/" or "/webhooks"
     */
    pathPrefix: string;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type PutSettingRequestWritable = {
    value: string;
    [key: string]: unknown | string;
};
export type QuotaSetResponseWritable = {
    id: string;
};
export type QuotasResponseWritable = {
    quotas: Array<QuotaResponse>;
};
export type RegenerateAuthTokenResponseWritable = {
    authToken?: string;
    id: string;
};
export type RegenerateSigningSecretResponseWritable = {
    id: string;
    signingSecret?: string;
};
export type RegisterBeginRequestWritable = {
    displayName?: string;
    [key: string]: unknown | string | undefined;
};
export type RegisterBeginResponseWritable = {
    options: unknown;
    stateId: string;
};
export type RegisterCompleteRequestWritable = {
    credential: unknown;
    name?: string;
    stateId: string;
    [key: string]: unknown | string | undefined;
};
export type RegisterCompleteResponseWritable = {
    credentialId: string;
};
export type ReleaseRequestWritable = {
    /**
     * The runtime is shutting down: it stops counting as live at once, for fair shares and for the instance guard.
     */
    goodbye: boolean;
    /**
     * Single-owner ingestions whose routes have stopped; their leases end now. One the runtime does not hold is ignored.
     */
    ingestionIds: Array<string>;
    /**
     * The runtime process, as on poll. When it differs from the instance stored for runtimeId the release is refused with 409 RUNTIME_ID_IN_USE and changes nothing.
     */
    instanceId?: string;
    /**
     * The releasing runtime, which must belong to the caller's account (else 403 RUNTIME_ID_NOT_OWNED)
     */
    runtimeId: string;
    [key: string]: unknown | boolean | Array<string> | string | string | undefined;
};
export type ReleaseResponseWritable = {
    /**
     * How many of the named leases the runtime held and now has ended
     */
    released: number;
};
export type ReportOffboardingRequestWritable = {
    /**
     * When the client's data key was destroyed; absent when the application held none
     */
    keyDestroyedAt?: string;
    /**
     * After this no copy of the data remains (backups included)
     */
    noCopyAfter: string;
    /**
     * When the purge began
     */
    purgeStartedAt: string;
    /**
     * When the last of the client's rows was removed
     */
    purgedAt: string;
    [key: string]: unknown | string | undefined;
};
export type ReportOffboardingResponseWritable = {
    /**
     * When the platform recorded the report; a repeat answers the first
     */
    reportedAt: string;
};
export type ReportRequestWritable = {
    failures?: Array<Failure>;
    metrics?: Array<ExchangeWindow>;
    routes?: Array<RouteState>;
    runtimeId: string;
    tests?: Array<TestAnswer>;
    [key: string]: unknown | Array<Failure> | Array<ExchangeWindow> | Array<RouteState> | string | Array<TestAnswer> | undefined;
};
export type RepublishRequestWritable = {
    message?: string;
    [key: string]: unknown | string | undefined;
};
export type RequeueByFilterPreviewRequestWritable = {
    /**
     * CSV of aggregates
     */
    aggregates?: string;
    /**
     * CSV of application codes
     */
    applications?: string;
    clientId?: string;
    /**
     * CSV of client ids
     */
    clientIds?: string;
    code?: string;
    /**
     * CSV of codes
     */
    codes?: string;
    /**
     * Connection code, exact; a trailing * makes it a prefix. Resolved to connection ids first (400 TOO_MANY_MATCHES past 50); a code that matches nothing lists no jobs.
     */
    connectionCode?: string;
    /**
     * Jobs delivered through this connection: the jobs of its subscriptions and the jobs that name the connection themselves (function dispatch).
     */
    connectionId?: string;
    dispatchPoolId?: string;
    /**
     * Exact event type. A job's code is its event type for a job raised by an event (and the caller's own job code for an SDK or function-dispatched job), so this filters the same column as code, by an index that also orders by createdAt. Combines with eventTypes and codes (all must hold).
     */
    eventType?: string;
    /**
     * CSV of event types (at most 10; more is 400 TOO_MANY_EVENT_TYPES)
     */
    eventTypes?: string;
    /**
     * Message group, exact; a trailing * makes it a prefix. A bare exact event group also matches its per-subscription fan-out form (<group>:<subscriptionId>) across subscriptions.
     */
    messageGroup?: string;
    /**
     * RFC3339 timestamp
     */
    since?: string;
    /**
     * Free-text source filter
     */
    source?: string;
    status?: string;
    /**
     * CSV of statuses
     */
    statuses?: string;
    /**
     * CSV of subdomains
     */
    subdomains?: string;
    /**
     * Subscription code, exact; a trailing * makes it a prefix. Resolved to subscription ids first (400 TOO_MANY_MATCHES past 200); a code that matches nothing lists no jobs.
     */
    subscriptionCode?: string;
    subscriptionId?: string;
    /**
     * CSV of subscription ids (at most 50; more is 400 TOO_MANY_SUBSCRIPTION_IDS). Combines with subscriptionId.
     */
    subscriptionIds?: string;
    /**
     * Subscription name, exact and case-insensitive; a trailing * makes it a prefix. Resolved like subscriptionCode.
     */
    subscriptionName?: string;
    /**
     * RFC3339 timestamp
     */
    until?: string;
    [key: string]: unknown | string | undefined;
};
export type RequeueByFilterPreviewResponseWritable = {
    /**
     * count broken down by status
     */
    byStatus: {
        [key: string]: number;
    };
    /**
     * COMPLETED jobs the filter matches that the caller can see. A requeue skips them; they are redriven only with redriveCompleted and confirmRedriveCompleted
     */
    completedCount: number;
    /**
     * Jobs the filter matches in the window that the caller can see
     */
    count: number;
    /**
     * How many of them a requeue would reset for this caller (not COMPLETED, not in flight); send it back as confirmCount
     */
    eligibleCount: number;
    /**
     * QUEUED or PROCESSING jobs the filter matches; a requeue never resets them
     */
    inFlightCount: number;
    /**
     * eligibleCount + completedCount: the confirmCount of a request that also redrives COMPLETED jobs
     */
    redriveEligibleCount: number;
    /**
     * The created_at window the counts cover
     */
    window: WindowResponse;
};
export type RequeueByFilterRequestWritable = {
    /**
     * CSV of aggregates
     */
    aggregates?: string;
    /**
     * CSV of application codes
     */
    applications?: string;
    clientId?: string;
    /**
     * CSV of client ids
     */
    clientIds?: string;
    code?: string;
    /**
     * CSV of codes
     */
    codes?: string;
    /**
     * The eligibleCount the caller was shown (redriveEligibleCount when redriveCompleted). If more jobs would be reset now, nothing is reset and the response is 409 FILTER_MATCH_CHANGED.
     */
    confirmCount: number;
    /**
     * The literal REDRIVE, confirming redriveCompleted.
     */
    confirmRedriveCompleted?: string;
    /**
     * Connection code, exact; a trailing * makes it a prefix. Resolved to connection ids first (400 TOO_MANY_MATCHES past 50); a code that matches nothing lists no jobs.
     */
    connectionCode?: string;
    /**
     * Jobs delivered through this connection: the jobs of its subscriptions and the jobs that name the connection themselves (function dispatch).
     */
    connectionId?: string;
    dispatchPoolId?: string;
    /**
     * Exact event type. A job's code is its event type for a job raised by an event (and the caller's own job code for an SDK or function-dispatched job), so this filters the same column as code, by an index that also orders by createdAt. Combines with eventTypes and codes (all must hold).
     */
    eventType?: string;
    /**
     * CSV of event types (at most 10; more is 400 TOO_MANY_EVENT_TYPES)
     */
    eventTypes?: string;
    /**
     * Most jobs to reset in this request (default and maximum 10000)
     */
    limit?: number;
    /**
     * Message group, exact; a trailing * makes it a prefix. A bare exact event group also matches its per-subscription fan-out form (<group>:<subscriptionId>) across subscriptions.
     */
    messageGroup?: string;
    /**
     * Also re-deliver the COMPLETED jobs the filter matches. Needs confirmRedriveCompleted=REDRIVE and the dispatch-job:redrive-completed permission (403 without it). Without both fields COMPLETED jobs are skipped and counted in skippedCompleted.
     */
    redriveCompleted?: boolean;
    /**
     * RFC3339 timestamp
     */
    since?: string;
    /**
     * Free-text source filter
     */
    source?: string;
    status?: string;
    /**
     * CSV of statuses
     */
    statuses?: string;
    /**
     * CSV of subdomains
     */
    subdomains?: string;
    /**
     * Subscription code, exact; a trailing * makes it a prefix. Resolved to subscription ids first (400 TOO_MANY_MATCHES past 200); a code that matches nothing lists no jobs.
     */
    subscriptionCode?: string;
    subscriptionId?: string;
    /**
     * CSV of subscription ids (at most 50; more is 400 TOO_MANY_SUBSCRIPTION_IDS). Combines with subscriptionId.
     */
    subscriptionIds?: string;
    /**
     * Subscription name, exact and case-insensitive; a trailing * makes it a prefix. Resolved like subscriptionCode.
     */
    subscriptionName?: string;
    /**
     * RFC3339 timestamp
     */
    until?: string;
    [key: string]: unknown | string | number | number | boolean | undefined;
};
export type RequeueByFilterResponseWritable = {
    /**
     * How many of them were COMPLETED jobs re-delivered
     */
    redriven: number;
    /**
     * Eligible jobs still matching after the run; run again to continue
     */
    remaining: number;
    /**
     * Jobs reset to PENDING (redriven COMPLETED jobs included)
     */
    requeued: number;
    /**
     * COMPLETED matches left alone because the redrive was not requested and confirmed
     */
    skippedCompleted: number;
    /**
     * QUEUED or PROCESSING matches left alone (never reset)
     */
    skippedInFlight: number;
    /**
     * The run stopped at its limit (or at confirmCount) with eligible jobs left
     */
    truncated: boolean;
    /**
     * The created_at window the run was held to
     */
    window: WindowResponse;
};
export type RequeueRequestWritable = {
    /**
     * The literal REDRIVE, confirming redriveCompleted. Without both fields, COMPLETED jobs are skipped.
     */
    confirmRedriveCompleted?: string;
    /**
     * Dispatch job ids to reset to PENDING for re-dispatch. QUEUED and PROCESSING jobs are never reset; COMPLETED jobs only with redriveCompleted and confirmRedriveCompleted. Skipped jobs are reported, not an error.
     */
    ids: Array<string>;
    /**
     * Also re-deliver COMPLETED jobs. Needs confirmRedriveCompleted=REDRIVE and the dispatch-job:redrive-completed permission (403 without it).
     */
    redriveCompleted?: boolean;
    [key: string]: unknown | string | Array<string> | boolean | undefined;
};
export type RequeueResponseWritable = {
    /**
     * How many of them were COMPLETED jobs re-delivered (0 unless the request redrove)
     */
    redriven: number;
    /**
     * Jobs reset to PENDING (redriven COMPLETED jobs included)
     */
    requeued: number;
    /**
     * The skipped jobs, with the reason
     */
    skipped: Array<SkippedJobResponse>;
    /**
     * COMPLETED jobs left alone because the redrive was not requested and confirmed
     */
    skippedCompleted: number;
    /**
     * QUEUED or PROCESSING jobs left alone
     */
    skippedInFlight: number;
};
export type ResendInvitationRequestWritable = {
    inviteRedirectUri?: string;
    returnInviteLink?: boolean;
    sendInvitation?: boolean;
    [key: string]: unknown | string | boolean | undefined;
};
export type ResendInvitationResponseWritable = {
    expiresAt?: string;
    inviteLink?: string;
};
export type ResetFieldWorkerPinRequestWritable = {
    pin?: string;
    [key: string]: unknown | string | undefined;
};
export type ResetFieldWorkerPinResponseWritable = {
    pinChangeRequired: boolean;
    temporaryPin?: string;
};
export type ResetPasswordRequestWritable = {
    enforcePasswordComplexity?: boolean;
    generatePassword?: boolean;
    newPassword?: string;
    requirePasswordChange?: boolean;
    [key: string]: unknown | boolean | string | undefined;
};
export type ResetPasswordResponseWritable = {
    generatedPassword?: string;
    message: string;
};
export type RoleListResponseWritable = {
    roles: Array<RoleResponseWritable>;
    total: number;
};
export type RolePermissionListResponseWritable = {
    permissions: Array<string>;
};
export type RoleResponseWritable = {
    applicationCode: string;
    applicationId?: string;
    clientManaged: boolean;
    createdAt: string;
    description?: string;
    displayName: string;
    id: string;
    name: string;
    permissions: Array<string>;
    source: string;
    updatedAt: string;
};
export type RolesAssignedResponseWritable = {
    added: Array<string>;
    removed: Array<string>;
    roles: Array<PrincipalRoleAssignmentDto>;
};
export type RollbackRequestWritable = {
    appKey: string;
    applicationCode: string;
    channel: string;
    message?: string;
    platform: 'android' | 'ios';
    runtimeVersion: string;
    /**
     * PREVIOUS republishes the update before the current one; EMBEDDED tells phones to run their embedded bundle
     */
    to: 'PREVIOUS' | 'EMBEDDED';
    [key: string]: unknown | string | 'android' | 'ios' | 'PREVIOUS' | 'EMBEDDED' | undefined;
};
export type RollbackResponseWritable = {
    /**
     * false when the branch was already rolled back to the embedded bundle
     */
    created: boolean;
    /**
     * The branch's newest row after the rollback
     */
    update: AppUpdateResponseWritable;
};
export type RotateOAuthClientSecretRequestWritable = {
    graceSeconds?: number;
    [key: string]: unknown | number | undefined;
};
export type RotateOAuthClientSecretResponseWritable = {
    clientId: string;
    clientSecret?: string;
    previousSecretExpiresAt?: string;
};
export type RouteResponseWritable = {
    alias?: string;
    aliasPrefixes: Array<string>;
    createdAt: string;
    createdBy?: string;
    functionId: string;
    hostname: string;
    id: string;
    pathPrefix: string;
    updatedAt: string;
};
export type RouterConfigWritable = {
    processingPools: Array<PoolConfig>;
    queues: Array<QueueConfig>;
};
export type SaveIngestionVersionRequestWritable = {
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    /**
     * Also make the saved version live (needs the promote permission). Default false.
     */
    live?: boolean;
    name: string;
    note?: string;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    target: Target;
    [key: string]: unknown | boolean | string | SignatureVerification | Target | undefined;
};
export type ScheduledJobInstanceResponseWritable = {
    clientId?: string;
    completedAt?: string;
    completionResult?: unknown;
    completionStatus?: string;
    correlationId?: string;
    createdAt: string;
    deliveredAt?: string;
    deliveryAttempts: number;
    deliveryError?: string;
    firedAt: string;
    id: string;
    jobCode: string;
    scheduledFor?: string;
    scheduledJobId: string;
    status: string;
    triggerKind: string;
};
export type ScheduledJobResponseWritable = {
    applicationId?: string;
    clientId?: string;
    code: string;
    /**
     * Passed to the receiver in the firing envelope but NOT enforced by the platform: the platform fires every tick on schedule regardless of earlier runs, and the receiving service is responsible for enforcing concurrency (false = it should skip or serialise an overlapping run).
     */
    concurrent: boolean;
    createdAt: string;
    createdBy?: string;
    /**
     * 6-field, seconds-first cron expressions (sec min hour day-of-month month day-of-week); 5- and 7-field forms are rejected. A schedule faster than every 30 seconds is honoured.
     */
    crons: Array<string>;
    deliveryMaxAttempts: number;
    description?: string;
    hasActiveInstance: boolean;
    id: string;
    lastFiredAt?: string;
    name: string;
    payload?: unknown;
    status: string;
    targetUrl?: string;
    /**
     * Passed to the receiver in the firing envelope and used as the HTTP timeout of the platform call (default 10s, bounded at 300s). Run-time limits beyond the call are the receiver's to enforce.
     */
    timeoutSeconds?: number;
    timezone: string;
    tracksCompletion: boolean;
    updatedAt: string;
    updatedBy?: string;
    version: number;
};
export type SearchClientRequestWritable = {
    term: string;
    [key: string]: unknown | string;
};
export type SecretResponseWritable = {
    applicationCode: string;
    clientId?: string;
    property: string;
    section: string;
    /**
     * The value's version: it changes whenever the secret is set. Use it to detect rotation.
     */
    updatedAt: string;
    value: string;
};
export type SecretValueWritable = {
    updatedAt: string;
    value: string;
};
export type SendPasswordResetInputBodyWritable = {
    reset2fa?: boolean;
    [key: string]: unknown | boolean | undefined;
};
export type ServiceAccountListResponseWritable = {
    serviceAccounts: Array<ServiceAccountResponseWritable>;
    total: number;
};
export type ServiceAccountResponseWritable = {
    active: boolean;
    applicationId?: string;
    authType: string;
    clientIds: Array<string>;
    code: string;
    createdAt: string;
    description?: string;
    id: string;
    lastUsedAt?: string;
    name: string;
    oauthClientId?: string;
    principalId?: string;
    roles: Array<string>;
    scope?: string;
    updatedAt: string;
};
export type ServiceAccountRoleListResponseWritable = {
    roles: Array<RoleAssignmentDto>;
};
export type ServiceAccountRolesAssignedResponseWritable = {
    addedRoles: Array<string>;
    removedRoles: Array<string>;
    roles: Array<RoleAssignmentDto>;
};
export type ServiceAccountTokenResponseWritable = {
    accessToken: string;
    expiresIn: number;
    scope?: string;
    tokenType: string;
};
export type SetApplicationAccessResponseWritable = {
    added: number;
    allApplications: boolean;
    applications: Array<ApplicationAccessResponse>;
    removed: number;
};
export type SetClientOverrideRequestWritable = {
    clearValue?: boolean;
    locked?: boolean;
    subRules?: Array<RuleDto>;
    value?: unknown;
    [key: string]: unknown | boolean | Array<RuleDto> | undefined;
};
export type SetDeveloperCredentialResponseWritable = {
    clientSecret?: string;
    id: string;
};
export type SetIngestionConfigRequestWritable = {
    /**
     * Secret values by the path of the setting they belong to (password, credential.secretAccessKey, auth.clientSecret). The platform names the secret: the name the value gives the setting, else the one the entry has now, else the entry's key and the path in kebab case (mix-positions-client-secret), writes the name into the value and the secret under it
     */
    secretFields?: {
        [key: string]: string;
    };
    /**
     * Secret values by secret name, written with the entry as SECRET values of the application's secrets section at the ingestion's client. Each name must be one the value names. Needs no bind-secrets permission for a name the write gives a value
     */
    secrets?: {
        [key: string]: string;
    };
    /**
     * The entry: the kind's settings as an inline source holds them, and optionally targetUrl. A secret setting holds the secret's name
     */
    value: {
        [key: string]: unknown;
    };
    [key: string]: unknown | {
        [key: string]: string;
    } | {
        [key: string]: string;
    } | {
        [key: string]: unknown;
    } | undefined;
};
export type SetMailLimitRequestWritable = {
    /**
     * DROP (the default) or HOLD until the window allows it
     */
    action?: 'DROP' | 'HOLD';
    /**
     * APPLICATION and SUBDOMAIN
     */
    applicationCode?: string;
    /**
     * The client's id or identifier; absent: every client, each counted on its own
     */
    clientId?: string;
    level: 'CLIENT' | 'APPLICATION' | 'SUBDOMAIN' | 'TYPE';
    perDay?: number;
    perHour?: number;
    perMonth?: number;
    /**
     * SUBDOMAIN
     */
    subdomain?: string;
    /**
     * TYPE
     */
    typeCode?: string;
    [key: string]: unknown | 'DROP' | 'HOLD' | string | 'CLIENT' | 'APPLICATION' | 'SUBDOMAIN' | 'TYPE' | number | undefined;
};
export type SetMailSenderRequestWritable = {
    applicationCode: string;
    /**
     * The client (id or identifier); absent: the platform sender, on a platform domain
     */
    clientId?: string;
    /**
     * [a-z][a-z0-9-]*; default is the default sender
     */
    code: string;
    displayName?: string;
    domainId: string;
    localPart: string;
    [key: string]: unknown | string | undefined;
};
export type SetPropertyRequestWritable = {
    clientId?: string;
    description?: string;
    value: string;
    /**
     * PLAIN or SECRET
     */
    valueType?: string;
    [key: string]: unknown | string | undefined;
};
export type SetQuotaRequestWritable = {
    /**
     * The client's id or identifier
     */
    clientId: string;
    /**
     * The meter's code
     */
    meter: string;
    /**
     * The limit per UTC day; omitted is none
     */
    perDay?: number;
    /**
     * The limit per UTC hour; omitted is none
     */
    perHour?: number;
    /**
     * The limit per UTC calendar month; omitted is none
     */
    perMonth?: number;
    [key: string]: unknown | string | number | undefined;
};
export type SetRolloutRequestWritable = {
    rolloutPercent: number;
    [key: string]: unknown | number;
};
export type SettingResponseWritable = {
    key: string;
    kind: string;
    updatedAt: string;
    value?: string;
};
export type SnapshotWritable = {
    application?: string;
    flags: Array<SnapshotFlagState>;
    revision: string;
};
export type StateValueWritable = {
    value: string;
    [key: string]: unknown | string;
};
export type StatementResponseWritable = {
    clientId: string;
    clientIdentifier: string;
    closedAt?: string;
    /**
     * Set when CLOSED
     */
    id?: string;
    lines: Array<StatementLineResponse>;
    /**
     * YYYY-MM (UTC)
     */
    period: string;
    status: 'OPEN' | 'CLOSING' | 'CLOSED';
};
export type StatementsResponseWritable = {
    statements: Array<StatementSummary>;
};
export type StatusChangeRequestWritable = {
    reason: string;
    [key: string]: unknown | string;
};
export type StatusChangeResponseWritable = {
    message: string;
};
export type SubscriptionListResponseWritable = {
    subscriptions: Array<SubscriptionResponseWritable>;
    total: number;
};
export type SubscriptionResponseWritable = {
    applicationCode?: string;
    clientId?: string;
    clientIdentifier?: string;
    clientScoped: boolean;
    code: string;
    connectionId?: string;
    createdAt: string;
    createdBy?: string;
    customConfig: Array<ConfigEntryDto>;
    dataOnly: boolean;
    delaySeconds: number;
    description?: string;
    dispatchPoolCode?: string;
    dispatchPoolId?: string;
    endpoint: string;
    eventTypes: Array<EventTypeBindingDto>;
    id: string;
    maxAgeSeconds: number;
    maxRetries: number;
    mode: string;
    name: string;
    queue?: string;
    sequence: number;
    serviceAccountId?: string;
    source: string;
    /**
     * ACTIVE; PAUSED (its jobs are made and held until resumed); DISABLED (its events make no jobs until enabled)
     */
    status: string;
    timeoutSeconds: number;
    updatedAt: string;
};
export type SuccessResponseWritable = {
    message?: string;
    success: boolean;
};
export type SuspendClientRequestWritable = {
    reason: string;
    [key: string]: unknown | string;
};
export type SyncConnectionsRequestWritable = {
    clientId?: string;
    connections: Array<SyncConnectionInputRequest>;
    [key: string]: unknown | string | Array<SyncConnectionInputRequest> | undefined;
};
export type SyncDispatchPoolsRequestWritable = {
    pools: Array<SyncDispatchPoolInputRequest>;
    [key: string]: unknown | Array<SyncDispatchPoolInputRequest>;
};
export type SyncDocsRequestWritable = {
    docs: Array<SyncDocInputRequest>;
    [key: string]: unknown | Array<SyncDocInputRequest>;
};
export type SyncEventTypesRequestWritable = {
    eventTypes: Array<SyncEventTypeInputRequest>;
    [key: string]: unknown | Array<SyncEventTypeInputRequest>;
};
export type SyncFlagsRequestWritable = {
    flags: Array<SyncFlagRequestItem>;
    [key: string]: unknown | Array<SyncFlagRequestItem>;
};
export type SyncFlagsResponseWritable = {
    applicationCode: string;
    created: number;
    orphaned: number;
    revision: string;
    syncedKeys: Array<string>;
    updated: number;
};
export type SyncMailTypesRequestWritable = {
    mailTypes: Array<SyncMailTypeRequest>;
    [key: string]: unknown | Array<SyncMailTypeRequest>;
};
export type SyncMetersRequestWritable = {
    meters: Array<SyncMeterRequest>;
    [key: string]: unknown | Array<SyncMeterRequest>;
};
export type SyncOpenApiSpecResponseWritable = {
    applicationCode: string;
    archivedPriorVersion?: string;
    hasBreaking: boolean;
    specId: string;
    status: string;
    unchanged: boolean;
    version: string;
};
export type SyncOpenapiRequestWritable = {
    /**
     * The OpenAPI document (OpenAPI 3.x or Swagger 2.x)
     */
    spec: unknown;
    [key: string]: unknown;
};
export type SyncPrincipalsRequestWritable = {
    principals: Array<SyncPrincipalInputRequest>;
    [key: string]: unknown | Array<SyncPrincipalInputRequest>;
};
export type SyncProcessesByBodyRequestWritable = {
    /**
     * Application code (carried in the body for /api/processes/sync)
     */
    applicationCode: string;
    processes: Array<SyncProcessInputRequest>;
    [key: string]: unknown | string | Array<SyncProcessInputRequest>;
};
export type SyncProcessesRequestWritable = {
    processes: Array<SyncProcessInputRequest>;
    [key: string]: unknown | Array<SyncProcessInputRequest>;
};
export type SyncPushRequestWritable = {
    keys: SyncPushKeysRequest;
    rules: Array<SyncPushRuleRequest>;
    [key: string]: unknown | SyncPushKeysRequest | Array<SyncPushRuleRequest>;
};
export type SyncResourcesRequestWritable = {
    resources: Array<SyncResourceRequest>;
    [key: string]: unknown | Array<SyncResourceRequest>;
};
export type SyncResultResponseWritable = {
    applicationCode: string;
    created: number;
    deleted: number;
    /**
     * Principal sync only: emails whose passwordHash was ignored because the user already exists (omitted when none)
     */
    passwordHashIgnored?: Array<string>;
    /**
     * Principal sync only: role names that are not roles and so were not assigned to anyone (lower-cased, each once, in payload order; omitted when none). The rest of the sync applied.
     */
    skippedRoles?: Array<string>;
    syncedCodes: Array<string>;
    updated: number;
};
export type SyncRolesRequestWritable = {
    roles: Array<SyncRoleInputRequest>;
    [key: string]: unknown | Array<SyncRoleInputRequest>;
};
export type SyncScheduledJobsRequestWritable = {
    archiveUnlisted?: boolean;
    clientId?: string;
    jobs: Array<SyncScheduledJobInputRequest>;
    [key: string]: unknown | boolean | string | Array<SyncScheduledJobInputRequest> | undefined;
};
export type SyncScheduledJobsResultResponseWritable = {
    applicationCode: string;
    archived: Array<string>;
    created: Array<string>;
    updated: Array<string>;
};
export type SyncSearchableKeysRequestWritable = {
    /**
     * The searchable keys: each 1 to 100 characters with no leading or trailing space; at most 20 per application counting those declared in the console; a key listed twice is one key
     */
    keys: Array<string>;
    [key: string]: unknown | Array<string>;
};
export type SyncSearchableKeysResponseWritable = {
    applicationCode: string;
    created: number;
    /**
     * Keys removed (removeUnlisted)
     */
    deleted: number;
    /**
     * The listed keys, each once, in payload order
     */
    syncedCodes: Array<string>;
    /**
     * Listed keys that were already declared
     */
    unchanged: number;
    /**
     * Always 0: a key has nothing to update
     */
    updated: number;
};
export type SyncSubscriptionsRequestWritable = {
    clientId?: string;
    subscriptions: Array<SyncSubscriptionInputRequest>;
    [key: string]: unknown | string | Array<SyncSubscriptionInputRequest> | undefined;
};
export type SyncUsersRequestWritable = {
    principals: Array<SyncUserInput>;
    [key: string]: unknown | Array<SyncUserInput>;
};
export type SyncUsersResponseWritable = {
    created: number;
    deleted: number;
    /**
     * Emails whose passwordHash was ignored because the user already exists (omitted when none)
     */
    passwordHashIgnored?: Array<string>;
    syncedEmails: Array<string>;
    updated: number;
};
export type TestIngestionRequestWritable = {
    /**
     * With definition: code of the owning application, which must be of type INTEGRATION
     */
    application?: string;
    /**
     * With definition: the client's id (clt_...) or identifier
     */
    client?: string;
    /**
     * With definition: the ingestion's code, which is the config entry's key for a source that says config: true
     */
    code?: string;
    /**
     * A definition to test without saving it
     */
    definition?: IngestionDefinition;
    /**
     * Test this saved ingestion's live definition
     */
    ingestionId?: string;
    [key: string]: unknown | string | IngestionDefinition | undefined;
};
export type TraceAckWritable = {
    accepted: number;
    dropped: number;
};
export type TraceBatchWritable = {
    pool: string;
    records: Array<TraceRecord>;
    runnerId: string;
    [key: string]: unknown | string | Array<TraceRecord>;
};
export type TraceContextResponseWritable = {
    /**
     * True for the built-in http context
     */
    builtIn: boolean;
    description: string;
    enabledUntil: string | null;
    /**
     * Live and switched on until switched off; enabledUntil is then its hard ceiling (indefiniteMaxDays after it was switched on), when it closes by itself
     */
    indefinite: boolean;
    /**
     * The ceiling, in days, of an until-switched-off window for this context; 0 when the context cannot take one (http)
     */
    indefiniteMaxDays: number;
    /**
     * The window is open now (enabledUntil is in the future)
     */
    live: boolean;
    /**
     * The longest timed window this context may be enabled for
     */
    maxMinutes: number;
    name: string;
    /**
     * One invocation in N is captured; 1 = all
     */
    sampleRate: number;
};
export type TraceContextsResponseWritable = {
    contexts: Array<TraceContextResponseWritable>;
};
export type TraceLogResponseWritable = {
    /**
     * Pass as cursor to fetch the next (older) page; null on the last page
     */
    nextCursor: string | null;
    records: Array<TraceRecordResponse>;
};
export type UpdateAnchorDomainRequestWritable = {
    domain: string;
    [key: string]: unknown | string;
};
export type UpdateApplicationRequestWritable = {
    defaultBaseUrl?: string;
    description?: string;
    iconUrl?: string;
    logo?: string;
    logoMimeType?: string;
    name?: string;
    /**
     * APPLICATION or INTEGRATION
     */
    type?: string;
    website?: string;
    [key: string]: unknown | string | undefined;
};
export type UpdateAuthConfigRequestWritable = {
    additionalClientIds?: Array<string>;
    authProvider?: string;
    grantedClientIds?: Array<string>;
    oidcClientId?: string;
    oidcClientSecretRef?: string;
    oidcIssuerPattern?: string;
    oidcIssuerUrl?: string;
    oidcMultiTenant?: boolean;
    primaryClientId?: string;
    [key: string]: unknown | Array<string> | string | Array<string> | boolean | undefined;
};
export type UpdateClientApplicationsRequestWritable = {
    enabledApplicationIds: Array<string>;
    [key: string]: unknown | Array<string>;
};
export type UpdateClientRequestWritable = {
    name?: string;
    [key: string]: unknown | string | undefined;
};
export type UpdateConnectionRequestWritable = {
    applicationCode?: string;
    description?: string;
    externalId?: string;
    name: string;
    serviceAccountId?: string;
    /**
     * ACTIVE, PAUSED or DISABLED. Superseded by the pause, activate, disable and enable routes; kept for compatibility.
     */
    status?: string;
    [key: string]: unknown | string | undefined;
};
export type UpdateDispatchJobDescriptorRequestWritable = {
    /**
     * Omitted leaves it; blank clears it.
     */
    description?: string;
    name?: string;
    [key: string]: unknown | string | string | undefined;
};
export type UpdateDispatchPoolRequestWritable = {
    concurrency?: number;
    /**
     * Omitted leaves it; blank clears it.
     */
    description?: string;
    name?: string;
    /**
     * Messages per minute. Omitted leaves it; 0 clears it (no limit).
     */
    rateLimit?: number;
    [key: string]: unknown | number | string | undefined;
};
export type UpdateEventTypeRequestWritable = {
    /**
     * Events of this type are per-client; absent leaves it unchanged
     */
    clientScoped?: boolean;
    description?: string;
    name: string;
    /**
     * Storage mode: DURABLE or STREAM; absent leaves it unchanged
     */
    storageMode?: string;
    [key: string]: unknown | boolean | string | undefined;
};
export type UpdateFieldWorkerRequestWritable = {
    /**
     * Changing it needs the impersonate permission; clearing it ends the sessions the worker holds as an actor
     */
    canImpersonate?: boolean;
    email?: string;
    isTest?: boolean;
    name: string;
    /**
     * Omit to leave unchanged; an empty string clears it
     */
    phone?: string;
    [key: string]: unknown | boolean | string | undefined;
};
export type UpdateFlagRequestWritable = {
    clearDefaultOverride?: boolean;
    defaultOverride?: unknown;
    killed?: boolean;
    rotateSalt?: boolean;
    rules?: Array<RuleDto>;
    [key: string]: unknown | boolean | Array<RuleDto> | undefined;
};
export type UpdateFunctionRequestWritable = {
    /**
     * Set true to move the function back to the default runner pool
     */
    clearPool?: boolean;
    /**
     * Set true to return the function to its application's service account
     */
    clearServiceAccount?: boolean;
    description?: string;
    limits?: LimitsDto;
    pool?: string;
    /**
     * Set the webhook verifier service account (id or code); must exist, be active and be reachable by the caller
     */
    serviceAccountId?: string;
    warm?: boolean;
    [key: string]: unknown | boolean | string | LimitsDto | undefined;
};
export type UpdateIdentityProviderRequestWritable = {
    /**
     * Desired set of domains routed to this provider; additions are mapped/claimed, removals fall back to internal auth
     */
    allowedEmailDomains?: Array<string>;
    allowedRoleIds?: Array<string>;
    /**
     * Scope for email-domain mappings this request creates: ANCHOR (platform administrators) or CLIENT (requires primaryClientId). Required when the request creates a new mapping. Existing mappings keep their scope; with CLIENT the client is linked on any mapping that has no primary client yet.
     */
    mappingScope?: 'ANCHOR' | 'CLIENT';
    name?: string;
    /**
     * How the token request authenticates (OIDC only): CLIENT_SECRET (default), CERTIFICATE or FEDERATED. Certificates are generated in the console; a stored secret is kept when switching away.
     */
    oidcClientAuthMethod?: 'CLIENT_SECRET' | 'CERTIFICATE' | 'FEDERATED';
    oidcClientId?: string;
    oidcClientSecretRef?: string;
    oidcIssuerPattern?: string;
    oidcIssuerUrl?: string;
    oidcMultiTenant?: boolean;
    /**
     * Client to link on mappings that are new or not yet linked to a primary client
     */
    primaryClientId?: string;
    syncRolesFromIdp?: boolean;
    [key: string]: unknown | Array<string> | Array<string> | 'ANCHOR' | 'CLIENT' | string | 'CLIENT_SECRET' | 'CERTIFICATE' | 'FEDERATED' | boolean | undefined;
};
export type UpdateIngestionRequestWritable = {
    /**
     * The live version the caller read (0 when none is live); a different current version is a 409
     */
    expectedVersion: number;
    /**
     * Keep the first 2 KB of a payload that failed. Off unless the client has agreed.
     */
    keepFailedPayloads?: boolean;
    name: string;
    note?: string;
    /**
     * Optional cryptographic signature verification for inbound payloads/files (fcsig-v1, SAP CMS/PKCS#7, or OpenPGP)
     */
    signatureVerification?: SignatureVerification;
    /**
     * Where the data comes from: {kind: http|sftp|s3|sqs|rabbitmq|database-poll|api-poll|custom, ...}
     */
    source: unknown;
    /**
     * How a payload becomes records: {kind: none|csv|json|xml, ...}
     */
    split: unknown;
    target: Target;
    [key: string]: unknown | number | boolean | string | SignatureVerification | Target | undefined;
};
export type UpdateMappingRequestWritable = {
    additionalClientIds?: Array<string>;
    allowed2faMethods?: Array<string>;
    /**
     * Create a user on first SSO sign-in when the person has no account. Absent leaves it unchanged.
     */
    autoCreateUsers?: boolean;
    /**
     * Send OIDC prompt=login to the identity provider. Absent leaves it unchanged.
     */
    forceIdpLogin?: boolean;
    grantedClientIds?: Array<string>;
    /**
     * Refuse an SSO login when the identity provider returns a user other than the requested email. Absent leaves it unchanged.
     */
    matchRequestedEmail?: boolean;
    primaryClientId?: string;
    rememberDeviceDays?: number;
    rememberDeviceEnabled?: boolean;
    require2fa?: boolean;
    requiredOidcTenantId?: string;
    [key: string]: unknown | Array<string> | Array<string> | boolean | Array<string> | string | number | undefined;
};
export type UpdateOAuthClientRequestWritable = {
    /**
     * Algorithm that signs access tokens issued to this client: RS256 or ML-DSA-65. Empty string resets to the platform default; omitted keeps the current value. Choose ML-DSA-65 only when every service that verifies this client's access tokens can verify ML-DSA-65.
     */
    accessTokenSignedResponseAlg?: string;
    allowedOrigins?: Array<string>;
    apiAccess?: boolean;
    applicationIds?: Array<string>;
    clientName?: string;
    defaultScopes?: Array<string>;
    grantTypes?: Array<string>;
    /**
     * Algorithm that signs ID tokens issued to this client: RS256, EdDSA or ML-DSA-65. Empty string resets to the default (RS256); omitted keeps the current value.
     */
    idTokenSignedResponseAlg?: string;
    pkceRequired?: boolean;
    portalAppId?: string;
    portalClientId?: string;
    postLogoutRedirectUris?: Array<string>;
    redirectUris?: Array<string>;
    [key: string]: unknown | string | Array<string> | boolean | Array<string> | Array<string> | Array<string> | Array<string> | Array<string> | undefined;
};
export type UpdatePortalAppRequestWritable = {
    active?: boolean;
    clientId: string;
    description?: string;
    name?: string;
    [key: string]: unknown | boolean | string | undefined;
};
export type UpdatePrincipalRequestWritable = {
    active?: boolean;
    /**
     * Optional; asserted against the stored email — a different value is rejected, not treated as a rename
     */
    email?: string;
    name?: string;
    /**
     * A user several people sign in as. Every SSO sign-in to it asks the identity provider for fresh credentials (prompt=login). Absent leaves it unchanged.
     */
    sharedAccount?: boolean;
    [key: string]: unknown | boolean | string | undefined;
};
export type UpdateProcessRequestWritable = {
    body?: string;
    description?: string;
    diagramType?: string;
    name?: string;
    tags?: Array<string>;
    [key: string]: unknown | string | Array<string> | undefined;
};
export type UpdateRoleRequestWritable = {
    clientManaged?: boolean;
    description?: string;
    displayName?: string;
    permissions?: Array<string>;
    [key: string]: unknown | boolean | string | Array<string> | undefined;
};
export type UpdateScheduledJobRequestWritable = {
    /**
     * Passed to the receiver in the firing envelope but NOT enforced by the platform: the platform fires every tick on schedule regardless of earlier runs, and the receiving service is responsible for enforcing concurrency (false = it should skip or serialise an overlapping run).
     */
    concurrent?: boolean;
    /**
     * 6-field, seconds-first cron expressions (sec min hour day-of-month month day-of-week); 5- and 7-field forms are rejected. A schedule faster than every 30 seconds is honoured.
     */
    crons?: Array<string>;
    deliveryMaxAttempts?: number;
    description?: string;
    name?: string;
    payload?: unknown;
    targetUrl?: string;
    /**
     * Passed to the receiver in the firing envelope and used as the HTTP timeout of the platform call (default 10s, bounded at 300s). Run-time limits beyond the call are the receiver's to enforce.
     */
    timeoutSeconds?: number;
    timezone?: string;
    tracksCompletion?: boolean;
    [key: string]: unknown | boolean | Array<string> | number | string | undefined;
};
export type UpdateServiceAccountRequestWritable = {
    /**
     * Client links; replaces the set when present (an empty array clears it). Their count decides the token tier.
     */
    clientIds?: Array<string>;
    description?: string;
    name?: string;
    /**
     * Descriptive tier: ANCHOR (no clientIds), CLIENT (one) or PARTNER (several). Tokens follow the client links, so a scope that disagrees with them is refused 400 SCOPE_REACH_MISMATCH; change both together, or omit it.
     */
    scope?: string;
    webhookCredentials?: WebhookCredentialsDto;
    [key: string]: unknown | Array<string> | string | WebhookCredentialsDto | undefined;
};
export type UpdateSubscriptionRequestWritable = {
    connectionId?: string;
    customConfig?: Array<ConfigEntryDto>;
    dataOnly?: boolean;
    delaySeconds?: number;
    description?: string;
    dispatchPoolId?: string;
    endpoint?: string;
    eventTypes?: Array<EventTypeBindingDto>;
    maxAgeSeconds?: number;
    maxRetries?: number;
    mode?: string;
    name?: string;
    /**
     * Dispatch priority: DEFAULT or HIGH_PRIORITY (matched ignoring case). Omitted leaves the stored value alone; an explicit blank clears it, which publishes as DEFAULT.
     */
    queue?: string;
    serviceAccountId?: string;
    timeoutSeconds?: number;
    [key: string]: unknown | string | Array<ConfigEntryDto> | boolean | number | Array<EventTypeBindingDto> | undefined;
};
export type UsageBatchRequestWritable = {
    items: Array<UsageItem>;
    [key: string]: unknown | Array<UsageItem>;
};
export type UsageBatchResponseWritable = {
    results: Array<UsageResult>;
};
export type VerifySignatureRequestWritable = {
    /**
     * Optional filename for manifest entry matching (detached fcsig-v1 or multi-file signed ZIP extraction)
     */
    filename?: string;
    /**
     * Base64-encoded payload bytes (or attached signed bundle: signed ZIP, .p7m, or inline PGP message)
     */
    payloadBase64: string;
    /**
     * Base64-encoded detached signature (.fcsig.json, .p7s, or .asc/.sig) when signatureVerification.attached is false
     */
    signatureBase64?: string;
    [key: string]: unknown | string | undefined;
};
export type VerifySignatureResponseWritable = {
    /**
     * Cryptographic algorithms verified
     */
    algorithms?: Array<string>;
    /**
     * Base64-encoded extracted inner content for attached bundles (.p7m, inline PGP, or attached fcsig-v1 signed ZIP)
     */
    contentBase64?: string;
    /**
     * Signature format that was verified (fcsig-v1, cms, or pgp)
     */
    format: string;
    /**
     * True when both a classical and post-quantum (ML-DSA-65) signature verified
     */
    hybrid?: boolean;
    /**
     * Verified signer identity (manifest issuer, X.509 subject, or OpenPGP identity/fingerprint)
     */
    signerIdentity?: string;
    /**
     * True when the cryptographic signature and policy checks succeeded
     */
    valid: boolean;
};
export type VersionResponseWritable = {
    abi: number;
    createdAt: string;
    describe: unknown;
    digest: string;
    failure?: unknown;
    functionId: string;
    id: string;
    number: number;
    publishedBy?: string;
    readyAt?: string;
    runtime: string;
    sizeBytes: number;
    status: string;
};
export type WebauthnAuthenticateCompleteResponseWritable = {
    email: string | null;
    name: string;
    principalId: string;
    roles: Array<string>;
};
export type WiringResponseWritable = {
    dispatchPoolCode?: string;
    schedulesCreated?: number;
    schedulesDeleted?: number;
    schedulesUpdated?: number;
    subscriptionsCreated?: number;
    subscriptionsDeleted?: number;
    subscriptionsUpdated?: number;
};
export type WriteInstanceLogRequestWritable = {
    /**
     * DEBUG | INFO | WARN | ERROR
     */
    level: string;
    message: string;
    metadata?: unknown;
    [key: string]: unknown | string | undefined;
};
export type ListAnchorDomainsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/anchor-domains';
};
export type ListAnchorDomainsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListAnchorDomainsError = ListAnchorDomainsErrors[keyof ListAnchorDomainsErrors];
export type ListAnchorDomainsResponses = {
    /**
     * OK
     */
    200: AnchorDomainListResponse;
};
export type ListAnchorDomainsResponse = ListAnchorDomainsResponses[keyof ListAnchorDomainsResponses];
export type CreateAnchorDomainData = {
    body: CreateAnchorDomainRequestWritable;
    path?: never;
    query?: never;
    url: '/api/anchor-domains';
};
export type CreateAnchorDomainErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateAnchorDomainError = CreateAnchorDomainErrors[keyof CreateAnchorDomainErrors];
export type CreateAnchorDomainResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateAnchorDomainResponse = CreateAnchorDomainResponses[keyof CreateAnchorDomainResponses];
export type DeleteAnchorDomainData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/anchor-domains/{id}';
};
export type DeleteAnchorDomainErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteAnchorDomainError = DeleteAnchorDomainErrors[keyof DeleteAnchorDomainErrors];
export type DeleteAnchorDomainResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteAnchorDomainResponse = DeleteAnchorDomainResponses[keyof DeleteAnchorDomainResponses];
export type UpdateAnchorDomainData = {
    body: UpdateAnchorDomainRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/anchor-domains/{id}';
};
export type UpdateAnchorDomainErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateAnchorDomainError = UpdateAnchorDomainErrors[keyof UpdateAnchorDomainErrors];
export type UpdateAnchorDomainResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateAnchorDomainResponse = UpdateAnchorDomainResponses[keyof UpdateAnchorDomainResponses];
export type ListAppBinariesData = {
    body?: never;
    path?: never;
    query: {
        applicationCode: string;
        appKey?: string;
        platform?: string;
        channel?: string;
        variant?: string;
        runtimeVersion?: string;
        page?: number;
        size?: number;
        limit?: number;
        pageSize?: number;
        page_size?: number;
    };
    url: '/api/app-updates/binaries';
};
export type ListAppBinariesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListAppBinariesError = ListAppBinariesErrors[keyof ListAppBinariesErrors];
export type ListAppBinariesResponses = {
    /**
     * OK
     */
    200: OffsetPageAppBinaryResponse;
};
export type ListAppBinariesResponse = ListAppBinariesResponses[keyof ListAppBinariesResponses];
export type PublishAppBinaryData = {
    body: PublishBinaryRequestWritable;
    path?: never;
    query?: never;
    url: '/api/app-updates/binaries';
};
export type PublishAppBinaryErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PublishAppBinaryError = PublishAppBinaryErrors[keyof PublishAppBinaryErrors];
export type PublishAppBinaryResponses = {
    /**
     * Created
     */
    201: PublishBinaryResponse;
};
export type PublishAppBinaryResponse = PublishAppBinaryResponses[keyof PublishAppBinaryResponses];
export type GetAppBinaryData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/app-updates/binaries/{id}';
};
export type GetAppBinaryErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetAppBinaryError = GetAppBinaryErrors[keyof GetAppBinaryErrors];
export type GetAppBinaryResponses = {
    /**
     * OK
     */
    200: AppBinaryResponse;
};
export type GetAppBinaryResponse = GetAppBinaryResponses[keyof GetAppBinaryResponses];
export type CheckAppBinaryForRuntimeVersionData = {
    body?: never;
    path?: never;
    query: {
        applicationCode: string;
        appKey: string;
        platform: 'android' | 'ios';
        channel: string;
        runtimeVersion: string;
    };
    url: '/api/app-updates/binary-check';
};
export type CheckAppBinaryForRuntimeVersionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CheckAppBinaryForRuntimeVersionError = CheckAppBinaryForRuntimeVersionErrors[keyof CheckAppBinaryForRuntimeVersionErrors];
export type CheckAppBinaryForRuntimeVersionResponses = {
    /**
     * OK
     */
    200: AppBinaryCheckResponse;
};
export type CheckAppBinaryForRuntimeVersionResponse = CheckAppBinaryForRuntimeVersionResponses[keyof CheckAppBinaryForRuntimeVersionResponses];
export type GetAppBinaryFileData = {
    body?: never;
    path: {
        applicationCode: string;
        /**
         * Lower-case hex SHA-256 of the file
         */
        sha256: string;
    };
    query?: never;
    url: '/api/app-updates/binary-files/{applicationCode}/{sha256}';
};
export type GetAppBinaryFileErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetAppBinaryFileError = GetAppBinaryFileErrors[keyof GetAppBinaryFileErrors];
export type GetAppBinaryFileResponses = {
    /**
     * OK
     */
    200: AppBinaryFileResponse;
};
export type GetAppBinaryFileResponse = GetAppBinaryFileResponses[keyof GetAppBinaryFileResponses];
export type PutAppBinaryFileData = {
    body: Blob | File;
    path: {
        applicationCode: string;
        /**
         * Lower-case hex SHA-256 of the body
         */
        sha256: string;
    };
    query?: never;
    url: '/api/app-updates/binary-files/{applicationCode}/{sha256}';
};
export type PutAppBinaryFileErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PutAppBinaryFileError = PutAppBinaryFileErrors[keyof PutAppBinaryFileErrors];
export type PutAppBinaryFileResponses = {
    /**
     * OK
     */
    200: AppBinaryFileResponse;
};
export type PutAppBinaryFileResponse = PutAppBinaryFileResponses[keyof PutAppBinaryFileResponses];
export type ListAppUpdateBranchesData = {
    body?: never;
    path?: never;
    query: {
        applicationCode: string;
        appKey?: string;
    };
    url: '/api/app-updates/branches';
};
export type ListAppUpdateBranchesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListAppUpdateBranchesError = ListAppUpdateBranchesErrors[keyof ListAppUpdateBranchesErrors];
export type ListAppUpdateBranchesResponses = {
    /**
     * OK
     */
    200: AppUpdateBranchesResponse;
};
export type ListAppUpdateBranchesResponse = ListAppUpdateBranchesResponses[keyof ListAppUpdateBranchesResponses];
export type FindMissingAppUpdateFilesData = {
    body: MissingFilesRequestWritable;
    path: {
        applicationCode: string;
    };
    query?: never;
    url: '/api/app-updates/files/{applicationCode}/missing';
};
export type FindMissingAppUpdateFilesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type FindMissingAppUpdateFilesError = FindMissingAppUpdateFilesErrors[keyof FindMissingAppUpdateFilesErrors];
export type FindMissingAppUpdateFilesResponses = {
    /**
     * OK
     */
    200: MissingFilesResponse;
};
export type FindMissingAppUpdateFilesResponse = FindMissingAppUpdateFilesResponses[keyof FindMissingAppUpdateFilesResponses];
export type PutAppUpdateFileData = {
    body: Blob | File;
    path: {
        applicationCode: string;
        /**
         * Lower-case hex SHA-256 of the body
         */
        sha256: string;
    };
    query?: never;
    url: '/api/app-updates/files/{applicationCode}/{sha256}';
};
export type PutAppUpdateFileErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PutAppUpdateFileError = PutAppUpdateFileErrors[keyof PutAppUpdateFileErrors];
export type PutAppUpdateFileResponses = {
    /**
     * OK
     */
    200: FileStoredResponse;
};
export type PutAppUpdateFileResponse = PutAppUpdateFileResponses[keyof PutAppUpdateFileResponses];
export type ListAppInstallLinksData = {
    body?: never;
    path?: never;
    query: {
        applicationCode: string;
        appKey?: string;
    };
    url: '/api/app-updates/install-links';
};
export type ListAppInstallLinksErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListAppInstallLinksError = ListAppInstallLinksErrors[keyof ListAppInstallLinksErrors];
export type ListAppInstallLinksResponses = {
    /**
     * OK
     */
    200: AppInstallLinksResponse;
};
export type ListAppInstallLinksResponse = ListAppInstallLinksResponses[keyof ListAppInstallLinksResponses];
export type CreateAppInstallLinkData = {
    body: CreateInstallLinkRequestWritable;
    path?: never;
    query?: never;
    url: '/api/app-updates/install-links';
};
export type CreateAppInstallLinkErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateAppInstallLinkError = CreateAppInstallLinkErrors[keyof CreateAppInstallLinkErrors];
export type CreateAppInstallLinkResponses = {
    /**
     * Created
     */
    201: InstallLinkWithTokenResponse;
};
export type CreateAppInstallLinkResponse = CreateAppInstallLinkResponses[keyof CreateAppInstallLinkResponses];
export type RemoveAppInstallLinkData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/app-updates/install-links/{id}';
};
export type RemoveAppInstallLinkErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RemoveAppInstallLinkError = RemoveAppInstallLinkErrors[keyof RemoveAppInstallLinkErrors];
export type RemoveAppInstallLinkResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RemoveAppInstallLinkResponse = RemoveAppInstallLinkResponses[keyof RemoveAppInstallLinkResponses];
export type ReplaceAppInstallLinkData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/app-updates/install-links/{id}/replace';
};
export type ReplaceAppInstallLinkErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ReplaceAppInstallLinkError = ReplaceAppInstallLinkErrors[keyof ReplaceAppInstallLinkErrors];
export type ReplaceAppInstallLinkResponses = {
    /**
     * OK
     */
    200: InstallLinkWithTokenResponse;
};
export type ReplaceAppInstallLinkResponse = ReplaceAppInstallLinkResponses[keyof ReplaceAppInstallLinkResponses];
export type RollbackAppUpdatesData = {
    body: RollbackRequestWritable;
    path?: never;
    query?: never;
    url: '/api/app-updates/rollback';
};
export type RollbackAppUpdatesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RollbackAppUpdatesError = RollbackAppUpdatesErrors[keyof RollbackAppUpdatesErrors];
export type RollbackAppUpdatesResponses = {
    /**
     * OK
     */
    200: RollbackResponse;
};
export type RollbackAppUpdatesResponse = RollbackAppUpdatesResponses[keyof RollbackAppUpdatesResponses];
export type ListAppUpdatesData = {
    body?: never;
    path?: never;
    query: {
        applicationCode: string;
        appKey?: string;
        platform?: string;
        runtimeVersion?: string;
        channel?: string;
        page?: number;
        size?: number;
        limit?: number;
        pageSize?: number;
        page_size?: number;
    };
    url: '/api/app-updates/updates';
};
export type ListAppUpdatesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListAppUpdatesError = ListAppUpdatesErrors[keyof ListAppUpdatesErrors];
export type ListAppUpdatesResponses = {
    /**
     * OK
     */
    200: OffsetPageAppUpdateResponse;
};
export type ListAppUpdatesResponse = ListAppUpdatesResponses[keyof ListAppUpdatesResponses];
export type PublishAppUpdateData = {
    body: PublishUpdateRequestWritable;
    path?: never;
    query?: never;
    url: '/api/app-updates/updates';
};
export type PublishAppUpdateErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PublishAppUpdateError = PublishAppUpdateErrors[keyof PublishAppUpdateErrors];
export type PublishAppUpdateResponses = {
    /**
     * Created
     */
    201: AppUpdateResponse;
};
export type PublishAppUpdateResponse = PublishAppUpdateResponses[keyof PublishAppUpdateResponses];
export type GetAppUpdateData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/app-updates/updates/{id}';
};
export type GetAppUpdateErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetAppUpdateError = GetAppUpdateErrors[keyof GetAppUpdateErrors];
export type GetAppUpdateResponses = {
    /**
     * OK
     */
    200: AppUpdateDetailResponse;
};
export type GetAppUpdateResponse = GetAppUpdateResponses[keyof GetAppUpdateResponses];
export type RepublishAppUpdateData = {
    body: RepublishRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/app-updates/updates/{id}/republish';
};
export type RepublishAppUpdateErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RepublishAppUpdateError = RepublishAppUpdateErrors[keyof RepublishAppUpdateErrors];
export type RepublishAppUpdateResponses = {
    /**
     * Created
     */
    201: AppUpdateResponse;
};
export type RepublishAppUpdateResponse = RepublishAppUpdateResponses[keyof RepublishAppUpdateResponses];
export type SetAppUpdateRolloutData = {
    body: SetRolloutRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/app-updates/updates/{id}/rollout';
};
export type SetAppUpdateRolloutErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetAppUpdateRolloutError = SetAppUpdateRolloutErrors[keyof SetAppUpdateRolloutErrors];
export type SetAppUpdateRolloutResponses = {
    /**
     * OK
     */
    200: AppUpdateResponse;
};
export type SetAppUpdateRolloutResponse = SetAppUpdateRolloutResponses[keyof SetAppUpdateRolloutResponses];
export type ListApplicationsData = {
    body?: never;
    path?: never;
    query?: {
        type?: string;
        active?: string;
    };
    url: '/api/applications';
};
export type ListApplicationsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListApplicationsError = ListApplicationsErrors[keyof ListApplicationsErrors];
export type ListApplicationsResponses = {
    /**
     * OK
     */
    200: ApplicationListResponse;
};
export type ListApplicationsResponse = ListApplicationsResponses[keyof ListApplicationsResponses];
export type CreateApplicationData = {
    body: CreateApplicationRequestWritable;
    path?: never;
    query?: never;
    url: '/api/applications';
};
export type CreateApplicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateApplicationError = CreateApplicationErrors[keyof CreateApplicationErrors];
export type CreateApplicationResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateApplicationResponse = CreateApplicationResponses[keyof CreateApplicationResponses];
export type GetApplicationByCodeData = {
    body?: never;
    path: {
        code: string;
    };
    query?: never;
    url: '/api/applications/by-code/{code}';
};
export type GetApplicationByCodeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetApplicationByCodeError = GetApplicationByCodeErrors[keyof GetApplicationByCodeErrors];
export type GetApplicationByCodeResponses = {
    /**
     * OK
     */
    200: ApplicationResponse;
};
export type GetApplicationByCodeResponse = GetApplicationByCodeResponses[keyof GetApplicationByCodeResponses];
export type ListApplicationRolesData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/applications/by-id/{id}/roles';
};
export type ListApplicationRolesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListApplicationRolesError = ListApplicationRolesErrors[keyof ListApplicationRolesErrors];
export type ListApplicationRolesResponses = {
    /**
     * OK
     */
    200: ApplicationRolesResponse;
};
export type ListApplicationRolesResponse = ListApplicationRolesResponses[keyof ListApplicationRolesResponses];
export type ClaimClientOffboardingData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
        /**
         * The offboarding's id (cof_...)
         */
        offboardingId: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/client-offboardings/{offboardingId}/claim';
};
export type ClaimClientOffboardingErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ClaimClientOffboardingError = ClaimClientOffboardingErrors[keyof ClaimClientOffboardingErrors];
export type ClaimClientOffboardingResponses = {
    /**
     * OK
     */
    200: ClaimOffboardingResponse;
};
export type ClaimClientOffboardingResponse = ClaimClientOffboardingResponses[keyof ClaimClientOffboardingResponses];
export type ReportClientOffboardingData = {
    body: ReportOffboardingRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
        /**
         * The offboarding's id (cof_...)
         */
        offboardingId: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/client-offboardings/{offboardingId}/report';
};
export type ReportClientOffboardingErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ReportClientOffboardingError = ReportClientOffboardingErrors[keyof ReportClientOffboardingErrors];
export type ReportClientOffboardingResponses = {
    /**
     * OK
     */
    200: ReportOffboardingResponse;
};
export type ReportClientOffboardingResponse = ReportClientOffboardingResponses[keyof ReportClientOffboardingResponses];
export type ListClientStatesData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/client-states';
};
export type ListClientStatesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListClientStatesError = ListClientStatesErrors[keyof ListClientStatesErrors];
export type ListClientStatesResponses = {
    /**
     * OK
     */
    200: ClientStateListResponse;
};
export type ListClientStatesResponse = ListClientStatesResponses[keyof ListClientStatesResponses];
export type GetClientStateData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
        /**
         * The client's id (clt_...)
         */
        clientId: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/client-states/{clientId}';
};
export type GetClientStateErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetClientStateError = GetClientStateErrors[keyof GetClientStateErrors];
export type GetClientStateResponses = {
    /**
     * OK
     */
    200: ClientStateResponse;
};
export type GetClientStateResponse = GetClientStateResponses[keyof GetClientStateResponses];
export type SyncConnectionsData = {
    body: SyncConnectionsRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: {
        /**
         * Remove API/CODE connections not in the list
         */
        removeUnlisted?: boolean;
    };
    url: '/api/applications/{appCode}/connections/sync';
};
export type SyncConnectionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncConnectionsError = SyncConnectionsErrors[keyof SyncConnectionsErrors];
export type SyncConnectionsResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncConnectionsResponse = SyncConnectionsResponses[keyof SyncConnectionsResponses];
export type SyncDispatchPoolsData = {
    body: SyncDispatchPoolsRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: {
        /**
         * Archive pools not in the list
         */
        removeUnlisted?: boolean;
    };
    url: '/api/applications/{appCode}/dispatch-pools/sync';
};
export type SyncDispatchPoolsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncDispatchPoolsError = SyncDispatchPoolsErrors[keyof SyncDispatchPoolsErrors];
export type SyncDispatchPoolsResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncDispatchPoolsResponse = SyncDispatchPoolsResponses[keyof SyncDispatchPoolsResponses];
export type SyncAppDocsData = {
    body: SyncDocsRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/docs/sync';
};
export type SyncAppDocsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncAppDocsError = SyncAppDocsErrors[keyof SyncAppDocsErrors];
export type SyncAppDocsResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncAppDocsResponse = SyncAppDocsResponses[keyof SyncAppDocsResponses];
export type SyncEventTypesData = {
    body: SyncEventTypesRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: {
        /**
         * Remove API-sourced event types not in the list
         */
        removeUnlisted?: boolean;
    };
    url: '/api/applications/{appCode}/event-types/sync';
};
export type SyncEventTypesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncEventTypesError = SyncEventTypesErrors[keyof SyncEventTypesErrors];
export type SyncEventTypesResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncEventTypesResponse = SyncEventTypesResponses[keyof SyncEventTypesResponses];
export type ListApplicationFeatureFlagsData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/flags';
};
export type ListApplicationFeatureFlagsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListApplicationFeatureFlagsError = ListApplicationFeatureFlagsErrors[keyof ListApplicationFeatureFlagsErrors];
export type ListApplicationFeatureFlagsResponses = {
    /**
     * OK
     */
    200: ApplicationFlagListResponse;
};
export type ListApplicationFeatureFlagsResponse = ListApplicationFeatureFlagsResponses[keyof ListApplicationFeatureFlagsResponses];
export type GetFeatureFlagSnapshotData = {
    body?: never;
    headers?: {
        /**
         * ETag from a previous snapshot response; returns 304 when unchanged
         */
        'If-None-Match'?: string;
    };
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/flags/snapshot';
};
export type GetFeatureFlagSnapshotResponses = {
    /**
     * Current revisioned feature-flag snapshot
     */
    200: Snapshot;
};
export type GetFeatureFlagSnapshotResponse = GetFeatureFlagSnapshotResponses[keyof GetFeatureFlagSnapshotResponses];
export type SyncFeatureFlagsData = {
    body: SyncFlagsRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/flags/sync';
};
export type SyncFeatureFlagsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncFeatureFlagsError = SyncFeatureFlagsErrors[keyof SyncFeatureFlagsErrors];
export type SyncFeatureFlagsResponses = {
    /**
     * OK
     */
    200: SyncFlagsResponse;
};
export type SyncFeatureFlagsResponse = SyncFeatureFlagsResponses[keyof SyncFeatureFlagsResponses];
export type WatchFeatureFlagsData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/flags/watch';
};
export type WatchFeatureFlagsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type WatchFeatureFlagsError = WatchFeatureFlagsErrors[keyof WatchFeatureFlagsErrors];
export type WatchFeatureFlagsResponses = {
    /**
     * SSE stream of revision notifications
     */
    200: unknown;
};
export type DeleteOrphanFeatureFlagData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
        /**
         * Feature flag key
         */
        key: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/flags/{key}';
};
export type DeleteOrphanFeatureFlagErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteOrphanFeatureFlagError = DeleteOrphanFeatureFlagErrors[keyof DeleteOrphanFeatureFlagErrors];
export type DeleteOrphanFeatureFlagResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteOrphanFeatureFlagResponse = DeleteOrphanFeatureFlagResponses[keyof DeleteOrphanFeatureFlagResponses];
export type GetFeatureFlagData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
        /**
         * Feature flag key
         */
        key: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/flags/{key}';
};
export type GetFeatureFlagErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetFeatureFlagError = GetFeatureFlagErrors[keyof GetFeatureFlagErrors];
export type GetFeatureFlagResponses = {
    /**
     * OK
     */
    200: FlagDetailResponse;
};
export type GetFeatureFlagResponse = GetFeatureFlagResponses[keyof GetFeatureFlagResponses];
export type UpdateFeatureFlagData = {
    body: UpdateFlagRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
        /**
         * Feature flag key
         */
        key: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/flags/{key}';
};
export type UpdateFeatureFlagErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateFeatureFlagError = UpdateFeatureFlagErrors[keyof UpdateFeatureFlagErrors];
export type UpdateFeatureFlagResponses = {
    /**
     * OK
     */
    200: FlagDetailResponse;
};
export type UpdateFeatureFlagResponse = UpdateFeatureFlagResponses[keyof UpdateFeatureFlagResponses];
export type DeleteFeatureFlagClientOverrideData = {
    body?: never;
    headers?: {
        /**
         * Person the calling service account acts for, recorded in audit logs and domain events. Honoured only from service accounts.
         */
        'X-On-Behalf-Of'?: string;
    };
    path: {
        /**
         * Application code
         */
        appCode: string;
        /**
         * Feature flag key
         */
        key: string;
        /**
         * Client ID (clt_...) or client identifier slug
         */
        clientId: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/flags/{key}/clients/{clientId}';
};
export type DeleteFeatureFlagClientOverrideErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteFeatureFlagClientOverrideError = DeleteFeatureFlagClientOverrideErrors[keyof DeleteFeatureFlagClientOverrideErrors];
export type DeleteFeatureFlagClientOverrideResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteFeatureFlagClientOverrideResponse = DeleteFeatureFlagClientOverrideResponses[keyof DeleteFeatureFlagClientOverrideResponses];
export type SetFeatureFlagClientOverrideData = {
    body: SetClientOverrideRequestWritable;
    headers?: {
        /**
         * Person the calling service account acts for, recorded in audit logs and domain events. Honoured only from service accounts.
         */
        'X-On-Behalf-Of'?: string;
    };
    path: {
        /**
         * Application code
         */
        appCode: string;
        /**
         * Feature flag key
         */
        key: string;
        /**
         * Client ID (clt_...) or client identifier slug
         */
        clientId: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/flags/{key}/clients/{clientId}';
};
export type SetFeatureFlagClientOverrideErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetFeatureFlagClientOverrideError = SetFeatureFlagClientOverrideErrors[keyof SetFeatureFlagClientOverrideErrors];
export type SetFeatureFlagClientOverrideResponses = {
    /**
     * OK
     */
    200: ClientOverrideResponse;
};
export type SetFeatureFlagClientOverrideResponse = SetFeatureFlagClientOverrideResponses[keyof SetFeatureFlagClientOverrideResponses];
export type ListApplicationInvitationsData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: {
        /**
         * PENDING | EXPIRED; absent = both
         */
        status?: string;
        /**
         * 0-based page (default 0)
         */
        page?: number;
        /**
         * Page size (default 50, max 200)
         */
        pageSize?: number;
    };
    url: '/api/applications/{appCode}/invitations';
};
export type ListApplicationInvitationsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListApplicationInvitationsError = ListApplicationInvitationsErrors[keyof ListApplicationInvitationsErrors];
export type ListApplicationInvitationsResponses = {
    /**
     * OK
     */
    200: ApplicationInvitationList;
};
export type ListApplicationInvitationsResponse = ListApplicationInvitationsResponses[keyof ListApplicationInvitationsResponses];
export type RevokeApplicationInvitationData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
        id: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/invitations/{id}';
};
export type RevokeApplicationInvitationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevokeApplicationInvitationError = RevokeApplicationInvitationErrors[keyof RevokeApplicationInvitationErrors];
export type RevokeApplicationInvitationResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RevokeApplicationInvitationResponse = RevokeApplicationInvitationResponses[keyof RevokeApplicationInvitationResponses];
export type ResendApplicationInvitationData = {
    body: ResendInvitationRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
        /**
         * The invited user's id
         */
        id: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/invitations/{id}/resend';
};
export type ResendApplicationInvitationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ResendApplicationInvitationError = ResendApplicationInvitationErrors[keyof ResendApplicationInvitationErrors];
export type ResendApplicationInvitationResponses = {
    /**
     * OK
     */
    200: ResendInvitationResponse;
};
export type ResendApplicationInvitationResponse = ResendApplicationInvitationResponses[keyof ResendApplicationInvitationResponses];
export type SyncMailTypesData = {
    body: SyncMailTypesRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/mail-types/sync';
};
export type SyncMailTypesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncMailTypesError = SyncMailTypesErrors[keyof SyncMailTypesErrors];
export type SyncMailTypesResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncMailTypesResponse = SyncMailTypesResponses[keyof SyncMailTypesResponses];
export type GetMailSettingsData = {
    body?: never;
    path: {
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/mail/settings';
};
export type GetMailSettingsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetMailSettingsError = GetMailSettingsErrors[keyof GetMailSettingsErrors];
export type GetMailSettingsResponses = {
    /**
     * OK
     */
    200: MailSettings;
};
export type GetMailSettingsResponse = GetMailSettingsResponses[keyof GetMailSettingsResponses];
export type SetMailSettingsData = {
    body: MailSettingsWritable;
    path: {
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/mail/settings';
};
export type SetMailSettingsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetMailSettingsError = SetMailSettingsErrors[keyof SetMailSettingsErrors];
export type SetMailSettingsResponses = {
    /**
     * OK
     */
    200: unknown;
};
export type SyncMetersData = {
    body: SyncMetersRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/meters/sync';
};
export type SyncMetersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncMetersError = SyncMetersErrors[keyof SyncMetersErrors];
export type SyncMetersResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncMetersResponse = SyncMetersResponses[keyof SyncMetersResponses];
export type SyncOpenapiData = {
    body: SyncOpenapiRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/openapi/sync';
};
export type SyncOpenapiErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncOpenapiError = SyncOpenapiErrors[keyof SyncOpenapiErrors];
export type SyncOpenapiResponses = {
    /**
     * OK
     */
    200: SyncOpenApiSpecResponse;
};
export type SyncOpenapiResponse = SyncOpenapiResponses[keyof SyncOpenapiResponses];
export type SyncPrincipalsData = {
    body: SyncPrincipalsRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: {
        /**
         * Strip SDK_SYNC roles from unlisted principals
         */
        removeUnlisted?: boolean;
    };
    url: '/api/applications/{appCode}/principals/sync';
};
export type SyncPrincipalsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncPrincipalsError = SyncPrincipalsErrors[keyof SyncPrincipalsErrors];
export type SyncPrincipalsResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncPrincipalsResponse = SyncPrincipalsResponses[keyof SyncPrincipalsResponses];
export type SyncProcessesData = {
    body: SyncProcessesRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: {
        /**
         * Remove API/CODE processes not in the list
         */
        removeUnlisted?: boolean;
    };
    url: '/api/applications/{appCode}/processes/sync';
};
export type SyncProcessesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncProcessesError = SyncProcessesErrors[keyof SyncProcessesErrors];
export type SyncProcessesResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncProcessesResponse = SyncProcessesResponses[keyof SyncProcessesResponses];
export type GetPushSettingsData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/push/settings';
};
export type GetPushSettingsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetPushSettingsError = GetPushSettingsErrors[keyof GetPushSettingsErrors];
export type GetPushSettingsResponses = {
    /**
     * OK
     */
    200: PushSettingsResponse;
};
export type GetPushSettingsResponse = GetPushSettingsResponses[keyof GetPushSettingsResponses];
export type PutPushSettingsData = {
    body: PushSettingsWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/push/settings';
};
export type PutPushSettingsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PutPushSettingsError = PutPushSettingsErrors[keyof PutPushSettingsErrors];
export type PutPushSettingsResponses = {
    /**
     * OK
     */
    200: PushSettingsResponse;
};
export type PutPushSettingsResponse = PutPushSettingsResponses[keyof PutPushSettingsResponses];
export type SyncPushData = {
    body: SyncPushRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/push/sync';
};
export type SyncPushErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncPushError = SyncPushErrors[keyof SyncPushErrors];
export type SyncPushResponses = {
    /**
     * OK
     */
    200: PushSyncResponse;
};
export type SyncPushResponse = SyncPushResponses[keyof SyncPushResponses];
export type SyncResourcesData = {
    body: SyncResourcesRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/resources/sync';
};
export type SyncResourcesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncResourcesError = SyncResourcesErrors[keyof SyncResourcesErrors];
export type SyncResourcesResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncResourcesResponse = SyncResourcesResponses[keyof SyncResourcesResponses];
export type SyncRolesData = {
    body: SyncRolesRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: {
        /**
         * Remove SDK roles not in the list
         */
        removeUnlisted?: boolean;
    };
    url: '/api/applications/{appCode}/roles/sync';
};
export type SyncRolesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncRolesError = SyncRolesErrors[keyof SyncRolesErrors];
export type SyncRolesResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncRolesResponse = SyncRolesResponses[keyof SyncRolesResponses];
export type SyncScheduledJobsData = {
    body: SyncScheduledJobsRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/scheduled-jobs/sync';
};
export type SyncScheduledJobsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncScheduledJobsError = SyncScheduledJobsErrors[keyof SyncScheduledJobsErrors];
export type SyncScheduledJobsResponses = {
    /**
     * OK
     */
    200: SyncScheduledJobsResultResponse;
};
export type SyncScheduledJobsResponse = SyncScheduledJobsResponses[keyof SyncScheduledJobsResponses];
export type SyncSearchableKeysData = {
    body: SyncSearchableKeysRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: {
        /**
         * Remove the keys this application's sync created (source API) that are not in the list; keys declared in the console are never removed
         */
        removeUnlisted?: boolean;
    };
    url: '/api/applications/{appCode}/searchable-keys/sync';
};
export type SyncSearchableKeysErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncSearchableKeysError = SyncSearchableKeysErrors[keyof SyncSearchableKeysErrors];
export type SyncSearchableKeysResponses = {
    /**
     * OK
     */
    200: SyncSearchableKeysResponse;
};
export type SyncSearchableKeysResponse2 = SyncSearchableKeysResponses[keyof SyncSearchableKeysResponses];
export type SyncSubscriptionsData = {
    body: SyncSubscriptionsRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: {
        /**
         * Remove API/CODE subscriptions not in the list
         */
        removeUnlisted?: boolean;
    };
    url: '/api/applications/{appCode}/subscriptions/sync';
};
export type SyncSubscriptionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncSubscriptionsError = SyncSubscriptionsErrors[keyof SyncSubscriptionsErrors];
export type SyncSubscriptionsResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncSubscriptionsResponse = SyncSubscriptionsResponses[keyof SyncSubscriptionsResponses];
export type ListApplicationUsersData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: {
        /**
         * Case-insensitive substring of name or email
         */
        q?: string;
        /**
         * true | false; absent = both
         */
        active?: string;
        /**
         * Only users homed at this client
         */
        clientId?: string;
        /**
         * CSV of the application's roles; users holding any
         */
        roles?: string;
        /**
         * 0-based page (default 0)
         */
        page?: number;
        /**
         * Page size (default 50, max 200)
         */
        pageSize?: number;
        /**
         * name | email | createdAt (default createdAt)
         */
        sortField?: string;
        /**
         * asc | desc (default asc)
         */
        sortOrder?: string;
    };
    url: '/api/applications/{appCode}/users';
};
export type ListApplicationUsersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListApplicationUsersError = ListApplicationUsersErrors[keyof ListApplicationUsersErrors];
export type ListApplicationUsersResponses = {
    /**
     * OK
     */
    200: ApplicationUserList;
};
export type ListApplicationUsersResponse = ListApplicationUsersResponses[keyof ListApplicationUsersResponses];
export type InviteApplicationUserData = {
    body: InviteApplicationUserRequestWritable;
    path: {
        /**
         * Application code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/users';
};
export type InviteApplicationUserErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type InviteApplicationUserError = InviteApplicationUserErrors[keyof InviteApplicationUserErrors];
export type InviteApplicationUserResponses = {
    /**
     * Created
     */
    201: InviteApplicationUserResponse;
};
export type InviteApplicationUserResponse2 = InviteApplicationUserResponses[keyof InviteApplicationUserResponses];
export type GetApplicationUserData = {
    body?: never;
    path: {
        /**
         * Application code
         */
        appCode: string;
        id: string;
    };
    query?: never;
    url: '/api/applications/{appCode}/users/{id}';
};
export type GetApplicationUserErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetApplicationUserError = GetApplicationUserErrors[keyof GetApplicationUserErrors];
export type GetApplicationUserResponses = {
    /**
     * OK
     */
    200: ApplicationUser;
};
export type GetApplicationUserResponse = GetApplicationUserResponses[keyof GetApplicationUserResponses];
export type DeleteApplicationData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/applications/{id}';
};
export type DeleteApplicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteApplicationError = DeleteApplicationErrors[keyof DeleteApplicationErrors];
export type DeleteApplicationResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteApplicationResponse = DeleteApplicationResponses[keyof DeleteApplicationResponses];
export type GetApplicationData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/applications/{id}';
};
export type GetApplicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetApplicationError = GetApplicationErrors[keyof GetApplicationErrors];
export type GetApplicationResponses = {
    /**
     * OK
     */
    200: ApplicationResponse;
};
export type GetApplicationResponse = GetApplicationResponses[keyof GetApplicationResponses];
export type UpdateApplicationData = {
    body: UpdateApplicationRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/applications/{id}';
};
export type UpdateApplicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateApplicationError = UpdateApplicationErrors[keyof UpdateApplicationErrors];
export type UpdateApplicationResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateApplicationResponse = UpdateApplicationResponses[keyof UpdateApplicationResponses];
export type ActivateApplicationData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/applications/{id}/activate';
};
export type ActivateApplicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ActivateApplicationError = ActivateApplicationErrors[keyof ActivateApplicationErrors];
export type ActivateApplicationResponses = {
    /**
     * OK
     */
    200: ApplicationResponse;
};
export type ActivateApplicationResponse = ActivateApplicationResponses[keyof ActivateApplicationResponses];
export type ListApplicationClientConfigsData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/applications/{id}/clients';
};
export type ListApplicationClientConfigsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListApplicationClientConfigsError = ListApplicationClientConfigsErrors[keyof ListApplicationClientConfigsErrors];
export type ListApplicationClientConfigsResponses = {
    /**
     * OK
     */
    200: ClientConfigListResponse;
};
export type ListApplicationClientConfigsResponse = ListApplicationClientConfigsResponses[keyof ListApplicationClientConfigsResponses];
export type GetApplicationClientConfigData = {
    body?: never;
    path: {
        id: string;
        clientId: string;
    };
    query?: never;
    url: '/api/applications/{id}/clients/{clientId}';
};
export type GetApplicationClientConfigErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetApplicationClientConfigError = GetApplicationClientConfigErrors[keyof GetApplicationClientConfigErrors];
export type GetApplicationClientConfigResponses = {
    /**
     * OK
     */
    200: ClientConfigResponse;
};
export type GetApplicationClientConfigResponse = GetApplicationClientConfigResponses[keyof GetApplicationClientConfigResponses];
export type DisableApplicationForClientData = {
    body?: never;
    path: {
        id: string;
        clientId: string;
    };
    query?: never;
    url: '/api/applications/{id}/clients/{clientId}/disable';
};
export type DisableApplicationForClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DisableApplicationForClientError = DisableApplicationForClientErrors[keyof DisableApplicationForClientErrors];
export type DisableApplicationForClientResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DisableApplicationForClientResponse = DisableApplicationForClientResponses[keyof DisableApplicationForClientResponses];
export type EnableApplicationForClientData = {
    body?: never;
    path: {
        id: string;
        clientId: string;
    };
    query?: never;
    url: '/api/applications/{id}/clients/{clientId}/enable';
};
export type EnableApplicationForClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EnableApplicationForClientError = EnableApplicationForClientErrors[keyof EnableApplicationForClientErrors];
export type EnableApplicationForClientResponses = {
    /**
     * No Content
     */
    204: void;
};
export type EnableApplicationForClientResponse = EnableApplicationForClientResponses[keyof EnableApplicationForClientResponses];
export type DeactivateApplicationData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/applications/{id}/deactivate';
};
export type DeactivateApplicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeactivateApplicationError = DeactivateApplicationErrors[keyof DeactivateApplicationErrors];
export type DeactivateApplicationResponses = {
    /**
     * OK
     */
    200: ApplicationResponse;
};
export type DeactivateApplicationResponse = DeactivateApplicationResponses[keyof DeactivateApplicationResponses];
export type ProvisionApplicationLoginClientData = {
    body: ProvisionLoginClientRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/applications/{id}/provision-login-client';
};
export type ProvisionApplicationLoginClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ProvisionApplicationLoginClientError = ProvisionApplicationLoginClientErrors[keyof ProvisionApplicationLoginClientErrors];
export type ProvisionApplicationLoginClientResponses = {
    /**
     * Created
     */
    201: ApplicationProvisionLoginClientResponse;
};
export type ProvisionApplicationLoginClientResponse = ProvisionApplicationLoginClientResponses[keyof ProvisionApplicationLoginClientResponses];
export type ProvisionApplicationServiceAccountData = {
    body?: ProvisionServiceAccountRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/applications/{id}/provision-service-account';
};
export type ProvisionApplicationServiceAccountErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ProvisionApplicationServiceAccountError = ProvisionApplicationServiceAccountErrors[keyof ProvisionApplicationServiceAccountErrors];
export type ProvisionApplicationServiceAccountResponses = {
    /**
     * Created
     */
    201: ApplicationProvisionServiceAccountResponse;
};
export type ProvisionApplicationServiceAccountResponse = ProvisionApplicationServiceAccountResponses[keyof ProvisionApplicationServiceAccountResponses];
export type GetApplicationServiceAccountData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/applications/{id}/service-account';
};
export type GetApplicationServiceAccountErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetApplicationServiceAccountError = GetApplicationServiceAccountErrors[keyof GetApplicationServiceAccountErrors];
export type GetApplicationServiceAccountResponses = {
    /**
     * OK
     */
    200: ServiceAccountResponse;
};
export type GetApplicationServiceAccountResponse = GetApplicationServiceAccountResponses[keyof GetApplicationServiceAccountResponses];
export type AttachApplicationServiceAccountData = {
    body: AttachServiceAccountRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/applications/{id}/service-account';
};
export type AttachApplicationServiceAccountErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AttachApplicationServiceAccountError = AttachApplicationServiceAccountErrors[keyof AttachApplicationServiceAccountErrors];
export type AttachApplicationServiceAccountResponses = {
    /**
     * No Content
     */
    204: void;
};
export type AttachApplicationServiceAccountResponse = AttachApplicationServiceAccountResponses[keyof AttachApplicationServiceAccountResponses];
export type ListAuditLogsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Opaque cursor from a previous page's nextCursor
         */
        after?: string;
        /**
         * Page size (default 50, capped at 200)
         */
        pageSize?: number;
        entityType?: string;
        entityId?: string;
        principalId?: string;
        operation?: string;
        /**
         * CSV of application ids
         */
        applicationIds?: string;
        /**
         * CSV of client ids
         */
        clientIds?: string;
    };
    url: '/api/audit-logs';
};
export type ListAuditLogsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListAuditLogsError = ListAuditLogsErrors[keyof ListAuditLogsErrors];
export type ListAuditLogsResponses = {
    /**
     * OK
     */
    200: AuditLogListResponse;
};
export type ListAuditLogsResponse = ListAuditLogsResponses[keyof ListAuditLogsResponses];
export type AuditLogApplicationIdsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/audit-logs/application-ids';
};
export type AuditLogApplicationIdsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AuditLogApplicationIdsError = AuditLogApplicationIdsErrors[keyof AuditLogApplicationIdsErrors];
export type AuditLogApplicationIdsResponses = {
    /**
     * OK
     */
    200: AuditLogApplicationIdsResponse;
};
export type AuditLogApplicationIdsResponse2 = AuditLogApplicationIdsResponses[keyof AuditLogApplicationIdsResponses];
export type AuditLogClientIdsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/audit-logs/client-ids';
};
export type AuditLogClientIdsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AuditLogClientIdsError = AuditLogClientIdsErrors[keyof AuditLogClientIdsErrors];
export type AuditLogClientIdsResponses = {
    /**
     * OK
     */
    200: AuditLogClientIdsResponse;
};
export type AuditLogClientIdsResponse2 = AuditLogClientIdsResponses[keyof AuditLogClientIdsResponses];
export type AuditLogEntityTypesData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/audit-logs/entity-types';
};
export type AuditLogEntityTypesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AuditLogEntityTypesError = AuditLogEntityTypesErrors[keyof AuditLogEntityTypesErrors];
export type AuditLogEntityTypesResponses = {
    /**
     * OK
     */
    200: AuditLogEntityTypesResponse;
};
export type AuditLogEntityTypesResponse2 = AuditLogEntityTypesResponses[keyof AuditLogEntityTypesResponses];
export type AuditLogsByEntityData = {
    body?: never;
    path: {
        entityType: string;
        entityId: string;
    };
    query?: never;
    url: '/api/audit-logs/entity/{entityType}/{entityId}';
};
export type AuditLogsByEntityErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AuditLogsByEntityError = AuditLogsByEntityErrors[keyof AuditLogsByEntityErrors];
export type AuditLogsByEntityResponses = {
    /**
     * OK
     */
    200: AuditLogListResponse;
};
export type AuditLogsByEntityResponse = AuditLogsByEntityResponses[keyof AuditLogsByEntityResponses];
export type ExportAuditLogsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Export format: json (default) or zip (signed ZIP bundle with META-INF/signature.fcsig.json)
         */
        format?: '' | 'json' | 'zip';
        /**
         * Require or disable fc-file-sig/v1 signing (defaults to signed when FC_EXPORT_SIGNING_KEY_PATH is configured)
         */
        signed?: '' | 'true' | 'false';
        /**
         * Maximum rows to export (default 1000, max 10000)
         */
        limit?: number;
        entityType?: string;
        entityId?: string;
        principalId?: string;
        operation?: string;
        /**
         * CSV of application ids
         */
        applicationIds?: string;
        /**
         * CSV of client ids
         */
        clientIds?: string;
    };
    url: '/api/audit-logs/export';
};
export type ExportAuditLogsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ExportAuditLogsError = ExportAuditLogsErrors[keyof ExportAuditLogsErrors];
export type ExportAuditLogsResponses = {
    /**
     * Audit log export payload (application/json with optional fc-file-sig/v1 headers, or application/zip carrying META-INF/signature.fcsig.json)
     */
    200: string;
};
export type ExportAuditLogsResponse = ExportAuditLogsResponses[keyof ExportAuditLogsResponses];
export type AuditLogOperationsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/audit-logs/operations';
};
export type AuditLogOperationsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AuditLogOperationsError = AuditLogOperationsErrors[keyof AuditLogOperationsErrors];
export type AuditLogOperationsResponses = {
    /**
     * OK
     */
    200: AuditLogOperationsResponse;
};
export type AuditLogOperationsResponse2 = AuditLogOperationsResponses[keyof AuditLogOperationsResponses];
export type AuditLogsByPrincipalData = {
    body?: never;
    path: {
        principalId: string;
    };
    query?: never;
    url: '/api/audit-logs/principal/{principalId}';
};
export type AuditLogsByPrincipalErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AuditLogsByPrincipalError = AuditLogsByPrincipalErrors[keyof AuditLogsByPrincipalErrors];
export type AuditLogsByPrincipalResponses = {
    /**
     * OK
     */
    200: AuditLogListResponse;
};
export type AuditLogsByPrincipalResponse = AuditLogsByPrincipalResponses[keyof AuditLogsByPrincipalResponses];
export type ListAuditLogsRecentData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Opaque cursor from a previous page's nextCursor
         */
        after?: string;
        /**
         * Page size (default 50, capped at 200)
         */
        pageSize?: number;
        entityType?: string;
        entityId?: string;
        principalId?: string;
        operation?: string;
        /**
         * CSV of application ids
         */
        applicationIds?: string;
        /**
         * CSV of client ids
         */
        clientIds?: string;
    };
    url: '/api/audit-logs/recent';
};
export type ListAuditLogsRecentErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListAuditLogsRecentError = ListAuditLogsRecentErrors[keyof ListAuditLogsRecentErrors];
export type ListAuditLogsRecentResponses = {
    /**
     * OK
     */
    200: AuditLogListResponse;
};
export type ListAuditLogsRecentResponse = ListAuditLogsRecentResponses[keyof ListAuditLogsRecentResponses];
export type GetAuditLogData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/audit-logs/{id}';
};
export type GetAuditLogErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetAuditLogError = GetAuditLogErrors[keyof GetAuditLogErrors];
export type GetAuditLogResponses = {
    /**
     * OK
     */
    200: AuditLogResponse;
};
export type GetAuditLogResponse = GetAuditLogResponses[keyof GetAuditLogResponses];
export type ListAuthConfigsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/auth-configs';
};
export type ListAuthConfigsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListAuthConfigsError = ListAuthConfigsErrors[keyof ListAuthConfigsErrors];
export type ListAuthConfigsResponses = {
    /**
     * OK
     */
    200: AuthConfigListResponse;
};
export type ListAuthConfigsResponse = ListAuthConfigsResponses[keyof ListAuthConfigsResponses];
export type CreateAuthConfigData = {
    body: CreateAuthConfigRequestWritable;
    path?: never;
    query?: never;
    url: '/api/auth-configs';
};
export type CreateAuthConfigErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateAuthConfigError = CreateAuthConfigErrors[keyof CreateAuthConfigErrors];
export type CreateAuthConfigResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateAuthConfigResponse = CreateAuthConfigResponses[keyof CreateAuthConfigResponses];
export type DeleteAuthConfigData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/auth-configs/{id}';
};
export type DeleteAuthConfigErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteAuthConfigError = DeleteAuthConfigErrors[keyof DeleteAuthConfigErrors];
export type DeleteAuthConfigResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteAuthConfigResponse = DeleteAuthConfigResponses[keyof DeleteAuthConfigResponses];
export type UpdateAuthConfigData = {
    body: UpdateAuthConfigRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/auth-configs/{id}';
};
export type UpdateAuthConfigErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateAuthConfigError = UpdateAuthConfigErrors[keyof UpdateAuthConfigErrors];
export type UpdateAuthConfigResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateAuthConfigResponse = UpdateAuthConfigResponses[keyof UpdateAuthConfigResponses];
export type ListClientsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/clients';
};
export type ListClientsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListClientsError = ListClientsErrors[keyof ListClientsErrors];
export type ListClientsResponses = {
    /**
     * OK
     */
    200: ClientListResponse;
};
export type ListClientsResponse = ListClientsResponses[keyof ListClientsResponses];
export type CreateClientData = {
    body: CreateClientRequestWritable;
    path?: never;
    query?: never;
    url: '/api/clients';
};
export type CreateClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateClientError = CreateClientErrors[keyof CreateClientErrors];
export type CreateClientResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateClientResponse = CreateClientResponses[keyof CreateClientResponses];
export type GetClientByIdentifierData = {
    body?: never;
    path: {
        identifier: string;
    };
    query?: never;
    url: '/api/clients/by-identifier/{identifier}';
};
export type GetClientByIdentifierErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetClientByIdentifierError = GetClientByIdentifierErrors[keyof GetClientByIdentifierErrors];
export type GetClientByIdentifierResponses = {
    /**
     * OK
     */
    200: ClientResponse;
};
export type GetClientByIdentifierResponse = GetClientByIdentifierResponses[keyof GetClientByIdentifierResponses];
export type SearchClientsByQueryData = {
    body?: never;
    path?: never;
    query?: {
        q?: string;
    };
    url: '/api/clients/search';
};
export type SearchClientsByQueryErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SearchClientsByQueryError = SearchClientsByQueryErrors[keyof SearchClientsByQueryErrors];
export type SearchClientsByQueryResponses = {
    /**
     * OK
     */
    200: ClientListResponse;
};
export type SearchClientsByQueryResponse = SearchClientsByQueryResponses[keyof SearchClientsByQueryResponses];
export type SearchClientsData = {
    body: SearchClientRequestWritable;
    path?: never;
    query?: never;
    url: '/api/clients/search';
};
export type SearchClientsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SearchClientsError = SearchClientsErrors[keyof SearchClientsErrors];
export type SearchClientsResponses = {
    /**
     * OK
     */
    200: ClientListResponse;
};
export type SearchClientsResponse = SearchClientsResponses[keyof SearchClientsResponses];
export type ListClientFeatureFlagsData = {
    body?: never;
    path: {
        /**
         * Client ID (clt_...) or client identifier slug
         */
        clientId: string;
    };
    query?: never;
    url: '/api/clients/{clientId}/flags';
};
export type ListClientFeatureFlagsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListClientFeatureFlagsError = ListClientFeatureFlagsErrors[keyof ListClientFeatureFlagsErrors];
export type ListClientFeatureFlagsResponses = {
    /**
     * OK
     */
    200: ClientFlagListResponse;
};
export type ListClientFeatureFlagsResponse = ListClientFeatureFlagsResponses[keyof ListClientFeatureFlagsResponses];
export type DeleteClientData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/clients/{id}';
};
export type DeleteClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteClientError = DeleteClientErrors[keyof DeleteClientErrors];
export type DeleteClientResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteClientResponse = DeleteClientResponses[keyof DeleteClientResponses];
export type GetClientData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/clients/{id}';
};
export type GetClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetClientError = GetClientErrors[keyof GetClientErrors];
export type GetClientResponses = {
    /**
     * OK
     */
    200: ClientResponse;
};
export type GetClientResponse = GetClientResponses[keyof GetClientResponses];
export type UpdateClientData = {
    body: UpdateClientRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/clients/{id}';
};
export type UpdateClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateClientError = UpdateClientErrors[keyof UpdateClientErrors];
export type UpdateClientResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateClientResponse = UpdateClientResponses[keyof UpdateClientResponses];
export type ActivateClientData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/clients/{id}/activate';
};
export type ActivateClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ActivateClientError = ActivateClientErrors[keyof ActivateClientErrors];
export type ActivateClientResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type ActivateClientResponse = ActivateClientResponses[keyof ActivateClientResponses];
export type GetClientApplicationsData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/clients/{id}/applications';
};
export type GetClientApplicationsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetClientApplicationsError = GetClientApplicationsErrors[keyof GetClientApplicationsErrors];
export type GetClientApplicationsResponses = {
    /**
     * OK
     */
    200: ClientApplicationsResponse;
};
export type GetClientApplicationsResponse = GetClientApplicationsResponses[keyof GetClientApplicationsResponses];
export type UpdateClientApplicationsData = {
    body: UpdateClientApplicationsRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/clients/{id}/applications';
};
export type UpdateClientApplicationsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateClientApplicationsError = UpdateClientApplicationsErrors[keyof UpdateClientApplicationsErrors];
export type UpdateClientApplicationsResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateClientApplicationsResponse = UpdateClientApplicationsResponses[keyof UpdateClientApplicationsResponses];
export type DisableClientApplicationData = {
    body?: never;
    path: {
        id: string;
        applicationId: string;
    };
    query?: never;
    url: '/api/clients/{id}/applications/{applicationId}/disable';
};
export type DisableClientApplicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DisableClientApplicationError = DisableClientApplicationErrors[keyof DisableClientApplicationErrors];
export type DisableClientApplicationResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DisableClientApplicationResponse = DisableClientApplicationResponses[keyof DisableClientApplicationResponses];
export type EnableClientApplicationData = {
    body?: never;
    path: {
        id: string;
        applicationId: string;
    };
    query?: never;
    url: '/api/clients/{id}/applications/{applicationId}/enable';
};
export type EnableClientApplicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EnableClientApplicationError = EnableClientApplicationErrors[keyof EnableClientApplicationErrors];
export type EnableClientApplicationResponses = {
    /**
     * No Content
     */
    204: void;
};
export type EnableClientApplicationResponse = EnableClientApplicationResponses[keyof EnableClientApplicationResponses];
export type DeactivateClientData = {
    body: StatusChangeRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/clients/{id}/deactivate';
};
export type DeactivateClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeactivateClientError = DeactivateClientErrors[keyof DeactivateClientErrors];
export type DeactivateClientResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type DeactivateClientResponse = DeactivateClientResponses[keyof DeactivateClientResponses];
export type AddClientNoteData = {
    body: AddNoteRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/clients/{id}/notes';
};
export type AddClientNoteErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AddClientNoteError = AddClientNoteErrors[keyof AddClientNoteErrors];
export type AddClientNoteResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type AddClientNoteResponse = AddClientNoteResponses[keyof AddClientNoteResponses];
export type ListClientOffboardingsData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/clients/{id}/offboardings';
};
export type ListClientOffboardingsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListClientOffboardingsError = ListClientOffboardingsErrors[keyof ListClientOffboardingsErrors];
export type ListClientOffboardingsResponses = {
    /**
     * OK
     */
    200: OffboardingListResponse;
};
export type ListClientOffboardingsResponse = ListClientOffboardingsResponses[keyof ListClientOffboardingsResponses];
export type AnnounceClientOffboardingData = {
    body: AnnounceOffboardingRequestWritable;
    path: {
        /**
         * The client's id (clt_...)
         */
        id: string;
    };
    query?: never;
    url: '/api/clients/{id}/offboardings';
};
export type AnnounceClientOffboardingErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AnnounceClientOffboardingError = AnnounceClientOffboardingErrors[keyof AnnounceClientOffboardingErrors];
export type AnnounceClientOffboardingResponses = {
    /**
     * Created
     */
    201: OffboardingListResponse;
};
export type AnnounceClientOffboardingResponse = AnnounceClientOffboardingResponses[keyof AnnounceClientOffboardingResponses];
export type CancelClientOffboardingData = {
    body?: never;
    path: {
        /**
         * The client's id (clt_...)
         */
        id: string;
        /**
         * The offboarding's id (cof_...)
         */
        offboardingId: string;
    };
    query?: never;
    url: '/api/clients/{id}/offboardings/{offboardingId}/cancel';
};
export type CancelClientOffboardingErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CancelClientOffboardingError = CancelClientOffboardingErrors[keyof CancelClientOffboardingErrors];
export type CancelClientOffboardingResponses = {
    /**
     * OK
     */
    200: OffboardingResponse;
};
export type CancelClientOffboardingResponse = CancelClientOffboardingResponses[keyof CancelClientOffboardingResponses];
export type SuspendClientData = {
    body: SuspendClientRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/clients/{id}/suspend';
};
export type SuspendClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SuspendClientError = SuspendClientErrors[keyof SuspendClientErrors];
export type SuspendClientResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type SuspendClientResponse = SuspendClientResponses[keyof SuspendClientResponses];
export type DeletePlatformConfigPropertyData = {
    body?: never;
    headers?: {
        /**
         * Who the calling service account acts for (for example the application's signed-in user), recorded in the platform's audit row. Honoured only from a service account; ignored from anyone else. At most 256 printable characters.
         */
        'X-On-Behalf-Of'?: string;
    };
    path: {
        app: string;
        section: string;
        property: string;
    };
    query?: {
        /**
         * Scope to one client: the client's id (clt_...) or its identifier (e.g. acme). The platform stores the id, so both name the same value. Omit for the application's global value. An unknown client is 404.
         */
        clientId?: string;
    };
    url: '/api/config/{app}/{section}/{property}';
};
export type DeletePlatformConfigPropertyErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeletePlatformConfigPropertyError = DeletePlatformConfigPropertyErrors[keyof DeletePlatformConfigPropertyErrors];
export type DeletePlatformConfigPropertyResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeletePlatformConfigPropertyResponse = DeletePlatformConfigPropertyResponses[keyof DeletePlatformConfigPropertyResponses];
export type GetPlatformConfigPropertyData = {
    body?: never;
    path: {
        app: string;
        section: string;
        property: string;
    };
    query?: {
        /**
         * Scope to one client: the client's id (clt_...) or its identifier (e.g. acme). The platform stores the id, so both name the same value. Omit for the application's global value. An unknown client is 404.
         */
        clientId?: string;
    };
    url: '/api/config/{app}/{section}/{property}';
};
export type GetPlatformConfigPropertyErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetPlatformConfigPropertyError = GetPlatformConfigPropertyErrors[keyof GetPlatformConfigPropertyErrors];
export type GetPlatformConfigPropertyResponses = {
    /**
     * OK
     */
    200: ConfigResponse;
};
export type GetPlatformConfigPropertyResponse = GetPlatformConfigPropertyResponses[keyof GetPlatformConfigPropertyResponses];
export type SetPlatformConfigPropertyData = {
    body: SetPropertyRequestWritable;
    headers?: {
        /**
         * Who the calling service account acts for (for example the application's signed-in user), recorded in the platform's audit row. Honoured only from a service account; ignored from anyone else. At most 256 printable characters.
         */
        'X-On-Behalf-Of'?: string;
    };
    path: {
        app: string;
        section: string;
        property: string;
    };
    query?: {
        /**
         * Scope to one client: the client's id (clt_...) or its identifier (e.g. acme); the platform stores the id. Omit for the application's global value. An unknown client is 404.
         */
        clientId?: string;
    };
    url: '/api/config/{app}/{section}/{property}';
};
export type SetPlatformConfigPropertyErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetPlatformConfigPropertyError = SetPlatformConfigPropertyErrors[keyof SetPlatformConfigPropertyErrors];
export type SetPlatformConfigPropertyResponses = {
    /**
     * OK
     */
    200: ConfigResponse;
};
export type SetPlatformConfigPropertyResponse = SetPlatformConfigPropertyResponses[keyof SetPlatformConfigPropertyResponses];
export type RevealPlatformConfigSecretData = {
    body?: never;
    headers?: {
        /**
         * Who the calling service account acts for (for example the application's signed-in user), recorded in the platform's audit row. Honoured only from a service account; ignored from anyone else. At most 256 printable characters.
         */
        'X-On-Behalf-Of'?: string;
    };
    path: {
        app: string;
        section: string;
        property: string;
    };
    query?: {
        /**
         * Scope to one client: the client's id (clt_...) or its identifier (e.g. acme). The platform stores the id, so both name the same value. Omit for the application's global value. An unknown client is 404.
         */
        clientId?: string;
    };
    url: '/api/config/{app}/{section}/{property}/secret';
};
export type RevealPlatformConfigSecretErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevealPlatformConfigSecretError = RevealPlatformConfigSecretErrors[keyof RevealPlatformConfigSecretErrors];
export type RevealPlatformConfigSecretResponses = {
    /**
     * OK
     */
    200: SecretResponse;
};
export type RevealPlatformConfigSecretResponse = RevealPlatformConfigSecretResponses[keyof RevealPlatformConfigSecretResponses];
export type ListConnectionsData = {
    body?: never;
    path?: never;
    query?: {
        status?: string;
        clientId?: string;
    };
    url: '/api/connections';
};
export type ListConnectionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListConnectionsError = ListConnectionsErrors[keyof ListConnectionsErrors];
export type ListConnectionsResponses = {
    /**
     * OK
     */
    200: ConnectionListResponse;
};
export type ListConnectionsResponse = ListConnectionsResponses[keyof ListConnectionsResponses];
export type CreateConnectionData = {
    body: CreateConnectionRequestWritable;
    path?: never;
    query?: never;
    url: '/api/connections';
};
export type CreateConnectionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateConnectionError = CreateConnectionErrors[keyof CreateConnectionErrors];
export type CreateConnectionResponses = {
    /**
     * Created
     */
    201: ConnectionResponse;
};
export type CreateConnectionResponse = CreateConnectionResponses[keyof CreateConnectionResponses];
export type DeleteConnectionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/connections/{id}';
};
export type DeleteConnectionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteConnectionError = DeleteConnectionErrors[keyof DeleteConnectionErrors];
export type DeleteConnectionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteConnectionResponse = DeleteConnectionResponses[keyof DeleteConnectionResponses];
export type GetConnectionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/connections/{id}';
};
export type GetConnectionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetConnectionError = GetConnectionErrors[keyof GetConnectionErrors];
export type GetConnectionResponses = {
    /**
     * OK
     */
    200: ConnectionResponse;
};
export type GetConnectionResponse = GetConnectionResponses[keyof GetConnectionResponses];
export type UpdateConnectionData = {
    body: UpdateConnectionRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/connections/{id}';
};
export type UpdateConnectionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateConnectionError = UpdateConnectionErrors[keyof UpdateConnectionErrors];
export type UpdateConnectionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateConnectionResponse = UpdateConnectionResponses[keyof UpdateConnectionResponses];
export type ActivateConnectionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/connections/{id}/activate';
};
export type ActivateConnectionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ActivateConnectionError = ActivateConnectionErrors[keyof ActivateConnectionErrors];
export type ActivateConnectionResponses = {
    /**
     * OK
     */
    200: ConnectionResponse;
};
export type ActivateConnectionResponse = ActivateConnectionResponses[keyof ActivateConnectionResponses];
export type DisableConnectionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/connections/{id}/disable';
};
export type DisableConnectionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DisableConnectionError = DisableConnectionErrors[keyof DisableConnectionErrors];
export type DisableConnectionResponses = {
    /**
     * OK
     */
    200: ConnectionResponse;
};
export type DisableConnectionResponse = DisableConnectionResponses[keyof DisableConnectionResponses];
export type EnableConnectionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/connections/{id}/enable';
};
export type EnableConnectionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EnableConnectionError = EnableConnectionErrors[keyof EnableConnectionErrors];
export type EnableConnectionResponses = {
    /**
     * OK
     */
    200: ConnectionResponse;
};
export type EnableConnectionResponse = EnableConnectionResponses[keyof EnableConnectionResponses];
export type PauseConnectionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/connections/{id}/pause';
};
export type PauseConnectionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PauseConnectionError = PauseConnectionErrors[keyof PauseConnectionErrors];
export type PauseConnectionResponses = {
    /**
     * OK
     */
    200: ConnectionResponse;
};
export type PauseConnectionResponse = PauseConnectionResponses[keyof PauseConnectionResponses];
export type ListDispatchJobDescriptorsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Filter by application code
         */
        application?: string;
    };
    url: '/api/dispatch-job-descriptors';
};
export type ListDispatchJobDescriptorsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListDispatchJobDescriptorsError = ListDispatchJobDescriptorsErrors[keyof ListDispatchJobDescriptorsErrors];
export type ListDispatchJobDescriptorsResponses = {
    /**
     * OK
     */
    200: DispatchJobDescriptorListResponse;
};
export type ListDispatchJobDescriptorsResponse = ListDispatchJobDescriptorsResponses[keyof ListDispatchJobDescriptorsResponses];
export type CreateDispatchJobDescriptorData = {
    body: CreateDispatchJobDescriptorRequestWritable;
    path?: never;
    query?: never;
    url: '/api/dispatch-job-descriptors';
};
export type CreateDispatchJobDescriptorErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateDispatchJobDescriptorError = CreateDispatchJobDescriptorErrors[keyof CreateDispatchJobDescriptorErrors];
export type CreateDispatchJobDescriptorResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateDispatchJobDescriptorResponse = CreateDispatchJobDescriptorResponses[keyof CreateDispatchJobDescriptorResponses];
export type DeleteDispatchJobDescriptorData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-job-descriptors/{id}';
};
export type DeleteDispatchJobDescriptorErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteDispatchJobDescriptorError = DeleteDispatchJobDescriptorErrors[keyof DeleteDispatchJobDescriptorErrors];
export type DeleteDispatchJobDescriptorResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteDispatchJobDescriptorResponse = DeleteDispatchJobDescriptorResponses[keyof DeleteDispatchJobDescriptorResponses];
export type GetDispatchJobDescriptorData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-job-descriptors/{id}';
};
export type GetDispatchJobDescriptorErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetDispatchJobDescriptorError = GetDispatchJobDescriptorErrors[keyof GetDispatchJobDescriptorErrors];
export type GetDispatchJobDescriptorResponses = {
    /**
     * OK
     */
    200: DispatchJobDescriptorResponse;
};
export type GetDispatchJobDescriptorResponse = GetDispatchJobDescriptorResponses[keyof GetDispatchJobDescriptorResponses];
export type UpdateDispatchJobDescriptorData = {
    body: UpdateDispatchJobDescriptorRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-job-descriptors/{id}';
};
export type UpdateDispatchJobDescriptorErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateDispatchJobDescriptorError = UpdateDispatchJobDescriptorErrors[keyof UpdateDispatchJobDescriptorErrors];
export type UpdateDispatchJobDescriptorResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateDispatchJobDescriptorResponse = UpdateDispatchJobDescriptorResponses[keyof UpdateDispatchJobDescriptorResponses];
export type ListDispatchJobsData = {
    body?: never;
    path?: never;
    query?: {
        status?: string;
        clientId?: string;
        dispatchPoolId?: string;
        subscriptionId?: string;
        code?: string;
        /**
         * RFC3339 timestamp
         */
        since?: string;
        /**
         * RFC3339 timestamp
         */
        until?: string;
        /**
         * Message group, exact; a trailing * makes it a prefix. A bare exact event group also matches its per-subscription fan-out form (<group>:<subscriptionId>) across subscriptions.
         */
        messageGroup?: string;
        /**
         * CSV of client ids
         */
        clientIds?: string;
        /**
         * CSV of statuses
         */
        statuses?: string;
        /**
         * CSV of application codes
         */
        applications?: string;
        /**
         * CSV of subdomains
         */
        subdomains?: string;
        /**
         * CSV of aggregates
         */
        aggregates?: string;
        /**
         * CSV of codes
         */
        codes?: string;
        /**
         * Free-text source filter
         */
        source?: string;
        /**
         * Exact event type. A job's code is its event type for a job raised by an event (and the caller's own job code for an SDK or function-dispatched job), so this filters the same column as code, by an index that also orders by createdAt. Combines with eventTypes and codes (all must hold).
         */
        eventType?: string;
        /**
         * CSV of event types (at most 10; more is 400 TOO_MANY_EVENT_TYPES)
         */
        eventTypes?: string;
        /**
         * CSV of subscription ids (at most 50; more is 400 TOO_MANY_SUBSCRIPTION_IDS). Combines with subscriptionId.
         */
        subscriptionIds?: string;
        /**
         * Subscription code, exact; a trailing * makes it a prefix. Resolved to subscription ids first (400 TOO_MANY_MATCHES past 200); a code that matches nothing lists no jobs.
         */
        subscriptionCode?: string;
        /**
         * Subscription name, exact and case-insensitive; a trailing * makes it a prefix. Resolved like subscriptionCode.
         */
        subscriptionName?: string;
        /**
         * Jobs delivered through this connection: the jobs of its subscriptions and the jobs that name the connection themselves (function dispatch).
         */
        connectionId?: string;
        /**
         * Connection code, exact; a trailing * makes it a prefix. Resolved to connection ids first (400 TOO_MANY_MATCHES past 50); a code that matches nothing lists no jobs.
         */
        connectionCode?: string;
        limit?: number;
        offset?: number;
        /**
         * Max rows (default 50, max 1000)
         */
        size?: number;
        /**
         * createdAt.asc | createdAt.desc (default)
         */
        sort?: string;
    };
    url: '/api/dispatch-jobs';
};
export type ListDispatchJobsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListDispatchJobsError = ListDispatchJobsErrors[keyof ListDispatchJobsErrors];
export type ListDispatchJobsResponses = {
    /**
     * OK
     */
    200: Array<DispatchJobRead>;
};
export type ListDispatchJobsResponse = ListDispatchJobsResponses[keyof ListDispatchJobsResponses];
export type DispatchJobsByEventAliasData = {
    body?: never;
    path: {
        eventId: string;
    };
    query?: never;
    url: '/api/dispatch-jobs/by-event/{eventId}';
};
export type DispatchJobsByEventAliasErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DispatchJobsByEventAliasError = DispatchJobsByEventAliasErrors[keyof DispatchJobsByEventAliasErrors];
export type DispatchJobsByEventAliasResponses = {
    /**
     * OK
     */
    200: Array<DispatchJobRead>;
};
export type DispatchJobsByEventAliasResponse = DispatchJobsByEventAliasResponses[keyof DispatchJobsByEventAliasResponses];
export type DispatchJobsByEventData = {
    body?: never;
    path: {
        eventId: string;
    };
    query?: never;
    url: '/api/dispatch-jobs/event/{eventId}';
};
export type DispatchJobsByEventErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DispatchJobsByEventError = DispatchJobsByEventErrors[keyof DispatchJobsByEventErrors];
export type DispatchJobsByEventResponses = {
    /**
     * OK
     */
    200: Array<DispatchJobRead>;
};
export type DispatchJobsByEventResponse = DispatchJobsByEventResponses[keyof DispatchJobsByEventResponses];
export type DispatchJobFilterOptionsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * RFC3339; start of the created_at window the values are read from (default: 24 hours before until/now)
         */
        since?: string;
        /**
         * RFC3339; end of the window (default: now)
         */
        until?: string;
    };
    url: '/api/dispatch-jobs/filter-options';
};
export type DispatchJobFilterOptionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DispatchJobFilterOptionsError = DispatchJobFilterOptionsErrors[keyof DispatchJobFilterOptionsErrors];
export type DispatchJobFilterOptionsResponses = {
    /**
     * OK
     */
    200: DispatchJobFilterOptionsResponse;
};
export type DispatchJobFilterOptionsResponse2 = DispatchJobFilterOptionsResponses[keyof DispatchJobFilterOptionsResponses];
export type ListDispatchJobsRawData = {
    body?: never;
    path?: never;
    query?: {
        status?: string;
        clientId?: string;
        dispatchPoolId?: string;
        subscriptionId?: string;
        code?: string;
        /**
         * RFC3339 timestamp
         */
        since?: string;
        /**
         * RFC3339 timestamp
         */
        until?: string;
        /**
         * Message group, exact; a trailing * makes it a prefix. A bare exact event group also matches its per-subscription fan-out form (<group>:<subscriptionId>) across subscriptions.
         */
        messageGroup?: string;
        /**
         * CSV of client ids
         */
        clientIds?: string;
        /**
         * CSV of statuses
         */
        statuses?: string;
        /**
         * CSV of application codes
         */
        applications?: string;
        /**
         * CSV of subdomains
         */
        subdomains?: string;
        /**
         * CSV of aggregates
         */
        aggregates?: string;
        /**
         * CSV of codes
         */
        codes?: string;
        /**
         * Free-text source filter
         */
        source?: string;
        /**
         * Exact event type. A job's code is its event type for a job raised by an event (and the caller's own job code for an SDK or function-dispatched job), so this filters the same column as code, by an index that also orders by createdAt. Combines with eventTypes and codes (all must hold).
         */
        eventType?: string;
        /**
         * CSV of event types (at most 10; more is 400 TOO_MANY_EVENT_TYPES)
         */
        eventTypes?: string;
        /**
         * CSV of subscription ids (at most 50; more is 400 TOO_MANY_SUBSCRIPTION_IDS). Combines with subscriptionId.
         */
        subscriptionIds?: string;
        /**
         * Subscription code, exact; a trailing * makes it a prefix. Resolved to subscription ids first (400 TOO_MANY_MATCHES past 200); a code that matches nothing lists no jobs.
         */
        subscriptionCode?: string;
        /**
         * Subscription name, exact and case-insensitive; a trailing * makes it a prefix. Resolved like subscriptionCode.
         */
        subscriptionName?: string;
        /**
         * Jobs delivered through this connection: the jobs of its subscriptions and the jobs that name the connection themselves (function dispatch).
         */
        connectionId?: string;
        /**
         * Connection code, exact; a trailing * makes it a prefix. Resolved to connection ids first (400 TOO_MANY_MATCHES past 50); a code that matches nothing lists no jobs.
         */
        connectionCode?: string;
        limit?: number;
        offset?: number;
        /**
         * Max rows (default 50, max 1000)
         */
        size?: number;
        /**
         * createdAt.asc | createdAt.desc (default)
         */
        sort?: string;
    };
    url: '/api/dispatch-jobs/list-raw';
};
export type ListDispatchJobsRawErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListDispatchJobsRawError = ListDispatchJobsRawErrors[keyof ListDispatchJobsRawErrors];
export type ListDispatchJobsRawResponses = {
    /**
     * OK
     */
    200: Array<DispatchJobRead>;
};
export type ListDispatchJobsRawResponse = ListDispatchJobsRawResponses[keyof ListDispatchJobsRawResponses];
export type ListDispatchJobsRawAliasData = {
    body?: never;
    path?: never;
    query?: {
        status?: string;
        clientId?: string;
        dispatchPoolId?: string;
        subscriptionId?: string;
        code?: string;
        /**
         * RFC3339 timestamp
         */
        since?: string;
        /**
         * RFC3339 timestamp
         */
        until?: string;
        /**
         * Message group, exact; a trailing * makes it a prefix. A bare exact event group also matches its per-subscription fan-out form (<group>:<subscriptionId>) across subscriptions.
         */
        messageGroup?: string;
        /**
         * CSV of client ids
         */
        clientIds?: string;
        /**
         * CSV of statuses
         */
        statuses?: string;
        /**
         * CSV of application codes
         */
        applications?: string;
        /**
         * CSV of subdomains
         */
        subdomains?: string;
        /**
         * CSV of aggregates
         */
        aggregates?: string;
        /**
         * CSV of codes
         */
        codes?: string;
        /**
         * Free-text source filter
         */
        source?: string;
        /**
         * Exact event type. A job's code is its event type for a job raised by an event (and the caller's own job code for an SDK or function-dispatched job), so this filters the same column as code, by an index that also orders by createdAt. Combines with eventTypes and codes (all must hold).
         */
        eventType?: string;
        /**
         * CSV of event types (at most 10; more is 400 TOO_MANY_EVENT_TYPES)
         */
        eventTypes?: string;
        /**
         * CSV of subscription ids (at most 50; more is 400 TOO_MANY_SUBSCRIPTION_IDS). Combines with subscriptionId.
         */
        subscriptionIds?: string;
        /**
         * Subscription code, exact; a trailing * makes it a prefix. Resolved to subscription ids first (400 TOO_MANY_MATCHES past 200); a code that matches nothing lists no jobs.
         */
        subscriptionCode?: string;
        /**
         * Subscription name, exact and case-insensitive; a trailing * makes it a prefix. Resolved like subscriptionCode.
         */
        subscriptionName?: string;
        /**
         * Jobs delivered through this connection: the jobs of its subscriptions and the jobs that name the connection themselves (function dispatch).
         */
        connectionId?: string;
        /**
         * Connection code, exact; a trailing * makes it a prefix. Resolved to connection ids first (400 TOO_MANY_MATCHES past 50); a code that matches nothing lists no jobs.
         */
        connectionCode?: string;
        limit?: number;
        offset?: number;
        /**
         * Max rows (default 50, max 1000)
         */
        size?: number;
        /**
         * createdAt.asc | createdAt.desc (default)
         */
        sort?: string;
    };
    url: '/api/dispatch-jobs/raw';
};
export type ListDispatchJobsRawAliasErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListDispatchJobsRawAliasError = ListDispatchJobsRawAliasErrors[keyof ListDispatchJobsRawAliasErrors];
export type ListDispatchJobsRawAliasResponses = {
    /**
     * OK
     */
    200: Array<DispatchJobRead>;
};
export type ListDispatchJobsRawAliasResponse = ListDispatchJobsRawAliasResponses[keyof ListDispatchJobsRawAliasResponses];
export type RequeueDispatchJobsData = {
    body: RequeueRequestWritable;
    path?: never;
    query?: never;
    url: '/api/dispatch-jobs/requeue';
};
export type RequeueDispatchJobsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RequeueDispatchJobsError = RequeueDispatchJobsErrors[keyof RequeueDispatchJobsErrors];
export type RequeueDispatchJobsResponses = {
    /**
     * OK
     */
    200: RequeueResponse;
};
export type RequeueDispatchJobsResponse = RequeueDispatchJobsResponses[keyof RequeueDispatchJobsResponses];
export type RequeueDispatchJobsByFilterData = {
    body: RequeueByFilterRequestWritable;
    path?: never;
    query?: never;
    url: '/api/dispatch-jobs/requeue-by-filter';
};
export type RequeueDispatchJobsByFilterErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RequeueDispatchJobsByFilterError = RequeueDispatchJobsByFilterErrors[keyof RequeueDispatchJobsByFilterErrors];
export type RequeueDispatchJobsByFilterResponses = {
    /**
     * OK
     */
    200: RequeueByFilterResponse;
};
export type RequeueDispatchJobsByFilterResponse = RequeueDispatchJobsByFilterResponses[keyof RequeueDispatchJobsByFilterResponses];
export type PreviewRequeueDispatchJobsByFilterData = {
    body: RequeueByFilterPreviewRequestWritable;
    path?: never;
    query?: never;
    url: '/api/dispatch-jobs/requeue-by-filter/preview';
};
export type PreviewRequeueDispatchJobsByFilterErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PreviewRequeueDispatchJobsByFilterError = PreviewRequeueDispatchJobsByFilterErrors[keyof PreviewRequeueDispatchJobsByFilterErrors];
export type PreviewRequeueDispatchJobsByFilterResponses = {
    /**
     * OK
     */
    200: RequeueByFilterPreviewResponse;
};
export type PreviewRequeueDispatchJobsByFilterResponse = PreviewRequeueDispatchJobsByFilterResponses[keyof PreviewRequeueDispatchJobsByFilterResponses];
export type GetDispatchJobData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-jobs/{id}';
};
export type GetDispatchJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetDispatchJobError = GetDispatchJobErrors[keyof GetDispatchJobErrors];
export type GetDispatchJobResponses = {
    /**
     * OK
     */
    200: DispatchJobResponse;
};
export type GetDispatchJobResponse = GetDispatchJobResponses[keyof GetDispatchJobResponses];
export type ListDispatchJobAttemptsData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-jobs/{id}/attempts';
};
export type ListDispatchJobAttemptsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListDispatchJobAttemptsError = ListDispatchJobAttemptsErrors[keyof ListDispatchJobAttemptsErrors];
export type ListDispatchJobAttemptsResponses = {
    /**
     * OK
     */
    200: Array<AttemptDto>;
};
export type ListDispatchJobAttemptsResponse = ListDispatchJobAttemptsResponses[keyof ListDispatchJobAttemptsResponses];
export type CancelDispatchJobData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-jobs/{id}/cancel';
};
export type CancelDispatchJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CancelDispatchJobError = CancelDispatchJobErrors[keyof CancelDispatchJobErrors];
export type CancelDispatchJobResponses = {
    /**
     * OK
     */
    200: DispatchJobResponse;
};
export type CancelDispatchJobResponse = CancelDispatchJobResponses[keyof CancelDispatchJobResponses];
export type CompleteDispatchJobData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-jobs/{id}/complete';
};
export type CompleteDispatchJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CompleteDispatchJobError = CompleteDispatchJobErrors[keyof CompleteDispatchJobErrors];
export type CompleteDispatchJobResponses = {
    /**
     * OK
     */
    200: DispatchJobResponse;
};
export type CompleteDispatchJobResponse = CompleteDispatchJobResponses[keyof CompleteDispatchJobResponses];
export type EditDispatchJobPayloadData = {
    body: EditPayloadRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-jobs/{id}/payload';
};
export type EditDispatchJobPayloadErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EditDispatchJobPayloadError = EditDispatchJobPayloadErrors[keyof EditDispatchJobPayloadErrors];
export type EditDispatchJobPayloadResponses = {
    /**
     * OK
     */
    200: DispatchJobResponse;
};
export type EditDispatchJobPayloadResponse = EditDispatchJobPayloadResponses[keyof EditDispatchJobPayloadResponses];
export type GetDispatchJobRawData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-jobs/{id}/raw';
};
export type GetDispatchJobRawErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetDispatchJobRawError = GetDispatchJobRawErrors[keyof GetDispatchJobRawErrors];
export type GetDispatchJobRawResponses = {
    /**
     * OK
     */
    200: DispatchJobResponse;
};
export type GetDispatchJobRawResponse = GetDispatchJobRawResponses[keyof GetDispatchJobRawResponses];
export type SignDispatchJobData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-jobs/{id}/sign';
};
export type SignDispatchJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SignDispatchJobError = SignDispatchJobErrors[keyof SignDispatchJobErrors];
export type SignDispatchJobResponses = {
    /**
     * OK
     */
    200: DeliveryPlan;
};
export type SignDispatchJobResponse = SignDispatchJobResponses[keyof SignDispatchJobResponses];
export type ListDispatchPoolsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Filter by status (ACTIVE, SUSPENDED, ARCHIVED)
         */
        status?: string;
        /**
         * Filter by client id
         */
        clientId?: string;
    };
    url: '/api/dispatch-pools';
};
export type ListDispatchPoolsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListDispatchPoolsError = ListDispatchPoolsErrors[keyof ListDispatchPoolsErrors];
export type ListDispatchPoolsResponses = {
    /**
     * OK
     */
    200: DispatchPoolListResponse;
};
export type ListDispatchPoolsResponse = ListDispatchPoolsResponses[keyof ListDispatchPoolsResponses];
export type CreateDispatchPoolData = {
    body: CreateDispatchPoolRequestWritable;
    path?: never;
    query?: never;
    url: '/api/dispatch-pools';
};
export type CreateDispatchPoolErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateDispatchPoolError = CreateDispatchPoolErrors[keyof CreateDispatchPoolErrors];
export type CreateDispatchPoolResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateDispatchPoolResponse = CreateDispatchPoolResponses[keyof CreateDispatchPoolResponses];
export type DeleteDispatchPoolData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-pools/{id}';
};
export type DeleteDispatchPoolErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteDispatchPoolError = DeleteDispatchPoolErrors[keyof DeleteDispatchPoolErrors];
export type DeleteDispatchPoolResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteDispatchPoolResponse = DeleteDispatchPoolResponses[keyof DeleteDispatchPoolResponses];
export type GetDispatchPoolData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-pools/{id}';
};
export type GetDispatchPoolErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetDispatchPoolError = GetDispatchPoolErrors[keyof GetDispatchPoolErrors];
export type GetDispatchPoolResponses = {
    /**
     * OK
     */
    200: DispatchPoolResponse;
};
export type GetDispatchPoolResponse = GetDispatchPoolResponses[keyof GetDispatchPoolResponses];
export type UpdateDispatchPoolData = {
    body: UpdateDispatchPoolRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-pools/{id}';
};
export type UpdateDispatchPoolErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateDispatchPoolError = UpdateDispatchPoolErrors[keyof UpdateDispatchPoolErrors];
export type UpdateDispatchPoolResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateDispatchPoolResponse = UpdateDispatchPoolResponses[keyof UpdateDispatchPoolResponses];
export type ActivateDispatchPoolData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-pools/{id}/activate';
};
export type ActivateDispatchPoolErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ActivateDispatchPoolError = ActivateDispatchPoolErrors[keyof ActivateDispatchPoolErrors];
export type ActivateDispatchPoolResponses = {
    /**
     * No Content
     */
    204: void;
};
export type ActivateDispatchPoolResponse = ActivateDispatchPoolResponses[keyof ActivateDispatchPoolResponses];
export type ArchiveDispatchPoolData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-pools/{id}/archive';
};
export type ArchiveDispatchPoolErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ArchiveDispatchPoolError = ArchiveDispatchPoolErrors[keyof ArchiveDispatchPoolErrors];
export type ArchiveDispatchPoolResponses = {
    /**
     * No Content
     */
    204: void;
};
export type ArchiveDispatchPoolResponse = ArchiveDispatchPoolResponses[keyof ArchiveDispatchPoolResponses];
export type SuspendDispatchPoolData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/dispatch-pools/{id}/suspend';
};
export type SuspendDispatchPoolErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SuspendDispatchPoolError = SuspendDispatchPoolErrors[keyof SuspendDispatchPoolErrors];
export type SuspendDispatchPoolResponses = {
    /**
     * No Content
     */
    204: void;
};
export type SuspendDispatchPoolResponse = SuspendDispatchPoolResponses[keyof SuspendDispatchPoolResponses];
export type GetRouterConfigData = {
    body?: never;
    headers?: {
        /**
         * An ETag from an earlier answer; 304 when the document is unchanged
         */
        'If-None-Match'?: string;
    };
    path?: never;
    query?: never;
    url: '/api/dispatch/router-config';
};
export type GetRouterConfigErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetRouterConfigError = GetRouterConfigErrors[keyof GetRouterConfigErrors];
export type GetRouterConfigResponses = {
    /**
     * OK
     */
    200: RouterConfig;
};
export type GetRouterConfigResponse = GetRouterConfigResponses[keyof GetRouterConfigResponses];
export type ListDocsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/docs';
};
export type ListDocsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListDocsError = ListDocsErrors[keyof ListDocsErrors];
export type ListDocsResponses = {
    /**
     * OK
     */
    200: DocListResponse;
};
export type ListDocsResponse = ListDocsResponses[keyof ListDocsResponses];
export type GetApplicationDocData = {
    body?: never;
    path: {
        appCode: string;
        slug: string;
    };
    query?: never;
    url: '/api/docs/applications/{appCode}/{slug}';
};
export type GetApplicationDocErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetApplicationDocError = GetApplicationDocErrors[keyof GetApplicationDocErrors];
export type GetApplicationDocResponses = {
    /**
     * OK
     */
    200: DocResponse;
};
export type GetApplicationDocResponse = GetApplicationDocResponses[keyof GetApplicationDocResponses];
export type GetPlatformDocData = {
    body?: never;
    path: {
        slug: string;
    };
    query?: never;
    url: '/api/docs/platform/{slug}';
};
export type GetPlatformDocErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetPlatformDocError = GetPlatformDocErrors[keyof GetPlatformDocErrors];
export type GetPlatformDocResponses = {
    /**
     * OK
     */
    200: DocResponse;
};
export type GetPlatformDocResponse = GetPlatformDocResponses[keyof GetPlatformDocResponses];
export type ListEmailDomainMappingsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/email-domain-mappings';
};
export type ListEmailDomainMappingsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListEmailDomainMappingsError = ListEmailDomainMappingsErrors[keyof ListEmailDomainMappingsErrors];
export type ListEmailDomainMappingsResponses = {
    /**
     * OK
     */
    200: MappingListResponse;
};
export type ListEmailDomainMappingsResponse = ListEmailDomainMappingsResponses[keyof ListEmailDomainMappingsResponses];
export type CreateEmailDomainMappingData = {
    body: CreateMappingRequestWritable;
    path?: never;
    query?: never;
    url: '/api/email-domain-mappings';
};
export type CreateEmailDomainMappingErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateEmailDomainMappingError = CreateEmailDomainMappingErrors[keyof CreateEmailDomainMappingErrors];
export type CreateEmailDomainMappingResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateEmailDomainMappingResponse = CreateEmailDomainMappingResponses[keyof CreateEmailDomainMappingResponses];
export type GetEmailDomainMappingByDomainData = {
    body?: never;
    path: {
        /**
         * Email domain to look up (e.g. example.com)
         */
        domain: string;
    };
    query?: never;
    url: '/api/email-domain-mappings/by-domain/{domain}';
};
export type GetEmailDomainMappingByDomainErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetEmailDomainMappingByDomainError = GetEmailDomainMappingByDomainErrors[keyof GetEmailDomainMappingByDomainErrors];
export type GetEmailDomainMappingByDomainResponses = {
    /**
     * OK
     */
    200: MappingResponse;
};
export type GetEmailDomainMappingByDomainResponse = GetEmailDomainMappingByDomainResponses[keyof GetEmailDomainMappingByDomainResponses];
export type LookupEmailDomainMappingData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Email domain to look up (e.g. example.com)
         */
        domain?: string;
    };
    url: '/api/email-domain-mappings/lookup';
};
export type LookupEmailDomainMappingErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type LookupEmailDomainMappingError = LookupEmailDomainMappingErrors[keyof LookupEmailDomainMappingErrors];
export type LookupEmailDomainMappingResponses = {
    /**
     * OK
     */
    200: unknown;
};
export type DeleteEmailDomainMappingData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/email-domain-mappings/{id}';
};
export type DeleteEmailDomainMappingErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteEmailDomainMappingError = DeleteEmailDomainMappingErrors[keyof DeleteEmailDomainMappingErrors];
export type DeleteEmailDomainMappingResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteEmailDomainMappingResponse = DeleteEmailDomainMappingResponses[keyof DeleteEmailDomainMappingResponses];
export type GetEmailDomainMappingData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/email-domain-mappings/{id}';
};
export type GetEmailDomainMappingErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetEmailDomainMappingError = GetEmailDomainMappingErrors[keyof GetEmailDomainMappingErrors];
export type GetEmailDomainMappingResponses = {
    /**
     * OK
     */
    200: MappingResponse;
};
export type GetEmailDomainMappingResponse = GetEmailDomainMappingResponses[keyof GetEmailDomainMappingResponses];
export type UpdateEmailDomainMappingData = {
    body: UpdateMappingRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/email-domain-mappings/{id}';
};
export type UpdateEmailDomainMappingErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateEmailDomainMappingError = UpdateEmailDomainMappingErrors[keyof UpdateEmailDomainMappingErrors];
export type UpdateEmailDomainMappingResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateEmailDomainMappingResponse = UpdateEmailDomainMappingResponses[keyof UpdateEmailDomainMappingResponses];
export type MoveEmailDomainMappingProviderData = {
    body: MoveProviderRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/email-domain-mappings/{id}/move-provider';
};
export type MoveEmailDomainMappingProviderErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type MoveEmailDomainMappingProviderError = MoveEmailDomainMappingProviderErrors[keyof MoveEmailDomainMappingProviderErrors];
export type MoveEmailDomainMappingProviderResponses = {
    /**
     * OK
     */
    200: MoveProviderResponse;
};
export type MoveEmailDomainMappingProviderResponse = MoveEmailDomainMappingProviderResponses[keyof MoveEmailDomainMappingProviderResponses];
export type ListEventTypesData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Filter by application code
         */
        application?: string;
        /**
         * Filter by client id
         */
        clientId?: string;
        /**
         * Filter by status (CURRENT, ARCHIVED)
         */
        status?: string;
        /**
         * Filter by subdomain
         */
        subdomain?: string;
        /**
         * Filter by aggregate
         */
        aggregate?: string;
    };
    url: '/api/event-types';
};
export type ListEventTypesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListEventTypesError = ListEventTypesErrors[keyof ListEventTypesErrors];
export type ListEventTypesResponses = {
    /**
     * OK
     */
    200: EventTypeListResponse;
};
export type ListEventTypesResponse = ListEventTypesResponses[keyof ListEventTypesResponses];
export type CreateEventTypeData = {
    body: CreateEventTypeRequestWritable;
    path?: never;
    query?: never;
    url: '/api/event-types';
};
export type CreateEventTypeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateEventTypeError = CreateEventTypeErrors[keyof CreateEventTypeErrors];
export type CreateEventTypeResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateEventTypeResponse = CreateEventTypeResponses[keyof CreateEventTypeResponses];
export type GetEventTypeByCodeData = {
    body?: never;
    path: {
        /**
         * Event type code (e.g. platform:iam:user:created)
         */
        code: string;
    };
    query?: never;
    url: '/api/event-types/by-code/{code}';
};
export type GetEventTypeByCodeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetEventTypeByCodeError = GetEventTypeByCodeErrors[keyof GetEventTypeByCodeErrors];
export type GetEventTypeByCodeResponses = {
    /**
     * OK
     */
    200: EventTypeResponse;
};
export type GetEventTypeByCodeResponse = GetEventTypeByCodeResponses[keyof GetEventTypeByCodeResponses];
export type DeleteEventTypeData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/event-types/{id}';
};
export type DeleteEventTypeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteEventTypeError = DeleteEventTypeErrors[keyof DeleteEventTypeErrors];
export type DeleteEventTypeResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteEventTypeResponse = DeleteEventTypeResponses[keyof DeleteEventTypeResponses];
export type GetEventTypeData = {
    body?: never;
    path: {
        /**
         * Event type id (TSID)
         */
        id: string;
    };
    query?: never;
    url: '/api/event-types/{id}';
};
export type GetEventTypeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetEventTypeError = GetEventTypeErrors[keyof GetEventTypeErrors];
export type GetEventTypeResponses = {
    /**
     * OK
     */
    200: EventTypeResponse;
};
export type GetEventTypeResponse = GetEventTypeResponses[keyof GetEventTypeResponses];
export type UpdateEventTypeData = {
    body: UpdateEventTypeRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/event-types/{id}';
};
export type UpdateEventTypeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateEventTypeError = UpdateEventTypeErrors[keyof UpdateEventTypeErrors];
export type UpdateEventTypeResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateEventTypeResponse = UpdateEventTypeResponses[keyof UpdateEventTypeResponses];
export type AddEventTypeSchemaData = {
    body: AddSchemaRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/event-types/{id}/schemas';
};
export type AddEventTypeSchemaErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AddEventTypeSchemaError = AddEventTypeSchemaErrors[keyof AddEventTypeSchemaErrors];
export type AddEventTypeSchemaResponses = {
    /**
     * OK
     */
    200: EventTypeResponse;
};
export type AddEventTypeSchemaResponse = AddEventTypeSchemaResponses[keyof AddEventTypeSchemaResponses];
export type AddEventTypeVersionData = {
    body: AddSchemaRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/event-types/{id}/versions';
};
export type AddEventTypeVersionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AddEventTypeVersionError = AddEventTypeVersionErrors[keyof AddEventTypeVersionErrors];
export type AddEventTypeVersionResponses = {
    /**
     * OK
     */
    200: EventTypeResponse;
};
export type AddEventTypeVersionResponse = AddEventTypeVersionResponses[keyof AddEventTypeVersionResponses];
export type ListEventsData = {
    body?: never;
    path?: never;
    query?: {
        type?: string;
        source?: string;
        subject?: string;
        clientId?: string;
        principalId?: string;
        correlationId?: string;
        /**
         * Message group, exact; a trailing * makes it a prefix
         */
        messageGroup?: string;
        /**
         * RFC3339 timestamp
         */
        since?: string;
        /**
         * RFC3339 timestamp
         */
        until?: string;
        limit?: number;
        offset?: number;
        /**
         * Max rows (default 50, max 1000)
         */
        size?: number;
        /**
         * CSV of client ids
         */
        clientIds?: string;
        /**
         * CSV of application codes
         */
        applications?: string;
        /**
         * CSV of subdomains
         */
        subdomains?: string;
        /**
         * CSV of aggregates
         */
        aggregates?: string;
        /**
         * CSV of event types
         */
        types?: string;
    };
    url: '/api/events';
};
export type ListEventsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListEventsError = ListEventsErrors[keyof ListEventsErrors];
export type ListEventsResponses = {
    /**
     * OK
     */
    200: Array<EventRead>;
};
export type ListEventsResponse = ListEventsResponses[keyof ListEventsResponses];
export type CreateEventData = {
    body: CreateEventRequestWritable;
    path?: never;
    query?: never;
    url: '/api/events';
};
export type CreateEventErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateEventError = CreateEventErrors[keyof CreateEventErrors];
export type CreateEventResponses = {
    /**
     * Created
     */
    201: CreateEventResponse;
};
export type CreateEventResponse2 = CreateEventResponses[keyof CreateEventResponses];
export type BatchIngestEventsData = {
    body: BatchRequestWritable;
    path?: never;
    query?: never;
    url: '/api/events/batch';
};
export type BatchIngestEventsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type BatchIngestEventsError = BatchIngestEventsErrors[keyof BatchIngestEventsErrors];
export type BatchIngestEventsResponses = {
    /**
     * Created
     */
    201: BatchResponse;
};
export type BatchIngestEventsResponse = BatchIngestEventsResponses[keyof BatchIngestEventsResponses];
export type EventFilterOptionsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/events/filter-options';
};
export type EventFilterOptionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EventFilterOptionsError = EventFilterOptionsErrors[keyof EventFilterOptionsErrors];
export type EventFilterOptionsResponses = {
    /**
     * OK
     */
    200: EventFilterOptionsResponse;
};
export type EventFilterOptionsResponse2 = EventFilterOptionsResponses[keyof EventFilterOptionsResponses];
export type ListEventsRawData = {
    body?: never;
    path?: never;
    query?: {
        type?: string;
        source?: string;
        subject?: string;
        clientId?: string;
        principalId?: string;
        correlationId?: string;
        /**
         * Message group, exact; a trailing * makes it a prefix
         */
        messageGroup?: string;
        /**
         * RFC3339 timestamp
         */
        since?: string;
        /**
         * RFC3339 timestamp
         */
        until?: string;
        limit?: number;
        offset?: number;
        /**
         * Max rows (default 50, max 1000)
         */
        size?: number;
        /**
         * CSV of client ids
         */
        clientIds?: string;
        /**
         * CSV of application codes
         */
        applications?: string;
        /**
         * CSV of subdomains
         */
        subdomains?: string;
        /**
         * CSV of aggregates
         */
        aggregates?: string;
        /**
         * CSV of event types
         */
        types?: string;
    };
    url: '/api/events/list-raw';
};
export type ListEventsRawErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListEventsRawError = ListEventsRawErrors[keyof ListEventsRawErrors];
export type ListEventsRawResponses = {
    /**
     * OK
     */
    200: Array<EventRead>;
};
export type ListEventsRawResponse = ListEventsRawResponses[keyof ListEventsRawResponses];
export type ListEventsRawAliasData = {
    body?: never;
    path?: never;
    query?: {
        type?: string;
        source?: string;
        subject?: string;
        clientId?: string;
        principalId?: string;
        correlationId?: string;
        /**
         * Message group, exact; a trailing * makes it a prefix
         */
        messageGroup?: string;
        /**
         * RFC3339 timestamp
         */
        since?: string;
        /**
         * RFC3339 timestamp
         */
        until?: string;
        limit?: number;
        offset?: number;
        /**
         * Max rows (default 50, max 1000)
         */
        size?: number;
        /**
         * CSV of client ids
         */
        clientIds?: string;
        /**
         * CSV of application codes
         */
        applications?: string;
        /**
         * CSV of subdomains
         */
        subdomains?: string;
        /**
         * CSV of aggregates
         */
        aggregates?: string;
        /**
         * CSV of event types
         */
        types?: string;
    };
    url: '/api/events/raw';
};
export type ListEventsRawAliasErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListEventsRawAliasError = ListEventsRawAliasErrors[keyof ListEventsRawAliasErrors];
export type ListEventsRawAliasResponses = {
    /**
     * OK
     */
    200: Array<EventRead>;
};
export type ListEventsRawAliasResponse = ListEventsRawAliasResponses[keyof ListEventsRawAliasResponses];
export type GetEventData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/events/{id}';
};
export type GetEventErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetEventError = GetEventErrors[keyof GetEventErrors];
export type GetEventResponses = {
    /**
     * OK
     */
    200: EventResponse;
};
export type GetEventResponse = GetEventResponses[keyof GetEventResponses];
export type ListFeatureFlagsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Filter by application code
         */
        applicationCode?: string;
        /**
         * Filter by lifecycle (RELEASE, EXPERIMENT, KILL_SWITCH, PERMANENT)
         */
        lifecycle?: string;
        /**
         * Filter by in-code status (true or false)
         */
        inCode?: string;
        /**
         * When true, return only flags past their reviewAfter date
         */
        pastReview?: boolean;
        /**
         * Filter by kill switch state (true or false)
         */
        killed?: string;
    };
    url: '/api/feature-flags';
};
export type ListFeatureFlagsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFeatureFlagsError = ListFeatureFlagsErrors[keyof ListFeatureFlagsErrors];
export type ListFeatureFlagsResponses = {
    /**
     * OK
     */
    200: FlagListResponse;
};
export type ListFeatureFlagsResponse = ListFeatureFlagsResponses[keyof ListFeatureFlagsResponses];
export type ListFieldDevicesData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Tenant client whose devices to list: a clt_ id or the client's identifier
         */
        clientId?: string;
        status?: 'ACTIVE' | 'SUSPENDED' | 'REVOKED';
        mode?: 'PERSONAL' | 'SHARED';
        /**
         * 0-based page index (default 0)
         */
        page?: number;
        /**
         * Page size (default 100, max 1000)
         */
        pageSize?: number;
    };
    url: '/api/field-devices';
};
export type ListFieldDevicesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFieldDevicesError = ListFieldDevicesErrors[keyof ListFieldDevicesErrors];
export type ListFieldDevicesResponses = {
    /**
     * OK
     */
    200: FieldDeviceListResponse;
};
export type ListFieldDevicesResponse = ListFieldDevicesResponses[keyof ListFieldDevicesResponses];
export type CreateFieldEnrolmentCodeData = {
    body: CreateEnrolmentCodeRequestWritable;
    path?: never;
    query?: never;
    url: '/api/field-devices/enrolment-codes';
};
export type CreateFieldEnrolmentCodeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateFieldEnrolmentCodeError = CreateFieldEnrolmentCodeErrors[keyof CreateFieldEnrolmentCodeErrors];
export type CreateFieldEnrolmentCodeResponses = {
    /**
     * Created
     */
    201: FieldEnrolmentCodeResponse;
};
export type CreateFieldEnrolmentCodeResponse = CreateFieldEnrolmentCodeResponses[keyof CreateFieldEnrolmentCodeResponses];
export type GetFieldDeviceData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-devices/{id}';
};
export type GetFieldDeviceErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetFieldDeviceError = GetFieldDeviceErrors[keyof GetFieldDeviceErrors];
export type GetFieldDeviceResponses = {
    /**
     * OK
     */
    200: FieldDeviceResponse;
};
export type GetFieldDeviceResponse = GetFieldDeviceResponses[keyof GetFieldDeviceResponses];
export type ActivateFieldDeviceData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-devices/{id}/activate';
};
export type ActivateFieldDeviceErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ActivateFieldDeviceError = ActivateFieldDeviceErrors[keyof ActivateFieldDeviceErrors];
export type ActivateFieldDeviceResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type ActivateFieldDeviceResponse = ActivateFieldDeviceResponses[keyof ActivateFieldDeviceResponses];
export type RevokeFieldDeviceData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-devices/{id}/revoke';
};
export type RevokeFieldDeviceErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevokeFieldDeviceError = RevokeFieldDeviceErrors[keyof RevokeFieldDeviceErrors];
export type RevokeFieldDeviceResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type RevokeFieldDeviceResponse = RevokeFieldDeviceResponses[keyof RevokeFieldDeviceResponses];
export type SuspendFieldDeviceData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-devices/{id}/suspend';
};
export type SuspendFieldDeviceErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SuspendFieldDeviceError = SuspendFieldDeviceErrors[keyof SuspendFieldDeviceErrors];
export type SuspendFieldDeviceResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type SuspendFieldDeviceResponse = SuspendFieldDeviceResponses[keyof SuspendFieldDeviceResponses];
export type GetFieldPolicyData = {
    body?: never;
    path: {
        /**
         * A clt_ id or the client's identifier
         */
        clientId: string;
    };
    query?: never;
    url: '/api/field-policies/{clientId}';
};
export type GetFieldPolicyErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetFieldPolicyError = GetFieldPolicyErrors[keyof GetFieldPolicyErrors];
export type GetFieldPolicyResponses = {
    /**
     * OK
     */
    200: FieldPolicyResponse;
};
export type GetFieldPolicyResponse = GetFieldPolicyResponses[keyof GetFieldPolicyResponses];
export type PutFieldPolicyData = {
    body: PutFieldPolicyRequestWritable;
    path: {
        /**
         * A clt_ id or the client's identifier
         */
        clientId: string;
    };
    query?: never;
    url: '/api/field-policies/{clientId}';
};
export type PutFieldPolicyErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PutFieldPolicyError = PutFieldPolicyErrors[keyof PutFieldPolicyErrors];
export type PutFieldPolicyResponses = {
    /**
     * OK
     */
    200: FieldPolicyResponse;
};
export type PutFieldPolicyResponse = PutFieldPolicyResponses[keyof PutFieldPolicyResponses];
export type ListFieldPolicyOverridesData = {
    body?: never;
    path: {
        /**
         * A clt_ id or the client's identifier
         */
        clientId: string;
    };
    query?: never;
    url: '/api/field-policies/{clientId}/applications';
};
export type ListFieldPolicyOverridesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFieldPolicyOverridesError = ListFieldPolicyOverridesErrors[keyof ListFieldPolicyOverridesErrors];
export type ListFieldPolicyOverridesResponses = {
    /**
     * OK
     */
    200: FieldPolicyOverrideListResponse;
};
export type ListFieldPolicyOverridesResponse = ListFieldPolicyOverridesResponses[keyof ListFieldPolicyOverridesResponses];
export type DeleteFieldPolicyOverrideData = {
    body?: never;
    path: {
        /**
         * A clt_ id or the client's identifier
         */
        clientId: string;
        /**
         * The application's code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/field-policies/{clientId}/applications/{appCode}';
};
export type DeleteFieldPolicyOverrideErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteFieldPolicyOverrideError = DeleteFieldPolicyOverrideErrors[keyof DeleteFieldPolicyOverrideErrors];
export type DeleteFieldPolicyOverrideResponses = {
    /**
     * OK
     */
    200: FieldPolicyApplicationResponse;
};
export type DeleteFieldPolicyOverrideResponse = DeleteFieldPolicyOverrideResponses[keyof DeleteFieldPolicyOverrideResponses];
export type GetFieldPolicyOverrideData = {
    body?: never;
    path: {
        /**
         * A clt_ id or the client's identifier
         */
        clientId: string;
        /**
         * The application's code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/field-policies/{clientId}/applications/{appCode}';
};
export type GetFieldPolicyOverrideErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetFieldPolicyOverrideError = GetFieldPolicyOverrideErrors[keyof GetFieldPolicyOverrideErrors];
export type GetFieldPolicyOverrideResponses = {
    /**
     * OK
     */
    200: FieldPolicyApplicationResponse;
};
export type GetFieldPolicyOverrideResponse = GetFieldPolicyOverrideResponses[keyof GetFieldPolicyOverrideResponses];
export type PatchFieldPolicyOverrideData = {
    body: PatchFieldPolicyOverrideRequestWritable;
    path: {
        /**
         * A clt_ id or the client's identifier
         */
        clientId: string;
        /**
         * The application's code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/field-policies/{clientId}/applications/{appCode}';
};
export type PatchFieldPolicyOverrideErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PatchFieldPolicyOverrideError = PatchFieldPolicyOverrideErrors[keyof PatchFieldPolicyOverrideErrors];
export type PatchFieldPolicyOverrideResponses = {
    /**
     * OK
     */
    200: FieldPolicyApplicationResponse;
};
export type PatchFieldPolicyOverrideResponse = PatchFieldPolicyOverrideResponses[keyof PatchFieldPolicyOverrideResponses];
export type DisableFieldSharedWorkersData = {
    body?: never;
    path: {
        /**
         * A clt_ id or the client's identifier
         */
        clientId: string;
        /**
         * The application's code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/field-policies/{clientId}/applications/{appCode}/shared-workers';
};
export type DisableFieldSharedWorkersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DisableFieldSharedWorkersError = DisableFieldSharedWorkersErrors[keyof DisableFieldSharedWorkersErrors];
export type DisableFieldSharedWorkersResponses = {
    /**
     * OK
     */
    200: DisableFieldSharedWorkersResponse;
};
export type DisableFieldSharedWorkersResponse2 = DisableFieldSharedWorkersResponses[keyof DisableFieldSharedWorkersResponses];
export type EnableFieldSharedWorkersData = {
    body: EnableFieldSharedWorkersRequestWritable;
    path: {
        /**
         * A clt_ id or the client's identifier
         */
        clientId: string;
        /**
         * The application's code
         */
        appCode: string;
    };
    query?: never;
    url: '/api/field-policies/{clientId}/applications/{appCode}/shared-workers';
};
export type EnableFieldSharedWorkersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EnableFieldSharedWorkersError = EnableFieldSharedWorkersErrors[keyof EnableFieldSharedWorkersErrors];
export type EnableFieldSharedWorkersResponses = {
    /**
     * OK
     */
    200: FieldSharedWorkerAppResponse;
};
export type EnableFieldSharedWorkersResponse = EnableFieldSharedWorkersResponses[keyof EnableFieldSharedWorkersResponses];
export type PutFieldPolicyLocksData = {
    body: PutFieldPolicyLocksRequestWritable;
    path: {
        /**
         * A clt_ id or the client's identifier
         */
        clientId: string;
    };
    query?: never;
    url: '/api/field-policies/{clientId}/locks';
};
export type PutFieldPolicyLocksErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PutFieldPolicyLocksError = PutFieldPolicyLocksErrors[keyof PutFieldPolicyLocksErrors];
export type PutFieldPolicyLocksResponses = {
    /**
     * OK
     */
    200: FieldPolicyResponse;
};
export type PutFieldPolicyLocksResponse = PutFieldPolicyLocksResponses[keyof PutFieldPolicyLocksResponses];
export type DeleteClientFieldWorkerPhotosData = {
    body?: never;
    path: {
        /**
         * A clt_ id or the client's identifier
         */
        clientId: string;
    };
    query?: never;
    url: '/api/field-policies/{clientId}/photos';
};
export type DeleteClientFieldWorkerPhotosErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteClientFieldWorkerPhotosError = DeleteClientFieldWorkerPhotosErrors[keyof DeleteClientFieldWorkerPhotosErrors];
export type DeleteClientFieldWorkerPhotosResponses = {
    /**
     * OK
     */
    200: DeleteClientPhotosResponse;
};
export type DeleteClientFieldWorkerPhotosResponse = DeleteClientFieldWorkerPhotosResponses[keyof DeleteClientFieldWorkerPhotosResponses];
export type ListFieldSharedWorkerAppsData = {
    body?: never;
    path: {
        /**
         * A clt_ id or the client's identifier
         */
        clientId: string;
    };
    query?: never;
    url: '/api/field-policies/{clientId}/shared-workers';
};
export type ListFieldSharedWorkerAppsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFieldSharedWorkerAppsError = ListFieldSharedWorkerAppsErrors[keyof ListFieldSharedWorkerAppsErrors];
export type ListFieldSharedWorkerAppsResponses = {
    /**
     * OK
     */
    200: FieldSharedWorkerAppsResponse;
};
export type ListFieldSharedWorkerAppsResponse = ListFieldSharedWorkerAppsResponses[keyof ListFieldSharedWorkerAppsResponses];
export type IntrospectFieldTokenData = {
    body: FieldTokenIntrospectRequestWritable;
    path?: never;
    query?: never;
    url: '/api/field-tokens/introspect';
};
export type IntrospectFieldTokenErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IntrospectFieldTokenError = IntrospectFieldTokenErrors[keyof IntrospectFieldTokenErrors];
export type IntrospectFieldTokenResponses = {
    /**
     * OK
     */
    200: FieldTokenIntrospectResponse;
};
export type IntrospectFieldTokenResponse = IntrospectFieldTokenResponses[keyof IntrospectFieldTokenResponses];
export type ListFieldWorkersData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Tenant client whose workers to list: a clt_ id or the client's identifier
         */
        clientId?: string;
        /**
         * Case-insensitive prefix matched against name and worker code
         */
        q?: string;
        /**
         * Only workers granted this application
         */
        appCode?: string;
        /**
         * Only workers in this state
         */
        status?: 'ACTIVE' | 'DISABLED';
        /**
         * Only test identities (true) or only real workers (false)
         */
        isTest?: 'true' | 'false';
        /**
         * Only shared device accounts (true) or only individual workers (false)
         */
        isShared?: 'true' | 'false';
        /**
         * Only the worker linked to this platform user
         */
        linkedPrincipalId?: string;
        /**
         * 0-based page index (default 0)
         */
        page?: number;
        /**
         * Page size (default 100, max 1000)
         */
        pageSize?: number;
    };
    url: '/api/field-workers';
};
export type ListFieldWorkersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFieldWorkersError = ListFieldWorkersErrors[keyof ListFieldWorkersErrors];
export type ListFieldWorkersResponses = {
    /**
     * OK
     */
    200: FieldWorkerListResponse;
};
export type ListFieldWorkersResponse = ListFieldWorkersResponses[keyof ListFieldWorkersResponses];
export type EnsureFieldWorkerData = {
    body: EnsureFieldWorkerRequestWritable;
    path?: never;
    query?: never;
    url: '/api/field-workers';
};
export type EnsureFieldWorkerErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EnsureFieldWorkerError = EnsureFieldWorkerErrors[keyof EnsureFieldWorkerErrors];
export type EnsureFieldWorkerResponses = {
    /**
     * Created
     */
    201: FieldWorkerResponse;
};
export type EnsureFieldWorkerResponse = EnsureFieldWorkerResponses[keyof EnsureFieldWorkerResponses];
export type IssueFieldWorkerBadgesData = {
    body: BulkIssueFieldBadgesRequestWritable;
    path?: never;
    query?: never;
    url: '/api/field-workers/badges';
};
export type IssueFieldWorkerBadgesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IssueFieldWorkerBadgesError = IssueFieldWorkerBadgesErrors[keyof IssueFieldWorkerBadgesErrors];
export type IssueFieldWorkerBadgesResponses = {
    /**
     * Created
     */
    201: BulkIssueFieldBadgesResponse;
};
export type IssueFieldWorkerBadgesResponse = IssueFieldWorkerBadgesResponses[keyof IssueFieldWorkerBadgesResponses];
export type DeleteFieldWorkerData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}';
};
export type DeleteFieldWorkerErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteFieldWorkerError = DeleteFieldWorkerErrors[keyof DeleteFieldWorkerErrors];
export type DeleteFieldWorkerResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type DeleteFieldWorkerResponse = DeleteFieldWorkerResponses[keyof DeleteFieldWorkerResponses];
export type GetFieldWorkerData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}';
};
export type GetFieldWorkerErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetFieldWorkerError = GetFieldWorkerErrors[keyof GetFieldWorkerErrors];
export type GetFieldWorkerResponses = {
    /**
     * OK
     */
    200: FieldWorkerResponse;
};
export type GetFieldWorkerResponse = GetFieldWorkerResponses[keyof GetFieldWorkerResponses];
export type UpdateFieldWorkerData = {
    body: UpdateFieldWorkerRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}';
};
export type UpdateFieldWorkerErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateFieldWorkerError = UpdateFieldWorkerErrors[keyof UpdateFieldWorkerErrors];
export type UpdateFieldWorkerResponses = {
    /**
     * OK
     */
    200: FieldWorkerResponse;
};
export type UpdateFieldWorkerResponse = UpdateFieldWorkerResponses[keyof UpdateFieldWorkerResponses];
export type ActivateFieldWorkerData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/activate';
};
export type ActivateFieldWorkerErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ActivateFieldWorkerError = ActivateFieldWorkerErrors[keyof ActivateFieldWorkerErrors];
export type ActivateFieldWorkerResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type ActivateFieldWorkerResponse = ActivateFieldWorkerResponses[keyof ActivateFieldWorkerResponses];
export type GrantFieldWorkerAppData = {
    body: GrantFieldWorkerAppRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/apps';
};
export type GrantFieldWorkerAppErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GrantFieldWorkerAppError = GrantFieldWorkerAppErrors[keyof GrantFieldWorkerAppErrors];
export type GrantFieldWorkerAppResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type GrantFieldWorkerAppResponse = GrantFieldWorkerAppResponses[keyof GrantFieldWorkerAppResponses];
export type RevokeFieldWorkerAppData = {
    body?: never;
    path: {
        id: string;
        appCode: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/apps/{appCode}';
};
export type RevokeFieldWorkerAppErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevokeFieldWorkerAppError = RevokeFieldWorkerAppErrors[keyof RevokeFieldWorkerAppErrors];
export type RevokeFieldWorkerAppResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type RevokeFieldWorkerAppResponse = RevokeFieldWorkerAppResponses[keyof RevokeFieldWorkerAppResponses];
export type ListFieldWorkerBadgesData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/badges';
};
export type ListFieldWorkerBadgesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFieldWorkerBadgesError = ListFieldWorkerBadgesErrors[keyof ListFieldWorkerBadgesErrors];
export type ListFieldWorkerBadgesResponses = {
    /**
     * OK
     */
    200: FieldBadgeListResponse;
};
export type ListFieldWorkerBadgesResponse = ListFieldWorkerBadgesResponses[keyof ListFieldWorkerBadgesResponses];
export type IssueFieldWorkerBadgeData = {
    body: IssueFieldBadgeRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/badges';
};
export type IssueFieldWorkerBadgeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IssueFieldWorkerBadgeError = IssueFieldWorkerBadgeErrors[keyof IssueFieldWorkerBadgeErrors];
export type IssueFieldWorkerBadgeResponses = {
    /**
     * Created
     */
    201: FieldBadgeIssuedResponse;
};
export type IssueFieldWorkerBadgeResponse = IssueFieldWorkerBadgeResponses[keyof IssueFieldWorkerBadgeResponses];
export type RevokeFieldWorkerBadgeData = {
    body?: never;
    path: {
        id: string;
        badgeId: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/badges/{badgeId}/revoke';
};
export type RevokeFieldWorkerBadgeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevokeFieldWorkerBadgeError = RevokeFieldWorkerBadgeErrors[keyof RevokeFieldWorkerBadgeErrors];
export type RevokeFieldWorkerBadgeResponses = {
    /**
     * OK
     */
    200: FieldBadgeResponse;
};
export type RevokeFieldWorkerBadgeResponse = RevokeFieldWorkerBadgeResponses[keyof RevokeFieldWorkerBadgeResponses];
export type UnlinkFieldWorkerData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/link';
};
export type UnlinkFieldWorkerErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UnlinkFieldWorkerError = UnlinkFieldWorkerErrors[keyof UnlinkFieldWorkerErrors];
export type UnlinkFieldWorkerResponses = {
    /**
     * OK
     */
    200: FieldWorkerResponse;
};
export type UnlinkFieldWorkerResponse = UnlinkFieldWorkerResponses[keyof UnlinkFieldWorkerResponses];
export type LinkFieldWorkerData = {
    body: LinkFieldWorkerRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/link';
};
export type LinkFieldWorkerErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type LinkFieldWorkerError = LinkFieldWorkerErrors[keyof LinkFieldWorkerErrors];
export type LinkFieldWorkerResponses = {
    /**
     * OK
     */
    200: FieldWorkerResponse;
};
export type LinkFieldWorkerResponse = LinkFieldWorkerResponses[keyof LinkFieldWorkerResponses];
export type RemoveFieldWorkerPhotoData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/photo';
};
export type RemoveFieldWorkerPhotoErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RemoveFieldWorkerPhotoError = RemoveFieldWorkerPhotoErrors[keyof RemoveFieldWorkerPhotoErrors];
export type RemoveFieldWorkerPhotoResponses = {
    /**
     * OK
     */
    200: FieldWorkerResponse;
};
export type RemoveFieldWorkerPhotoResponse = RemoveFieldWorkerPhotoResponses[keyof RemoveFieldWorkerPhotoResponses];
export type GetFieldWorkerPhotoData = {
    body?: never;
    headers?: {
        /**
         * An ETag from an earlier answer; 304 when the photo is unchanged
         */
        'If-None-Match'?: string;
    };
    path: {
        id: string;
    };
    query?: {
        /**
         * thumb (128 px) or full (512 px)
         */
        size?: 'thumb' | 'full';
    };
    url: '/api/field-workers/{id}/photo';
};
export type GetFieldWorkerPhotoResponses = {
    /**
     * The image
     */
    200: Blob | File;
};
export type GetFieldWorkerPhotoResponse = GetFieldWorkerPhotoResponses[keyof GetFieldWorkerPhotoResponses];
export type SetFieldWorkerPhotoData = {
    body: Blob | File;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/photo';
};
export type SetFieldWorkerPhotoErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetFieldWorkerPhotoError = SetFieldWorkerPhotoErrors[keyof SetFieldWorkerPhotoErrors];
export type SetFieldWorkerPhotoResponses = {
    /**
     * OK
     */
    200: FieldWorkerResponse;
};
export type SetFieldWorkerPhotoResponse = SetFieldWorkerPhotoResponses[keyof SetFieldWorkerPhotoResponses];
export type ResetFieldWorkerPinData = {
    body: ResetFieldWorkerPinRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/pin-reset';
};
export type ResetFieldWorkerPinErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ResetFieldWorkerPinError = ResetFieldWorkerPinErrors[keyof ResetFieldWorkerPinErrors];
export type ResetFieldWorkerPinResponses = {
    /**
     * OK
     */
    200: ResetFieldWorkerPinResponse;
};
export type ResetFieldWorkerPinResponse2 = ResetFieldWorkerPinResponses[keyof ResetFieldWorkerPinResponses];
export type CreateFieldWorkerSignInCodeData = {
    body: CreateFieldSignInCodeRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/sign-in-codes';
};
export type CreateFieldWorkerSignInCodeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateFieldWorkerSignInCodeError = CreateFieldWorkerSignInCodeErrors[keyof CreateFieldWorkerSignInCodeErrors];
export type CreateFieldWorkerSignInCodeResponses = {
    /**
     * Created
     */
    201: FieldSignInCodeResponse;
};
export type CreateFieldWorkerSignInCodeResponse = CreateFieldWorkerSignInCodeResponses[keyof CreateFieldWorkerSignInCodeResponses];
export type ListFieldWorkerSignInsData = {
    body?: never;
    path: {
        id: string;
    };
    query?: {
        /**
         * 0-based page index (default 0)
         */
        page?: number;
        /**
         * Page size (default 100, max 1000)
         */
        pageSize?: number;
    };
    url: '/api/field-workers/{id}/sign-ins';
};
export type ListFieldWorkerSignInsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFieldWorkerSignInsError = ListFieldWorkerSignInsErrors[keyof ListFieldWorkerSignInsErrors];
export type ListFieldWorkerSignInsResponses = {
    /**
     * OK
     */
    200: FieldWorkerSignInListResponse;
};
export type ListFieldWorkerSignInsResponse = ListFieldWorkerSignInsResponses[keyof ListFieldWorkerSignInsResponses];
export type SuspendFieldWorkerData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/suspend';
};
export type SuspendFieldWorkerErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SuspendFieldWorkerError = SuspendFieldWorkerErrors[keyof SuspendFieldWorkerErrors];
export type SuspendFieldWorkerResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type SuspendFieldWorkerResponse = SuspendFieldWorkerResponses[keyof SuspendFieldWorkerResponses];
export type UnlockFieldWorkerData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/unlock';
};
export type UnlockFieldWorkerErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UnlockFieldWorkerError = UnlockFieldWorkerErrors[keyof UnlockFieldWorkerErrors];
export type UnlockFieldWorkerResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type UnlockFieldWorkerResponse = UnlockFieldWorkerResponses[keyof UnlockFieldWorkerResponses];
export type ListFieldWorkerUnlockKeysData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/unlock-keys';
};
export type ListFieldWorkerUnlockKeysErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFieldWorkerUnlockKeysError = ListFieldWorkerUnlockKeysErrors[keyof ListFieldWorkerUnlockKeysErrors];
export type ListFieldWorkerUnlockKeysResponses = {
    /**
     * OK
     */
    200: FieldUnlockKeyListResponse;
};
export type ListFieldWorkerUnlockKeysResponse = ListFieldWorkerUnlockKeysResponses[keyof ListFieldWorkerUnlockKeysResponses];
export type RevokeFieldWorkerUnlockKeyData = {
    body?: never;
    path: {
        id: string;
        unlockKeyId: string;
    };
    query?: never;
    url: '/api/field-workers/{id}/unlock-keys/{unlockKeyId}/revoke';
};
export type RevokeFieldWorkerUnlockKeyErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevokeFieldWorkerUnlockKeyError = RevokeFieldWorkerUnlockKeyErrors[keyof RevokeFieldWorkerUnlockKeyErrors];
export type RevokeFieldWorkerUnlockKeyResponses = {
    /**
     * OK
     */
    200: FieldUnlockKeyResponse;
};
export type RevokeFieldWorkerUnlockKeyResponse = RevokeFieldWorkerUnlockKeyResponses[keyof RevokeFieldWorkerUnlockKeyResponses];
export type ListFunctionDomainsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Filter by owning client id
         */
        clientId?: string;
    };
    url: '/api/function-domains';
};
export type ListFunctionDomainsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFunctionDomainsError = ListFunctionDomainsErrors[keyof ListFunctionDomainsErrors];
export type ListFunctionDomainsResponses = {
    /**
     * OK
     */
    200: Array<DomainResponse>;
};
export type ListFunctionDomainsResponse = ListFunctionDomainsResponses[keyof ListFunctionDomainsResponses];
export type CreateFunctionDomainData = {
    body: CreateDomainRequestWritable;
    path?: never;
    query?: never;
    url: '/api/function-domains';
};
export type CreateFunctionDomainErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateFunctionDomainError = CreateFunctionDomainErrors[keyof CreateFunctionDomainErrors];
export type CreateFunctionDomainResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateFunctionDomainResponse = CreateFunctionDomainResponses[keyof CreateFunctionDomainResponses];
export type DeleteFunctionDomainData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/function-domains/{id}';
};
export type DeleteFunctionDomainErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteFunctionDomainError = DeleteFunctionDomainErrors[keyof DeleteFunctionDomainErrors];
export type DeleteFunctionDomainResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteFunctionDomainResponse = DeleteFunctionDomainResponses[keyof DeleteFunctionDomainResponses];
export type ListFunctionsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Filter by owning application id
         */
        applicationId?: string;
        /**
         * Filter by client id
         */
        clientId?: string;
        /**
         * Filter by address prefix (e.g. an application code)
         */
        addressPrefix?: string;
        page?: number;
        size?: number;
        limit?: number;
        pageSize?: number;
        page_size?: number;
    };
    url: '/api/functions';
};
export type ListFunctionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFunctionsError = ListFunctionsErrors[keyof ListFunctionsErrors];
export type ListFunctionsResponses = {
    /**
     * OK
     */
    200: OffsetPageFunctionResponse;
};
export type ListFunctionsResponse = ListFunctionsResponses[keyof ListFunctionsResponses];
export type CreateFunctionData = {
    body: CreateFunctionRequestWritable;
    path?: never;
    query?: never;
    url: '/api/functions';
};
export type CreateFunctionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateFunctionError = CreateFunctionErrors[keyof CreateFunctionErrors];
export type CreateFunctionResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateFunctionResponse = CreateFunctionResponses[keyof CreateFunctionResponses];
export type DeleteFunctionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/functions/{id}';
};
export type DeleteFunctionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteFunctionError = DeleteFunctionErrors[keyof DeleteFunctionErrors];
export type DeleteFunctionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteFunctionResponse = DeleteFunctionResponses[keyof DeleteFunctionResponses];
export type GetFunctionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/functions/{id}';
};
export type GetFunctionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetFunctionError = GetFunctionErrors[keyof GetFunctionErrors];
export type GetFunctionResponses = {
    /**
     * OK
     */
    200: FunctionResponse;
};
export type GetFunctionResponse = GetFunctionResponses[keyof GetFunctionResponses];
export type UpdateFunctionData = {
    body: UpdateFunctionRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/functions/{id}';
};
export type UpdateFunctionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateFunctionError = UpdateFunctionErrors[keyof UpdateFunctionErrors];
export type UpdateFunctionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateFunctionResponse = UpdateFunctionResponses[keyof UpdateFunctionResponses];
export type ListFunctionAliasesData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/functions/{id}/aliases';
};
export type ListFunctionAliasesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFunctionAliasesError = ListFunctionAliasesErrors[keyof ListFunctionAliasesErrors];
export type ListFunctionAliasesResponses = {
    /**
     * OK
     */
    200: Array<AliasResponse>;
};
export type ListFunctionAliasesResponse = ListFunctionAliasesResponses[keyof ListFunctionAliasesResponses];
export type DeleteFunctionAliasData = {
    body?: never;
    path: {
        id: string;
        name: string;
    };
    query?: never;
    url: '/api/functions/{id}/aliases/{name}';
};
export type DeleteFunctionAliasErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteFunctionAliasError = DeleteFunctionAliasErrors[keyof DeleteFunctionAliasErrors];
export type DeleteFunctionAliasResponses = {
    /**
     * OK
     */
    200: WiringResponse;
};
export type DeleteFunctionAliasResponse = DeleteFunctionAliasResponses[keyof DeleteFunctionAliasResponses];
export type PutFunctionAliasData = {
    body: PutAliasRequestWritable;
    path: {
        id: string;
        name: string;
    };
    query?: never;
    url: '/api/functions/{id}/aliases/{name}';
};
export type PutFunctionAliasErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PutFunctionAliasError = PutFunctionAliasErrors[keyof PutFunctionAliasErrors];
export type PutFunctionAliasResponses = {
    /**
     * OK
     */
    200: PutAliasResponse;
};
export type PutFunctionAliasResponse = PutFunctionAliasResponses[keyof PutFunctionAliasResponses];
export type PutFunctionArtifactData = {
    body: Blob | File;
    path: {
        id: string;
        /**
         * Lowercase hex sha256 of the artifact (64 characters)
         */
        digest: string;
    };
    query?: never;
    url: '/api/functions/{id}/artifacts/{digest}';
};
export type PutFunctionArtifactErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PutFunctionArtifactError = PutFunctionArtifactErrors[keyof PutFunctionArtifactErrors];
export type PutFunctionArtifactResponses = {
    /**
     * Created
     */
    201: unknown;
};
export type DeleteFunctionConfigData = {
    body?: never;
    path: {
        id: string;
        key: string;
    };
    query?: never;
    url: '/api/functions/{id}/config/{key}';
};
export type DeleteFunctionConfigErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteFunctionConfigError = DeleteFunctionConfigErrors[keyof DeleteFunctionConfigErrors];
export type DeleteFunctionConfigResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteFunctionConfigResponse = DeleteFunctionConfigResponses[keyof DeleteFunctionConfigResponses];
export type PutFunctionConfigData = {
    body: PutSettingRequestWritable;
    path: {
        id: string;
        key: string;
    };
    query?: never;
    url: '/api/functions/{id}/config/{key}';
};
export type PutFunctionConfigErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PutFunctionConfigError = PutFunctionConfigErrors[keyof PutFunctionConfigErrors];
export type PutFunctionConfigResponses = {
    /**
     * OK
     */
    200: SettingResponse;
};
export type PutFunctionConfigResponse = PutFunctionConfigResponses[keyof PutFunctionConfigResponses];
export type DeleteFunctionDbData = {
    body?: never;
    path: {
        id: string;
        name: string;
    };
    query?: never;
    url: '/api/functions/{id}/db/{name}';
};
export type DeleteFunctionDbErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteFunctionDbError = DeleteFunctionDbErrors[keyof DeleteFunctionDbErrors];
export type DeleteFunctionDbResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteFunctionDbResponse = DeleteFunctionDbResponses[keyof DeleteFunctionDbResponses];
export type PutFunctionDbData = {
    body: PutSettingRequestWritable;
    path: {
        id: string;
        name: string;
    };
    query?: never;
    url: '/api/functions/{id}/db/{name}';
};
export type PutFunctionDbErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PutFunctionDbError = PutFunctionDbErrors[keyof PutFunctionDbErrors];
export type PutFunctionDbResponses = {
    /**
     * OK
     */
    200: SettingResponse;
};
export type PutFunctionDbResponse = PutFunctionDbResponses[keyof PutFunctionDbResponses];
export type ListFunctionRoutesData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/functions/{id}/routes';
};
export type ListFunctionRoutesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFunctionRoutesError = ListFunctionRoutesErrors[keyof ListFunctionRoutesErrors];
export type ListFunctionRoutesResponses = {
    /**
     * OK
     */
    200: Array<RouteResponse>;
};
export type ListFunctionRoutesResponse = ListFunctionRoutesResponses[keyof ListFunctionRoutesResponses];
export type PutFunctionRouteData = {
    body: PutRouteRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/functions/{id}/routes';
};
export type PutFunctionRouteErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PutFunctionRouteError = PutFunctionRouteErrors[keyof PutFunctionRouteErrors];
export type PutFunctionRouteResponses = {
    /**
     * OK
     */
    200: RouteResponse;
};
export type PutFunctionRouteResponse = PutFunctionRouteResponses[keyof PutFunctionRouteResponses];
export type DeleteFunctionRouteData = {
    body?: never;
    path: {
        id: string;
        routeId: string;
    };
    query?: never;
    url: '/api/functions/{id}/routes/{routeId}';
};
export type DeleteFunctionRouteErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteFunctionRouteError = DeleteFunctionRouteErrors[keyof DeleteFunctionRouteErrors];
export type DeleteFunctionRouteResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteFunctionRouteResponse = DeleteFunctionRouteResponses[keyof DeleteFunctionRouteResponses];
export type DeleteFunctionSecretData = {
    body?: never;
    path: {
        id: string;
        key: string;
    };
    query?: never;
    url: '/api/functions/{id}/secrets/{key}';
};
export type DeleteFunctionSecretErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteFunctionSecretError = DeleteFunctionSecretErrors[keyof DeleteFunctionSecretErrors];
export type DeleteFunctionSecretResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteFunctionSecretResponse = DeleteFunctionSecretResponses[keyof DeleteFunctionSecretResponses];
export type PutFunctionSecretData = {
    body: PutSettingRequestWritable;
    path: {
        id: string;
        key: string;
    };
    query?: never;
    url: '/api/functions/{id}/secrets/{key}';
};
export type PutFunctionSecretErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PutFunctionSecretError = PutFunctionSecretErrors[keyof PutFunctionSecretErrors];
export type PutFunctionSecretResponses = {
    /**
     * OK
     */
    200: SettingResponse;
};
export type PutFunctionSecretResponse = PutFunctionSecretResponses[keyof PutFunctionSecretResponses];
export type ListFunctionSettingsData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/functions/{id}/settings';
};
export type ListFunctionSettingsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFunctionSettingsError = ListFunctionSettingsErrors[keyof ListFunctionSettingsErrors];
export type ListFunctionSettingsResponses = {
    /**
     * OK
     */
    200: Array<SettingResponse>;
};
export type ListFunctionSettingsResponse = ListFunctionSettingsResponses[keyof ListFunctionSettingsResponses];
export type ListFunctionTraceContextsData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/functions/{id}/trace';
};
export type ListFunctionTraceContextsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFunctionTraceContextsError = ListFunctionTraceContextsErrors[keyof ListFunctionTraceContextsErrors];
export type ListFunctionTraceContextsResponses = {
    /**
     * OK
     */
    200: TraceContextsResponse;
};
export type ListFunctionTraceContextsResponse = ListFunctionTraceContextsResponses[keyof ListFunctionTraceContextsResponses];
export type ListFunctionTraceLogData = {
    body?: never;
    path: {
        id: string;
    };
    query?: {
        /**
         * Only this context
         */
        context?: string;
        /**
         * Only this record kind
         */
        kind?: 'trace' | 'http' | 'log' | 'outbound';
        /**
         * Only this level (debug, info, warn, error)
         */
        level?: string;
        /**
         * The author's business key, exact match
         */
        reference?: string;
        /**
         * The request's X-Correlation-Id, exact match
         */
        correlationId?: string;
        /**
         * One invocation's records
         */
        invocationId?: string;
        /**
         * Only this function version
         */
        version?: number;
        /**
         * Oldest record time: RFC 3339 or unix milliseconds
         */
        since?: string;
        /**
         * Newest record time: RFC 3339 or unix milliseconds
         */
        until?: string;
        /**
         * Page size, default 100, max 500
         */
        limit?: number;
        /**
         * nextCursor of the previous page
         */
        cursor?: string;
    };
    url: '/api/functions/{id}/trace-log';
};
export type ListFunctionTraceLogErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFunctionTraceLogError = ListFunctionTraceLogErrors[keyof ListFunctionTraceLogErrors];
export type ListFunctionTraceLogResponses = {
    /**
     * OK
     */
    200: TraceLogResponse;
};
export type ListFunctionTraceLogResponse = ListFunctionTraceLogResponses[keyof ListFunctionTraceLogResponses];
export type DisableFunctionTraceContextData = {
    body?: never;
    path: {
        id: string;
        context: string;
    };
    query?: never;
    url: '/api/functions/{id}/trace/{context}';
};
export type DisableFunctionTraceContextErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DisableFunctionTraceContextError = DisableFunctionTraceContextErrors[keyof DisableFunctionTraceContextErrors];
export type DisableFunctionTraceContextResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DisableFunctionTraceContextResponse = DisableFunctionTraceContextResponses[keyof DisableFunctionTraceContextResponses];
export type EnableFunctionTraceContextData = {
    body: EnableTraceRequestWritable;
    path: {
        id: string;
        context: string;
    };
    query?: never;
    url: '/api/functions/{id}/trace/{context}';
};
export type EnableFunctionTraceContextErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EnableFunctionTraceContextError = EnableFunctionTraceContextErrors[keyof EnableFunctionTraceContextErrors];
export type EnableFunctionTraceContextResponses = {
    /**
     * OK
     */
    200: TraceContextResponse;
};
export type EnableFunctionTraceContextResponse = EnableFunctionTraceContextResponses[keyof EnableFunctionTraceContextResponses];
export type ListFunctionVersionsData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/functions/{id}/versions';
};
export type ListFunctionVersionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListFunctionVersionsError = ListFunctionVersionsErrors[keyof ListFunctionVersionsErrors];
export type ListFunctionVersionsResponses = {
    /**
     * OK
     */
    200: Array<VersionResponse>;
};
export type ListFunctionVersionsResponse = ListFunctionVersionsResponses[keyof ListFunctionVersionsResponses];
export type PublishFunctionVersionData = {
    body: PublishVersionRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/functions/{id}/versions';
};
export type PublishFunctionVersionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PublishFunctionVersionError = PublishFunctionVersionErrors[keyof PublishFunctionVersionErrors];
export type PublishFunctionVersionResponses = {
    /**
     * OK
     */
    200: VersionResponse;
};
export type PublishFunctionVersionResponse = PublishFunctionVersionResponses[keyof PublishFunctionVersionResponses];
export type PruneFunctionVersionsData = {
    body: PruneVersionsRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/functions/{id}/versions/prune';
};
export type PruneFunctionVersionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PruneFunctionVersionsError = PruneFunctionVersionsErrors[keyof PruneFunctionVersionsErrors];
export type PruneFunctionVersionsResponses = {
    /**
     * OK
     */
    200: PruneVersionsResponse;
};
export type PruneFunctionVersionsResponse = PruneFunctionVersionsResponses[keyof PruneFunctionVersionsResponses];
export type GetFunctionVersionData = {
    body?: never;
    path: {
        id: string;
        number: number;
    };
    query?: never;
    url: '/api/functions/{id}/versions/{number}';
};
export type GetFunctionVersionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetFunctionVersionError = GetFunctionVersionErrors[keyof GetFunctionVersionErrors];
export type GetFunctionVersionResponses = {
    /**
     * OK
     */
    200: VersionResponse;
};
export type GetFunctionVersionResponse = GetFunctionVersionResponses[keyof GetFunctionVersionResponses];
export type RetireFunctionVersionData = {
    body?: never;
    path: {
        id: string;
        number: number;
    };
    query?: never;
    url: '/api/functions/{id}/versions/{number}/retire';
};
export type RetireFunctionVersionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RetireFunctionVersionError = RetireFunctionVersionErrors[keyof RetireFunctionVersionErrors];
export type RetireFunctionVersionResponses = {
    /**
     * OK
     */
    200: VersionResponse;
};
export type RetireFunctionVersionResponse = RetireFunctionVersionResponses[keyof RetireFunctionVersionResponses];
export type ListIdentityProvidersData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/identity-providers';
};
export type ListIdentityProvidersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListIdentityProvidersError = ListIdentityProvidersErrors[keyof ListIdentityProvidersErrors];
export type ListIdentityProvidersResponses = {
    /**
     * OK
     */
    200: IdentityProviderListResponse;
};
export type ListIdentityProvidersResponse = ListIdentityProvidersResponses[keyof ListIdentityProvidersResponses];
export type CreateIdentityProviderData = {
    body: CreateIdentityProviderRequestWritable;
    path?: never;
    query?: never;
    url: '/api/identity-providers';
};
export type CreateIdentityProviderErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateIdentityProviderError = CreateIdentityProviderErrors[keyof CreateIdentityProviderErrors];
export type CreateIdentityProviderResponses = {
    /**
     * Created
     */
    201: IdentityProviderResponse;
};
export type CreateIdentityProviderResponse = CreateIdentityProviderResponses[keyof CreateIdentityProviderResponses];
export type DeleteIdentityProviderData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/identity-providers/{id}';
};
export type DeleteIdentityProviderErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteIdentityProviderError = DeleteIdentityProviderErrors[keyof DeleteIdentityProviderErrors];
export type DeleteIdentityProviderResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteIdentityProviderResponse = DeleteIdentityProviderResponses[keyof DeleteIdentityProviderResponses];
export type GetIdentityProviderData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/identity-providers/{id}';
};
export type GetIdentityProviderErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetIdentityProviderError = GetIdentityProviderErrors[keyof GetIdentityProviderErrors];
export type GetIdentityProviderResponses = {
    /**
     * OK
     */
    200: IdentityProviderResponse;
};
export type GetIdentityProviderResponse = GetIdentityProviderResponses[keyof GetIdentityProviderResponses];
export type UpdateIdentityProviderData = {
    body: UpdateIdentityProviderRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/identity-providers/{id}';
};
export type UpdateIdentityProviderErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateIdentityProviderError = UpdateIdentityProviderErrors[keyof UpdateIdentityProviderErrors];
export type UpdateIdentityProviderResponses = {
    /**
     * OK
     */
    200: IdentityProviderResponse;
};
export type UpdateIdentityProviderResponse = UpdateIdentityProviderResponses[keyof UpdateIdentityProviderResponses];
export type ListIdpRoleMappingsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/idp-role-mappings';
};
export type ListIdpRoleMappingsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListIdpRoleMappingsError = ListIdpRoleMappingsErrors[keyof ListIdpRoleMappingsErrors];
export type ListIdpRoleMappingsResponses = {
    /**
     * OK
     */
    200: IdpRoleMappingListResponse;
};
export type ListIdpRoleMappingsResponse = ListIdpRoleMappingsResponses[keyof ListIdpRoleMappingsResponses];
export type CreateIdpRoleMappingData = {
    body: CreateIdpRoleMappingRequestWritable;
    path?: never;
    query?: never;
    url: '/api/idp-role-mappings';
};
export type CreateIdpRoleMappingErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateIdpRoleMappingError = CreateIdpRoleMappingErrors[keyof CreateIdpRoleMappingErrors];
export type CreateIdpRoleMappingResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateIdpRoleMappingResponse = CreateIdpRoleMappingResponses[keyof CreateIdpRoleMappingResponses];
export type DeleteIdpRoleMappingData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/idp-role-mappings/{id}';
};
export type DeleteIdpRoleMappingErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteIdpRoleMappingError = DeleteIdpRoleMappingErrors[keyof DeleteIdpRoleMappingErrors];
export type DeleteIdpRoleMappingResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteIdpRoleMappingResponse = DeleteIdpRoleMappingResponses[keyof DeleteIdpRoleMappingResponses];
export type IngestionRuntimeCreateJobsData = {
    body: CreateJobsRequestWritable;
    path: {
        id: string;
    };
    query: {
        /**
         * The sending runtime, which must belong to the caller's account, carry the ingestion's kind and for a polled source hold its lease
         */
        runtimeId: string;
    };
    url: '/api/ingestion-runtime/v1/ingestions/{id}/jobs';
};
export type IngestionRuntimeCreateJobsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IngestionRuntimeCreateJobsError = IngestionRuntimeCreateJobsErrors[keyof IngestionRuntimeCreateJobsErrors];
export type IngestionRuntimeCreateJobsResponses = {
    /**
     * OK
     */
    200: CreateJobsResponse;
};
export type IngestionRuntimeCreateJobsResponse = IngestionRuntimeCreateJobsResponses[keyof IngestionRuntimeCreateJobsResponses];
export type IngestionRuntimeGetSecretData = {
    body?: never;
    path: {
        id: string;
        /**
         * A secret the ingestion's live definition names
         */
        name: string;
    };
    query: {
        /**
         * The asking runtime, which must belong to the caller's account, carry the ingestion's kind and for a polled source hold its lease
         */
        runtimeId: string;
    };
    url: '/api/ingestion-runtime/v1/ingestions/{id}/secrets/{name}';
};
export type IngestionRuntimeGetSecretErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IngestionRuntimeGetSecretError = IngestionRuntimeGetSecretErrors[keyof IngestionRuntimeGetSecretErrors];
export type IngestionRuntimeGetSecretResponses = {
    /**
     * OK
     */
    200: SecretValue;
};
export type IngestionRuntimeGetSecretResponse = IngestionRuntimeGetSecretResponses[keyof IngestionRuntimeGetSecretResponses];
export type IngestionRuntimeVerifySignatureData = {
    body: VerifySignatureRequestWritable;
    path: {
        id: string;
    };
    query: {
        /**
         * The asking runtime, which must belong to the caller's account and carry the ingestion's kind
         */
        runtimeId: string;
    };
    url: '/api/ingestion-runtime/v1/ingestions/{id}/verify-signature';
};
export type IngestionRuntimeVerifySignatureErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IngestionRuntimeVerifySignatureError = IngestionRuntimeVerifySignatureErrors[keyof IngestionRuntimeVerifySignatureErrors];
export type IngestionRuntimeVerifySignatureResponses = {
    /**
     * OK
     */
    200: VerifySignatureResponse;
};
export type IngestionRuntimeVerifySignatureResponse = IngestionRuntimeVerifySignatureResponses[keyof IngestionRuntimeVerifySignatureResponses];
export type IngestionRuntimeReleaseLeasesData = {
    body: ReleaseRequestWritable;
    path?: never;
    query?: never;
    url: '/api/ingestion-runtime/v1/leases/release';
};
export type IngestionRuntimeReleaseLeasesErrors = {
    /**
     * Forbidden
     */
    403: ErrorModel;
    /**
     * Conflict
     */
    409: ErrorModel;
    /**
     * Unprocessable Entity
     */
    422: ErrorModel;
    /**
     * Internal Server Error
     */
    500: ErrorModel;
};
export type IngestionRuntimeReleaseLeasesError = IngestionRuntimeReleaseLeasesErrors[keyof IngestionRuntimeReleaseLeasesErrors];
export type IngestionRuntimeReleaseLeasesResponses = {
    /**
     * OK
     */
    200: ReleaseResponse;
};
export type IngestionRuntimeReleaseLeasesResponse = IngestionRuntimeReleaseLeasesResponses[keyof IngestionRuntimeReleaseLeasesResponses];
export type IngestionRuntimePollData = {
    body: PollRequestWritable;
    path?: never;
    query?: never;
    url: '/api/ingestion-runtime/v1/poll';
};
export type IngestionRuntimePollErrors = {
    /**
     * Forbidden
     */
    403: ErrorModel;
    /**
     * Conflict
     */
    409: ErrorModel;
    /**
     * Unprocessable Entity
     */
    422: ErrorModel;
    /**
     * Upgrade Required
     */
    426: ErrorModel;
    /**
     * Internal Server Error
     */
    500: ErrorModel;
};
export type IngestionRuntimePollError = IngestionRuntimePollErrors[keyof IngestionRuntimePollErrors];
export type IngestionRuntimePollResponses = {
    /**
     * OK
     */
    200: PollResponse;
};
export type IngestionRuntimePollResponse = IngestionRuntimePollResponses[keyof IngestionRuntimePollResponses];
export type IngestionRuntimeReportData = {
    body: ReportRequestWritable;
    path?: never;
    query?: never;
    url: '/api/ingestion-runtime/v1/report';
};
export type IngestionRuntimeReportErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IngestionRuntimeReportError = IngestionRuntimeReportErrors[keyof IngestionRuntimeReportErrors];
export type IngestionRuntimeReportResponses = {
    /**
     * No Content
     */
    204: void;
};
export type IngestionRuntimeReportResponse = IngestionRuntimeReportResponses[keyof IngestionRuntimeReportResponses];
export type IngestionRuntimeGetStateData = {
    body?: never;
    path: {
        ingestionId: string;
        key: string;
    };
    query: {
        /**
         * The asking runtime, which must belong to the caller's account and hold the ingestion's lease
         */
        runtimeId: string;
    };
    url: '/api/ingestion-runtime/v1/state/{ingestionId}/{key}';
};
export type IngestionRuntimeGetStateErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IngestionRuntimeGetStateError = IngestionRuntimeGetStateErrors[keyof IngestionRuntimeGetStateErrors];
export type IngestionRuntimeGetStateResponses = {
    /**
     * OK
     */
    200: StateValue;
};
export type IngestionRuntimeGetStateResponse = IngestionRuntimeGetStateResponses[keyof IngestionRuntimeGetStateResponses];
export type IngestionRuntimePutStateData = {
    body: StateValueWritable;
    path: {
        ingestionId: string;
        key: string;
    };
    query: {
        /**
         * The writing runtime, which must belong to the caller's account and hold the ingestion's lease
         */
        runtimeId: string;
    };
    url: '/api/ingestion-runtime/v1/state/{ingestionId}/{key}';
};
export type IngestionRuntimePutStateErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IngestionRuntimePutStateError = IngestionRuntimePutStateErrors[keyof IngestionRuntimePutStateErrors];
export type IngestionRuntimePutStateResponses = {
    /**
     * No Content
     */
    204: void;
};
export type IngestionRuntimePutStateResponse = IngestionRuntimePutStateResponses[keyof IngestionRuntimePutStateResponses];
export type IngestionRuntimeTracesData = {
    body: IngestionTraceBatchWritable;
    path?: never;
    query?: never;
    url: '/api/ingestion-runtime/v1/traces';
};
export type IngestionRuntimeTracesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IngestionRuntimeTracesError = IngestionRuntimeTracesErrors[keyof IngestionRuntimeTracesErrors];
export type IngestionRuntimeTracesResponses = {
    /**
     * Accepted
     */
    202: IngestionTraceAck;
};
export type IngestionRuntimeTracesResponse = IngestionRuntimeTracesResponses[keyof IngestionRuntimeTracesResponses];
export type ListIngestionSetsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/ingestion-sets';
};
export type ListIngestionSetsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListIngestionSetsError = ListIngestionSetsErrors[keyof ListIngestionSetsErrors];
export type ListIngestionSetsResponses = {
    /**
     * OK
     */
    200: IngestionSetListResponse;
};
export type ListIngestionSetsResponse = ListIngestionSetsResponses[keyof ListIngestionSetsResponses];
export type ApplyIngestionSetData = {
    body: ApplyIngestionSetRequestWritable;
    path: {
        /**
         * The set's name: lowercase letters, digits and hyphens
         */
        name: string;
    };
    query?: {
        /**
         * Do all the checks and say what would be done, writing nothing
         */
        dryRun?: boolean;
    };
    url: '/api/ingestion-sets/{name}';
};
export type ApplyIngestionSetErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ApplyIngestionSetError = ApplyIngestionSetErrors[keyof ApplyIngestionSetErrors];
export type ApplyIngestionSetResponses = {
    /**
     * OK
     */
    200: IngestionSetPlanResponse;
};
export type ApplyIngestionSetResponse = ApplyIngestionSetResponses[keyof ApplyIngestionSetResponses];
export type ListIngestionSetAppliesData = {
    body?: never;
    path: {
        /**
         * The set's name: lowercase letters, digits and hyphens
         */
        name: string;
    };
    query?: never;
    url: '/api/ingestion-sets/{name}/applies';
};
export type ListIngestionSetAppliesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListIngestionSetAppliesError = ListIngestionSetAppliesErrors[keyof ListIngestionSetAppliesErrors];
export type ListIngestionSetAppliesResponses = {
    /**
     * OK
     */
    200: IngestionSetApplyListResponse;
};
export type ListIngestionSetAppliesResponse = ListIngestionSetAppliesResponses[keyof ListIngestionSetAppliesResponses];
export type GetIngestionSetApplyData = {
    body?: never;
    path: {
        name: string;
        applyId: string;
    };
    query?: never;
    url: '/api/ingestion-sets/{name}/applies/{applyId}';
};
export type GetIngestionSetApplyErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetIngestionSetApplyError = GetIngestionSetApplyErrors[keyof GetIngestionSetApplyErrors];
export type GetIngestionSetApplyResponses = {
    /**
     * OK
     */
    200: IngestionSetArchiveResponse;
};
export type GetIngestionSetApplyResponse = GetIngestionSetApplyResponses[keyof GetIngestionSetApplyResponses];
export type ReapplyIngestionSetData = {
    body?: never;
    path: {
        name: string;
        applyId: string;
    };
    query?: {
        /**
         * Do all the checks and say what would be done, writing nothing
         */
        dryRun?: boolean;
    };
    url: '/api/ingestion-sets/{name}/applies/{applyId}/reapply';
};
export type ReapplyIngestionSetErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ReapplyIngestionSetError = ReapplyIngestionSetErrors[keyof ReapplyIngestionSetErrors];
export type ReapplyIngestionSetResponses = {
    /**
     * OK
     */
    200: IngestionSetPlanResponse;
};
export type ReapplyIngestionSetResponse = ReapplyIngestionSetResponses[keyof ReapplyIngestionSetResponses];
export type ReleaseIngestionSetData = {
    body?: never;
    path: {
        /**
         * The set's name: lowercase letters, digits and hyphens
         */
        name: string;
    };
    query?: never;
    url: '/api/ingestion-sets/{name}/release';
};
export type ReleaseIngestionSetErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ReleaseIngestionSetError = ReleaseIngestionSetErrors[keyof ReleaseIngestionSetErrors];
export type ReleaseIngestionSetResponses = {
    /**
     * OK
     */
    200: IngestionSetReleaseResponse;
};
export type ReleaseIngestionSetResponse = ReleaseIngestionSetResponses[keyof ReleaseIngestionSetResponses];
export type ListIngestionSourceKindsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/ingestion-source-kinds';
};
export type ListIngestionSourceKindsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListIngestionSourceKindsError = ListIngestionSourceKindsErrors[keyof ListIngestionSourceKindsErrors];
export type ListIngestionSourceKindsResponses = {
    /**
     * OK
     */
    200: IngestionSourceKindListResponse;
};
export type ListIngestionSourceKindsResponse = ListIngestionSourceKindsResponses[keyof ListIngestionSourceKindsResponses];
export type TestIngestionConnectionData = {
    body: TestIngestionRequestWritable;
    path?: never;
    query?: never;
    url: '/api/ingestion-tests';
};
export type TestIngestionConnectionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type TestIngestionConnectionError = TestIngestionConnectionErrors[keyof TestIngestionConnectionErrors];
export type TestIngestionConnectionResponses = {
    /**
     * Accepted
     */
    202: IngestionTestResponse;
};
export type TestIngestionConnectionResponse = TestIngestionConnectionResponses[keyof TestIngestionConnectionResponses];
export type GetIngestionTestData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestion-tests/{id}';
};
export type GetIngestionTestErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetIngestionTestError = GetIngestionTestErrors[keyof GetIngestionTestErrors];
export type GetIngestionTestResponses = {
    /**
     * OK
     */
    200: IngestionTestResponse;
};
export type GetIngestionTestResponse = GetIngestionTestResponses[keyof GetIngestionTestResponses];
export type ListIngestionsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Only the ingestions of this application
         */
        applicationCode?: string;
        /**
         * Only the ingestions of this client: its id or identifier
         */
        clientId?: string;
        /**
         * Matches the code or name, ignoring case
         */
        q?: string;
        status?: 'ACTIVE' | 'PAUSED';
        /**
         * A source kind; for an extension's kind, its type
         */
        kind?: string;
        /**
         * Cursor from a previous page's nextCursor
         */
        after?: string;
        /**
         * Page size (default 50, at most 200)
         */
        limit?: number;
    };
    url: '/api/ingestions';
};
export type ListIngestionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListIngestionsError = ListIngestionsErrors[keyof ListIngestionsErrors];
export type ListIngestionsResponses = {
    /**
     * OK
     */
    200: IngestionListResponse;
};
export type ListIngestionsResponse = ListIngestionsResponses[keyof ListIngestionsResponses];
export type CreateIngestionData = {
    body: CreateIngestionRequestWritable;
    path?: never;
    query?: never;
    url: '/api/ingestions';
};
export type CreateIngestionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateIngestionError = CreateIngestionErrors[keyof CreateIngestionErrors];
export type CreateIngestionResponses = {
    /**
     * Created
     */
    201: IngestionResponse;
};
export type CreateIngestionResponse = CreateIngestionResponses[keyof CreateIngestionResponses];
export type DeleteIngestionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}';
};
export type DeleteIngestionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteIngestionError = DeleteIngestionErrors[keyof DeleteIngestionErrors];
export type DeleteIngestionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteIngestionResponse = DeleteIngestionResponses[keyof DeleteIngestionResponses];
export type GetIngestionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}';
};
export type GetIngestionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetIngestionError = GetIngestionErrors[keyof GetIngestionErrors];
export type GetIngestionResponses = {
    /**
     * OK
     */
    200: IngestionResponse;
};
export type GetIngestionResponse = GetIngestionResponses[keyof GetIngestionResponses];
export type UpdateIngestionData = {
    body: UpdateIngestionRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}';
};
export type UpdateIngestionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateIngestionError = UpdateIngestionErrors[keyof UpdateIngestionErrors];
export type UpdateIngestionResponses = {
    /**
     * OK
     */
    200: IngestionResponse;
};
export type UpdateIngestionResponse = UpdateIngestionResponses[keyof UpdateIngestionResponses];
export type DeleteIngestionConfigData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/config';
};
export type DeleteIngestionConfigErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteIngestionConfigError = DeleteIngestionConfigErrors[keyof DeleteIngestionConfigErrors];
export type DeleteIngestionConfigResponses = {
    /**
     * OK
     */
    200: IngestionConfigDeletedResponse;
};
export type DeleteIngestionConfigResponse = DeleteIngestionConfigResponses[keyof DeleteIngestionConfigResponses];
export type GetIngestionConfigData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/config';
};
export type GetIngestionConfigErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetIngestionConfigError = GetIngestionConfigErrors[keyof GetIngestionConfigErrors];
export type GetIngestionConfigResponses = {
    /**
     * OK
     */
    200: IngestionConfigResponse;
};
export type GetIngestionConfigResponse = GetIngestionConfigResponses[keyof GetIngestionConfigResponses];
export type SetIngestionConfigData = {
    body: SetIngestionConfigRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/config';
};
export type SetIngestionConfigErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetIngestionConfigError = SetIngestionConfigErrors[keyof SetIngestionConfigErrors];
export type SetIngestionConfigResponses = {
    /**
     * OK
     */
    200: IngestionConfigWritten;
};
export type SetIngestionConfigResponse = SetIngestionConfigResponses[keyof SetIngestionConfigResponses];
export type GetIngestionDefinitionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/definition';
};
export type GetIngestionDefinitionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetIngestionDefinitionError = GetIngestionDefinitionErrors[keyof GetIngestionDefinitionErrors];
export type GetIngestionDefinitionResponses = {
    /**
     * The definition file `fcdev ingest apply` reads back
     */
    200: string;
};
export type GetIngestionDefinitionResponse = GetIngestionDefinitionResponses[keyof GetIngestionDefinitionResponses];
export type ListIngestionFailuresData = {
    body?: never;
    path: {
        id: string;
    };
    query?: {
        /**
         * Cursor from a previous page's nextCursor
         */
        after?: string;
        /**
         * Page size (default 50, at most 200)
         */
        limit?: number;
        /**
         * Only the failures nobody has dismissed
         */
        undismissed?: boolean;
        /**
         * Only this category; rejected is the notices
         */
        category?: 'payload' | 'rejected';
    };
    url: '/api/ingestions/{id}/failures';
};
export type ListIngestionFailuresErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListIngestionFailuresError = ListIngestionFailuresErrors[keyof ListIngestionFailuresErrors];
export type ListIngestionFailuresResponses = {
    /**
     * OK
     */
    200: IngestionFailureListResponse;
};
export type ListIngestionFailuresResponse = ListIngestionFailuresResponses[keyof ListIngestionFailuresResponses];
export type DismissIngestionFailureData = {
    body?: never;
    path: {
        id: string;
        failureId: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/failures/{failureId}/dismiss';
};
export type DismissIngestionFailureErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DismissIngestionFailureError = DismissIngestionFailureErrors[keyof DismissIngestionFailureErrors];
export type DismissIngestionFailureResponses = {
    /**
     * OK
     */
    200: IngestionFailureResponse;
};
export type DismissIngestionFailureResponse = DismissIngestionFailureResponses[keyof DismissIngestionFailureResponses];
export type ListIngestionHistoryData = {
    body?: never;
    path: {
        id: string;
    };
    query?: {
        /**
         * Page size (default 50, at most 200)
         */
        limit?: number;
        offset?: number;
    };
    url: '/api/ingestions/{id}/history';
};
export type ListIngestionHistoryErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListIngestionHistoryError = ListIngestionHistoryErrors[keyof ListIngestionHistoryErrors];
export type ListIngestionHistoryResponses = {
    /**
     * OK
     */
    200: IngestionHistoryResponse;
};
export type ListIngestionHistoryResponse = ListIngestionHistoryResponses[keyof ListIngestionHistoryResponses];
export type PauseIngestionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/pause';
};
export type PauseIngestionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PauseIngestionError = PauseIngestionErrors[keyof PauseIngestionErrors];
export type PauseIngestionResponses = {
    /**
     * OK
     */
    200: IngestionResponse;
};
export type PauseIngestionResponse = PauseIngestionResponses[keyof PauseIngestionResponses];
export type ResumeIngestionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/resume';
};
export type ResumeIngestionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ResumeIngestionError = ResumeIngestionErrors[keyof ResumeIngestionErrors];
export type ResumeIngestionResponses = {
    /**
     * OK
     */
    200: IngestionResponse;
};
export type ResumeIngestionResponse = ResumeIngestionResponses[keyof ResumeIngestionResponses];
export type ListIngestionSecretsData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/secrets';
};
export type ListIngestionSecretsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListIngestionSecretsError = ListIngestionSecretsErrors[keyof ListIngestionSecretsErrors];
export type ListIngestionSecretsResponses = {
    /**
     * OK
     */
    200: IngestionSecretListResponse;
};
export type ListIngestionSecretsResponse = ListIngestionSecretsResponses[keyof ListIngestionSecretsResponses];
export type DisableIngestionTraceData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/trace';
};
export type DisableIngestionTraceErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DisableIngestionTraceError = DisableIngestionTraceErrors[keyof DisableIngestionTraceErrors];
export type DisableIngestionTraceResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DisableIngestionTraceResponse = DisableIngestionTraceResponses[keyof DisableIngestionTraceResponses];
export type GetIngestionTraceData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/trace';
};
export type GetIngestionTraceErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetIngestionTraceError = GetIngestionTraceErrors[keyof GetIngestionTraceErrors];
export type GetIngestionTraceResponses = {
    /**
     * OK
     */
    200: IngestionTraceStateResponse;
};
export type GetIngestionTraceResponse = GetIngestionTraceResponses[keyof GetIngestionTraceResponses];
export type EnableIngestionTraceData = {
    body: IngestionEnableTraceRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/trace';
};
export type EnableIngestionTraceErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EnableIngestionTraceError = EnableIngestionTraceErrors[keyof EnableIngestionTraceErrors];
export type EnableIngestionTraceResponses = {
    /**
     * OK
     */
    200: IngestionTraceStateResponse;
};
export type EnableIngestionTraceResponse = EnableIngestionTraceResponses[keyof EnableIngestionTraceResponses];
export type ListIngestionTraceLogData = {
    body?: never;
    path: {
        id: string;
    };
    query?: {
        /**
         * Only this record kind
         */
        kind?: 'poll' | 'exchange' | 'http' | 'error';
        /**
         * Only this runtime's records
         */
        runtimeId?: string;
        /**
         * One capture's records
         */
        captureId?: string;
        /**
         * Oldest record time: RFC 3339 or unix milliseconds
         */
        since?: string;
        /**
         * Newest record time: RFC 3339 or unix milliseconds
         */
        until?: string;
        /**
         * Page size, default 100, max 500
         */
        limit?: number;
        /**
         * nextCursor of the previous page
         */
        cursor?: string;
    };
    url: '/api/ingestions/{id}/trace-log';
};
export type ListIngestionTraceLogErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListIngestionTraceLogError = ListIngestionTraceLogErrors[keyof ListIngestionTraceLogErrors];
export type ListIngestionTraceLogResponses = {
    /**
     * OK
     */
    200: IngestionTraceLogResponse;
};
export type ListIngestionTraceLogResponse = ListIngestionTraceLogResponses[keyof ListIngestionTraceLogResponses];
export type ListIngestionVersionsData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/versions';
};
export type ListIngestionVersionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListIngestionVersionsError = ListIngestionVersionsErrors[keyof ListIngestionVersionsErrors];
export type ListIngestionVersionsResponses = {
    /**
     * OK
     */
    200: IngestionVersionListResponse;
};
export type ListIngestionVersionsResponse = ListIngestionVersionsResponses[keyof ListIngestionVersionsResponses];
export type SaveIngestionVersionData = {
    body: SaveIngestionVersionRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/ingestions/{id}/versions';
};
export type SaveIngestionVersionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SaveIngestionVersionError = SaveIngestionVersionErrors[keyof SaveIngestionVersionErrors];
export type SaveIngestionVersionResponses = {
    /**
     * Created
     */
    201: IngestionVersionResponse;
};
export type SaveIngestionVersionResponse = SaveIngestionVersionResponses[keyof SaveIngestionVersionResponses];
export type MakeIngestionVersionLiveData = {
    body?: never;
    path: {
        id: string;
        version: number;
    };
    query?: never;
    url: '/api/ingestions/{id}/versions/{version}/live';
};
export type MakeIngestionVersionLiveErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type MakeIngestionVersionLiveError = MakeIngestionVersionLiveErrors[keyof MakeIngestionVersionLiveErrors];
export type MakeIngestionVersionLiveResponses = {
    /**
     * OK
     */
    200: IngestionResponse;
};
export type MakeIngestionVersionLiveResponse = MakeIngestionVersionLiveResponses[keyof MakeIngestionVersionLiveResponses];
export type ListLoginAttemptsData = {
    body?: never;
    path?: never;
    query?: {
        attemptType?: string;
        outcome?: string;
        identifier?: string;
        principalId?: string;
        oauthClientId?: string;
        dateFrom?: string;
        dateTo?: string;
        after?: string;
        pageSize?: number;
    };
    url: '/api/login-attempts';
};
export type ListLoginAttemptsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListLoginAttemptsError = ListLoginAttemptsErrors[keyof ListLoginAttemptsErrors];
export type ListLoginAttemptsResponses = {
    /**
     * OK
     */
    200: LoginAttemptListResponse;
};
export type ListLoginAttemptsResponse = ListLoginAttemptsResponses[keyof ListLoginAttemptsResponses];
export type IngestMailData = {
    body: MailBatchRequestWritable;
    path?: never;
    query?: never;
    url: '/api/mail/batch';
};
export type IngestMailErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IngestMailError = IngestMailErrors[keyof IngestMailErrors];
export type IngestMailResponses = {
    /**
     * OK
     */
    200: MailBatchResponse;
};
export type IngestMailResponse = IngestMailResponses[keyof IngestMailResponses];
export type SearchMailDeliveriesData = {
    body?: never;
    path?: never;
    query?: {
        applicationCode?: string;
        /**
         * The client's id or identifier
         */
        clientId?: string;
        typeCode?: string;
        recipient?: string;
        status?: '' | 'PENDING' | 'HELD' | 'SENDING' | 'SENT' | 'DELIVERED' | 'BOUNCED' | 'COMPLAINED' | 'DROPPED';
        reference?: string;
        messageId?: string;
    };
    url: '/api/mail/deliveries';
};
export type SearchMailDeliveriesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SearchMailDeliveriesError = SearchMailDeliveriesErrors[keyof SearchMailDeliveriesErrors];
export type SearchMailDeliveriesResponses = {
    /**
     * OK
     */
    200: MailDeliveriesResponse;
};
export type SearchMailDeliveriesResponse = SearchMailDeliveriesResponses[keyof SearchMailDeliveriesResponses];
export type ListMailDomainsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * The client's id or identifier
         */
        clientId?: string;
    };
    url: '/api/mail/domains';
};
export type ListMailDomainsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListMailDomainsError = ListMailDomainsErrors[keyof ListMailDomainsErrors];
export type ListMailDomainsResponses = {
    /**
     * OK
     */
    200: MailDomainsResponse;
};
export type ListMailDomainsResponse = ListMailDomainsResponses[keyof ListMailDomainsResponses];
export type CreateMailDomainData = {
    body: CreateMailDomainRequestWritable;
    path?: never;
    query?: never;
    url: '/api/mail/domains';
};
export type CreateMailDomainErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateMailDomainError = CreateMailDomainErrors[keyof CreateMailDomainErrors];
export type CreateMailDomainResponses = {
    /**
     * Created
     */
    201: MailDomainResponse;
};
export type CreateMailDomainResponse = CreateMailDomainResponses[keyof CreateMailDomainResponses];
export type RemoveMailDomainData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/mail/domains/{id}';
};
export type RemoveMailDomainErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RemoveMailDomainError = RemoveMailDomainErrors[keyof RemoveMailDomainErrors];
export type RemoveMailDomainResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RemoveMailDomainResponse = RemoveMailDomainResponses[keyof RemoveMailDomainResponses];
export type CheckMailDomainData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/mail/domains/{id}/check';
};
export type CheckMailDomainErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CheckMailDomainError = CheckMailDomainErrors[keyof CheckMailDomainErrors];
export type CheckMailDomainResponses = {
    /**
     * OK
     */
    200: MailDomainResponse;
};
export type CheckMailDomainResponse = CheckMailDomainResponses[keyof CheckMailDomainResponses];
export type ListMailLimitsData = {
    body?: never;
    path?: never;
    query?: {
        applicationCode?: string;
        /**
         * The client's id or identifier
         */
        clientId?: string;
    };
    url: '/api/mail/limits';
};
export type ListMailLimitsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListMailLimitsError = ListMailLimitsErrors[keyof ListMailLimitsErrors];
export type ListMailLimitsResponses = {
    /**
     * OK
     */
    200: MailLimitsResponse;
};
export type ListMailLimitsResponse = ListMailLimitsResponses[keyof ListMailLimitsResponses];
export type SetMailLimitData = {
    body: SetMailLimitRequestWritable;
    path?: never;
    query?: never;
    url: '/api/mail/limits';
};
export type SetMailLimitErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetMailLimitError = SetMailLimitErrors[keyof SetMailLimitErrors];
export type SetMailLimitResponses = {
    /**
     * OK
     */
    200: IdResponse;
};
export type SetMailLimitResponse = SetMailLimitResponses[keyof SetMailLimitResponses];
export type RemoveMailLimitData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/mail/limits/{id}';
};
export type RemoveMailLimitErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RemoveMailLimitError = RemoveMailLimitErrors[keyof RemoveMailLimitErrors];
export type RemoveMailLimitResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RemoveMailLimitResponse = RemoveMailLimitResponses[keyof RemoveMailLimitResponses];
export type ListMailPausesData = {
    body?: never;
    path?: never;
    query?: {
        applicationCode?: string;
    };
    url: '/api/mail/pauses';
};
export type ListMailPausesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListMailPausesError = ListMailPausesErrors[keyof ListMailPausesErrors];
export type ListMailPausesResponses = {
    /**
     * OK
     */
    200: MailPausesResponse;
};
export type ListMailPausesResponse = ListMailPausesResponses[keyof ListMailPausesResponses];
export type PauseMailData = {
    body: PauseMailRequestWritable;
    path?: never;
    query?: never;
    url: '/api/mail/pauses';
};
export type PauseMailErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PauseMailError = PauseMailErrors[keyof PauseMailErrors];
export type PauseMailResponses = {
    /**
     * Created
     */
    201: IdResponse;
};
export type PauseMailResponse = PauseMailResponses[keyof PauseMailResponses];
export type ResumeMailData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/mail/pauses/{id}';
};
export type ResumeMailErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ResumeMailError = ResumeMailErrors[keyof ResumeMailErrors];
export type ResumeMailResponses = {
    /**
     * No Content
     */
    204: void;
};
export type ResumeMailResponse = ResumeMailResponses[keyof ResumeMailResponses];
export type ListMailSendersData = {
    body?: never;
    path?: never;
    query?: {
        applicationCode?: string;
        /**
         * The client's id or identifier
         */
        clientId?: string;
    };
    url: '/api/mail/senders';
};
export type ListMailSendersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListMailSendersError = ListMailSendersErrors[keyof ListMailSendersErrors];
export type ListMailSendersResponses = {
    /**
     * OK
     */
    200: MailSendersResponse;
};
export type ListMailSendersResponse = ListMailSendersResponses[keyof ListMailSendersResponses];
export type SetMailSenderData = {
    body: SetMailSenderRequestWritable;
    path?: never;
    query?: never;
    url: '/api/mail/senders';
};
export type SetMailSenderErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetMailSenderError = SetMailSenderErrors[keyof SetMailSenderErrors];
export type SetMailSenderResponses = {
    /**
     * OK
     */
    200: IdResponse;
};
export type SetMailSenderResponse = SetMailSenderResponses[keyof SetMailSenderResponses];
export type RemoveMailSenderData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/mail/senders/{id}';
};
export type RemoveMailSenderErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RemoveMailSenderError = RemoveMailSenderErrors[keyof RemoveMailSenderErrors];
export type RemoveMailSenderResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RemoveMailSenderResponse = RemoveMailSenderResponses[keyof RemoveMailSenderResponses];
export type ListMailSuppressionsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * The client's id or identifier
         */
        clientId?: string;
        address?: string;
    };
    url: '/api/mail/suppressions';
};
export type ListMailSuppressionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListMailSuppressionsError = ListMailSuppressionsErrors[keyof ListMailSuppressionsErrors];
export type ListMailSuppressionsResponses = {
    /**
     * OK
     */
    200: MailSuppressionsResponse;
};
export type ListMailSuppressionsResponse = ListMailSuppressionsResponses[keyof ListMailSuppressionsResponses];
export type RemoveMailSuppressionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/mail/suppressions/{id}';
};
export type RemoveMailSuppressionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RemoveMailSuppressionError = RemoveMailSuppressionErrors[keyof RemoveMailSuppressionErrors];
export type RemoveMailSuppressionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RemoveMailSuppressionResponse = RemoveMailSuppressionResponses[keyof RemoveMailSuppressionResponses];
export type ListMailTypesData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Only this application's types
         */
        applicationCode?: string;
    };
    url: '/api/mail/types';
};
export type ListMailTypesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListMailTypesError = ListMailTypesErrors[keyof ListMailTypesErrors];
export type ListMailTypesResponses = {
    /**
     * OK
     */
    200: MailTypesResponse;
};
export type ListMailTypesResponse = ListMailTypesResponses[keyof ListMailTypesResponses];
export type SetMailTypeSettingsData = {
    body: MailTypeSettingsRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/mail/types/{id}/settings';
};
export type SetMailTypeSettingsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetMailTypeSettingsError = SetMailTypeSettingsErrors[keyof SetMailTypeSettingsErrors];
export type SetMailTypeSettingsResponses = {
    /**
     * OK
     */
    200: unknown;
};
export type ListOAuthClientsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/oauth-clients';
};
export type ListOAuthClientsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListOAuthClientsError = ListOAuthClientsErrors[keyof ListOAuthClientsErrors];
export type ListOAuthClientsResponses = {
    /**
     * OK
     */
    200: OAuthClientListResponse;
};
export type ListOAuthClientsResponse = ListOAuthClientsResponses[keyof ListOAuthClientsResponses];
export type CreateOAuthClientData = {
    body: CreateOAuthClientRequestWritable;
    path?: never;
    query?: never;
    url: '/api/oauth-clients';
};
export type CreateOAuthClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateOAuthClientError = CreateOAuthClientErrors[keyof CreateOAuthClientErrors];
export type CreateOAuthClientResponses = {
    /**
     * Created
     */
    201: CreateOAuthClientResponse;
};
export type CreateOAuthClientResponse2 = CreateOAuthClientResponses[keyof CreateOAuthClientResponses];
export type GetOAuthClientByClientIdData = {
    body?: never;
    path: {
        clientId: string;
    };
    query?: never;
    url: '/api/oauth-clients/by-client-id/{clientId}';
};
export type GetOAuthClientByClientIdErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetOAuthClientByClientIdError = GetOAuthClientByClientIdErrors[keyof GetOAuthClientByClientIdErrors];
export type GetOAuthClientByClientIdResponses = {
    /**
     * OK
     */
    200: OAuthClientResponse;
};
export type GetOAuthClientByClientIdResponse = GetOAuthClientByClientIdResponses[keyof GetOAuthClientByClientIdResponses];
export type DeleteOAuthClientData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}';
};
export type DeleteOAuthClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteOAuthClientError = DeleteOAuthClientErrors[keyof DeleteOAuthClientErrors];
export type DeleteOAuthClientResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteOAuthClientResponse = DeleteOAuthClientResponses[keyof DeleteOAuthClientResponses];
export type GetOAuthClientData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}';
};
export type GetOAuthClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetOAuthClientError = GetOAuthClientErrors[keyof GetOAuthClientErrors];
export type GetOAuthClientResponses = {
    /**
     * OK
     */
    200: OAuthClientResponse;
};
export type GetOAuthClientResponse = GetOAuthClientResponses[keyof GetOAuthClientResponses];
export type UpdateOAuthClientData = {
    body: UpdateOAuthClientRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}';
};
export type UpdateOAuthClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateOAuthClientError = UpdateOAuthClientErrors[keyof UpdateOAuthClientErrors];
export type UpdateOAuthClientResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateOAuthClientResponse = UpdateOAuthClientResponses[keyof UpdateOAuthClientResponses];
export type ActivateOAuthClientData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}/activate';
};
export type ActivateOAuthClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ActivateOAuthClientError = ActivateOAuthClientErrors[keyof ActivateOAuthClientErrors];
export type ActivateOAuthClientResponses = {
    /**
     * OK
     */
    200: SuccessResponse;
};
export type ActivateOAuthClientResponse = ActivateOAuthClientResponses[keyof ActivateOAuthClientResponses];
export type DisableOAuthClientCredentialPublicationData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}/credential-publication';
};
export type DisableOAuthClientCredentialPublicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DisableOAuthClientCredentialPublicationError = DisableOAuthClientCredentialPublicationErrors[keyof DisableOAuthClientCredentialPublicationErrors];
export type DisableOAuthClientCredentialPublicationResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DisableOAuthClientCredentialPublicationResponse = DisableOAuthClientCredentialPublicationResponses[keyof DisableOAuthClientCredentialPublicationResponses];
export type GetOAuthClientCredentialPublicationData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}/credential-publication';
};
export type GetOAuthClientCredentialPublicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetOAuthClientCredentialPublicationError = GetOAuthClientCredentialPublicationErrors[keyof GetOAuthClientCredentialPublicationErrors];
export type GetOAuthClientCredentialPublicationResponses = {
    /**
     * OK
     */
    200: PublicationResponse;
};
export type GetOAuthClientCredentialPublicationResponse = GetOAuthClientCredentialPublicationResponses[keyof GetOAuthClientCredentialPublicationResponses];
export type EnableOAuthClientCredentialPublicationData = {
    body?: EnableRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}/credential-publication';
};
export type EnableOAuthClientCredentialPublicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EnableOAuthClientCredentialPublicationError = EnableOAuthClientCredentialPublicationErrors[keyof EnableOAuthClientCredentialPublicationErrors];
export type EnableOAuthClientCredentialPublicationResponses = {
    /**
     * OK
     */
    200: PublicationResponse;
};
export type EnableOAuthClientCredentialPublicationResponse = EnableOAuthClientCredentialPublicationResponses[keyof EnableOAuthClientCredentialPublicationResponses];
export type RetryOAuthClientCredentialPublicationData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}/credential-publication/retry';
};
export type RetryOAuthClientCredentialPublicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RetryOAuthClientCredentialPublicationError = RetryOAuthClientCredentialPublicationErrors[keyof RetryOAuthClientCredentialPublicationErrors];
export type RetryOAuthClientCredentialPublicationResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RetryOAuthClientCredentialPublicationResponse = RetryOAuthClientCredentialPublicationResponses[keyof RetryOAuthClientCredentialPublicationResponses];
export type DeactivateOAuthClientData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}/deactivate';
};
export type DeactivateOAuthClientErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeactivateOAuthClientError = DeactivateOAuthClientErrors[keyof DeactivateOAuthClientErrors];
export type DeactivateOAuthClientResponses = {
    /**
     * OK
     */
    200: SuccessResponse;
};
export type DeactivateOAuthClientResponse = DeactivateOAuthClientResponses[keyof DeactivateOAuthClientResponses];
export type RegenerateOAuthClientSecretData = {
    body?: RotateOAuthClientSecretRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}/regenerate-secret';
};
export type RegenerateOAuthClientSecretErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RegenerateOAuthClientSecretError = RegenerateOAuthClientSecretErrors[keyof RegenerateOAuthClientSecretErrors];
export type RegenerateOAuthClientSecretResponses = {
    /**
     * OK
     */
    200: RotateOAuthClientSecretResponse;
};
export type RegenerateOAuthClientSecretResponse = RegenerateOAuthClientSecretResponses[keyof RegenerateOAuthClientSecretResponses];
export type RevokeOAuthClientPreviousSecretData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}/revoke-previous-secret';
};
export type RevokeOAuthClientPreviousSecretErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevokeOAuthClientPreviousSecretError = RevokeOAuthClientPreviousSecretErrors[keyof RevokeOAuthClientPreviousSecretErrors];
export type RevokeOAuthClientPreviousSecretResponses = {
    /**
     * OK
     */
    200: SuccessResponse;
};
export type RevokeOAuthClientPreviousSecretResponse = RevokeOAuthClientPreviousSecretResponses[keyof RevokeOAuthClientPreviousSecretResponses];
export type RotateOAuthClientSecretData = {
    body?: RotateOAuthClientSecretRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/oauth-clients/{id}/rotate-secret';
};
export type RotateOAuthClientSecretErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RotateOAuthClientSecretError = RotateOAuthClientSecretErrors[keyof RotateOAuthClientSecretErrors];
export type RotateOAuthClientSecretResponses = {
    /**
     * OK
     */
    200: RotateOAuthClientSecretResponse;
};
export type RotateOAuthClientSecretResponse2 = RotateOAuthClientSecretResponses[keyof RotateOAuthClientSecretResponses];
export type ListOAuthResourcesData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Only this application's resources
         */
        applicationCode?: string;
    };
    url: '/api/oauth/resources';
};
export type ListOAuthResourcesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListOAuthResourcesError = ListOAuthResourcesErrors[keyof ListOAuthResourcesErrors];
export type ListOAuthResourcesResponses = {
    /**
     * OK
     */
    200: ListResourcesOutputBody;
};
export type ListOAuthResourcesResponse = ListOAuthResourcesResponses[keyof ListOAuthResourcesResponses];
export type RevokePlatformConfigAccessData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/platform-config/access/{id}';
};
export type RevokePlatformConfigAccessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevokePlatformConfigAccessError = RevokePlatformConfigAccessErrors[keyof RevokePlatformConfigAccessErrors];
export type RevokePlatformConfigAccessResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RevokePlatformConfigAccessResponse = RevokePlatformConfigAccessResponses[keyof RevokePlatformConfigAccessResponses];
export type ListPlatformConfigPropertiesData = {
    body?: never;
    path: {
        app: string;
    };
    query?: never;
    url: '/api/platform-config/{app}';
};
export type ListPlatformConfigPropertiesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListPlatformConfigPropertiesError = ListPlatformConfigPropertiesErrors[keyof ListPlatformConfigPropertiesErrors];
export type ListPlatformConfigPropertiesResponses = {
    /**
     * OK
     */
    200: ConfigListResponse;
};
export type ListPlatformConfigPropertiesResponse = ListPlatformConfigPropertiesResponses[keyof ListPlatformConfigPropertiesResponses];
export type ListPlatformConfigAccessData = {
    body?: never;
    path: {
        app: string;
    };
    query?: never;
    url: '/api/platform-config/{app}/access';
};
export type ListPlatformConfigAccessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListPlatformConfigAccessError = ListPlatformConfigAccessErrors[keyof ListPlatformConfigAccessErrors];
export type ListPlatformConfigAccessResponses = {
    /**
     * OK
     */
    200: AccessListResponse;
};
export type ListPlatformConfigAccessResponse = ListPlatformConfigAccessResponses[keyof ListPlatformConfigAccessResponses];
export type GrantPlatformConfigAccessData = {
    body: GrantAccessRequestWritable;
    path: {
        app: string;
    };
    query?: never;
    url: '/api/platform-config/{app}/access';
};
export type GrantPlatformConfigAccessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GrantPlatformConfigAccessError = GrantPlatformConfigAccessErrors[keyof GrantPlatformConfigAccessErrors];
export type GrantPlatformConfigAccessResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type GrantPlatformConfigAccessResponse = GrantPlatformConfigAccessResponses[keyof GrantPlatformConfigAccessResponses];
export type ListCorsOriginsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/platform/cors';
};
export type ListCorsOriginsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListCorsOriginsError = ListCorsOriginsErrors[keyof ListCorsOriginsErrors];
export type ListCorsOriginsResponses = {
    /**
     * OK
     */
    200: CorsOriginListResponse;
};
export type ListCorsOriginsResponse = ListCorsOriginsResponses[keyof ListCorsOriginsResponses];
export type AddCorsOriginData = {
    body: AddOriginRequestWritable;
    path?: never;
    query?: never;
    url: '/api/platform/cors';
};
export type AddCorsOriginErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AddCorsOriginError = AddCorsOriginErrors[keyof AddCorsOriginErrors];
export type AddCorsOriginResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type AddCorsOriginResponse = AddCorsOriginResponses[keyof AddCorsOriginResponses];
export type PublicAllowedOriginsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/platform/cors/allowed';
};
export type PublicAllowedOriginsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PublicAllowedOriginsError = PublicAllowedOriginsErrors[keyof PublicAllowedOriginsErrors];
export type PublicAllowedOriginsResponses = {
    /**
     * OK
     */
    200: PublicAllowedResponse;
};
export type PublicAllowedOriginsResponse = PublicAllowedOriginsResponses[keyof PublicAllowedOriginsResponses];
export type DeleteCorsOriginData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/platform/cors/{id}';
};
export type DeleteCorsOriginErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteCorsOriginError = DeleteCorsOriginErrors[keyof DeleteCorsOriginErrors];
export type DeleteCorsOriginResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteCorsOriginResponse = DeleteCorsOriginResponses[keyof DeleteCorsOriginResponses];
export type GetCorsOriginData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/platform/cors/{id}';
};
export type GetCorsOriginErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetCorsOriginError = GetCorsOriginErrors[keyof GetCorsOriginErrors];
export type GetCorsOriginResponses = {
    /**
     * OK
     */
    200: AllowedOriginResponse;
};
export type GetCorsOriginResponse = GetCorsOriginResponses[keyof GetCorsOriginResponses];
export type ListPortalAppsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Tenant client whose portal apps to list (anchors may omit it for every client's)
         */
        clientId?: string;
    };
    url: '/api/portal-apps';
};
export type ListPortalAppsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListPortalAppsError = ListPortalAppsErrors[keyof ListPortalAppsErrors];
export type ListPortalAppsResponses = {
    /**
     * OK
     */
    200: PortalAppListResponse;
};
export type ListPortalAppsResponse = ListPortalAppsResponses[keyof ListPortalAppsResponses];
export type CreatePortalAppData = {
    body: CreatePortalAppRequestWritable;
    path?: never;
    query?: never;
    url: '/api/portal-apps';
};
export type CreatePortalAppErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreatePortalAppError = CreatePortalAppErrors[keyof CreatePortalAppErrors];
export type CreatePortalAppResponses = {
    /**
     * Created
     */
    201: CreatePortalAppResponse;
};
export type CreatePortalAppResponse2 = CreatePortalAppResponses[keyof CreatePortalAppResponses];
export type DeletePortalAppData = {
    body?: never;
    path: {
        id: string;
    };
    query?: {
        /**
         * Tenant client that owns the portal app
         */
        clientId?: string;
    };
    url: '/api/portal-apps/{id}';
};
export type DeletePortalAppErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeletePortalAppError = DeletePortalAppErrors[keyof DeletePortalAppErrors];
export type DeletePortalAppResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type DeletePortalAppResponse = DeletePortalAppResponses[keyof DeletePortalAppResponses];
export type UpdatePortalAppData = {
    body: UpdatePortalAppRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/portal-apps/{id}';
};
export type UpdatePortalAppErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdatePortalAppError = UpdatePortalAppErrors[keyof UpdatePortalAppErrors];
export type UpdatePortalAppResponses = {
    /**
     * OK
     */
    200: PortalAppResponse;
};
export type UpdatePortalAppResponse = UpdatePortalAppResponses[keyof UpdatePortalAppResponses];
export type AssignUnassignedPortalUsersData = {
    body: AssignUnassignedBodyWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/portal-apps/{id}/assign-unassigned';
};
export type AssignUnassignedPortalUsersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AssignUnassignedPortalUsersError = AssignUnassignedPortalUsersErrors[keyof AssignUnassignedPortalUsersErrors];
export type AssignUnassignedPortalUsersResponses = {
    /**
     * OK
     */
    200: AssignUnassignedResponse;
};
export type AssignUnassignedPortalUsersResponse = AssignUnassignedPortalUsersResponses[keyof AssignUnassignedPortalUsersResponses];
export type ListPortalUsersData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Tenant client whose portal identities to list
         */
        clientId?: string;
        /**
         * Prefix (TERM%) matched case-insensitively against email and name
         */
        q?: string;
        /**
         * Only identities granted this portal app
         */
        portalAppCode?: string;
        /**
         * Only identities granted no portal app (cannot be combined with portalAppCode)
         */
        unassigned?: boolean;
        /**
         * 0-based page index (default 0)
         */
        page?: number;
        /**
         * Page size (default 100, max 1000)
         */
        size?: number;
    };
    url: '/api/portal-users';
};
export type ListPortalUsersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListPortalUsersError = ListPortalUsersErrors[keyof ListPortalUsersErrors];
export type ListPortalUsersResponses = {
    /**
     * OK
     */
    200: PortalUserListResponse;
};
export type ListPortalUsersResponse = ListPortalUsersResponses[keyof ListPortalUsersResponses];
export type EnsurePortalUserData = {
    body: PortalUserRequestWritable;
    path?: never;
    query?: never;
    url: '/api/portal-users';
};
export type EnsurePortalUserErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EnsurePortalUserError = EnsurePortalUserErrors[keyof EnsurePortalUserErrors];
export type EnsurePortalUserResponses = {
    /**
     * OK
     */
    200: PortalUserResponse;
};
export type EnsurePortalUserResponse = EnsurePortalUserResponses[keyof EnsurePortalUserResponses];
export type DeletePortalUserData = {
    body?: never;
    path: {
        id: string;
    };
    query?: {
        /**
         * Tenant client whose portal identity to delete
         */
        clientId?: string;
    };
    url: '/api/portal-users/{id}';
};
export type DeletePortalUserErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeletePortalUserError = DeletePortalUserErrors[keyof DeletePortalUserErrors];
export type DeletePortalUserResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type DeletePortalUserResponse = DeletePortalUserResponses[keyof DeletePortalUserResponses];
export type ActivatePortalUserData = {
    body: PortalUserClientBodyWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/portal-users/{id}/activate';
};
export type ActivatePortalUserErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ActivatePortalUserError = ActivatePortalUserErrors[keyof ActivatePortalUserErrors];
export type ActivatePortalUserResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type ActivatePortalUserResponse = ActivatePortalUserResponses[keyof ActivatePortalUserResponses];
export type GrantPortalUserAppData = {
    body: PortalUserAppGrantBodyWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/portal-users/{id}/apps';
};
export type GrantPortalUserAppErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GrantPortalUserAppError = GrantPortalUserAppErrors[keyof GrantPortalUserAppErrors];
export type GrantPortalUserAppResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type GrantPortalUserAppResponse = GrantPortalUserAppResponses[keyof GrantPortalUserAppResponses];
export type RevokePortalUserAppData = {
    body?: never;
    path: {
        id: string;
        portalAppCode: string;
    };
    query?: {
        /**
         * Tenant client that owns the portal identity and app
         */
        clientId?: string;
    };
    url: '/api/portal-users/{id}/apps/{portalAppCode}';
};
export type RevokePortalUserAppErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevokePortalUserAppError = RevokePortalUserAppErrors[keyof RevokePortalUserAppErrors];
export type RevokePortalUserAppResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type RevokePortalUserAppResponse = RevokePortalUserAppResponses[keyof RevokePortalUserAppResponses];
export type DeactivatePortalUserData = {
    body: PortalUserClientBodyWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/portal-users/{id}/deactivate';
};
export type DeactivatePortalUserErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeactivatePortalUserError = DeactivatePortalUserErrors[keyof DeactivatePortalUserErrors];
export type DeactivatePortalUserResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type DeactivatePortalUserResponse = DeactivatePortalUserResponses[keyof DeactivatePortalUserResponses];
export type ListPrincipalsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Filter by principal type (USER or SERVICE)
         */
        type?: string;
        /**
         * Filter to principals homed at, or granted access to, this client
         */
        clientId?: string;
        /**
         * Filter by active status (true/false); absent = both
         */
        active?: string;
        /**
         * Filter by synthetic test-user flag (true/false); absent = both
         */
        synthetic?: string;
        /**
         * Case-insensitive substring search across name and email
         */
        q?: string;
        /**
         * CSV of role names; matches principals holding any of them
         */
        roles?: string;
        /**
         * 0-based page index (default 0)
         */
        page?: number;
        /**
         * Page size; <=0 returns all matches (default: all)
         */
        pageSize?: number;
        /**
         * Sort key: name | email | createdAt (default createdAt)
         */
        sortField?: string;
        /**
         * Sort direction: asc | desc (default asc)
         */
        sortOrder?: string;
    };
    url: '/api/principals';
};
export type ListPrincipalsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListPrincipalsError = ListPrincipalsErrors[keyof ListPrincipalsErrors];
export type ListPrincipalsResponses = {
    /**
     * OK
     */
    200: PrincipalListResponse;
};
export type ListPrincipalsResponse = ListPrincipalsResponses[keyof ListPrincipalsResponses];
export type CreatePrincipalData = {
    body: CreatePrincipalRequestWritable;
    path?: never;
    query?: never;
    url: '/api/principals';
};
export type CreatePrincipalErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreatePrincipalError = CreatePrincipalErrors[keyof CreatePrincipalErrors];
export type CreatePrincipalResponses = {
    /**
     * Created
     */
    201: CreatePrincipalResponse;
};
export type CreatePrincipalResponse2 = CreatePrincipalResponses[keyof CreatePrincipalResponses];
export type BulkImportUsersData = {
    body: BulkImportRequestWritable;
    path?: never;
    query?: never;
    url: '/api/principals/bulk-import';
};
export type BulkImportUsersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type BulkImportUsersError = BulkImportUsersErrors[keyof BulkImportUsersErrors];
export type BulkImportUsersResponses = {
    /**
     * OK
     */
    200: BulkImportResponse;
};
export type BulkImportUsersResponse = BulkImportUsersResponses[keyof BulkImportUsersResponses];
export type CheckPrincipalEmailDomainData = {
    body?: never;
    path?: never;
    query?: {
        email?: string;
    };
    url: '/api/principals/check-email-domain';
};
export type CheckPrincipalEmailDomainErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CheckPrincipalEmailDomainError = CheckPrincipalEmailDomainErrors[keyof CheckPrincipalEmailDomainErrors];
export type CheckPrincipalEmailDomainResponses = {
    /**
     * OK
     */
    200: CheckEmailDomainResponse;
};
export type CheckPrincipalEmailDomainResponse = CheckPrincipalEmailDomainResponses[keyof CheckPrincipalEmailDomainResponses];
export type ListDeveloperUsersData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/principals/developer-users';
};
export type ListDeveloperUsersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListDeveloperUsersError = ListDeveloperUsersErrors[keyof ListDeveloperUsersErrors];
export type ListDeveloperUsersResponses = {
    /**
     * OK
     */
    200: DeveloperUserListResponse;
};
export type ListDeveloperUsersResponse = ListDeveloperUsersResponses[keyof ListDeveloperUsersResponses];
export type MatchPrincipalEmailsData = {
    body: MatchEmailsRequestWritable;
    path?: never;
    query?: never;
    url: '/api/principals/match-emails';
};
export type MatchPrincipalEmailsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type MatchPrincipalEmailsError = MatchPrincipalEmailsErrors[keyof MatchPrincipalEmailsErrors];
export type MatchPrincipalEmailsResponses = {
    /**
     * OK
     */
    200: MatchEmailsResponse;
};
export type MatchPrincipalEmailsResponse = MatchPrincipalEmailsResponses[keyof MatchPrincipalEmailsResponses];
export type SyncUsersData = {
    body: SyncUsersRequestWritable;
    path?: never;
    query?: never;
    url: '/api/principals/sync';
};
export type SyncUsersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncUsersError = SyncUsersErrors[keyof SyncUsersErrors];
export type SyncUsersResponses = {
    /**
     * OK
     */
    200: SyncUsersResponse;
};
export type SyncUsersResponse2 = SyncUsersResponses[keyof SyncUsersResponses];
export type CreateUserData = {
    body: CreateUserRequestWritable;
    path?: never;
    query?: never;
    url: '/api/principals/users';
};
export type CreateUserErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateUserError = CreateUserErrors[keyof CreateUserErrors];
export type CreateUserResponses = {
    /**
     * OK
     */
    200: PrincipalResponse;
};
export type CreateUserResponse = CreateUserResponses[keyof CreateUserResponses];
export type DeletePrincipalData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}';
};
export type DeletePrincipalErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeletePrincipalError = DeletePrincipalErrors[keyof DeletePrincipalErrors];
export type DeletePrincipalResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeletePrincipalResponse = DeletePrincipalResponses[keyof DeletePrincipalResponses];
export type GetPrincipalData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}';
};
export type GetPrincipalErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetPrincipalError = GetPrincipalErrors[keyof GetPrincipalErrors];
export type GetPrincipalResponses = {
    /**
     * OK
     */
    200: PrincipalResponse;
};
export type GetPrincipalResponse = GetPrincipalResponses[keyof GetPrincipalResponses];
export type UpdatePrincipalData = {
    body: UpdatePrincipalRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}';
};
export type UpdatePrincipalErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdatePrincipalError = UpdatePrincipalErrors[keyof UpdatePrincipalErrors];
export type UpdatePrincipalResponses = {
    /**
     * OK
     */
    200: PrincipalResponse;
};
export type UpdatePrincipalResponse = UpdatePrincipalResponses[keyof UpdatePrincipalResponses];
export type ActivatePrincipalData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/activate';
};
export type ActivatePrincipalErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ActivatePrincipalError = ActivatePrincipalErrors[keyof ActivatePrincipalErrors];
export type ActivatePrincipalResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type ActivatePrincipalResponse = ActivatePrincipalResponses[keyof ActivatePrincipalResponses];
export type ListPrincipalApplicationAccessData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/application-access';
};
export type ListPrincipalApplicationAccessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListPrincipalApplicationAccessError = ListPrincipalApplicationAccessErrors[keyof ListPrincipalApplicationAccessErrors];
export type ListPrincipalApplicationAccessResponses = {
    /**
     * OK
     */
    200: ApplicationAccessListResponse;
};
export type ListPrincipalApplicationAccessResponse = ListPrincipalApplicationAccessResponses[keyof ListPrincipalApplicationAccessResponses];
export type AssignPrincipalApplicationAccessData = {
    body: AssignApplicationAccessRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/application-access';
};
export type AssignPrincipalApplicationAccessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AssignPrincipalApplicationAccessError = AssignPrincipalApplicationAccessErrors[keyof AssignPrincipalApplicationAccessErrors];
export type AssignPrincipalApplicationAccessResponses = {
    /**
     * OK
     */
    200: SetApplicationAccessResponse;
};
export type AssignPrincipalApplicationAccessResponse = AssignPrincipalApplicationAccessResponses[keyof AssignPrincipalApplicationAccessResponses];
export type ListPrincipalAvailableApplicationsData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/available-applications';
};
export type ListPrincipalAvailableApplicationsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListPrincipalAvailableApplicationsError = ListPrincipalAvailableApplicationsErrors[keyof ListPrincipalAvailableApplicationsErrors];
export type ListPrincipalAvailableApplicationsResponses = {
    /**
     * OK
     */
    200: PrincipalAvailableApplicationsResponse;
};
export type ListPrincipalAvailableApplicationsResponse = ListPrincipalAvailableApplicationsResponses[keyof ListPrincipalAvailableApplicationsResponses];
export type ListPrincipalClientAccessData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/client-access';
};
export type ListPrincipalClientAccessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListPrincipalClientAccessError = ListPrincipalClientAccessErrors[keyof ListPrincipalClientAccessErrors];
export type ListPrincipalClientAccessResponses = {
    /**
     * OK
     */
    200: ClientAccessGrantListResponse;
};
export type ListPrincipalClientAccessResponse = ListPrincipalClientAccessResponses[keyof ListPrincipalClientAccessResponses];
export type GrantPrincipalClientAccessData = {
    body: GrantClientAccessRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/client-access';
};
export type GrantPrincipalClientAccessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GrantPrincipalClientAccessError = GrantPrincipalClientAccessErrors[keyof GrantPrincipalClientAccessErrors];
export type GrantPrincipalClientAccessResponses = {
    /**
     * OK
     */
    200: ClientAccessGrantResponse;
};
export type GrantPrincipalClientAccessResponse = GrantPrincipalClientAccessResponses[keyof GrantPrincipalClientAccessResponses];
export type RevokePrincipalClientAccessData = {
    body?: never;
    path: {
        id: string;
        clientId: string;
    };
    query?: never;
    url: '/api/principals/{id}/client-access/{clientId}';
};
export type RevokePrincipalClientAccessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevokePrincipalClientAccessError = RevokePrincipalClientAccessErrors[keyof RevokePrincipalClientAccessErrors];
export type RevokePrincipalClientAccessResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RevokePrincipalClientAccessResponse = RevokePrincipalClientAccessResponses[keyof RevokePrincipalClientAccessResponses];
export type SetPrincipalClientAssociationData = {
    body: ClientAssociationRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/client-association';
};
export type SetPrincipalClientAssociationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetPrincipalClientAssociationError = SetPrincipalClientAssociationErrors[keyof SetPrincipalClientAssociationErrors];
export type SetPrincipalClientAssociationResponses = {
    /**
     * OK
     */
    200: PrincipalResponse;
};
export type SetPrincipalClientAssociationResponse = SetPrincipalClientAssociationResponses[keyof SetPrincipalClientAssociationResponses];
export type DeactivatePrincipalData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/deactivate';
};
export type DeactivatePrincipalErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeactivatePrincipalError = DeactivatePrincipalErrors[keyof DeactivatePrincipalErrors];
export type DeactivatePrincipalResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type DeactivatePrincipalResponse = DeactivatePrincipalResponses[keyof DeactivatePrincipalResponses];
export type RevokePrincipalDeveloperCredentialData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/developer-credential';
};
export type RevokePrincipalDeveloperCredentialErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevokePrincipalDeveloperCredentialError = RevokePrincipalDeveloperCredentialErrors[keyof RevokePrincipalDeveloperCredentialErrors];
export type RevokePrincipalDeveloperCredentialResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RevokePrincipalDeveloperCredentialResponse = RevokePrincipalDeveloperCredentialResponses[keyof RevokePrincipalDeveloperCredentialResponses];
export type SetPrincipalDeveloperCredentialData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/developer-credential';
};
export type SetPrincipalDeveloperCredentialErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetPrincipalDeveloperCredentialError = SetPrincipalDeveloperCredentialErrors[keyof SetPrincipalDeveloperCredentialErrors];
export type SetPrincipalDeveloperCredentialResponses = {
    /**
     * OK
     */
    200: SetDeveloperCredentialResponse;
};
export type SetPrincipalDeveloperCredentialResponse = SetPrincipalDeveloperCredentialResponses[keyof SetPrincipalDeveloperCredentialResponses];
export type ResetPrincipalTwoFactorData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/reset-2fa';
};
export type ResetPrincipalTwoFactorErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ResetPrincipalTwoFactorError = ResetPrincipalTwoFactorErrors[keyof ResetPrincipalTwoFactorErrors];
export type ResetPrincipalTwoFactorResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type ResetPrincipalTwoFactorResponse = ResetPrincipalTwoFactorResponses[keyof ResetPrincipalTwoFactorResponses];
export type ResetPrincipalPasswordData = {
    body: ResetPasswordRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/reset-password';
};
export type ResetPrincipalPasswordErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ResetPrincipalPasswordError = ResetPrincipalPasswordErrors[keyof ResetPrincipalPasswordErrors];
export type ResetPrincipalPasswordResponses = {
    /**
     * OK
     */
    200: ResetPasswordResponse;
};
export type ResetPrincipalPasswordResponse = ResetPrincipalPasswordResponses[keyof ResetPrincipalPasswordResponses];
export type ListPrincipalRolesData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/roles';
};
export type ListPrincipalRolesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListPrincipalRolesError = ListPrincipalRolesErrors[keyof ListPrincipalRolesErrors];
export type ListPrincipalRolesResponses = {
    /**
     * OK
     */
    200: PrincipalRoleListResponse;
};
export type ListPrincipalRolesResponse = ListPrincipalRolesResponses[keyof ListPrincipalRolesResponses];
export type AddPrincipalRoleData = {
    body: AddRoleRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/roles';
};
export type AddPrincipalRoleErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AddPrincipalRoleError = AddPrincipalRoleErrors[keyof AddPrincipalRoleErrors];
export type AddPrincipalRoleResponses = {
    /**
     * OK
     */
    200: PrincipalResponse;
};
export type AddPrincipalRoleResponse = AddPrincipalRoleResponses[keyof AddPrincipalRoleResponses];
export type AssignPrincipalRolesData = {
    body: AssignPrincipalRolesRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/roles';
};
export type AssignPrincipalRolesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AssignPrincipalRolesError = AssignPrincipalRolesErrors[keyof AssignPrincipalRolesErrors];
export type AssignPrincipalRolesResponses = {
    /**
     * OK
     */
    200: RolesAssignedResponse;
};
export type AssignPrincipalRolesResponse = AssignPrincipalRolesResponses[keyof AssignPrincipalRolesResponses];
export type RemovePrincipalRoleData = {
    body?: never;
    path: {
        id: string;
        role: string;
    };
    query?: never;
    url: '/api/principals/{id}/roles/{role}';
};
export type RemovePrincipalRoleErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RemovePrincipalRoleError = RemovePrincipalRoleErrors[keyof RemovePrincipalRoleErrors];
export type RemovePrincipalRoleResponses = {
    /**
     * OK
     */
    200: PrincipalResponse;
};
export type RemovePrincipalRoleResponse = RemovePrincipalRoleResponses[keyof RemovePrincipalRoleResponses];
export type SendPrincipalPasswordResetData = {
    body?: SendPasswordResetInputBodyWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/send-password-reset';
};
export type SendPrincipalPasswordResetErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SendPrincipalPasswordResetError = SendPrincipalPasswordResetErrors[keyof SendPrincipalPasswordResetErrors];
export type SendPrincipalPasswordResetResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type SendPrincipalPasswordResetResponse = SendPrincipalPasswordResetResponses[keyof SendPrincipalPasswordResetResponses];
export type GetPrincipalVersionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/principals/{id}/version';
};
export type GetPrincipalVersionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetPrincipalVersionError = GetPrincipalVersionErrors[keyof GetPrincipalVersionErrors];
export type GetPrincipalVersionResponses = {
    /**
     * OK
     */
    200: PrincipalVersionResponse;
};
export type GetPrincipalVersionResponse = GetPrincipalVersionResponses[keyof GetPrincipalVersionResponses];
export type ListProcessesData = {
    body?: never;
    path?: never;
    query?: {
        application?: string;
        subdomain?: string;
        status?: string;
    };
    url: '/api/processes';
};
export type ListProcessesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListProcessesError = ListProcessesErrors[keyof ListProcessesErrors];
export type ListProcessesResponses = {
    /**
     * OK
     */
    200: ProcessListResponse;
};
export type ListProcessesResponse = ListProcessesResponses[keyof ListProcessesResponses];
export type CreateProcessData = {
    body: CreateProcessRequestWritable;
    path?: never;
    query?: never;
    url: '/api/processes';
};
export type CreateProcessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateProcessError = CreateProcessErrors[keyof CreateProcessErrors];
export type CreateProcessResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateProcessResponse = CreateProcessResponses[keyof CreateProcessResponses];
export type GetProcessByCodeData = {
    body?: never;
    path: {
        code: string;
    };
    query?: never;
    url: '/api/processes/by-code/{code}';
};
export type GetProcessByCodeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetProcessByCodeError = GetProcessByCodeErrors[keyof GetProcessByCodeErrors];
export type GetProcessByCodeResponses = {
    /**
     * OK
     */
    200: ProcessResponse;
};
export type GetProcessByCodeResponse = GetProcessByCodeResponses[keyof GetProcessByCodeResponses];
export type SyncProcessesByBodyData = {
    body: SyncProcessesByBodyRequestWritable;
    path?: never;
    query?: {
        /**
         * Remove API/CODE processes not in the list
         */
        removeUnlisted?: boolean;
    };
    url: '/api/processes/sync';
};
export type SyncProcessesByBodyErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SyncProcessesByBodyError = SyncProcessesByBodyErrors[keyof SyncProcessesByBodyErrors];
export type SyncProcessesByBodyResponses = {
    /**
     * OK
     */
    200: SyncResultResponse;
};
export type SyncProcessesByBodyResponse = SyncProcessesByBodyResponses[keyof SyncProcessesByBodyResponses];
export type DeleteProcessData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/processes/{id}';
};
export type DeleteProcessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteProcessError = DeleteProcessErrors[keyof DeleteProcessErrors];
export type DeleteProcessResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteProcessResponse = DeleteProcessResponses[keyof DeleteProcessResponses];
export type GetProcessData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/processes/{id}';
};
export type GetProcessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetProcessError = GetProcessErrors[keyof GetProcessErrors];
export type GetProcessResponses = {
    /**
     * OK
     */
    200: ProcessResponse;
};
export type GetProcessResponse = GetProcessResponses[keyof GetProcessResponses];
export type UpdateProcessData = {
    body: UpdateProcessRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/processes/{id}';
};
export type UpdateProcessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateProcessError = UpdateProcessErrors[keyof UpdateProcessErrors];
export type UpdateProcessResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateProcessResponse = UpdateProcessResponses[keyof UpdateProcessResponses];
export type ArchiveProcessData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/processes/{id}/archive';
};
export type ArchiveProcessErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ArchiveProcessError = ArchiveProcessErrors[keyof ArchiveProcessErrors];
export type ArchiveProcessResponses = {
    /**
     * No Content
     */
    204: void;
};
export type ArchiveProcessResponse = ArchiveProcessResponses[keyof ArchiveProcessResponses];
export type ListResetApprovalsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/reset-approvals';
};
export type ListResetApprovalsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListResetApprovalsError = ListResetApprovalsErrors[keyof ListResetApprovalsErrors];
export type ListResetApprovalsResponses = {
    /**
     * OK
     */
    200: ListOutputBody;
};
export type ListResetApprovalsResponse = ListResetApprovalsResponses[keyof ListResetApprovalsResponses];
export type ApproveResetApprovalData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/reset-approvals/{id}/approve';
};
export type ApproveResetApprovalErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ApproveResetApprovalError = ApproveResetApprovalErrors[keyof ApproveResetApprovalErrors];
export type ApproveResetApprovalResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type ApproveResetApprovalResponse = ApproveResetApprovalResponses[keyof ApproveResetApprovalResponses];
export type DenyResetApprovalData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/reset-approvals/{id}/deny';
};
export type DenyResetApprovalErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DenyResetApprovalError = DenyResetApprovalErrors[keyof DenyResetApprovalErrors];
export type DenyResetApprovalResponses = {
    /**
     * OK
     */
    200: StatusChangeResponse;
};
export type DenyResetApprovalResponse = DenyResetApprovalResponses[keyof DenyResetApprovalResponses];
export type ListRolesData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/roles';
};
export type ListRolesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListRolesError = ListRolesErrors[keyof ListRolesErrors];
export type ListRolesResponses = {
    /**
     * OK
     */
    200: RoleListResponse;
};
export type ListRolesResponse = ListRolesResponses[keyof ListRolesResponses];
export type CreateRoleData = {
    body: CreateRoleRequestWritable;
    path?: never;
    query?: never;
    url: '/api/roles';
};
export type CreateRoleErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateRoleError = CreateRoleErrors[keyof CreateRoleErrors];
export type CreateRoleResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateRoleResponse = CreateRoleResponses[keyof CreateRoleResponses];
export type GetRolesByApplicationData = {
    body?: never;
    path: {
        applicationId: string;
    };
    query?: never;
    url: '/api/roles/by-application/{applicationId}';
};
export type GetRolesByApplicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetRolesByApplicationError = GetRolesByApplicationErrors[keyof GetRolesByApplicationErrors];
export type GetRolesByApplicationResponses = {
    /**
     * OK
     */
    200: Array<RoleResponse>;
};
export type GetRolesByApplicationResponse = GetRolesByApplicationResponses[keyof GetRolesByApplicationResponses];
export type GetRoleByCodeData = {
    body?: never;
    path: {
        code: string;
    };
    query?: never;
    url: '/api/roles/by-code/{code}';
};
export type GetRoleByCodeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetRoleByCodeError = GetRoleByCodeErrors[keyof GetRoleByCodeErrors];
export type GetRoleByCodeResponses = {
    /**
     * OK
     */
    200: RoleResponse;
};
export type GetRoleByCodeResponse = GetRoleByCodeResponses[keyof GetRoleByCodeResponses];
export type GetRolesBySourceData = {
    body?: never;
    path: {
        source: string;
    };
    query?: never;
    url: '/api/roles/by-source/{source}';
};
export type GetRolesBySourceErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetRolesBySourceError = GetRolesBySourceErrors[keyof GetRolesBySourceErrors];
export type GetRolesBySourceResponses = {
    /**
     * OK
     */
    200: Array<RoleResponse>;
};
export type GetRolesBySourceResponse = GetRolesBySourceResponses[keyof GetRolesBySourceResponses];
export type GetRoleApplicationFiltersData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/roles/filters/applications';
};
export type GetRoleApplicationFiltersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetRoleApplicationFiltersError = GetRoleApplicationFiltersErrors[keyof GetRoleApplicationFiltersErrors];
export type GetRoleApplicationFiltersResponses = {
    /**
     * OK
     */
    200: ApplicationFilterListResponse;
};
export type GetRoleApplicationFiltersResponse = GetRoleApplicationFiltersResponses[keyof GetRoleApplicationFiltersResponses];
export type ListPermissionsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/roles/permissions';
};
export type ListPermissionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListPermissionsError = ListPermissionsErrors[keyof ListPermissionsErrors];
export type ListPermissionsResponses = {
    /**
     * OK
     */
    200: PermissionListResponse;
};
export type ListPermissionsResponse = ListPermissionsResponses[keyof ListPermissionsResponses];
export type DeletePermissionData = {
    body?: never;
    path: {
        permission: string;
    };
    query?: never;
    url: '/api/roles/permissions/{permission}';
};
export type DeletePermissionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeletePermissionError = DeletePermissionErrors[keyof DeletePermissionErrors];
export type DeletePermissionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeletePermissionResponse = DeletePermissionResponses[keyof DeletePermissionResponses];
export type GetPermissionData = {
    body?: never;
    path: {
        permission: string;
    };
    query?: never;
    url: '/api/roles/permissions/{permission}';
};
export type GetPermissionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetPermissionError = GetPermissionErrors[keyof GetPermissionErrors];
export type GetPermissionResponses = {
    /**
     * OK
     */
    200: PermissionResponse;
};
export type GetPermissionResponse = GetPermissionResponses[keyof GetPermissionResponses];
export type DeleteRoleData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/roles/{id}';
};
export type DeleteRoleErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteRoleError = DeleteRoleErrors[keyof DeleteRoleErrors];
export type DeleteRoleResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteRoleResponse = DeleteRoleResponses[keyof DeleteRoleResponses];
export type GetRoleData = {
    body?: never;
    path: {
        /**
         * Role id (TSID)
         */
        id: string;
    };
    query?: never;
    url: '/api/roles/{id}';
};
export type GetRoleErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetRoleError = GetRoleErrors[keyof GetRoleErrors];
export type GetRoleResponses = {
    /**
     * OK
     */
    200: RoleResponse;
};
export type GetRoleResponse = GetRoleResponses[keyof GetRoleResponses];
export type UpdateRoleData = {
    body: UpdateRoleRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/roles/{id}';
};
export type UpdateRoleErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateRoleError = UpdateRoleErrors[keyof UpdateRoleErrors];
export type UpdateRoleResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateRoleResponse = UpdateRoleResponses[keyof UpdateRoleResponses];
export type ListRolePermissionsData = {
    body?: never;
    path: {
        roleName: string;
    };
    query?: never;
    url: '/api/roles/{roleName}/permissions';
};
export type ListRolePermissionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListRolePermissionsError = ListRolePermissionsErrors[keyof ListRolePermissionsErrors];
export type ListRolePermissionsResponses = {
    /**
     * OK
     */
    200: RolePermissionListResponse;
};
export type ListRolePermissionsResponse = ListRolePermissionsResponses[keyof ListRolePermissionsResponses];
export type GrantRolePermissionByBodyData = {
    body: GrantPermissionRequestWritable;
    path: {
        roleName: string;
    };
    query?: never;
    url: '/api/roles/{roleName}/permissions';
};
export type GrantRolePermissionByBodyErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GrantRolePermissionByBodyError = GrantRolePermissionByBodyErrors[keyof GrantRolePermissionByBodyErrors];
export type GrantRolePermissionByBodyResponses = {
    /**
     * OK
     */
    200: RoleResponse;
};
export type GrantRolePermissionByBodyResponse = GrantRolePermissionByBodyResponses[keyof GrantRolePermissionByBodyResponses];
export type RevokeRolePermissionData = {
    body?: never;
    path: {
        roleName: string;
        permission: string;
    };
    query?: never;
    url: '/api/roles/{roleName}/permissions/{permission}';
};
export type RevokeRolePermissionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RevokeRolePermissionError = RevokeRolePermissionErrors[keyof RevokeRolePermissionErrors];
export type RevokeRolePermissionResponses = {
    /**
     * OK
     */
    200: RoleResponse;
};
export type RevokeRolePermissionResponse = RevokeRolePermissionResponses[keyof RevokeRolePermissionResponses];
export type GrantRolePermissionData = {
    body?: never;
    path: {
        roleName: string;
        permission: string;
    };
    query?: never;
    url: '/api/roles/{roleName}/permissions/{permission}';
};
export type GrantRolePermissionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GrantRolePermissionError = GrantRolePermissionErrors[keyof GrantRolePermissionErrors];
export type GrantRolePermissionResponses = {
    /**
     * OK
     */
    200: RoleResponse;
};
export type GrantRolePermissionResponse = GrantRolePermissionResponses[keyof GrantRolePermissionResponses];
export type ListScheduledJobsData = {
    body?: never;
    path?: never;
    query?: {
        status?: string;
        clientId?: string;
        search?: string;
        page?: number;
        size?: number;
        limit?: number;
        pageSize?: number;
        page_size?: number;
    };
    url: '/api/scheduled-jobs';
};
export type ListScheduledJobsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListScheduledJobsError = ListScheduledJobsErrors[keyof ListScheduledJobsErrors];
export type ListScheduledJobsResponses = {
    /**
     * OK
     */
    200: OffsetPageScheduledJobResponse;
};
export type ListScheduledJobsResponse = ListScheduledJobsResponses[keyof ListScheduledJobsResponses];
export type CreateScheduledJobData = {
    body: CreateScheduledJobRequestWritable;
    path?: never;
    query?: never;
    url: '/api/scheduled-jobs';
};
export type CreateScheduledJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateScheduledJobError = CreateScheduledJobErrors[keyof CreateScheduledJobErrors];
export type CreateScheduledJobResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateScheduledJobResponse = CreateScheduledJobResponses[keyof CreateScheduledJobResponses];
export type GetScheduledJobByCodeData = {
    body?: never;
    path: {
        code: string;
    };
    query?: {
        /**
         * Optional client scope; omit for platform-scoped lookup
         */
        clientId?: string;
    };
    url: '/api/scheduled-jobs/by-code/{code}';
};
export type GetScheduledJobByCodeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetScheduledJobByCodeError = GetScheduledJobByCodeErrors[keyof GetScheduledJobByCodeErrors];
export type GetScheduledJobByCodeResponses = {
    /**
     * OK
     */
    200: ScheduledJobResponse;
};
export type GetScheduledJobByCodeResponse = GetScheduledJobByCodeResponses[keyof GetScheduledJobByCodeResponses];
export type GetScheduledJobInstanceData = {
    body?: never;
    path: {
        instanceId: string;
    };
    query?: never;
    url: '/api/scheduled-jobs/instances/{instanceId}';
};
export type GetScheduledJobInstanceErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetScheduledJobInstanceError = GetScheduledJobInstanceErrors[keyof GetScheduledJobInstanceErrors];
export type GetScheduledJobInstanceResponses = {
    /**
     * OK
     */
    200: ScheduledJobInstanceResponse;
};
export type GetScheduledJobInstanceResponse = GetScheduledJobInstanceResponses[keyof GetScheduledJobInstanceResponses];
export type CompleteScheduledJobInstanceData = {
    body: CompleteInstanceRequestWritable;
    path: {
        instanceId: string;
    };
    query?: never;
    url: '/api/scheduled-jobs/instances/{instanceId}/complete';
};
export type CompleteScheduledJobInstanceErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CompleteScheduledJobInstanceError = CompleteScheduledJobInstanceErrors[keyof CompleteScheduledJobInstanceErrors];
export type CompleteScheduledJobInstanceResponses = {
    /**
     * No Content
     */
    204: void;
};
export type CompleteScheduledJobInstanceResponse = CompleteScheduledJobInstanceResponses[keyof CompleteScheduledJobInstanceResponses];
export type WriteScheduledJobInstanceLogData = {
    body: WriteInstanceLogRequestWritable;
    path: {
        instanceId: string;
    };
    query?: never;
    url: '/api/scheduled-jobs/instances/{instanceId}/log';
};
export type WriteScheduledJobInstanceLogErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type WriteScheduledJobInstanceLogError = WriteScheduledJobInstanceLogErrors[keyof WriteScheduledJobInstanceLogErrors];
export type WriteScheduledJobInstanceLogResponses = {
    /**
     * No Content
     */
    204: void;
};
export type WriteScheduledJobInstanceLogResponse = WriteScheduledJobInstanceLogResponses[keyof WriteScheduledJobInstanceLogResponses];
export type ListScheduledJobInstanceLogsData = {
    body?: never;
    path: {
        instanceId: string;
    };
    query?: never;
    url: '/api/scheduled-jobs/instances/{instanceId}/logs';
};
export type ListScheduledJobInstanceLogsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListScheduledJobInstanceLogsError = ListScheduledJobInstanceLogsErrors[keyof ListScheduledJobInstanceLogsErrors];
export type ListScheduledJobInstanceLogsResponses = {
    /**
     * OK
     */
    200: Array<ScheduledJobInstanceLogResponse>;
};
export type ListScheduledJobInstanceLogsResponse = ListScheduledJobInstanceLogsResponses[keyof ListScheduledJobInstanceLogsResponses];
export type DeleteScheduledJobData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/scheduled-jobs/{id}';
};
export type DeleteScheduledJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteScheduledJobError = DeleteScheduledJobErrors[keyof DeleteScheduledJobErrors];
export type DeleteScheduledJobResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteScheduledJobResponse = DeleteScheduledJobResponses[keyof DeleteScheduledJobResponses];
export type GetScheduledJobData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/scheduled-jobs/{id}';
};
export type GetScheduledJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetScheduledJobError = GetScheduledJobErrors[keyof GetScheduledJobErrors];
export type GetScheduledJobResponses = {
    /**
     * OK
     */
    200: ScheduledJobResponse;
};
export type GetScheduledJobResponse = GetScheduledJobResponses[keyof GetScheduledJobResponses];
export type UpdateScheduledJobData = {
    body: UpdateScheduledJobRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/scheduled-jobs/{id}';
};
export type UpdateScheduledJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateScheduledJobError = UpdateScheduledJobErrors[keyof UpdateScheduledJobErrors];
export type UpdateScheduledJobResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateScheduledJobResponse = UpdateScheduledJobResponses[keyof UpdateScheduledJobResponses];
export type ArchiveScheduledJobData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/scheduled-jobs/{id}/archive';
};
export type ArchiveScheduledJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ArchiveScheduledJobError = ArchiveScheduledJobErrors[keyof ArchiveScheduledJobErrors];
export type ArchiveScheduledJobResponses = {
    /**
     * No Content
     */
    204: void;
};
export type ArchiveScheduledJobResponse = ArchiveScheduledJobResponses[keyof ArchiveScheduledJobResponses];
export type FireScheduledJobNowData = {
    body?: FireNowRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/scheduled-jobs/{id}/fire';
};
export type FireScheduledJobNowErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type FireScheduledJobNowError = FireScheduledJobNowErrors[keyof FireScheduledJobNowErrors];
export type FireScheduledJobNowResponses = {
    /**
     * Accepted
     */
    202: FireNowResponse;
};
export type FireScheduledJobNowResponse = FireScheduledJobNowResponses[keyof FireScheduledJobNowResponses];
export type ListScheduledJobInstancesData = {
    body?: never;
    path: {
        id: string;
    };
    query?: {
        status?: string;
        page?: number;
        size?: number;
        limit?: number;
        pageSize?: number;
        page_size?: number;
    };
    url: '/api/scheduled-jobs/{id}/instances';
};
export type ListScheduledJobInstancesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListScheduledJobInstancesError = ListScheduledJobInstancesErrors[keyof ListScheduledJobInstancesErrors];
export type ListScheduledJobInstancesResponses = {
    /**
     * OK
     */
    200: OffsetPageScheduledJobInstanceResponse;
};
export type ListScheduledJobInstancesResponse = ListScheduledJobInstancesResponses[keyof ListScheduledJobInstancesResponses];
export type PauseScheduledJobData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/scheduled-jobs/{id}/pause';
};
export type PauseScheduledJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PauseScheduledJobError = PauseScheduledJobErrors[keyof PauseScheduledJobErrors];
export type PauseScheduledJobResponses = {
    /**
     * No Content
     */
    204: void;
};
export type PauseScheduledJobResponse = PauseScheduledJobResponses[keyof PauseScheduledJobResponses];
export type ResumeScheduledJobData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/scheduled-jobs/{id}/resume';
};
export type ResumeScheduledJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ResumeScheduledJobError = ResumeScheduledJobErrors[keyof ResumeScheduledJobErrors];
export type ResumeScheduledJobResponses = {
    /**
     * No Content
     */
    204: void;
};
export type ResumeScheduledJobResponse = ResumeScheduledJobResponses[keyof ResumeScheduledJobResponses];
export type ListServiceAccountsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/api/service-accounts';
};
export type ListServiceAccountsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListServiceAccountsError = ListServiceAccountsErrors[keyof ListServiceAccountsErrors];
export type ListServiceAccountsResponses = {
    /**
     * OK
     */
    200: ServiceAccountListResponse;
};
export type ListServiceAccountsResponse = ListServiceAccountsResponses[keyof ListServiceAccountsResponses];
export type CreateServiceAccountData = {
    body: CreateServiceAccountRequestWritable;
    path?: never;
    query?: never;
    url: '/api/service-accounts';
};
export type CreateServiceAccountErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateServiceAccountError = CreateServiceAccountErrors[keyof CreateServiceAccountErrors];
export type CreateServiceAccountResponses = {
    /**
     * Created
     */
    201: CreateServiceAccountResponse;
};
export type CreateServiceAccountResponse2 = CreateServiceAccountResponses[keyof CreateServiceAccountResponses];
export type GetServiceAccountByCodeData = {
    body?: never;
    path: {
        code: string;
    };
    query?: never;
    url: '/api/service-accounts/code/{code}';
};
export type GetServiceAccountByCodeErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetServiceAccountByCodeError = GetServiceAccountByCodeErrors[keyof GetServiceAccountByCodeErrors];
export type GetServiceAccountByCodeResponses = {
    /**
     * OK
     */
    200: ServiceAccountResponse;
};
export type GetServiceAccountByCodeResponse = GetServiceAccountByCodeResponses[keyof GetServiceAccountByCodeResponses];
export type DeleteServiceAccountData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}';
};
export type DeleteServiceAccountErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteServiceAccountError = DeleteServiceAccountErrors[keyof DeleteServiceAccountErrors];
export type DeleteServiceAccountResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteServiceAccountResponse = DeleteServiceAccountResponses[keyof DeleteServiceAccountResponses];
export type GetServiceAccountData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}';
};
export type GetServiceAccountErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetServiceAccountError = GetServiceAccountErrors[keyof GetServiceAccountErrors];
export type GetServiceAccountResponses = {
    /**
     * OK
     */
    200: ServiceAccountResponse;
};
export type GetServiceAccountResponse = GetServiceAccountResponses[keyof GetServiceAccountResponses];
export type UpdateServiceAccountData = {
    body: UpdateServiceAccountRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}';
};
export type UpdateServiceAccountErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateServiceAccountError = UpdateServiceAccountErrors[keyof UpdateServiceAccountErrors];
export type UpdateServiceAccountResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateServiceAccountResponse = UpdateServiceAccountResponses[keyof UpdateServiceAccountResponses];
export type DisableServiceAccountCredentialPublicationData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/credential-publication';
};
export type DisableServiceAccountCredentialPublicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DisableServiceAccountCredentialPublicationError = DisableServiceAccountCredentialPublicationErrors[keyof DisableServiceAccountCredentialPublicationErrors];
export type DisableServiceAccountCredentialPublicationResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DisableServiceAccountCredentialPublicationResponse = DisableServiceAccountCredentialPublicationResponses[keyof DisableServiceAccountCredentialPublicationResponses];
export type GetServiceAccountCredentialPublicationData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/credential-publication';
};
export type GetServiceAccountCredentialPublicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetServiceAccountCredentialPublicationError = GetServiceAccountCredentialPublicationErrors[keyof GetServiceAccountCredentialPublicationErrors];
export type GetServiceAccountCredentialPublicationResponses = {
    /**
     * OK
     */
    200: PublicationResponse;
};
export type GetServiceAccountCredentialPublicationResponse = GetServiceAccountCredentialPublicationResponses[keyof GetServiceAccountCredentialPublicationResponses];
export type EnableServiceAccountCredentialPublicationData = {
    body?: EnableRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/credential-publication';
};
export type EnableServiceAccountCredentialPublicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EnableServiceAccountCredentialPublicationError = EnableServiceAccountCredentialPublicationErrors[keyof EnableServiceAccountCredentialPublicationErrors];
export type EnableServiceAccountCredentialPublicationResponses = {
    /**
     * OK
     */
    200: PublicationResponse;
};
export type EnableServiceAccountCredentialPublicationResponse = EnableServiceAccountCredentialPublicationResponses[keyof EnableServiceAccountCredentialPublicationResponses];
export type RetryServiceAccountCredentialPublicationData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/credential-publication/retry';
};
export type RetryServiceAccountCredentialPublicationErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RetryServiceAccountCredentialPublicationError = RetryServiceAccountCredentialPublicationErrors[keyof RetryServiceAccountCredentialPublicationErrors];
export type RetryServiceAccountCredentialPublicationResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RetryServiceAccountCredentialPublicationResponse = RetryServiceAccountCredentialPublicationResponses[keyof RetryServiceAccountCredentialPublicationResponses];
export type DeactivateServiceAccountData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/deactivate';
};
export type DeactivateServiceAccountErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeactivateServiceAccountError = DeactivateServiceAccountErrors[keyof DeactivateServiceAccountErrors];
export type DeactivateServiceAccountResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeactivateServiceAccountResponse = DeactivateServiceAccountResponses[keyof DeactivateServiceAccountResponses];
export type RegenerateServiceAccountAuthTokenRegenerateAuthTokenData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/regenerate-auth-token';
};
export type RegenerateServiceAccountAuthTokenRegenerateAuthTokenErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RegenerateServiceAccountAuthTokenRegenerateAuthTokenError = RegenerateServiceAccountAuthTokenRegenerateAuthTokenErrors[keyof RegenerateServiceAccountAuthTokenRegenerateAuthTokenErrors];
export type RegenerateServiceAccountAuthTokenRegenerateAuthTokenResponses = {
    /**
     * OK
     */
    200: RegenerateAuthTokenResponse;
};
export type RegenerateServiceAccountAuthTokenRegenerateAuthTokenResponse = RegenerateServiceAccountAuthTokenRegenerateAuthTokenResponses[keyof RegenerateServiceAccountAuthTokenRegenerateAuthTokenResponses];
export type RegenerateServiceAccountSigningSecretRegenerateSecretData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/regenerate-secret';
};
export type RegenerateServiceAccountSigningSecretRegenerateSecretErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RegenerateServiceAccountSigningSecretRegenerateSecretError = RegenerateServiceAccountSigningSecretRegenerateSecretErrors[keyof RegenerateServiceAccountSigningSecretRegenerateSecretErrors];
export type RegenerateServiceAccountSigningSecretRegenerateSecretResponses = {
    /**
     * OK
     */
    200: RegenerateSigningSecretResponse;
};
export type RegenerateServiceAccountSigningSecretRegenerateSecretResponse = RegenerateServiceAccountSigningSecretRegenerateSecretResponses[keyof RegenerateServiceAccountSigningSecretRegenerateSecretResponses];
export type RegenerateServiceAccountSigningSecretRegenerateSigningSecretData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/regenerate-signing-secret';
};
export type RegenerateServiceAccountSigningSecretRegenerateSigningSecretErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RegenerateServiceAccountSigningSecretRegenerateSigningSecretError = RegenerateServiceAccountSigningSecretRegenerateSigningSecretErrors[keyof RegenerateServiceAccountSigningSecretRegenerateSigningSecretErrors];
export type RegenerateServiceAccountSigningSecretRegenerateSigningSecretResponses = {
    /**
     * OK
     */
    200: RegenerateSigningSecretResponse;
};
export type RegenerateServiceAccountSigningSecretRegenerateSigningSecretResponse = RegenerateServiceAccountSigningSecretRegenerateSigningSecretResponses[keyof RegenerateServiceAccountSigningSecretRegenerateSigningSecretResponses];
export type RegenerateServiceAccountAuthTokenRegenerateTokenData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/regenerate-token';
};
export type RegenerateServiceAccountAuthTokenRegenerateTokenErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RegenerateServiceAccountAuthTokenRegenerateTokenError = RegenerateServiceAccountAuthTokenRegenerateTokenErrors[keyof RegenerateServiceAccountAuthTokenRegenerateTokenErrors];
export type RegenerateServiceAccountAuthTokenRegenerateTokenResponses = {
    /**
     * OK
     */
    200: RegenerateAuthTokenResponse;
};
export type RegenerateServiceAccountAuthTokenRegenerateTokenResponse = RegenerateServiceAccountAuthTokenRegenerateTokenResponses[keyof RegenerateServiceAccountAuthTokenRegenerateTokenResponses];
export type ListServiceAccountRolesData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/roles';
};
export type ListServiceAccountRolesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListServiceAccountRolesError = ListServiceAccountRolesErrors[keyof ListServiceAccountRolesErrors];
export type ListServiceAccountRolesResponses = {
    /**
     * OK
     */
    200: ServiceAccountRoleListResponse;
};
export type ListServiceAccountRolesResponse = ListServiceAccountRolesResponses[keyof ListServiceAccountRolesResponses];
export type AssignServiceAccountRolesData = {
    body: AssignRolesRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/roles';
};
export type AssignServiceAccountRolesErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type AssignServiceAccountRolesError = AssignServiceAccountRolesErrors[keyof AssignServiceAccountRolesErrors];
export type AssignServiceAccountRolesResponses = {
    /**
     * OK
     */
    200: ServiceAccountRolesAssignedResponse;
};
export type AssignServiceAccountRolesResponse = AssignServiceAccountRolesResponses[keyof AssignServiceAccountRolesResponses];
export type MintServiceAccountTokenData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/service-accounts/{id}/token';
};
export type MintServiceAccountTokenErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type MintServiceAccountTokenError = MintServiceAccountTokenErrors[keyof MintServiceAccountTokenErrors];
export type MintServiceAccountTokenResponses = {
    /**
     * OK
     */
    200: ServiceAccountTokenResponse;
};
export type MintServiceAccountTokenResponse = MintServiceAccountTokenResponses[keyof MintServiceAccountTokenResponses];
export type ListSubscriptionsData = {
    body?: never;
    path?: never;
    query?: {
        status?: string;
        clientId?: string;
    };
    url: '/api/subscriptions';
};
export type ListSubscriptionsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListSubscriptionsError = ListSubscriptionsErrors[keyof ListSubscriptionsErrors];
export type ListSubscriptionsResponses = {
    /**
     * OK
     */
    200: SubscriptionListResponse;
};
export type ListSubscriptionsResponse = ListSubscriptionsResponses[keyof ListSubscriptionsResponses];
export type CreateSubscriptionData = {
    body: CreateSubscriptionRequestWritable;
    path?: never;
    query?: never;
    url: '/api/subscriptions';
};
export type CreateSubscriptionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CreateSubscriptionError = CreateSubscriptionErrors[keyof CreateSubscriptionErrors];
export type CreateSubscriptionResponses = {
    /**
     * Created
     */
    201: CreatedResponse;
};
export type CreateSubscriptionResponse = CreateSubscriptionResponses[keyof CreateSubscriptionResponses];
export type DeleteSubscriptionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/subscriptions/{id}';
};
export type DeleteSubscriptionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteSubscriptionError = DeleteSubscriptionErrors[keyof DeleteSubscriptionErrors];
export type DeleteSubscriptionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteSubscriptionResponse = DeleteSubscriptionResponses[keyof DeleteSubscriptionResponses];
export type GetSubscriptionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/subscriptions/{id}';
};
export type GetSubscriptionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetSubscriptionError = GetSubscriptionErrors[keyof GetSubscriptionErrors];
export type GetSubscriptionResponses = {
    /**
     * OK
     */
    200: SubscriptionResponse;
};
export type GetSubscriptionResponse = GetSubscriptionResponses[keyof GetSubscriptionResponses];
export type UpdateSubscriptionData = {
    body: UpdateSubscriptionRequestWritable;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/subscriptions/{id}';
};
export type UpdateSubscriptionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type UpdateSubscriptionError = UpdateSubscriptionErrors[keyof UpdateSubscriptionErrors];
export type UpdateSubscriptionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type UpdateSubscriptionResponse = UpdateSubscriptionResponses[keyof UpdateSubscriptionResponses];
export type DisableSubscriptionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/subscriptions/{id}/disable';
};
export type DisableSubscriptionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DisableSubscriptionError = DisableSubscriptionErrors[keyof DisableSubscriptionErrors];
export type DisableSubscriptionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DisableSubscriptionResponse = DisableSubscriptionResponses[keyof DisableSubscriptionResponses];
export type EnableSubscriptionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/subscriptions/{id}/enable';
};
export type EnableSubscriptionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type EnableSubscriptionError = EnableSubscriptionErrors[keyof EnableSubscriptionErrors];
export type EnableSubscriptionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type EnableSubscriptionResponse = EnableSubscriptionResponses[keyof EnableSubscriptionResponses];
export type PauseSubscriptionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/subscriptions/{id}/pause';
};
export type PauseSubscriptionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PauseSubscriptionError = PauseSubscriptionErrors[keyof PauseSubscriptionErrors];
export type PauseSubscriptionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type PauseSubscriptionResponse = PauseSubscriptionResponses[keyof PauseSubscriptionResponses];
export type ResumeSubscriptionData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/subscriptions/{id}/resume';
};
export type ResumeSubscriptionErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ResumeSubscriptionError = ResumeSubscriptionErrors[keyof ResumeSubscriptionErrors];
export type ResumeSubscriptionResponses = {
    /**
     * No Content
     */
    204: void;
};
export type ResumeSubscriptionResponse = ResumeSubscriptionResponses[keyof ResumeSubscriptionResponses];
export type ListUsageAdjustmentsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Only this client's (its id or identifier)
         */
        clientId?: string;
        /**
         * Only those landed on this month's statement, YYYY-MM
         */
        period?: string;
    };
    url: '/api/usage/adjustments';
};
export type ListUsageAdjustmentsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListUsageAdjustmentsError = ListUsageAdjustmentsErrors[keyof ListUsageAdjustmentsErrors];
export type ListUsageAdjustmentsResponses = {
    /**
     * OK
     */
    200: AdjustmentsResponse;
};
export type ListUsageAdjustmentsResponse = ListUsageAdjustmentsResponses[keyof ListUsageAdjustmentsResponses];
export type RecordUsageAdjustmentData = {
    body: AdjustmentRequestWritable;
    path?: never;
    query?: never;
    url: '/api/usage/adjustments';
};
export type RecordUsageAdjustmentErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RecordUsageAdjustmentError = RecordUsageAdjustmentErrors[keyof RecordUsageAdjustmentErrors];
export type RecordUsageAdjustmentResponses = {
    /**
     * Created
     */
    201: AdjustmentResponse;
};
export type RecordUsageAdjustmentResponse = RecordUsageAdjustmentResponses[keyof RecordUsageAdjustmentResponses];
export type IngestUsageData = {
    body: UsageBatchRequestWritable;
    path?: never;
    query?: never;
    url: '/api/usage/batch';
};
export type IngestUsageErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type IngestUsageError = IngestUsageErrors[keyof IngestUsageErrors];
export type IngestUsageResponses = {
    /**
     * OK
     */
    200: UsageBatchResponse;
};
export type IngestUsageResponse = IngestUsageResponses[keyof IngestUsageResponses];
export type CheckUsageData = {
    body: CheckRequestWritable;
    path?: never;
    query?: never;
    url: '/api/usage/check';
};
export type CheckUsageErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type CheckUsageError = CheckUsageErrors[keyof CheckUsageErrors];
export type CheckUsageResponses = {
    /**
     * OK
     */
    200: CheckResponse;
};
export type CheckUsageResponse = CheckUsageResponses[keyof CheckUsageResponses];
export type ListUsageMetersData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Only this application's meters (its code)
         */
        application?: string;
    };
    url: '/api/usage/meters';
};
export type ListUsageMetersErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListUsageMetersError = ListUsageMetersErrors[keyof ListUsageMetersErrors];
export type ListUsageMetersResponses = {
    /**
     * OK
     */
    200: MetersResponse;
};
export type ListUsageMetersResponse = ListUsageMetersResponses[keyof ListUsageMetersResponses];
export type ListUsageQuotasData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Only this client's quotas (its id or identifier)
         */
        clientId?: string;
        /**
         * Only this meter's quotas (its code)
         */
        meter?: string;
    };
    url: '/api/usage/quotas';
};
export type ListUsageQuotasErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListUsageQuotasError = ListUsageQuotasErrors[keyof ListUsageQuotasErrors];
export type ListUsageQuotasResponses = {
    /**
     * OK
     */
    200: QuotasResponse;
};
export type ListUsageQuotasResponse = ListUsageQuotasResponses[keyof ListUsageQuotasResponses];
export type SetUsageQuotaData = {
    body: SetQuotaRequestWritable;
    path?: never;
    query?: never;
    url: '/api/usage/quotas';
};
export type SetUsageQuotaErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type SetUsageQuotaError = SetUsageQuotaErrors[keyof SetUsageQuotaErrors];
export type SetUsageQuotaResponses = {
    /**
     * OK
     */
    200: QuotaSetResponse;
};
export type SetUsageQuotaResponse = SetUsageQuotaResponses[keyof SetUsageQuotaResponses];
export type RemoveUsageQuotaData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/api/usage/quotas/{id}';
};
export type RemoveUsageQuotaErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type RemoveUsageQuotaError = RemoveUsageQuotaErrors[keyof RemoveUsageQuotaErrors];
export type RemoveUsageQuotaResponses = {
    /**
     * No Content
     */
    204: void;
};
export type RemoveUsageQuotaResponse = RemoveUsageQuotaResponses[keyof RemoveUsageQuotaResponses];
export type ListUsageStatementsData = {
    body?: never;
    path?: never;
    query?: {
        /**
         * Only this client's (its id or identifier)
         */
        clientId?: string;
        /**
         * Only this month's, YYYY-MM
         */
        period?: string;
    };
    url: '/api/usage/statements';
};
export type ListUsageStatementsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListUsageStatementsError = ListUsageStatementsErrors[keyof ListUsageStatementsErrors];
export type ListUsageStatementsResponses = {
    /**
     * OK
     */
    200: StatementsResponse;
};
export type ListUsageStatementsResponse = ListUsageStatementsResponses[keyof ListUsageStatementsResponses];
export type GetUsageStatementData = {
    body?: never;
    path: {
        /**
         * The client's id or identifier
         */
        clientId: string;
        /**
         * YYYY-MM
         */
        period: string;
    };
    query?: never;
    url: '/api/usage/statements/{clientId}/{period}';
};
export type GetUsageStatementErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetUsageStatementError = GetUsageStatementErrors[keyof GetUsageStatementErrors];
export type GetUsageStatementResponses = {
    /**
     * OK
     */
    200: StatementResponse;
};
export type GetUsageStatementResponse = GetUsageStatementResponses[keyof GetUsageStatementResponses];
export type GetUsageStatementCsvData = {
    body?: never;
    path: {
        /**
         * The client's id or identifier
         */
        clientId: string;
        /**
         * YYYY-MM
         */
        period: string;
    };
    query?: never;
    url: '/api/usage/statements/{clientId}/{period}/csv';
};
export type GetUsageStatementCsvErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetUsageStatementCsvError = GetUsageStatementCsvErrors[keyof GetUsageStatementCsvErrors];
export type GetUsageStatementCsvResponses = {
    /**
     * The statement's lines, one row per meter, under the header period,status,client_id,application_code,subdomain,meter,unit,quantity,entries,late_quantity,late_entries,adjustment_quantity,adjustments
     */
    200: string;
};
export type GetUsageStatementCsvResponse = GetUsageStatementCsvResponses[keyof GetUsageStatementCsvResponses];
export type WebauthnAuthenticateBeginData = {
    body: AuthenticateBeginRequestWritable;
    path?: never;
    query?: never;
    url: '/auth/webauthn/authenticate/begin';
};
export type WebauthnAuthenticateBeginErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type WebauthnAuthenticateBeginError = WebauthnAuthenticateBeginErrors[keyof WebauthnAuthenticateBeginErrors];
export type WebauthnAuthenticateBeginResponses = {
    /**
     * OK
     */
    200: AuthenticateBeginResponse;
};
export type WebauthnAuthenticateBeginResponse = WebauthnAuthenticateBeginResponses[keyof WebauthnAuthenticateBeginResponses];
export type WebauthnAuthenticateCompleteData = {
    body: AuthenticateCompleteRequestWritable;
    path?: never;
    query?: never;
    url: '/auth/webauthn/authenticate/complete';
};
export type WebauthnAuthenticateCompleteErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type WebauthnAuthenticateCompleteError = WebauthnAuthenticateCompleteErrors[keyof WebauthnAuthenticateCompleteErrors];
export type WebauthnAuthenticateCompleteResponses = {
    /**
     * OK
     */
    200: WebauthnAuthenticateCompleteResponse;
};
export type WebauthnAuthenticateCompleteResponse2 = WebauthnAuthenticateCompleteResponses[keyof WebauthnAuthenticateCompleteResponses];
export type ListWebauthnCredentialsData = {
    body?: never;
    path?: never;
    query?: never;
    url: '/auth/webauthn/credentials';
};
export type ListWebauthnCredentialsErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type ListWebauthnCredentialsError = ListWebauthnCredentialsErrors[keyof ListWebauthnCredentialsErrors];
export type ListWebauthnCredentialsResponses = {
    /**
     * OK
     */
    200: Array<WebauthnCredentialSummary>;
};
export type ListWebauthnCredentialsResponse = ListWebauthnCredentialsResponses[keyof ListWebauthnCredentialsResponses];
export type DeleteWebauthnCredentialData = {
    body?: never;
    path: {
        id: string;
    };
    query?: never;
    url: '/auth/webauthn/credentials/{id}';
};
export type DeleteWebauthnCredentialErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type DeleteWebauthnCredentialError = DeleteWebauthnCredentialErrors[keyof DeleteWebauthnCredentialErrors];
export type DeleteWebauthnCredentialResponses = {
    /**
     * No Content
     */
    204: void;
};
export type DeleteWebauthnCredentialResponse = DeleteWebauthnCredentialResponses[keyof DeleteWebauthnCredentialResponses];
export type WebauthnRegisterBeginData = {
    body: RegisterBeginRequestWritable;
    path?: never;
    query?: never;
    url: '/auth/webauthn/register/begin';
};
export type WebauthnRegisterBeginErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type WebauthnRegisterBeginError = WebauthnRegisterBeginErrors[keyof WebauthnRegisterBeginErrors];
export type WebauthnRegisterBeginResponses = {
    /**
     * OK
     */
    200: RegisterBeginResponse;
};
export type WebauthnRegisterBeginResponse = WebauthnRegisterBeginResponses[keyof WebauthnRegisterBeginResponses];
export type WebauthnRegisterCompleteData = {
    body: RegisterCompleteRequestWritable;
    path?: never;
    query?: never;
    url: '/auth/webauthn/register/complete';
};
export type WebauthnRegisterCompleteErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type WebauthnRegisterCompleteError = WebauthnRegisterCompleteErrors[keyof WebauthnRegisterCompleteErrors];
export type WebauthnRegisterCompleteResponses = {
    /**
     * OK
     */
    200: RegisterCompleteResponse;
};
export type WebauthnRegisterCompleteResponse = WebauthnRegisterCompleteResponses[keyof WebauthnRegisterCompleteResponses];
export type GetFunctionRunnerArtifactData = {
    body?: never;
    path: {
        /**
         * Lowercase hex sha256 of the artifact (64 characters)
         */
        digest: string;
    };
    query?: never;
    url: '/control/functions/artifacts/{digest}';
};
export type GetFunctionRunnerArtifactErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetFunctionRunnerArtifactError = GetFunctionRunnerArtifactErrors[keyof GetFunctionRunnerArtifactErrors];
export type GetFunctionRunnerArtifactResponses = {
    /**
     * OK
     */
    200: unknown;
};
export type GetFunctionRunnerDesiredData = {
    body?: never;
    headers?: {
        'If-None-Match'?: string;
    };
    path?: never;
    query: {
        /**
         * The runner pool to fetch desired state for
         */
        pool: string;
        /**
         * Seconds to hold the request open for a change, capped at control.MaxWait
         */
        wait?: number;
        /**
         * Comma-separated runtimes the runner can run (for example wasm,js). Only versions of these runtimes are returned. Absent means wasm,js.
         */
        runtimes?: string;
    };
    url: '/control/functions/desired';
};
export type GetFunctionRunnerDesiredErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type GetFunctionRunnerDesiredError = GetFunctionRunnerDesiredErrors[keyof GetFunctionRunnerDesiredErrors];
export type GetFunctionRunnerDesiredResponses = {
    /**
     * OK
     */
    200: Desired;
};
export type GetFunctionRunnerDesiredResponse = GetFunctionRunnerDesiredResponses[keyof GetFunctionRunnerDesiredResponses];
export type PostFunctionRunnerDispatchJobData = {
    body: DispatchRequestWritable;
    path?: never;
    query?: never;
    url: '/control/functions/dispatch-jobs';
};
export type PostFunctionRunnerDispatchJobErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PostFunctionRunnerDispatchJobError = PostFunctionRunnerDispatchJobErrors[keyof PostFunctionRunnerDispatchJobErrors];
export type PostFunctionRunnerDispatchJobResponses = {
    /**
     * Created
     */
    201: DispatchResponse;
};
export type PostFunctionRunnerDispatchJobResponse = PostFunctionRunnerDispatchJobResponses[keyof PostFunctionRunnerDispatchJobResponses];
export type PostFunctionRunnerEventData = {
    body: EmitRequestWritable;
    path?: never;
    query?: never;
    url: '/control/functions/events';
};
export type PostFunctionRunnerEventErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PostFunctionRunnerEventError = PostFunctionRunnerEventErrors[keyof PostFunctionRunnerEventErrors];
export type PostFunctionRunnerEventResponses = {
    /**
     * Created
     */
    201: EmitResponse;
};
export type PostFunctionRunnerEventResponse = PostFunctionRunnerEventResponses[keyof PostFunctionRunnerEventResponses];
export type PostFunctionRunnerHeartbeatData = {
    body: HeartbeatWritable;
    path?: never;
    query?: never;
    url: '/control/functions/heartbeat';
};
export type PostFunctionRunnerHeartbeatErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PostFunctionRunnerHeartbeatError = PostFunctionRunnerHeartbeatErrors[keyof PostFunctionRunnerHeartbeatErrors];
export type PostFunctionRunnerHeartbeatResponses = {
    /**
     * No Content
     */
    204: void;
};
export type PostFunctionRunnerHeartbeatResponse = PostFunctionRunnerHeartbeatResponses[keyof PostFunctionRunnerHeartbeatResponses];
export type PostFunctionRunnerTokenData = {
    body: FunctionTokenRequestWritable;
    path?: never;
    query?: never;
    url: '/control/functions/token';
};
export type PostFunctionRunnerTokenErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PostFunctionRunnerTokenError = PostFunctionRunnerTokenErrors[keyof PostFunctionRunnerTokenErrors];
export type PostFunctionRunnerTokenResponses = {
    /**
     * OK
     */
    200: FunctionTokenResponse;
};
export type PostFunctionRunnerTokenResponse = PostFunctionRunnerTokenResponses[keyof PostFunctionRunnerTokenResponses];
export type PostFunctionRunnerTraceLogData = {
    body: TraceBatchWritable;
    path?: never;
    query?: never;
    url: '/control/functions/trace-log';
};
export type PostFunctionRunnerTraceLogErrors = {
    /**
     * Error
     */
    default: ErrorModel;
};
export type PostFunctionRunnerTraceLogError = PostFunctionRunnerTraceLogErrors[keyof PostFunctionRunnerTraceLogErrors];
export type PostFunctionRunnerTraceLogResponses = {
    /**
     * Accepted
     */
    202: TraceAck;
};
export type PostFunctionRunnerTraceLogResponse = PostFunctionRunnerTraceLogResponses[keyof PostFunctionRunnerTraceLogResponses];
//# sourceMappingURL=types.gen.d.ts.map