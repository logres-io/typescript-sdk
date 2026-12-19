/**
 * DTO for creating a dispatch job in the outbox.
 *
 * Uses an immutable builder pattern - all `with*()` methods return a new instance.
 *
 * @example
 * ```typescript
 * const job = CreateDispatchJobDto
 *   .create('order-service', 'shop:orders:order:process', 'https://api.example.com/webhook', '{"orderId":"123"}', 'pool-1')
 *   .withCorrelationId('corr-789')
 *   .withTimeoutSeconds(60);
 * ```
 *
 * Two entry points:
 *
 * - {@link CreateDispatchJobDto.of} `(code, targetUrl)`: the framework's write-path
 *   defaults, the shape the shared outbox conformance vector pins (kind `TASK`,
 *   source = the code's application segment, payload `{}` as `application/json`,
 *   `dataOnly` false, no `timeoutSeconds` / `maxRetries` / `mode` / `sequence`
 *   unless set, so the platform's defaults apply). Checked by {@link validate}
 *   before it is written.
 * - {@link CreateDispatchJobDto.create} `(source, code, targetUrl, payload, dispatchPoolId)`:
 *   the original entry point, defaults unchanged (`dataOnly` true,
 *   `timeoutSeconds` 30, `maxRetries` 5, kind left to the platform, which takes
 *   `EVENT`), so existing callers deliver exactly as before.
 *
 * The payload is an item of `POST /api/dispatch-jobs/batch`. Fields the
 * platform does not honour on that route are kept for source compatibility but
 * are NOT sent: `headers`, `retryStrategy`, `scheduledFor` and `expiresAt` (and
 * their withers). Setting them has no effect.
 */
import { assertQualifiedCode } from "./qualified-code.js";
import { fromLong, toLong } from "./tsid.js";

/**
 * Ordering behavior within a message group.
 * - IMMEDIATE: no ordering, jobs dispatch concurrently (platform default)
 * - NEXT_ON_ERROR: FIFO per message group; a failed job is retried later but the group moves on
 * - BLOCK_ON_ERROR: strict FIFO per message group; a failed job blocks the group until resolved
 */
export type DispatchMode = "IMMEDIATE" | "NEXT_ON_ERROR" | "BLOCK_ON_ERROR";

/** What the job is: `TASK` (a command for one target) or `EVENT` (fanned out from an event; the platform's default when no kind is sent). */
export type DispatchJobKind = "EVENT" | "TASK";

/** The platform's id shape: `[0-9A-Za-z_-]{1,17}`. */
const PLATFORM_ID = /^[0-9A-Za-z_-]{1,17}$/;

/** The error for a job id that is not a canonical TSID; the framework's text. */
const JOB_ID_NOT_TSID =
	"id must be a TSID (13 upper-case Crockford base-32 characters, as the framework's TSID generator makes them): " +
	"the platform reads the job's creation time from it and treats a repeated id as the same job";

/** 13 upper-case Crockford base-32 characters, the first at most 7: decodes and encodes back to itself. */
function canonicalTsid(s: string): boolean {
	if (s.length !== 13 || s[0]! < "0" || s[0]! > "7") return false;
	const v = toLong(s);
	return v !== undefined && fromLong(v) === s;
}
const CODE_SHAPE = /^[a-z][a-z0-9-]*:[\s\S]+$/;
/** The client code of platform-scoped writers; a job written under it carries no `clientCode`. */
const PLATFORM_CLIENT_CODE = "_platform";

const cpLength = (s: string): number => [...s].length;
const blank = (s: string): boolean => s.trim().length === 0;

export class CreateDispatchJobDto {
	/** The job id (also the outbox row id), when chosen with {@link withId}. */
	readonly id: string | null;
	/** Set by {@link of} / {@link create}; `of` jobs are validated and written in the vector's member order. */
	private readonly entry: "of" | "create";
	readonly kind: DispatchJobKind | null;
	readonly platformClientId: string | null;
	readonly clientCode: string | null;
	readonly subscriptionId: string | null;
	readonly serviceAccountId: string | null;
	readonly descriptor: string | null;
	readonly source: string;
	readonly code: string;
	readonly targetUrl: string;
	readonly payload: string;
	readonly dispatchPoolId: string | null;
	readonly subject: string | null;
	readonly correlationId: string | null;
	readonly eventId: string | null;
	/** Metadata pairs in the order they were added; sent in this order. */
	readonly metadataPairs: ReadonlyArray<readonly [string, string]>;
	/** @deprecated Not sent: the platform does not take per-job headers. */
	readonly headers: Record<string, string>;
	readonly payloadContentType: string;
	readonly dataOnly: boolean;
	readonly messageGroup: string | null;
	readonly mode: DispatchMode | null;
	readonly sequence: number | null;
	/** `null` when unset (an {@link of} job): the platform's default applies. */
	readonly timeoutSeconds: number | null;
	/** `null` when unset (an {@link of} job): the platform's default applies. */
	readonly maxRetries: number | null;
	/** @deprecated Not sent: the batch route does not take one. */
	readonly retryStrategy: string | null;
	/** @deprecated Not sent: the batch route does not take one. */
	readonly scheduledFor: Date | null;
	/** @deprecated Not sent: the batch route does not take one. */
	readonly expiresAt: Date | null;
	readonly idempotencyKey: string | null;
	readonly externalId: string | null;
	readonly connectionId: string | null;
	readonly queue: string | null;

	private constructor(params: {
		entry: "of" | "create";
		id?: string | null;
		kind?: DispatchJobKind | null;
		platformClientId?: string | null;
		clientCode?: string | null;
		subscriptionId?: string | null;
		serviceAccountId?: string | null;
		descriptor?: string | null;
		source: string;
		code: string;
		targetUrl: string;
		payload: string;
		dispatchPoolId: string | null;
		subject?: string | null;
		correlationId?: string | null;
		eventId?: string | null;
		metadataPairs?: ReadonlyArray<readonly [string, string]>;
		headers?: Record<string, string>;
		payloadContentType?: string;
		dataOnly?: boolean;
		messageGroup?: string | null;
		mode?: DispatchMode | null;
		sequence?: number | null;
		timeoutSeconds?: number | null;
		maxRetries?: number | null;
		retryStrategy?: string | null;
		scheduledFor?: Date | null;
		expiresAt?: Date | null;
		idempotencyKey?: string | null;
		externalId?: string | null;
		connectionId?: string | null;
		queue?: string | null;
	}) {
		this.entry = params.entry;
		this.id = params.id ?? null;
		this.kind = params.kind ?? null;
		this.platformClientId = params.platformClientId ?? null;
		this.clientCode = params.clientCode ?? null;
		this.subscriptionId = params.subscriptionId ?? null;
		this.serviceAccountId = params.serviceAccountId ?? null;
		this.descriptor = params.descriptor ?? null;
		this.source = params.source;
		this.code = params.code;
		this.targetUrl = params.targetUrl;
		this.payload = params.payload;
		this.dispatchPoolId = params.dispatchPoolId;
		this.subject = params.subject ?? null;
		this.correlationId = params.correlationId ?? null;
		this.eventId = params.eventId ?? null;
		this.metadataPairs = params.metadataPairs ?? [];
		this.headers = params.headers ?? {};
		this.payloadContentType = params.payloadContentType ?? "application/json";
		this.dataOnly = params.dataOnly ?? false;
		this.messageGroup = params.messageGroup ?? null;
		this.mode = params.mode ?? null;
		this.sequence = params.sequence ?? null;
		this.timeoutSeconds = params.timeoutSeconds ?? null;
		this.maxRetries = params.maxRetries ?? null;
		this.retryStrategy = params.retryStrategy ?? null;
		this.scheduledFor = params.scheduledFor ?? null;
		this.expiresAt = params.expiresAt ?? null;
		this.idempotencyKey = params.idempotencyKey ?? null;
		this.externalId = params.externalId ?? null;
		this.connectionId = params.connectionId ?? null;
		this.queue = params.queue ?? null;
	}

	/**
	 * A job for `code` delivered to `targetUrl`, with the framework's write-path
	 * defaults (see the class doc). Nothing is checked until {@link validate}
	 * (the outbox manager calls it on write).
	 *
	 * @param code - `{application}:{rest}`, the application segment
	 *   `[a-z][a-z0-9-]*`, at most 255 characters.
	 * @param targetUrl - Absolute `http(s)` URL with a host and no user info.
	 */
	static of(code: string, targetUrl: string): CreateDispatchJobDto {
		const at = code.indexOf(":");
		return new CreateDispatchJobDto({
			entry: "of",
			kind: "TASK",
			// The code's application segment; an invalid code is refused by validate().
			source: at >= 0 ? code.slice(0, at) : code,
			code,
			targetUrl,
			payload: "{}",
			dispatchPoolId: null,
			dataOnly: false,
		});
	}

	/**
	 * Create a new dispatch job DTO (the original entry point; its defaults are
	 * unchanged: `dataOnly` true, `timeoutSeconds` 30, `maxRetries` 5, no kind).
	 *
	 * @param code - Fully qualified `application:subdomain:aggregate:action`
	 *   code — the platform facets on its segments and resolves delivery
	 *   signing credentials from the application segment; bare codes are
	 *   rejected.
	 * @param payload - The payload string. If you have an object, JSON.stringify it first.
	 */
	static create(
		source: string,
		code: string,
		targetUrl: string,
		payload: string | Record<string, unknown>,
		dispatchPoolId: string,
	): CreateDispatchJobDto {
		assertQualifiedCode(code, "Dispatch job code");
		return new CreateDispatchJobDto({
			entry: "create",
			source,
			code,
			targetUrl,
			payload: typeof payload === "string" ? payload : JSON.stringify(payload),
			dispatchPoolId,
			dataOnly: true,
			timeoutSeconds: 30,
			maxRetries: 5,
		});
	}

	/**
	 * The job id: a canonical TSID (13 upper-case Crockford base-32 characters,
	 * as the SDK's TSID generator makes them). In the outbox the row id is the job id;
	 * when unset the outbox generates a TSID for both. The platform reads the
	 * job's creation time from it and answers a repeated id with the job it
	 * already made, so a batch the outbox processor sends again creates nothing.
	 */
	withId(id: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), id });
	}

	/** What the job is; unset, the platform takes `EVENT` (an {@link of} job starts as `TASK`). */
	withKind(kind: DispatchJobKind): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), kind });
	}

	/** 1 to 255 characters; an {@link of} job starts with the code's application segment. */
	withSource(source: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), source });
	}

	/** The delivered body and its content type (1 to 100 characters). */
	withPayload(payload: string, contentType: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({
			...this.toParams(),
			payload,
			payloadContentType: contentType,
		});
	}

	/** The delivered body: `value` as JSON, `application/json`. */
	withJsonPayload(value: unknown): CreateDispatchJobDto {
		const text = JSON.stringify(value);
		if (text === undefined) {
			throw new TypeError("Dispatch job payload is not serializable to JSON");
		}
		return this.withPayload(text, "application/json");
	}

	/**
	 * The client by its platform id (the batch item's `clientId`, at most 17
	 * characters). Set this or {@link withClientCode}, not both.
	 */
	withPlatformClientId(platformClientId: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), platformClientId });
	}

	/**
	 * The client by its identifier (slug), which the platform resolves at ingest.
	 * Trimmed when written. An {@link of} job that names no client takes the
	 * outbox manager's `clientCode` (none under `_platform`).
	 */
	withClientCode(clientCode: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), clientCode });
	}

	withSubscriptionId(subscriptionId: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), subscriptionId });
	}

	withServiceAccountId(serviceAccountId: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), serviceAccountId });
	}

	/** The platform id of the dispatch pool; unset uses the platform's default pool. */
	withDispatchPoolId(dispatchPoolId: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), dispatchPoolId });
	}

	/** What the job is, in words, for the platform's dispatch-jobs grid (1 to 255 characters). */
	withDescriptor(descriptor: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), descriptor });
	}

	withSubject(subject: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), subject });
	}

	withCorrelationId(correlationId: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), correlationId });
	}

	withEventId(eventId: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), eventId });
	}

	/** The metadata as an object (a view: JavaScript orders integer-like keys first). */
	get metadata(): Record<string, string> {
		return Object.fromEntries(this.metadataPairs);
	}

	/**
	 * Add metadata. An existing key keeps its place and takes the new value; a
	 * new key goes last. Pairs are sent in this order. Pass `(key, value)` to
	 * control order exactly: an object's own key order puts integer-like keys
	 * first.
	 */
	withMetadata(key: string, value: string): CreateDispatchJobDto;
	withMetadata(metadata: Record<string, string>): CreateDispatchJobDto;
	withMetadata(
		keyOrMetadata: string | Record<string, string>,
		value?: string,
	): CreateDispatchJobDto {
		const added: Array<[string, string]> =
			typeof keyOrMetadata === "string"
				? [[keyOrMetadata, value ?? ""]]
				: Object.entries(keyOrMetadata);
		const pairs = this.metadataPairs.map(([k, v]) => [k, v] as [string, string]);
		for (const [k, v] of added) {
			const at = pairs.findIndex(([existing]) => existing === k);
			if (at >= 0) pairs[at] = [k, v];
			else pairs.push([k, v]);
		}
		return new CreateDispatchJobDto({ ...this.toParams(), metadataPairs: pairs });
	}

	/** @deprecated Not sent: the platform does not take per-job headers. Kept so existing callers compile. */
	withHeaders(headers: Record<string, string>): CreateDispatchJobDto {
		return new CreateDispatchJobDto({
			...this.toParams(),
			headers: { ...this.headers, ...headers },
		});
	}

	withPayloadContentType(payloadContentType: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), payloadContentType });
	}

	withDataOnly(dataOnly: boolean): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), dataOnly });
	}

	withMessageGroup(messageGroup: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), messageGroup });
	}

	/** Ordering behavior within the message group; unset defaults to NEXT_ON_ERROR on the platform (in-sequence, moving on past a failure). */
	withMode(mode: DispatchMode): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), mode });
	}

	withSequence(sequence: number): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), sequence });
	}

	withTimeoutSeconds(timeoutSeconds: number): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), timeoutSeconds });
	}

	withMaxRetries(maxRetries: number): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), maxRetries });
	}

	/** @deprecated Not sent: the batch route does not take one. Kept so existing callers compile. */
	withRetryStrategy(retryStrategy: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), retryStrategy });
	}

	/**
	 * @deprecated Not sent: the batch route has no scheduledFor, so the job is
	 * created for immediate dispatch. Kept so existing callers compile.
	 */
	withScheduledFor(scheduledFor: Date): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), scheduledFor });
	}

	/** @deprecated Not sent: the batch route does not take one. Kept so existing callers compile. */
	withExpiresAt(expiresAt: Date): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), expiresAt });
	}

	/**
	 * Makes the create idempotent: the first job with a key, within its
	 * application (the code's first segment) and client, wins it; a repeat
	 * answers that job's id and creates nothing. At most 100 characters.
	 */
	withIdempotencyKey(idempotencyKey: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), idempotencyKey });
	}

	withExternalId(externalId: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), externalId });
	}

	/**
	 * The connection the job is delivered through: pausing it holds the job,
	 * and (with no subscription) its service account signs the delivery.
	 * Must be global or the job's client's, shared or the job's application's.
	 */
	withConnectionId(connectionId: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), connectionId });
	}

	/**
	 * The job's own dispatch priority: `DEFAULT` or `HIGH_PRIORITY`, matched
	 * ignoring case. Unset stays absent — never silently defaulted — so "not
	 * asked for" stays distinguishable from an explicit `DEFAULT`. Wins over
	 * the target subscription's own priority at publish time when set.
	 *
	 * Not validated here: the platform rejects an invalid value, and
	 * duplicating that check client-side would just be another place to drift.
	 */
	withQueue(queue: string): CreateDispatchJobDto {
		return new CreateDispatchJobDto({ ...this.toParams(), queue });
	}

	/**
	 * `outbox` manager use: the job with `code` as its client when it names none
	 * (neither a platform client id nor a client code). Only an {@link of} job is
	 * defaulted (a {@link create} job is written exactly as before); a blank code
	 * or `_platform` leaves it as it is.
	 */
	withDefaultClientCode(code: string | undefined): CreateDispatchJobDto {
		if (
			this.entry !== "of" ||
			this.platformClientId !== null ||
			this.clientCode !== null ||
			code === undefined ||
			blank(code) ||
			code.trim() === PLATFORM_CLIENT_CODE
		) {
			return this;
		}
		return this.withClientCode(code);
	}

	/**
	 * Checks the job against the batch endpoint's rules (framework write-path
	 * contract 7a).
	 *
	 * @throws Error naming the first rule broken
	 */
	validate(): void {
		if (!CODE_SHAPE.test(this.code) || cpLength(this.code) > 255) {
			throw new Error(
				`dispatch job code must be {application}:{rest} (application [a-z][a-z0-9-]*), at most 255 characters: ${this.code}`,
			);
		}
		if (!validTargetUrl(this.targetUrl)) {
			throw new Error(
				"dispatch job targetUrl must be an absolute http(s) URL with a host and no user info",
			);
		}
		if (this.id !== null && !canonicalTsid(this.id)) {
			throw new Error(JOB_ID_NOT_TSID);
		}
		const ids: Array<[string, string | null]> = [
			["eventId", this.eventId],
			["platformClientId", this.platformClientId],
			["subscriptionId", this.subscriptionId],
			["serviceAccountId", this.serviceAccountId],
			["connectionId", this.connectionId],
			["dispatchPoolId", this.dispatchPoolId],
		];
		for (const [name, value] of ids) {
			if (value !== null && !PLATFORM_ID.test(value)) {
				throw new Error(`${name} must match [0-9A-Za-z_-]{1,17}`);
			}
		}
		if (this.platformClientId !== null && this.clientCode !== null) {
			throw new Error(
				"set platformClientId or clientCode, not both (the platform ignores the code when an id is given)",
			);
		}
		if (
			this.clientCode !== null &&
			(blank(this.clientCode) || cpLength(this.clientCode.trim()) > 100)
		) {
			throw new Error("clientCode must be 1 to 100 characters");
		}
		if (
			this.idempotencyKey !== null &&
			this.idempotencyKey !== "" &&
			(blank(this.idempotencyKey) || Buffer.byteLength(this.idempotencyKey, "utf8") > 100)
		) {
			throw new Error("idempotencyKey must not be blank and at most 100 bytes (UTF-8)");
		}
		atLeastOne("sequence", this.sequence);
		atLeastOne("timeoutSeconds", this.timeoutSeconds);
		atLeastOne("maxRetries", this.maxRetries);
		if (blank(this.source) || cpLength(this.source) > 255) {
			throw new Error("source must be 1 to 255 characters");
		}
		const texts: Array<[string, string | null]> = [
			["messageGroup", this.messageGroup],
			["externalId", this.externalId],
			["subject", this.subject],
			["descriptor", this.descriptor],
		];
		for (const [name, value] of texts) {
			if (value !== null && (blank(value) || cpLength(value) > 255)) {
				throw new Error(`${name} must be 1 to 255 characters`);
			}
		}
		if (this.queue !== null) {
			const q = this.queue.trim().toUpperCase();
			if (q !== "DEFAULT" && q !== "HIGH_PRIORITY") {
				throw new Error("queue must be DEFAULT or HIGH_PRIORITY");
			}
		}
		if (this.metadataPairs.length > 100) {
			throw new Error("metadata must have at most 100 entries");
		}
		for (const [key] of this.metadataPairs) {
			if (blank(key)) throw new Error("metadata keys must not be blank");
		}
		if (this.payloadContentType === "" || cpLength(this.payloadContentType) > 100) {
			throw new Error("payloadContentType must be 1 to 100 characters");
		}
	}

	/**
	 * Build the dispatch job payload for the outbox. Filters out null values.
	 *
	 * @param rowId the outbox row id: an {@link of} job writes it as the job's
	 *   `id` (unless one was chosen with {@link withId}); a {@link create} job
	 *   writes an `id` only when one was chosen.
	 * @throws Error when an {@link of} job fails {@link validate}
	 */
	toPayload(rowId?: string): Record<string, unknown> {
		const metadata =
			this.metadataPairs.length > 0
				? // The platform takes a list of {key, value}; an object fails the whole batch.
					this.metadataPairs.map(([key, value]) => ({ key, value: String(value) }))
				: null;
		if (this.entry === "create") {
			if (this.id !== null && !canonicalTsid(this.id)) {
				throw new Error(JOB_ID_NOT_TSID);
			}
			// The original member set and order, unchanged; the members added since are
			// appended and absent unless set.
			return filterNulls({
				id: this.id,
				source: this.source,
				code: this.code,
				targetUrl: this.targetUrl,
				payload: this.payload,
				payloadContentType: this.payloadContentType,
				dispatchPoolId: this.dispatchPoolId,
				subject: this.subject,
				correlationId: this.correlationId,
				eventId: this.eventId,
				metadata,
				dataOnly: this.dataOnly,
				messageGroup: this.messageGroup,
				mode: this.mode,
				sequence: this.sequence,
				timeoutSeconds: this.timeoutSeconds,
				maxRetries: this.maxRetries,
				idempotencyKey: this.idempotencyKey,
				externalId: this.externalId,
				connectionId: this.connectionId,
				queue: this.queue,
				kind: this.kind,
				clientId: this.platformClientId,
				clientCode: this.clientCode !== null ? this.clientCode.trim() : null,
				subscriptionId: this.subscriptionId,
				serviceAccountId: this.serviceAccountId,
				descriptor: this.descriptor,
			});
		}
		this.validate();
		// The framework's member order (the conformance vector).
		return filterNulls({
			id: this.id ?? rowId ?? null,
			kind: this.kind,
			code: this.code,
			source: this.source,
			subject: this.subject,
			targetUrl: this.targetUrl,
			payload: this.payload,
			payloadContentType: this.payloadContentType,
			dataOnly: this.dataOnly,
			externalId: this.externalId,
			eventId: this.eventId,
			correlationId: this.correlationId,
			clientId: this.platformClientId,
			clientCode: this.clientCode !== null ? this.clientCode.trim() : null,
			subscriptionId: this.subscriptionId,
			serviceAccountId: this.serviceAccountId,
			dispatchPoolId: this.dispatchPoolId,
			messageGroup: this.messageGroup,
			mode: this.mode,
			sequence: this.sequence,
			timeoutSeconds: this.timeoutSeconds,
			maxRetries: this.maxRetries,
			metadata,
			queue: this.queue !== null ? this.queue.trim().toUpperCase() : null,
			descriptor: this.descriptor,
			connectionId: this.connectionId,
			idempotencyKey: this.idempotencyKey !== "" ? this.idempotencyKey : null,
		});
	}

	private toParams() {
		return {
			entry: this.entry,
			id: this.id,
			kind: this.kind,
			platformClientId: this.platformClientId,
			clientCode: this.clientCode,
			subscriptionId: this.subscriptionId,
			serviceAccountId: this.serviceAccountId,
			descriptor: this.descriptor,
			source: this.source,
			code: this.code,
			targetUrl: this.targetUrl,
			payload: this.payload,
			dispatchPoolId: this.dispatchPoolId,
			subject: this.subject,
			correlationId: this.correlationId,
			eventId: this.eventId,
			metadataPairs: this.metadataPairs,
			headers: this.headers,
			payloadContentType: this.payloadContentType,
			dataOnly: this.dataOnly,
			messageGroup: this.messageGroup,
			mode: this.mode,
			sequence: this.sequence,
			timeoutSeconds: this.timeoutSeconds,
			maxRetries: this.maxRetries,
			retryStrategy: this.retryStrategy,
			scheduledFor: this.scheduledFor,
			expiresAt: this.expiresAt,
			idempotencyKey: this.idempotencyKey,
			externalId: this.externalId,
			connectionId: this.connectionId,
			queue: this.queue,
		};
	}
}

function filterNulls(obj: Record<string, unknown>): Record<string, unknown> {
	const result: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(obj)) {
		if (value !== null && value !== undefined) {
			result[key] = value;
		}
	}
	return result;
}

function atLeastOne(name: string, value: number | null): void {
	if (value !== null && value < 1) {
		throw new Error(`${name} must be at least 1 (the platform turns 0 into its default)`);
	}
}

function validTargetUrl(raw: string): boolean {
	let url: URL;
	try {
		url = new URL(raw);
	} catch {
		return false;
	}
	if (url.protocol !== "http:" && url.protocol !== "https:") return false;
	if (url.hostname === "") return false;
	if (url.username !== "" || url.password !== "") return false;
	// `https://@host` parses with empty user info; the platform refuses any '@' in the authority.
	const authority = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\/([^/?#]*)/.exec(raw)?.[1] ?? "";
	return !authority.includes("@");
}
