export type FlagValueType = "BOOL" | "ENUM";
export type FlagLifecycle = "RELEASE" | "EXPERIMENT" | "KILL_SWITCH" | "PERMANENT";
export type FlagGovernance = "OPERATORS_ONLY" | "CLIENT_MANAGED";
export type FlagOperator = "eq" | "neq" | "in" | "not_in" | "prefix" | "semver_gte" | "semver_lt";
export type EvalReason = "CODE_DEFAULT" | "KILLED" | "CLIENT_RULE" | "CLIENT_OVERRIDE" | "GLOBAL_RULE" | "GLOBAL_DEFAULT" | "FALLBACK_ERROR";
export interface FlagDefinition<T extends boolean | string = boolean | string> {
    readonly key: string;
    readonly valueType: FlagValueType;
    readonly defaultValue: T;
    readonly allowedValues?: readonly string[];
    readonly description?: string;
    readonly lifecycle?: FlagLifecycle;
    readonly governance?: FlagGovernance;
    readonly exposeToClient?: boolean;
    readonly reviewAfter?: string;
}
export interface FlagClause {
    readonly attribute: string;
    readonly op: FlagOperator | string;
    readonly values: readonly string[];
}
export interface FlagRollout {
    readonly percent: number;
    readonly bucketBy?: string;
}
export interface FlagRule {
    readonly id: string;
    readonly clauses: readonly FlagClause[];
    readonly rollout?: FlagRollout;
    readonly value: boolean | string | unknown;
}
export interface ClientOverrideState {
    readonly clientIdentifier?: string;
    readonly locked?: boolean;
    readonly value?: boolean | string | null | unknown;
    readonly subRules?: readonly FlagRule[];
}
export interface FlagState {
    readonly key: string;
    readonly valueType: FlagValueType;
    readonly killed?: boolean;
    readonly defaultValue?: boolean | string | null | unknown;
    readonly salt?: string;
    readonly rules?: readonly FlagRule[];
    readonly clientOverrides?: Readonly<Record<string, ClientOverrideState>>;
}
export interface FlagSnapshot {
    readonly application?: string;
    readonly revision: string;
    readonly flags: readonly FlagState[];
}
export interface EvalContext {
    readonly client: string;
    readonly principal?: string;
    readonly principalKind?: string;
    readonly tier?: string;
    readonly roles?: readonly string[];
    readonly attrs?: Readonly<Record<string, string>>;
}
export interface EvalResult<T extends boolean | string = boolean | string> {
    readonly value: T;
    readonly reason: EvalReason;
    readonly ruleId: string;
}
export declare function isValidKey(key: string): boolean;
export declare function isValidEnumValue(value: string): boolean;
export declare function boolFlag(key: string, defaultValue?: boolean, opts?: Omit<FlagDefinition<boolean>, "key" | "valueType" | "defaultValue" | "allowedValues">): FlagDefinition<boolean>;
export declare function enumFlag<T extends string>(key: string, defaultValue: T, allowedValues: readonly T[], opts?: Omit<FlagDefinition<T>, "key" | "valueType" | "defaultValue" | "allowedValues">): FlagDefinition<T>;
/**
 * Pure, deterministic 4-step feature flag evaluator matching docs/contracts/flags.md §4.
 */
export declare function evaluate<T extends boolean | string>(def: FlagDefinition<T>, state: FlagState | null | undefined, ctx: EvalContext): EvalResult<T>;
/**
 * Evaluate all code-declared flags marked `exposeToClient: true` into a flat map safe to ship to
 * browser and mobile clients.
 */
export declare function evaluateClientExposed(definitions: readonly FlagDefinition[], snapshot: FlagSnapshot | null | undefined, ctx: EvalContext): {
    revision: string;
    flags: Record<string, boolean | string>;
};
//# sourceMappingURL=index.d.ts.map