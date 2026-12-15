/**
 * Connections Resource
 *
 * Manage connections between service accounts and subscription targets.
 *
 * Uses direct HTTP calls since generated SDK functions are not yet available
 * (OpenAPI spec not regenerated). Will be migrated to generated functions
 * once the spec is updated.
 */
import type { ResultAsync } from "neverthrow";
import type { SdkError } from "../errors.js";
import type { FlowCatalystClient } from "../client.js";
export interface ConnectionDto {
    id: string;
    code: string;
    name: string;
    description: string | null;
    endpoint: string;
    externalId: string | null;
    /** ACTIVE, PAUSED (jobs are held) or DISABLED (its subscriptions make no jobs). */
    status: string;
    serviceAccountId: string;
    clientId: string | null;
    clientIdentifier: string | null;
    createdAt: string;
    updatedAt: string;
}
export interface ConnectionListResponse {
    connections: ConnectionDto[];
    total: number;
}
export interface CreateConnectionRequest {
    code: string;
    name: string;
    description?: string | null;
    endpoint: string;
    externalId?: string | null;
    serviceAccountId: string;
    clientId?: string | null;
}
export interface UpdateConnectionRequest {
    name?: string;
    description?: string | null;
    endpoint?: string;
    externalId?: string | null;
    status?: "ACTIVE" | "PAUSED" | "DISABLED";
}
export interface ConnectionFilters {
    clientId?: string;
    status?: string;
    serviceAccountId?: string;
    [key: string]: unknown;
}
/**
 * Connections resource for managing service-account-to-target connections.
 */
export declare class ConnectionsResource {
    private readonly client;
    constructor(client: FlowCatalystClient);
    /**
     * List all connections with optional filters.
     */
    list(filters?: ConnectionFilters): ResultAsync<ConnectionListResponse, SdkError>;
    /**
     * Get a connection by ID.
     */
    get(id: string): ResultAsync<ConnectionDto, SdkError>;
    /**
     * Create a new connection.
     */
    create(data: CreateConnectionRequest): ResultAsync<ConnectionDto, SdkError>;
    /**
     * Update a connection.
     */
    update(id: string, data: UpdateConnectionRequest): ResultAsync<ConnectionDto, SdkError>;
    /**
     * Delete a connection.
     */
    delete(id: string): ResultAsync<unknown, SdkError>;
    /**
     * Pause (hold) a connection: jobs for its subscriptions are still created
     * and wait, pending, until {@link activate}.
     */
    pause(id: string): ResultAsync<ConnectionDto, SdkError>;
    /**
     * Activate a paused connection: PAUSED -> ACTIVE, releasing its held jobs.
     * The platform refuses a DISABLED connection with 409
     * `CONNECTION_DISABLED` (use {@link enable}).
     */
    activate(id: string): ResultAsync<ConnectionDto, SdkError>;
    /**
     * Disable (turn off) a connection: its subscriptions make no jobs until
     * {@link enable}, and a new dispatch job naming it is refused with 409
     * `CONNECTION_DISABLED`; jobs already pending stay held.
     */
    disable(id: string): ResultAsync<ConnectionDto, SdkError>;
    /**
     * Enable a disabled connection: DISABLED -> ACTIVE. The platform refuses a
     * PAUSED connection with 409 `CONNECTION_PAUSED` (use {@link activate}).
     */
    enable(id: string): ResultAsync<ConnectionDto, SdkError>;
}
//# sourceMappingURL=connections.d.ts.map