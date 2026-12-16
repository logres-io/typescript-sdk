import crypto from "node:crypto";
import type { Readable } from "node:stream";
export declare const VERSION = "fc-file-sig/v1";
export declare const ZIP_MANIFEST_PATH = "META-INF/signature.fcsig.json";
export declare const WELL_KNOWN_KEYS_PATH = "/.well-known/file-signing-keys.json";
export declare const HEADER_CONTENT_DIGEST = "Content-Digest";
export declare const HEADER_SIGNATURE_MANIFEST = "X-FC-Signature-Manifest";
export declare const MAX_ENVELOPE_BYTES: number;
export declare const MAX_HEADER_MANIFEST_BYTES: number;
export declare const MAX_SIGNATURES = 16;
export declare const ALG_EDDSA = "EdDSA";
export declare const ALG_RS256 = "RS256";
export declare const ALG_ML_DSA_65 = "ML-DSA-65";
export type FileSignPolicy = "classical" | "hybrid" | "pq";
export type FileSignReason = "envelope_too_large" | "malformed" | "unsupported_version" | "unsupported_alg" | "unknown_key" | "key_alg_mismatch" | "invalid_signature" | "policy_not_met" | "issuer_mismatch" | "client_mismatch" | "purpose_mismatch" | "digest_mismatch" | "size_mismatch" | "file_missing" | "unexpected_file" | "invalid_path" | "key_unavailable";
export declare class FileSignError extends Error {
    readonly reason: FileSignReason;
    constructor(reason: FileSignReason, detail: string);
}
export interface FileDigest {
    path: string;
    sha256: string;
    sha512: string;
    sizeBytes: number;
    contentType?: string;
}
export interface SignatureEntry {
    alg: string;
    kid: string;
    sig: string;
}
export interface FileSignEnvelope {
    version: string;
    payloadCanonical: string;
    signatures: SignatureEntry[];
}
export interface FileSignPayload {
    version: string;
    issuer: string;
    issuedAt: string;
    clientId?: string;
    purpose?: string;
    files: FileDigest[];
    metadata?: Record<string, string>;
}
export interface PublicKeyEntry {
    kid: string;
    alg: "EdDSA" | "RS256" | "ML-DSA-65";
    key: crypto.KeyObject;
}
export interface SigningKey {
    kid: string;
    alg: "EdDSA" | "RS256" | "ML-DSA-65";
    privateKey: crypto.KeyObject;
    publicKey: crypto.KeyObject;
}
export interface KeySource {
    key(kid: string): Promise<PublicKeyEntry | undefined> | PublicKeyEntry | undefined;
}
export interface VerifyOptions {
    policy?: FileSignPolicy;
    expectedIssuer?: string;
    expectedClientId?: string;
    expectedPurpose?: string;
    strictAllSignatures?: boolean;
}
export interface SignOptions {
    issuer: string;
    issuedAt?: Date;
    clientId?: string;
    purpose?: string;
    metadata?: Record<string, string>;
}
export interface VerifiedManifest {
    payload: FileSignPayload;
    signatures: Array<{
        alg: string;
        kid: string;
    }>;
    hybrid: boolean;
}
export type StreamInput = Buffer | Uint8Array | string | Readable | AsyncIterable<Uint8Array | Buffer>;
export declare function validatePath(p: string): void;
export declare class KeySet implements KeySource {
    private readonly byKid;
    constructor(entries?: PublicKeyEntry[]);
    key(kid: string): PublicKeyEntry | undefined;
    static parseJwks(input: string | Buffer | {
        keys: Array<Record<string, unknown>>;
    }): KeySet;
}
export declare function hashStream(input: StreamInput): Promise<{
    sha256: Buffer;
    sha512: Buffer;
    sizeBytes: number;
}>;
export declare function digestStream(path: string, input: StreamInput, contentType?: string): Promise<FileDigest>;
export declare function generateEd25519Key(kid: string): SigningKey;
export declare function generateMlDsa65Key(kid: string): SigningKey;
export declare function signDigests(signers: SigningKey[], digests: FileDigest[], opts: SignOptions): {
    envelope: FileSignEnvelope;
    bytes: Buffer;
};
export declare function verifyEnvelope(keys: KeySource, envelopeBytes: Buffer | Uint8Array | string, opts?: VerifyOptions): Promise<VerifiedManifest>;
export declare function verifyFiles(keys: KeySource, envelopeBytes: Buffer | Uint8Array | string, open: (path: string) => Promise<StreamInput> | StreamInput, opts?: VerifyOptions): Promise<VerifiedManifest>;
export declare function verifyFile(keys: KeySource, envelopeBytes: Buffer | Uint8Array | string, input: StreamInput, opts?: VerifyOptions & {
    path?: string;
}): Promise<VerifiedManifest>;
export declare function contentDigestHeader(sha256: Buffer, sha512: Buffer): string;
export declare function parseManifestHeader(headerValue: string): Buffer;
//# sourceMappingURL=index.d.ts.map