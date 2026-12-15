/**
 * Searchable Keys Resource
 *
 * Declare the event / dispatch-job tag keys the platform indexes for an
 * application.
 */
import type { ResultAsync } from "neverthrow";
import type { SdkError } from "../errors.js";
import type { FlowCatalystClient } from "../client.js";
import type { SyncSearchableKeysResponse as SyncSearchableKeysResponseType } from "../generated/types.gen.js";
export type SyncSearchableKeysResponse = SyncSearchableKeysResponseType;
export declare class SearchableKeysResource {
    private readonly client;
    constructor(client: FlowCatalystClient);
    /**
     * Sync searchable keys for an application.
     *
     * Calls `POST /api/applications/{applicationCode}/searchable-keys/sync`.
     * With `removeUnlisted`, keys a previous sync created that are not in
     * `keys` are removed; keys declared in the console are never removed.
     */
    sync(applicationCode: string, keys: string[], removeUnlisted?: boolean): ResultAsync<SyncSearchableKeysResponse, SdkError>;
}
//# sourceMappingURL=searchable-keys.d.ts.map