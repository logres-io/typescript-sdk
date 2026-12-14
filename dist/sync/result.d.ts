/**
 * Sync result types returned by `DefinitionSynchronizer`.
 *
 * Each per-category result mirrors the backend's `SyncResultResponse` shape
 * (what the platform wrote), plus a convenience `skipped` flag set when the
 * category wasn't present in the input `DefinitionSet`.
 */
import type { PushSyncResponse } from "../generated/types.gen.js";
/** Per-category counts. */
export interface CategorySyncResult {
    applicationCode: string;
    created: number;
    updated: number;
    deleted: number;
    /** Listed rows that already existed (reported by the searchable-keys sync). */
    unchanged?: number;
    syncedCodes: string[];
    /**
     * Set when this category could not be fully synced without aborting
     * sibling categories — a local configuration error (e.g. a duplicate
     * code within one scope) or a scope whose subscriptions were skipped
     * because that scope's connection sync failed first. Counts reflect
     * only what DID succeed; `syncedCodes` likewise.
     */
    error?: string;
}
/** Sentinel returned when a category wasn't part of the submitted set. */
export interface SkippedSyncResult {
    skipped: true;
}
export type MaybeCategoryResult = CategorySyncResult | SkippedSyncResult;
/** Aggregate result of syncing a full `DefinitionSet`. */
export interface SyncResult {
    applicationCode: string;
    roles: MaybeCategoryResult;
    eventTypes: MaybeCategoryResult;
    /** Synced right after event types; skipped when the set declares no keys. */
    searchableKeys: MaybeCategoryResult;
    /** Always synced before `subscriptions` — see `DefinitionSet.connections`. */
    connections: MaybeCategoryResult;
    subscriptions: MaybeCategoryResult;
    dispatchPools: MaybeCategoryResult;
    principals: MaybeCategoryResult;
    processes: MaybeCategoryResult;
    scheduledJobs: MaybeCategoryResult;
    /**
     * Push rules + ticket keys sync (the push gateway's counts and the
     * patterns / key ids it holds). Absent or skipped when the set declares none.
     */
    push?: PushSyncResponse | SkippedSyncResult;
    /**
     * OpenAPI sync is a single-document upload. On success
     * `syncedCodes` carries `[version]`; `created`/`updated` reflect
     * whether the document was newly published or replaced an existing
     * one (both zero if byte-identical re-sync).
     */
    openapi: MaybeCategoryResult;
}
/** Narrow a category result to the non-skipped case. */
export declare function isSynced(r: MaybeCategoryResult): r is CategorySyncResult;
/** A "skipped" sentinel for categories not in the set. */
export declare const SKIPPED: SkippedSyncResult;
//# sourceMappingURL=result.d.ts.map