/**
 * Definition types for syncing FlowCatalyst primitives to the platform.
 *
 * These types describe the shape of things an application declares about
 * itself: the roles it needs, the event types it publishes, the
 * subscriptions it consumes, the dispatch pools it expects, and the
 * principals it manages.
 *
 * You build a `DefinitionSet` (one per application) and pass it to
 * `client.definitions().sync(...)`. See `docs/syncing-definitions.md` for
 * a full walkthrough.
 */
/** Factory: build a reusable {@link PermissionInput}. */
export function permission(input) {
    return input;
}
/**
 * Resolve a {@link PermissionInput} (or an already-formatted string) to its
 * full `application:context:aggregate:action` form, lower-cased.
 *
 * @throws when no application can be determined.
 */
export function permissionToString(input, defaultApplication) {
    if (typeof input === "string") {
        return input.toLowerCase();
    }
    const application = input.application ?? defaultApplication;
    if (!application) {
        throw new Error("permission requires an application: set `application` on the permission or build it against a DefinitionSet/application code.");
    }
    return `${application}:${input.context}:${input.aggregate}:${input.action}`.toLowerCase();
}
/**
 * Fluent builder for `DefinitionSet`. Mirrors the Laravel SDK's
 * `SyncDefinitionSet` shape so definitions can be described the same way
 * across languages.
 *
 * Example:
 * ```ts
 * const set = defineApplication("orders")
 *   .withRoles([{ name: "admin", displayName: "Administrator" }])
 *   .withEventTypes([
 *     { code: "orders:fulfillment:shipment:shipped", name: "Shipment Shipped" },
 *   ])
 *   .build();
 * ```
 */
export class DefinitionSetBuilder {
    constructor(applicationCode) {
        this.set = { applicationCode };
    }
    withRoles(roles) {
        this.set.roles = [...(this.set.roles ?? []), ...roles];
        return this;
    }
    /**
     * Declare standalone permissions (reusable across roles). Their
     * `application` defaults to this set's applicationCode at build time.
     */
    withPermissions(permissions) {
        this.set.permissions = [...(this.set.permissions ?? []), ...permissions];
        return this;
    }
    withEventTypes(eventTypes) {
        this.set.eventTypes = [...(this.set.eventTypes ?? []), ...eventTypes];
        return this;
    }
    /**
     * Declare searchable keys (plain strings). A key listed more than once,
     * in one call or across calls, is kept once.
     */
    withSearchableKeys(keys) {
        const merged = [...(this.set.searchableKeys ?? []), ...keys];
        this.set.searchableKeys = [...new Set(merged)];
        return this;
    }
    /**
     * Add connections to the set. Synced BEFORE subscriptions — a
     * subscription's `connectionCode` must resolve in the same run.
     */
    withConnections(connections) {
        this.set.connections = [...(this.set.connections ?? []), ...connections];
        return this;
    }
    withSubscriptions(subscriptions) {
        this.set.subscriptions = [
            ...(this.set.subscriptions ?? []),
            ...subscriptions,
        ];
        return this;
    }
    /**
     * Scope this whole set to one FlowCatalyst client (identifier slug —
     * never an id, ids differ per environment). Every connection/subscription
     * added to this set that doesn't set its own `client` inherits this one.
     * The optional `targetBaseUrl` overrides the base URL a path-style
     * subscription target resolves against, for this set only — client-scoped
     * sets often have their own host.
     *
     * For a multi-tenant application (one codebase, many clients), build one
     * set per (application, client): `defineApplication(...)` alone for the
     * global set, `.forClient(...)` for each tenant. Sync every set together
     * with `DefinitionSynchronizer.syncGrouped()` so the platform sees
     * exactly one call per (application, client) scope, global first —
     * `sync()`/`syncAll()` do NOT merge multiple sets for the same
     * application, and calling them yourself with two sets for one scope
     * lets the second call delete what the first just created.
     */
    forClient(client, targetBaseUrl) {
        this.set.client = client;
        this.set.targetBaseUrl = targetBaseUrl;
        return this;
    }
    withDispatchPools(pools) {
        this.set.dispatchPools = [...(this.set.dispatchPools ?? []), ...pools];
        return this;
    }
    withPrincipals(principals) {
        this.set.principals = [...(this.set.principals ?? []), ...principals];
        return this;
    }
    withProcesses(processes) {
        this.set.processes = [...(this.set.processes ?? []), ...processes];
        return this;
    }
    /**
     * Declare the application's push topic rules and ticket keys. The sync is a
     * full replace of both, so give both every time (`keys` may be a
     * `TicketMinter`, whose JWKS is sent).
     */
    withPush(push) {
        this.set.push = push;
        return this;
    }
    withScheduledJobs(jobs) {
        this.set.scheduledJobs = [...(this.set.scheduledJobs ?? []), ...jobs];
        return this;
    }
    /**
     * Attach an OpenAPI document (parsed JSON) to be published alongside
     * the rest of the application's definitions on next sync.
     */
    withOpenapiSpec(spec) {
        this.set.openapiSpec = spec;
        return this;
    }
    build() {
        const app = this.set.applicationCode;
        const resolved = { ...this.set };
        // Resolve role permissions (PermissionInput | string) to full strings.
        if (this.set.roles) {
            resolved.roles = this.set.roles.map((role) => role.permissions
                ? {
                    ...role,
                    permissions: role.permissions.map((p) => permissionToString(p, app)),
                }
                : { ...role });
        }
        // Default the standalone catalogue's application segment.
        if (this.set.permissions) {
            resolved.permissions = this.set.permissions.map((p) => ({
                ...p,
                application: p.application ?? app,
            }));
        }
        return resolved;
    }
}
/** Convenience: start building definitions for `applicationCode`. */
export function defineApplication(applicationCode) {
    return new DefinitionSetBuilder(applicationCode);
}
/** Primary environment variable read by {@link defineApplicationFromEnv}. */
export const APP_CODE_ENV = "LOGRES_APP_CODE";
/**
 * Legacy fallback environment variable read by {@link defineApplicationFromEnv}
 * when {@link APP_CODE_ENV} is unset or empty.
 * @deprecated Use `LOGRES_APP_CODE` ({@link APP_CODE_ENV}) instead.
 */
export const LEGACY_APP_CODE_ENV = "FLOWCATALYST_APP_CODE";
/**
 * Start building definitions for the application named by
 * `LOGRES_APP_CODE` (falling back to legacy `FLOWCATALYST_APP_CODE`),
 * for apps that carry their code in the environment rather than in source.
 *
 * Throws when neither variable is set (or both are empty) — a missing
 * application code would otherwise surface much later as a request to
 * `/api/applications/undefined/…`.
 *
 * A codebase that owns several applications should call
 * {@link defineApplication} once per application and pass the sets to
 * `syncAll`/`syncGrouped` — the set a definition belongs to *is* its application.
 */
export function defineApplicationFromEnv() {
    const applicationCode = typeof process !== "undefined"
        ? process.env?.[APP_CODE_ENV] || process.env?.[LEGACY_APP_CODE_ENV]
        : undefined;
    if (!applicationCode) {
        throw new Error(`${APP_CODE_ENV} is not set — pass the application code to defineApplication() instead.`);
    }
    return new DefinitionSetBuilder(applicationCode);
}
