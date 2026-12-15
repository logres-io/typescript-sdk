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
/**
 * Generate a new TSID as a 13-character Crockford Base32 string.
 */
export declare function generate(): string;
/**
 * Generate a BRANDED (typed) TSID: `${prefix}_${raw}` — matching the
 * FlowCatalyst platform convention (e.g. `aud_…`, `prn_…`). Use a short
 * lowercase prefix for your own entities, e.g. `generateWithPrefix("cmt")`
 * → `cmt_6F7JC2A6JFR7N`.
 *
 * @throws if the prefix is empty or contains an underscore.
 */
export declare function generateWithPrefix(prefix: string): string;
/**
 * Validate that a string is a valid TSID format.
 */
export declare function isValid(tsid: string): boolean;
/**
 * The 64-bit value of a typed or raw TSID, or `undefined` when it is not a
 * well-formed 13-character Crockford Base32 string. The Unix-epoch
 * milliseconds are `value >> 22n`.
 */
export declare function toLong(tsid: string): bigint | undefined;
/** The raw (unprefixed) 13-character string of a 64-bit TSID value. */
export declare function fromLong(value: bigint): string;
//# sourceMappingURL=tsid.d.ts.map