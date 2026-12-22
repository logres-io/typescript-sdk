/**
 * Subscriptions Resource
 *
 * Manage event subscriptions for webhook delivery.
 */
import * as sdk from "../generated/sdk.gen.js";
/**
 * Subscriptions resource for managing event subscriptions.
 */
export class SubscriptionsResource {
    constructor(client) {
        this.client = client;
    }
    /**
     * List all subscriptions with optional filters.
     */
    list(filters, pagination) {
        return this.client.request((httpClient, headers) => sdk.listSubscriptions({
            client: httpClient,
            headers,
            query: {
                ...pagination,
                ...filters,
            },
        }));
    }
    /**
     * Get a subscription by ID.
     */
    get(id) {
        return this.client.request((httpClient, headers) => sdk.getSubscription({
            client: httpClient,
            headers,
            path: { id },
        }));
    }
    /**
     * Create a new subscription.
     */
    create(data) {
        return this.client.request((httpClient, headers) => sdk.createSubscription({
            client: httpClient,
            headers,
            body: data,
        }));
    }
    /**
     * Update a subscription.
     */
    update(id, data) {
        return this.client.request((httpClient, headers) => sdk.updateSubscription({
            client: httpClient,
            headers,
            path: { id },
            body: data,
        }));
    }
    /**
     * Delete a subscription.
     */
    delete(id) {
        return this.client.request((httpClient, headers) => sdk.deleteSubscription({
            client: httpClient,
            headers,
            path: { id },
        }));
    }
    /**
     * Pause (hold) a subscription: jobs are still created for its events and
     * wait, pending, until {@link resume}. To stop making jobs at all, use
     * {@link disable}.
     */
    pause(id) {
        return this.client.request((httpClient, headers) => sdk.pauseSubscription({
            client: httpClient,
            headers,
            path: { id },
        }));
    }
    /**
     * Resume a paused (held) subscription: PAUSED -> ACTIVE, releasing its held
     * jobs. The platform refuses a DISABLED subscription with 409
     * `SUBSCRIPTION_DISABLED` (use {@link enable}).
     */
    resume(id) {
        return this.client.request((httpClient, headers) => sdk.resumeSubscription({
            client: httpClient,
            headers,
            path: { id },
        }));
    }
    /**
     * Disable (turn off) a subscription: no jobs are made for its events until
     * {@link enable}. Events stay available for replay after enabling.
     */
    disable(id) {
        return this.client.request((httpClient, headers) => sdk.disableSubscription({
            client: httpClient,
            headers,
            path: { id },
        }));
    }
    /**
     * Enable a disabled subscription: DISABLED -> ACTIVE. The platform refuses
     * a PAUSED subscription with 409 `SUBSCRIPTION_PAUSED` (use {@link resume}).
     */
    enable(id) {
        return this.client.request((httpClient, headers) => sdk.enableSubscription({
            client: httpClient,
            headers,
            path: { id },
        }));
    }
    /**
     * Sync subscriptions for an application.
     *
     * Calls `POST /api/applications/{applicationCode}/subscriptions/sync`.
     */
    sync(applicationCode, subscriptions, removeUnlisted = false) {
        return this.client.request((httpClient, headers) => sdk.syncSubscriptions({
            client: httpClient,
            headers,
            path: { appCode: applicationCode },
            body: { subscriptions },
            query: { removeUnlisted },
        }), 
        // declarative sync: one idempotent batch (sdksync)
        { repeatable: true });
    }
}
