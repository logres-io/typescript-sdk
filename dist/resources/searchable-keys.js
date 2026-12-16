/**
 * Searchable Keys Resource
 *
 * Declare the event / dispatch-job tag keys the platform indexes for an
 * application.
 */
import * as sdk from "../generated/sdk.gen.js";
export class SearchableKeysResource {
    constructor(client) {
        this.client = client;
    }
    /**
     * Sync searchable keys for an application.
     *
     * Calls `POST /api/applications/{applicationCode}/searchable-keys/sync`.
     * With `removeUnlisted`, keys a previous sync created that are not in
     * `keys` are removed; keys declared in the console are never removed.
     */
    sync(applicationCode, keys, removeUnlisted = false) {
        return this.client.request((httpClient, headers) => sdk.syncSearchableKeys({
            client: httpClient,
            headers,
            path: { appCode: applicationCode },
            body: { keys },
            query: { removeUnlisted },
        }), 
        // declarative sync: one idempotent batch (sdksync)
        { repeatable: true });
    }
}
