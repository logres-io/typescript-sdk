import crypto from "node:crypto";
export const VERSION = "fc-file-sig/v1";
export const ZIP_MANIFEST_PATH = "META-INF/signature.fcsig.json";
export const WELL_KNOWN_KEYS_PATH = "/.well-known/file-signing-keys.json";
export const HEADER_CONTENT_DIGEST = "Content-Digest";
export const HEADER_SIGNATURE_MANIFEST = "X-FC-Signature-Manifest";
export const MAX_ENVELOPE_BYTES = 256 * 1024;
export const MAX_HEADER_MANIFEST_BYTES = 12 * 1024;
export const MAX_SIGNATURES = 16;
export const ALG_EDDSA = "EdDSA";
export const ALG_RS256 = "RS256";
export const ALG_ML_DSA_65 = "ML-DSA-65";
export class FileSignError extends Error {
    constructor(reason, detail) {
        super(`filesign: ${reason}: ${detail}`);
        this.name = "FileSignError";
        this.reason = reason;
    }
}
const DOMAIN_PREFIX = Buffer.from(`${VERSION}\0`, "ascii");
const ED25519_SPKI_PREFIX = Buffer.from("302a300506032b6570032100", "hex");
const ML_DSA_65_SPKI_PREFIX = Buffer.from("308207b2300b0609608648016503040312038207a100", "hex");
const ML_DSA_65_PUB_BYTES = 1952;
const ML_DSA_65_SIG_BYTES = 3309;
const ED25519_PUB_BYTES = 32;
const ED25519_SIG_BYTES = 64;
const KID_RE = /^[A-Za-z0-9._-]{1,64}$/;
const B64URL_RE = /^[A-Za-z0-9_-]+$/;
const SEG_RE = /^[A-Za-z0-9._-]+$/;
const RFC3339_RE = /^(\d{4})-(\d{2})-(\d{2})[Tt](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?(?:[Zz]|([+-])(\d{2}):(\d{2}))$/;
const MAX_ENVELOPE_B64URL_LEN = Math.ceil((MAX_ENVELOPE_BYTES * 4) / 3);
function isValidRfc3339(ts) {
    const m = RFC3339_RE.exec(ts);
    if (!m)
        return false;
    const year = Number(m[1]);
    const month = Number(m[2]);
    const day = Number(m[3]);
    const hour = Number(m[4]);
    const minute = Number(m[5]);
    const second = Number(m[6]);
    if (month < 1 || month > 12)
        return false;
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    const maxDay = month === 2 ? (isLeap ? 29 : 28) : [4, 6, 9, 11].includes(month) ? 30 : 31;
    if (day < 1 || day > maxDay)
        return false;
    if (hour > 23 || minute > 59 || second > 59)
        return false;
    if (m[8] !== undefined) {
        const offHour = Number(m[9]);
        const offMin = Number(m[10]);
        if (offHour > 23 || offMin > 59)
            return false;
    }
    return true;
}
function encodeB64Url(buf) {
    return Buffer.from(buf).toString("base64url");
}
function decodeB64Url(s) {
    if (!s || !B64URL_RE.test(s)) {
        throw new FileSignError("malformed", "non-canonical base64url");
    }
    const buf = Buffer.from(s, "base64url");
    if (buf.toString("base64url") !== s) {
        throw new FileSignError("malformed", "non-canonical base64url trailing bits");
    }
    return buf;
}
export function validatePath(p) {
    if (!p || p.length > 512) {
        throw new FileSignError("invalid_path", "path length out of range");
    }
    if (p === ZIP_MANIFEST_PATH) {
        throw new FileSignError("invalid_path", `reserved manifest path: ${p}`);
    }
    if (p.startsWith("/") || p.endsWith("/") || p.includes("\\")) {
        throw new FileSignError("invalid_path", `unsafe path: ${p}`);
    }
    for (const seg of p.split("/")) {
        if (!seg || seg === "." || seg === ".." || !SEG_RE.test(seg)) {
            throw new FileSignError("invalid_path", `disallowed path segment in ${p}`);
        }
    }
}
export class KeySet {
    constructor(entries = []) {
        this.byKid = new Map();
        for (const e of entries) {
            if (this.byKid.has(e.kid)) {
                throw new Error(`filesign: duplicate kid ${e.kid}`);
            }
            this.byKid.set(e.kid, e);
        }
    }
    key(kid) {
        return this.byKid.get(kid);
    }
    static parseJwks(input) {
        const doc = typeof input === "string" || Buffer.isBuffer(input)
            ? JSON.parse(input.toString("utf8"))
            : input;
        if (!doc || !Array.isArray(doc.keys)) {
            throw new FileSignError("malformed", "JWKS missing keys array");
        }
        const out = [];
        for (const jwk of doc.keys) {
            const parsed = parseJwk(jwk);
            if (parsed)
                out.push(parsed);
        }
        return new KeySet(out);
    }
}
function parseJwk(jwk) {
    const kid = typeof jwk["kid"] === "string" ? jwk["kid"] : "";
    if (!KID_RE.test(kid))
        return undefined;
    const use = typeof jwk["use"] === "string" ? jwk["use"] : "sig";
    if (use && use !== "sig")
        return undefined;
    const kty = typeof jwk["kty"] === "string" ? jwk["kty"] : "";
    if (kty === "OKP") {
        const alg = typeof jwk["alg"] === "string" && jwk["alg"] ? jwk["alg"] : ALG_EDDSA;
        if (jwk["crv"] !== "Ed25519" || alg !== ALG_EDDSA)
            return undefined;
        if ("d" in jwk)
            throw new FileSignError("malformed", "JWK carries private member d");
        const raw = decodeB64Url(typeof jwk["x"] === "string" ? jwk["x"] : "");
        if (raw.length !== ED25519_PUB_BYTES) {
            throw new FileSignError("malformed", `invalid Ed25519 key length for ${kid}`);
        }
        const key = crypto.createPublicKey({
            key: Buffer.concat([ED25519_SPKI_PREFIX, raw]),
            format: "der",
            type: "spki",
        });
        return { kid, alg: ALG_EDDSA, key };
    }
    if (kty === "RSA") {
        const alg = typeof jwk["alg"] === "string" && jwk["alg"] ? jwk["alg"] : ALG_RS256;
        if (alg !== ALG_RS256)
            return undefined;
        if ("d" in jwk)
            throw new FileSignError("malformed", "JWK carries private member d");
        const key = crypto.createPublicKey({ key: jwk, format: "jwk" });
        const bits = key.asymmetricKeyDetails?.modulusLength ?? 0;
        if (bits < 2048) {
            throw new FileSignError("malformed", `RSA key ${kid} modulus under 2048 bits`);
        }
        return { kid, alg: ALG_RS256, key };
    }
    if (kty === "AKP") {
        if (jwk["alg"] !== ALG_ML_DSA_65)
            return undefined;
        if ("priv" in jwk)
            throw new FileSignError("malformed", "AKP JWK carries private member priv");
        const raw = decodeB64Url(typeof jwk["pub"] === "string" ? jwk["pub"] : "");
        if (raw.length !== ML_DSA_65_PUB_BYTES) {
            throw new FileSignError("malformed", `invalid ML-DSA-65 key length for ${kid}`);
        }
        try {
            const key = crypto.createPublicKey({
                key: Buffer.concat([ML_DSA_65_SPKI_PREFIX, raw]),
                format: "der",
                type: "spki",
            });
            return { kid, alg: ALG_ML_DSA_65, key };
        }
        catch {
            // Runtime/OpenSSL does not support ML-DSA-65 (e.g. Node <24 / OpenSSL <3.5).
            // Skip the unsupported PQ key so classical verification works against a hybrid JWKS,
            // while hybrid and pq policies still fail closed.
            return undefined;
        }
    }
    return undefined;
}
export async function hashStream(input) {
    const h256 = crypto.createHash("sha256");
    const h512 = crypto.createHash("sha512");
    let sizeBytes = 0;
    if (typeof input === "string") {
        const buf = Buffer.from(input, "utf8");
        h256.update(buf);
        h512.update(buf);
        sizeBytes = buf.length;
    }
    else if (Buffer.isBuffer(input) || input instanceof Uint8Array) {
        h256.update(input);
        h512.update(input);
        sizeBytes = input.byteLength;
    }
    else {
        for await (const chunk of input) {
            const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
            h256.update(buf);
            h512.update(buf);
            sizeBytes += buf.length;
        }
    }
    return { sha256: h256.digest(), sha512: h512.digest(), sizeBytes };
}
export async function digestStream(path, input, contentType) {
    validatePath(path);
    const { sha256, sha512, sizeBytes } = await hashStream(input);
    return {
        path,
        sha256: encodeB64Url(sha256),
        sha512: encodeB64Url(sha512),
        sizeBytes,
        ...(contentType ? { contentType } : {}),
    };
}
export function generateEd25519Key(kid) {
    if (!KID_RE.test(kid))
        throw new Error(`filesign: invalid kid ${kid}`);
    const { privateKey, publicKey } = crypto.generateKeyPairSync("ed25519");
    return { kid, alg: ALG_EDDSA, privateKey, publicKey };
}
export function generateMlDsa65Key(kid) {
    if (!KID_RE.test(kid))
        throw new Error(`filesign: invalid kid ${kid}`);
    const { privateKey, publicKey } = crypto.generateKeyPairSync("ml-dsa-65");
    return { kid, alg: ALG_ML_DSA_65, privateKey, publicKey };
}
export function signDigests(signers, digests, opts) {
    if (signers.length === 0)
        throw new Error("filesign: at least one signing key is required");
    if (digests.length === 0)
        throw new Error("filesign: at least one file digest is required");
    if (!opts.issuer)
        throw new Error("filesign: issuer is required");
    const seen = new Set();
    for (const d of digests) {
        validatePath(d.path);
        if (seen.has(d.path))
            throw new Error(`filesign: duplicate path ${d.path}`);
        seen.add(d.path);
    }
    const payload = {
        version: VERSION,
        issuer: opts.issuer,
        issuedAt: (opts.issuedAt ?? new Date()).toISOString(),
        ...(opts.clientId ? { clientId: opts.clientId } : {}),
        ...(opts.purpose ? { purpose: opts.purpose } : {}),
        files: digests,
        ...(opts.metadata && Object.keys(opts.metadata).length > 0 ? { metadata: opts.metadata } : {}),
    };
    const payloadBytes = Buffer.from(JSON.stringify(payload), "utf8");
    const signingInput = Buffer.concat([DOMAIN_PREFIX, payloadBytes]);
    const signatures = signers.map((k) => {
        const rawSig = k.alg === ALG_RS256
            ? crypto.sign("sha256", signingInput, k.privateKey)
            : crypto.sign(null, signingInput, k.privateKey);
        return { alg: k.alg, kid: k.kid, sig: encodeB64Url(rawSig) };
    });
    const envelope = {
        version: VERSION,
        payloadCanonical: encodeB64Url(payloadBytes),
        signatures,
    };
    const bytes = Buffer.from(JSON.stringify(envelope), "utf8");
    if (bytes.length > MAX_ENVELOPE_BYTES) {
        throw new FileSignError("envelope_too_large", `envelope exceeds ${MAX_ENVELOPE_BYTES} bytes`);
    }
    return { envelope, bytes };
}
function verifyKeySignature(pub, signingInput, sigBytes) {
    if (pub.alg === ALG_EDDSA) {
        return sigBytes.length === ED25519_SIG_BYTES && crypto.verify(null, signingInput, pub.key, sigBytes);
    }
    if (pub.alg === ALG_RS256) {
        return crypto.verify("sha256", signingInput, pub.key, sigBytes);
    }
    if (pub.alg === ALG_ML_DSA_65) {
        return sigBytes.length === ML_DSA_65_SIG_BYTES && crypto.verify(null, signingInput, pub.key, sigBytes);
    }
    return false;
}
export async function verifyEnvelope(keys, envelopeBytes, opts = {}) {
    const raw = typeof envelopeBytes === "string" ? Buffer.from(envelopeBytes, "utf8") : Buffer.from(envelopeBytes);
    if (raw.length === 0)
        throw new FileSignError("malformed", "empty envelope");
    if (raw.length > MAX_ENVELOPE_BYTES) {
        throw new FileSignError("envelope_too_large", `envelope exceeds ${MAX_ENVELOPE_BYTES} bytes`);
    }
    const policy = opts.policy ?? "classical";
    if (policy !== "classical" && policy !== "hybrid" && policy !== "pq") {
        throw new FileSignError("malformed", `unknown policy ${String(policy)}`);
    }
    let env;
    try {
        env = JSON.parse(raw.toString("utf8"));
    }
    catch {
        throw new FileSignError("malformed", "invalid envelope JSON");
    }
    if (env.version !== VERSION) {
        throw new FileSignError("unsupported_version", `unsupported version ${String(env.version)}`);
    }
    if (!env.payloadCanonical || typeof env.payloadCanonical !== "string" || !Array.isArray(env.signatures) || env.signatures.length === 0) {
        throw new FileSignError("malformed", "missing payloadCanonical or signatures");
    }
    if (env.signatures.length > MAX_SIGNATURES) {
        throw new FileSignError("malformed", `too many signatures (${env.signatures.length} > ${MAX_SIGNATURES})`);
    }
    const payloadBytes = decodeB64Url(env.payloadCanonical);
    const signingInput = Buffer.concat([DOMAIN_PREFIX, payloadBytes]);
    const verified = [];
    const seenKids = new Set();
    let hasClassical = false;
    let hasPQ = false;
    for (const entry of env.signatures) {
        if (!entry || typeof entry !== "object") {
            throw new FileSignError("malformed", "invalid signature entry");
        }
        const alg = entry.alg;
        const kid = entry.kid;
        if (alg !== ALG_EDDSA && alg !== ALG_RS256 && alg !== ALG_ML_DSA_65) {
            throw new FileSignError("unsupported_alg", `unsupported alg ${String(alg)}`);
        }
        if (typeof kid !== "string" || !KID_RE.test(kid)) {
            throw new FileSignError("malformed", `invalid kid ${String(kid)}`);
        }
        if (seenKids.has(kid)) {
            throw new FileSignError("malformed", `duplicate signature kid ${kid}`);
        }
        seenKids.add(kid);
        if (typeof entry.sig !== "string") {
            throw new FileSignError("malformed", "missing signature value");
        }
        const sigBytes = decodeB64Url(entry.sig);
        if (alg === ALG_ML_DSA_65 && sigBytes.length !== ML_DSA_65_SIG_BYTES) {
            throw new FileSignError("invalid_signature", `ML-DSA-65 signature length ${sigBytes.length} != ${ML_DSA_65_SIG_BYTES}`);
        }
        const pub = await keys.key(kid);
        if (!pub) {
            if (opts.strictAllSignatures) {
                throw new FileSignError("unknown_key", `unknown kid ${kid}`);
            }
            continue;
        }
        if (pub.alg !== alg) {
            throw new FileSignError("key_alg_mismatch", `kid ${kid} has alg ${pub.alg}, signature claims ${alg}`);
        }
        if (!verifyKeySignature(pub, signingInput, sigBytes)) {
            throw new FileSignError("invalid_signature", `signature failed for ${alg}/${kid}`);
        }
        verified.push({ alg, kid });
        if (alg === ALG_EDDSA || alg === ALG_RS256)
            hasClassical = true;
        if (alg === ALG_ML_DSA_65)
            hasPQ = true;
    }
    if (verified.length === 0) {
        throw new FileSignError("unknown_key", "no signature matched a known trusted key");
    }
    if (policy === "classical" && !hasClassical) {
        throw new FileSignError("policy_not_met", "classical policy requires EdDSA or RS256");
    }
    if (policy === "hybrid" && (!hasClassical || !hasPQ)) {
        throw new FileSignError("policy_not_met", "hybrid policy requires both classical and ML-DSA-65");
    }
    if (policy === "pq" && !hasPQ) {
        throw new FileSignError("policy_not_met", "pq policy requires ML-DSA-65");
    }
    let payload;
    try {
        payload = JSON.parse(payloadBytes.toString("utf8"));
    }
    catch {
        throw new FileSignError("malformed", "invalid payload JSON");
    }
    if (payload.version !== VERSION) {
        throw new FileSignError("unsupported_version", `payload version mismatch`);
    }
    if (typeof payload.issuer !== "string" ||
        !payload.issuer ||
        typeof payload.issuedAt !== "string" ||
        !isValidRfc3339(payload.issuedAt) ||
        !Array.isArray(payload.files) ||
        payload.files.length === 0) {
        throw new FileSignError("malformed", "payload missing or invalid issuer, issuedAt, or files");
    }
    const seen = new Set();
    for (const f of payload.files) {
        validatePath(f.path);
        if (seen.has(f.path))
            throw new FileSignError("malformed", `duplicate path ${f.path}`);
        seen.add(f.path);
        if (typeof f.sizeBytes !== "number" || f.sizeBytes < 0) {
            throw new FileSignError("malformed", `invalid sizeBytes for ${f.path}`);
        }
        if (decodeB64Url(f.sha256).length !== 32 || decodeB64Url(f.sha512).length !== 64) {
            throw new FileSignError("malformed", `invalid digest length for ${f.path}`);
        }
    }
    if (opts.expectedIssuer && payload.issuer !== opts.expectedIssuer) {
        throw new FileSignError("issuer_mismatch", `issuer mismatch: ${payload.issuer}`);
    }
    if (opts.expectedClientId && payload.clientId !== opts.expectedClientId) {
        throw new FileSignError("client_mismatch", `clientId mismatch: ${String(payload.clientId)}`);
    }
    if (opts.expectedPurpose && payload.purpose !== opts.expectedPurpose) {
        throw new FileSignError("purpose_mismatch", `purpose mismatch: ${String(payload.purpose)}`);
    }
    return { payload, signatures: verified, hybrid: hasClassical && hasPQ };
}
export async function verifyFiles(keys, envelopeBytes, open, opts = {}) {
    const vm = await verifyEnvelope(keys, envelopeBytes, opts);
    for (const want of vm.payload.files) {
        let stream;
        try {
            stream = await open(want.path);
        }
        catch {
            throw new FileSignError("file_missing", `missing file ${want.path}`);
        }
        const got = await hashStream(stream);
        if (got.sizeBytes !== want.sizeBytes) {
            throw new FileSignError("size_mismatch", `${want.path}: got ${got.sizeBytes}, want ${want.sizeBytes}`);
        }
        const want256 = decodeB64Url(want.sha256);
        const want512 = decodeB64Url(want.sha512);
        if (!crypto.timingSafeEqual(got.sha256, want256) || !crypto.timingSafeEqual(got.sha512, want512)) {
            throw new FileSignError("digest_mismatch", `${want.path}: content digest mismatch`);
        }
    }
    return vm;
}
export async function verifyFile(keys, envelopeBytes, input, opts = {}) {
    const vm = await verifyEnvelope(keys, envelopeBytes, opts);
    const target = !opts.path && vm.payload.files.length === 1
        ? vm.payload.files[0]
        : vm.payload.files.find((f) => f.path === opts.path);
    if (!target) {
        throw new FileSignError("file_missing", `file ${String(opts.path)} not listed in manifest`);
    }
    const got = await hashStream(input);
    if (got.sizeBytes !== target.sizeBytes) {
        throw new FileSignError("size_mismatch", `${target.path}: size mismatch`);
    }
    const want256 = decodeB64Url(target.sha256);
    const want512 = decodeB64Url(target.sha512);
    if (!crypto.timingSafeEqual(got.sha256, want256) || !crypto.timingSafeEqual(got.sha512, want512)) {
        throw new FileSignError("digest_mismatch", `${target.path}: digest mismatch`);
    }
    return vm;
}
export function contentDigestHeader(sha256, sha512) {
    return `sha-256=:${sha256.toString("base64")}:, sha-512=:${sha512.toString("base64")}:`;
}
export function parseManifestHeader(headerValue) {
    const trimmed = headerValue.trim();
    if (!trimmed) {
        throw new FileSignError("malformed", "empty manifest header");
    }
    if (trimmed.length > MAX_ENVELOPE_B64URL_LEN) {
        throw new FileSignError("envelope_too_large", "manifest header exceeds limit");
    }
    const raw = decodeB64Url(trimmed);
    if (raw.length > MAX_ENVELOPE_BYTES) {
        throw new FileSignError("envelope_too_large", "manifest header exceeds limit");
    }
    return raw;
}
