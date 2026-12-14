/**
 * Subscriptions Resource
 *
 * Manage event subscriptions for webhook delivery.
 */

import type { ResultAsync } from "neverthrow";
import type { SdkError } from "../errors.js";
import type { FlowCatalystClient } from "../client.js";
import * as sdk from "../generated/sdk.gen.js";
import type {
	ListSubscriptionsResponse,
	ListSubscriptionsData,
	GetSubscriptionResponse,
	CreateSubscriptionData,
	UpdateSubscriptionData,
	SyncSubscriptionsData,
	SyncSubscriptionsResponse as SyncSubscriptionsResponseType,
} from "../generated/types.gen.js";

export type SubscriptionListResponse = ListSubscriptionsResponse;
export type SubscriptionDto = GetSubscriptionResponse;
export type CreateSubscriptionRequest = CreateSubscriptionData["body"];
export type UpdateSubscriptionRequest = UpdateSubscriptionData["body"];
export type SyncSubscriptionsResponse = SyncSubscriptionsResponseType;

export interface SubscriptionFilters {
	clientId?: string;
	status?: string;
}

/** Pagination params (page/size). Mirrors the previous generated shape. */
export type PaginationParams = {
	page?: number;
	size?: number;
};

/**
 * Subscriptions resource for managing event subscriptions.
 */
export class SubscriptionsResource {
	private readonly client: FlowCatalystClient;

	constructor(client: FlowCatalystClient) {
		this.client = client;
	}

	/**
	 * List all subscriptions with optional filters.
	 */
	list(
		filters?: SubscriptionFilters,
		pagination?: PaginationParams,
	): ResultAsync<SubscriptionListResponse, SdkError> {
		return this.client.request<SubscriptionListResponse>(
			(httpClient, headers) =>
				sdk.listSubscriptions({
					client: httpClient,
					headers,
					query: {
						...pagination,
						...filters,
					} as ListSubscriptionsData["query"],
				}),
		);
	}

	/**
	 * Get a subscription by ID.
	 */
	get(id: string): ResultAsync<SubscriptionDto, SdkError> {
		return this.client.request<SubscriptionDto>((httpClient, headers) =>
			sdk.getSubscription({
				client: httpClient,
				headers,
				path: { id },
			}),
		);
	}

	/**
	 * Create a new subscription.
	 */
	create(
		data: CreateSubscriptionRequest,
	): ResultAsync<SubscriptionDto, SdkError> {
		return this.client.request<SubscriptionDto>((httpClient, headers) =>
			sdk.createSubscription({
				client: httpClient,
				headers,
				body: data,
			}),
		);
	}

	/**
	 * Update a subscription.
	 */
	update(
		id: string,
		data: UpdateSubscriptionRequest,
	): ResultAsync<SubscriptionDto, SdkError> {
		return this.client.request<SubscriptionDto>((httpClient, headers) =>
			sdk.updateSubscription({
				client: httpClient,
				headers,
				path: { id },
				body: data,
			}),
		);
	}

	/**
	 * Delete a subscription.
	 */
	delete(id: string): ResultAsync<unknown, SdkError> {
		return this.client.request<unknown>((httpClient, headers) =>
			sdk.deleteSubscription({
				client: httpClient,
				headers,
				path: { id },
			}),
		);
	}

	/**
	 * Pause (hold) a subscription: jobs are still created for its events and
	 * wait, pending, until {@link resume}. To stop making jobs at all, use
	 * {@link disable}.
	 */
	pause(id: string): ResultAsync<SubscriptionDto, SdkError> {
		return this.client.request<SubscriptionDto>((httpClient, headers) =>
			sdk.pauseSubscription({
				client: httpClient,
				headers,
				path: { id },
			}),
		);
	}

	/**
	 * Resume a paused (held) subscription: PAUSED -> ACTIVE, releasing its held
	 * jobs. The platform refuses a DISABLED subscription with 409
	 * `SUBSCRIPTION_DISABLED` (use {@link enable}).
	 */
	resume(id: string): ResultAsync<SubscriptionDto, SdkError> {
		return this.client.request<SubscriptionDto>((httpClient, headers) =>
			sdk.resumeSubscription({
				client: httpClient,
				headers,
				path: { id },
			}),
		);
	}

	/**
	 * Disable (turn off) a subscription: no jobs are made for its events until
	 * {@link enable}. Events stay available for replay after enabling.
	 */
	disable(id: string): ResultAsync<SubscriptionDto, SdkError> {
		return this.client.request<SubscriptionDto>((httpClient, headers) =>
			sdk.disableSubscription({
				client: httpClient,
				headers,
				path: { id },
			}),
		);
	}

	/**
	 * Enable a disabled subscription: DISABLED -> ACTIVE. The platform refuses
	 * a PAUSED subscription with 409 `SUBSCRIPTION_PAUSED` (use {@link resume}).
	 */
	enable(id: string): ResultAsync<SubscriptionDto, SdkError> {
		return this.client.request<SubscriptionDto>((httpClient, headers) =>
			sdk.enableSubscription({
				client: httpClient,
				headers,
				path: { id },
			}),
		);
	}

	/**
	 * Sync subscriptions for an application.
	 *
	 * Calls `POST /api/applications/{applicationCode}/subscriptions/sync`.
	 */
	sync(
		applicationCode: string,
		subscriptions: SyncSubscriptionsData["body"]["subscriptions"],
		removeUnlisted = false,
	): ResultAsync<SyncSubscriptionsResponse, SdkError> {
		return this.client.request<SyncSubscriptionsResponse>(
			(httpClient, headers) =>
				sdk.syncSubscriptions({
					client: httpClient,
					headers,
					path: { appCode: applicationCode },
					body: { subscriptions },
					query: { removeUnlisted },
				}),
				// declarative sync: one idempotent batch (sdksync)
				{ repeatable: true },
		);
	}
}
