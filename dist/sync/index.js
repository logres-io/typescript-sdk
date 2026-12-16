/**
 * Syncing Logres definitions — roles, event types, connections,
 * subscriptions, dispatch pools, principals.
 *
 * Typical usage:
 *
 * ```ts
 * import { LogresClient, sync } from "@logres/sdk";
 *
 * const client = new LogresClient({ ... });
 *
 * const definitions = sync
 *   .defineApplication("orders")
 *   .withRoles([{ name: "admin", displayName: "Administrator" }])
 *   .withEventTypes([
 *     { code: "orders:fulfillment:shipment:shipped", name: "Shipment Shipped" },
 *   ])
 *   .build();
 *
 * const result = await client.definitions().sync(definitions);
 * ```
 *
 * See `docs/syncing-definitions.md` for structure conventions (role names,
 * permission format, event-type codes, subscription modes, etc).
 */
export { APP_CODE_ENV, LEGACY_APP_CODE_ENV, defineApplication, defineApplicationFromEnv, DefinitionSetBuilder, permission, permissionToString, } from "./definitions.js";
export { DefinitionSynchronizer, } from "./definition-synchronizer.js";
export { isSynced, SKIPPED, } from "./result.js";
