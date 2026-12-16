import { createHash } from "node:crypto";
const KEY_RE = /^[a-z][a-z0-9._-]{0,99}$/;
const ENUM_VALUE_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/;
const SEMVER_RE = /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/;
export function isValidKey(key) {
    return KEY_RE.test(key);
}
export function isValidEnumValue(value) {
    return ENUM_VALUE_RE.test(value);
}
export function boolFlag(key, defaultValue = false, opts) {
    if (!isValidKey(key)) {
        throw new Error(`Invalid feature flag key '${key}'`);
    }
    return {
        key,
        valueType: "BOOL",
        defaultValue,
        lifecycle: "RELEASE",
        governance: "OPERATORS_ONLY",
        ...opts,
    };
}
export function enumFlag(key, defaultValue, allowedValues, opts) {
    if (!isValidKey(key)) {
        throw new Error(`Invalid feature flag key '${key}'`);
    }
    if (allowedValues.length === 0) {
        throw new Error(`ENUM flag '${key}' requires non-empty allowedValues`);
    }
    const seen = new Set();
    for (const v of allowedValues) {
        if (!isValidEnumValue(v) || seen.has(v)) {
            throw new Error(`ENUM flag '${key}' has invalid or duplicate variant '${v}'`);
        }
        seen.add(v);
    }
    if (!seen.has(defaultValue)) {
        throw new Error(`ENUM flag '${key}' default '${defaultValue}' is not in allowedValues`);
    }
    return {
        key,
        valueType: "ENUM",
        defaultValue,
        allowedValues: [...allowedValues],
        lifecycle: "RELEASE",
        governance: "OPERATORS_ONLY",
        ...opts,
    };
}
function isValidValue(def, raw) {
    if (def.valueType === "BOOL") {
        return typeof raw === "boolean";
    }
    return typeof raw === "string" && (def.allowedValues ?? []).includes(raw);
}
function offValue(def) {
    return (def.valueType === "BOOL" ? false : def.defaultValue);
}
function checked(def, raw, reason, ruleId = "") {
    if (!isValidValue(def, raw)) {
        return { value: def.defaultValue, reason: "FALLBACK_ERROR", ruleId: "" };
    }
    return { value: raw, reason, ruleId };
}
function findClientOverride(overrides, client) {
    if (!overrides || !client)
        return undefined;
    if (Object.prototype.hasOwnProperty.call(overrides, client)) {
        return overrides[client];
    }
    for (const ov of Object.values(overrides)) {
        if (ov && ov.clientIdentifier === client) {
            return ov;
        }
    }
    return undefined;
}
function resolveSingleAttr(attr, ctx) {
    switch (attr) {
        case "client":
            return ctx.client;
        case "principal":
            return ctx.principal;
        case "principalKind":
            return ctx.principalKind;
        case "tier":
            return ctx.tier;
        default:
            if (attr.startsWith("attr.")) {
                return ctx.attrs?.[attr.slice(5)];
            }
            return undefined;
    }
}
function parseSemver(raw) {
    const m = SEMVER_RE.exec(raw);
    if (!m)
        return undefined;
    const pre = m[4] ? m[4].split(".") : [];
    for (const id of pre) {
        if (/^\d+$/.test(id) && id.length > 1 && id.startsWith("0")) {
            return undefined;
        }
    }
    return {
        major: Number(m[1]),
        minor: Number(m[2]),
        patch: Number(m[3]),
        pre,
    };
}
function compareSemver(a, b) {
    if (a.major !== b.major)
        return a.major < b.major ? -1 : 1;
    if (a.minor !== b.minor)
        return a.minor < b.minor ? -1 : 1;
    if (a.patch !== b.patch)
        return a.patch < b.patch ? -1 : 1;
    if (a.pre.length === 0 && b.pre.length === 0)
        return 0;
    if (a.pre.length === 0)
        return 1;
    if (b.pre.length === 0)
        return -1;
    const len = Math.min(a.pre.length, b.pre.length);
    for (let i = 0; i < len; i++) {
        const ai = a.pre[i];
        const bi = b.pre[i];
        if (ai === bi)
            continue;
        const aNum = /^\d+$/.test(ai);
        const bNum = /^\d+$/.test(bi);
        if (aNum && bNum)
            return Number(ai) < Number(bi) ? -1 : 1;
        if (aNum)
            return -1;
        if (bNum)
            return 1;
        return ai < bi ? -1 : 1;
    }
    return a.pre.length < b.pre.length ? -1 : a.pre.length > b.pre.length ? 1 : 0;
}
function matchClause(clause, ctx) {
    const values = clause.values;
    if (!values || values.length === 0)
        return false;
    if (clause.attribute === "role") {
        const roles = ctx.roles ?? [];
        if (roles.length === 0)
            return false;
        switch (clause.op) {
            case "eq":
            case "in":
                return roles.some((r) => values.includes(r));
            case "neq":
            case "not_in":
                return !roles.some((r) => values.includes(r));
            case "prefix":
                return roles.some((r) => values.some((p) => p !== "" && r.startsWith(p)));
            default:
                return false;
        }
    }
    const v = resolveSingleAttr(clause.attribute, ctx);
    if (!v)
        return false;
    switch (clause.op) {
        case "eq":
        case "in":
            return values.includes(v);
        case "neq":
        case "not_in":
            return !values.includes(v);
        case "prefix":
            return values.some((p) => p !== "" && v.startsWith(p));
        case "semver_gte": {
            const l = parseSemver(v);
            const r = parseSemver(values[0]);
            return l !== undefined && r !== undefined && compareSemver(l, r) >= 0;
        }
        case "semver_lt": {
            const l = parseSemver(v);
            const r = parseSemver(values[0]);
            return l !== undefined && r !== undefined && compareSemver(l, r) < 0;
        }
        default:
            return false;
    }
}
function matchRollout(flagKey, salt, rollout, ctx) {
    const pct = rollout.percent;
    if (pct <= 0)
        return false;
    if (pct >= 100)
        return true;
    const bucketBy = rollout.bucketBy || "client";
    if (bucketBy !== "client" && bucketBy !== "principal" && !bucketBy.startsWith("attr.")) {
        return false;
    }
    const bucketVal = resolveSingleAttr(bucketBy, ctx);
    if (!bucketVal)
        return false;
    const digest = createHash("sha256").update(`${salt}:${flagKey}:${bucketVal}`, "utf8").digest();
    const u = digest.readBigUInt64BE(0);
    return Number(u % 100n) < pct;
}
function matchRules(flagKey, salt, rules, ctx) {
    if (!rules)
        return undefined;
    for (const rule of rules) {
        const allMatch = (rule.clauses ?? []).every((c) => matchClause(c, ctx));
        if (!allMatch)
            continue;
        if (rule.rollout && !matchRollout(flagKey, salt, rule.rollout, ctx))
            continue;
        return rule;
    }
    return undefined;
}
/**
 * Pure, deterministic 4-step feature flag evaluator matching docs/contracts/flags.md §4.
 */
export function evaluate(def, state, ctx) {
    if (!state) {
        return { value: def.defaultValue, reason: "CODE_DEFAULT", ruleId: "" };
    }
    if (state.killed) {
        return { value: offValue(def), reason: "KILLED", ruleId: "" };
    }
    const salt = state.salt ?? "";
    const ov = findClientOverride(state.clientOverrides, ctx.client);
    if (ov) {
        const matchedSub = matchRules(def.key, salt, ov.subRules, ctx);
        if (matchedSub) {
            return checked(def, matchedSub.value, "CLIENT_RULE", matchedSub.id);
        }
        if (ov.value !== undefined && ov.value !== null) {
            return checked(def, ov.value, "CLIENT_OVERRIDE");
        }
    }
    const matchedGlobal = matchRules(def.key, salt, state.rules, ctx);
    if (matchedGlobal) {
        return checked(def, matchedGlobal.value, "GLOBAL_RULE", matchedGlobal.id);
    }
    if (state.defaultValue !== undefined && state.defaultValue !== null) {
        return checked(def, state.defaultValue, "GLOBAL_DEFAULT");
    }
    return { value: def.defaultValue, reason: "CODE_DEFAULT", ruleId: "" };
}
/**
 * Evaluate all code-declared flags marked `exposeToClient: true` into a flat map safe to ship to
 * browser and mobile clients.
 */
export function evaluateClientExposed(definitions, snapshot, ctx) {
    const byKey = new Map();
    for (const st of snapshot?.flags ?? []) {
        byKey.set(st.key, st);
    }
    const out = {};
    for (const def of definitions) {
        if (!def.exposeToClient)
            continue;
        out[def.key] = evaluate(def, byKey.get(def.key), ctx).value;
    }
    return { revision: snapshot?.revision ?? "", flags: out };
}
