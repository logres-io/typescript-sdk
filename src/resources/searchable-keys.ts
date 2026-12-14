/**
 * Searchable Keys Resource
 *
 * Declare the event / dispatch-job tag keys the platform indexes for an
 * application.
 */

import type { ResultAsync } from "neverthrow";
import type { SdkError } from "../errors.js";
import type { FlowCatalystClient } from "../client.js";
import * as sdk from "../generated/sdk.gen.js";
import type { SyncSearchableKeysResponse as SyncSearchableKeysResponseType } from "../generated/types.gen.js";

export type SyncSearchableKeysResponse = SyncSearchableKeysResponseType;

export class SearchableKeysResource {
	private readonly client: FlowCatalystClient;

	constructor(client: FlowCatalystClient) {
		this.client = client;
	}

	/**
	 * Sync searchable keys for an application.
	 *
	 * Calls `POST /api/applications/{applicationCode}/searchable-keys/sync`.
	 * With `removeUnlisted`, keys a previous sync created that are not in
	 * `keys` are removed; keys declared in the console are never removed.
	 */
	sync(
		applicationCode: string,
		keys: string[],
		removeUnlisted = false,
	): ResultAsync<SyncSearchableKeysResponse, SdkError> {
		return this.client.request<SyncSearchableKeysResponse>(
			(httpClient, headers) =>
				sdk.syncSearchableKeys({
					client: httpClient,
					headers,
					path: { appCode: applicationCode },
					body: { keys },
					query: { removeUnlisted },
				}),
			// declarative sync: one idempotent batch (sdksync)
			{ repeatable: true },
		);
	}
}
