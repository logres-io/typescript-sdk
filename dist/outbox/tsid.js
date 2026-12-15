/**
 * TSID (Time-Sorted ID) generator, layout-compatible with the Go and Java SDKs.
 *
 * A 64-bit value rendered as 13 Crockford Base32 characters:
 *
 *   bits 63..22  Unix-epoch milliseconds (42 bits)
 *   bits 21..10  sequence (12 bits)
 *   bits  9..0   random (10 bits)
 *
 * The sequence outranks the random field on purpose: ids minted inside one
 * millisecond then sort by issue order (the string order IS the bit order).
 * A fresh millisecond starts the sequence at a random offset; within the same
 * millisecond it increments; when 4096 are used up the next millisecond is
 * borrowed (the generator runs slightly ahead of the clock rather than reuse a
 * sequence value). State only moves forward, so a clock stepping backwards
 * cannot make an id sort before an earlier one.
 *
 * Within one process ids are therefore strictly increasing.
 */
const CROCKFORD_ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const TSID_LENGTH = 13;
const SEQ_MASK = 0xfff;
const RANDOM_MASK = 0x3ff;
const MS_MASK = (1n << 42n) - 1n;
const U64_MASK = (1n << 64n) - 1n;
// The last issued (millisecond, sequence) pair; Date.now() fits a double exactly.
let lastMs = 0;
let lastSeq = 0;
function nextMsSeq(rnd) {
    const now = Date.now();
    if (now > lastMs) {
        lastMs = now;
        lastSeq = rnd[0] & SEQ_MASK;
    }
    else if (lastSeq < SEQ_MASK) {
        lastSeq += 1;
    }
    else {
        lastMs += 1;
        lastSeq = rnd[0] & SEQ_MASK;
    }
    return [lastMs, lastSeq];
}
/**
 * Generate a new TSID as a 13-character Crockford Base32 string.
 */
export function generate() {
    const rnd = globalThis.crypto.getRandomValues(new Uint16Array(2));
    const [ms, seq] = nextMsSeq(rnd);
    const value = ((BigInt(ms) & MS_MASK) << 22n) | (BigInt(seq) << 10n) | BigInt(rnd[1] & RANDOM_MASK);
    return encodeCrockford(value);
}
/**
 * Generate a BRANDED (typed) TSID: `${prefix}_${raw}` — matching the
 * FlowCatalyst platform convention (e.g. `aud_…`, `prn_…`). Use a short
 * lowercase prefix for your own entities, e.g. `generateWithPrefix("cmt")`
 * → `cmt_6F7JC2A6JFR7N`.
 *
 * @throws if the prefix is empty or contains an underscore.
 */
export function generateWithPrefix(prefix) {
    if (prefix.length === 0 || prefix.includes("_")) {
        throw new Error("TSID prefix must be non-empty and contain no underscore.");
    }
    return `${prefix}_${generate()}`;
}
/**
 * Validate that a string is a valid TSID format.
 */
export function isValid(tsid) {
    if (tsid.length !== TSID_LENGTH)
        return false;
    const upper = tsid.toUpperCase();
    for (let i = 0; i < upper.length; i++) {
        if (!CROCKFORD_ALPHABET.includes(upper[i]))
            return false;
    }
    return true;
}
function encodeCrockford(value) {
    const chars = Array.from({ length: TSID_LENGTH });
    let remaining = value;
    for (let i = TSID_LENGTH - 1; i >= 0; i--) {
        chars[i] = CROCKFORD_ALPHABET[Number(remaining & 31n)];
        remaining >>= 5n;
    }
    return chars.join("");
}
/**
 * The 64-bit value of a typed or raw TSID, or `undefined` when it is not a
 * well-formed 13-character Crockford Base32 string. The Unix-epoch
 * milliseconds are `value >> 22n`.
 */
export function toLong(tsid) {
    let raw = tsid;
    const at = tsid.indexOf("_");
    if (tsid.length > 14 && at >= 0)
        raw = tsid.slice(at + 1);
    if (!isValid(raw))
        return undefined;
    let v = 0n;
    for (const ch of raw.toUpperCase()) {
        v = (v << 5n) | BigInt(CROCKFORD_ALPHABET.indexOf(ch));
    }
    return v & U64_MASK;
}
/** The raw (unprefixed) 13-character string of a 64-bit TSID value. */
export function fromLong(value) {
    return encodeCrockford(value & U64_MASK);
}
