import type {
  Candidate, Failure, Locator, NonEmpty, Read, Ref, Replay, RequestRead, Result, Source, WireIn, WireOut,
} from "../contracts"
import { packet } from "../../fixtures/sources"
import { checkClause, checkNote, reasons, resolveSpan, schemaVersion } from "./evidence.mjs"

export function locate(source: Source, claim: Locator): Ref | Failure {
  const span = resolveSpan(source.text, claim)
  return typeof span === "string" ? span : { ...span, source: source.source, rev: source.rev }
}

type Transport = { output: unknown; capturedElapsedMs?: number } | Failure

async function liveOutput(body: WireIn, signal: AbortSignal): Promise<Transport> {
  const deadline = AbortSignal.timeout(8000)
  const abort = AbortSignal.any([signal, deadline])
  const failure = (fallback: Failure): Failure => signal.aborted ? "cancelled" : deadline.aborted ? "timeout" : fallback
  let response: Response
  try {
    response = await fetch("/api/reader", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      redirect: "error",
      signal: abort,
    })
  } catch {
    return failure("offline")
  }
  if (abort.aborted) return failure("offline")
  if (!response.ok) return failure(await responseFailure(response))
  try {
    const output: unknown = await response.json()
    return abort.aborted ? failure("offline") : { output }
  } catch {
    return failure("malformed")
  }
}

function savedOutput(replay: Replay, input: RequestRead): Transport {
  const captures = replay.saved.filter(item => item.source === input.source && item.task === input.task)
  if (captures.length === 0) return "notFound"
  const current = replay.packet.sources.find(source => source.source === input.source)
  if (replay.packetVersion !== packet.packetVersion || current?.rev !== input.rev ||
    current.kind !== input.task || current.policyId !== input.policyId || current.text !== input.excerpt ||
    current.scope !== "actual") return "version"
  const matching = captures.filter(item => item.rev === input.rev && item.excerpt === input.excerpt)
  if (matching.length !== 1) return matching.length === 0 ? "version" : "malformed"
  const [capture] = matching
  if (capture.review !== "confirmed" || capture.correction !== null) return "notFound"
  if (capture.schemaVersion !== schemaVersion) return "version"
  if (!Number.isSafeInteger(capture.capturedAt) || capture.capturedAt <= 0 ||
    !Number.isSafeInteger(capture.elapsedMs) || capture.elapsedMs < 0 || !capture.promptVersion.trim()) {
    return "malformed"
  }
  return { output: capture.response, capturedElapsedMs: capture.elapsedMs }
}

export function createReader(replay: Replay): Read {
  return async (input, signal) => {
    const started = performance.now()
    const { session, source, rev, request, task, mode, excerpt, policyId, provider } = input
    const token = { session, source, rev, request }
    const elapsed = () => Math.round(performance.now() - started)
    const fail = (error: Failure): Result => ({ ok: false, ...token, error, elapsedMs: elapsed() })
    if (signal.aborted) return fail("cancelled")
    if (excerpt.length < 1 || excerpt.length > 800) return fail("malformed")

    const transport = mode === "saved" ? savedOutput(replay, input)
      : provider === null ? "offline" : await liveOutput({ task, excerpt, destination: provider }, signal)
    if (signal.aborted) return fail("cancelled")
    if (typeof transport === "string") return fail(transport)
    const { output, capturedElapsedMs } = transport
    if (!isWireOut(output) || (mode === "live" && output.provider !== provider) ||
      output.parsed.task !== task) return fail("malformed")

    const current: Source = {
      source, rev, text: excerpt, kind: task, scope: "actual", policyId, submission: null,
    }
    const [first, ...remaining] = output.claims
    const firstRef = locate(current, first)
    if (typeof firstRef === "string") return fail(firstRef)
    const refs: [Ref, ...Ref[]] = [firstRef]
    for (const claim of remaining) {
      const ref = locate(current, claim)
      if (typeof ref === "string") return fail(ref)
      refs.push(ref)
    }
    const candidate = candidateFrom(output, refs, excerpt, policyId)
    if (candidate === null) return fail("malformed")
    return { ok: true, reading: {
      ...token, task, excerpt, mode, candidate,
      ambiguous: candidate.task === "note" ? candidate.reason === "uncertain" : candidate.conflict,
      model: output.model, provider: output.provider, elapsedMs: capturedElapsedMs ?? elapsed(),
    } }
  }
}

export const read = createReader(packet)

function candidateFrom(
  { parsed, qualifiers, ambiguous }: WireOut, refs: NonEmpty<Ref>, excerpt: string, policyId: string | null,
): Candidate | null {
  if (parsed.task === "note") {
    const checked = checkNote({ parsed, qualifiers, claims: refs, ambiguous }, excerpt)
    return checked && { ...checked.parsed, qualifiers, refs }
  }
  const checked = checkClause({ parsed, qualifiers, claims: refs, ambiguous }, excerpt)
  if (!checked || (checked.parsed.rule && policyId === null)) return null
  const proposal = checked.parsed.rule && policyId !== null ? { ...checked.parsed.rule, policyId } : null
  return { task: "clause", proposal, conflict: checked.parsed.conflict, qualifiers, refs }
}

async function responseFailure(response: Response): Promise<Failure> {
  switch (response.status) {
    case 422: {
      const body: unknown = await response.json().catch(() => null)
      if (hasFields(body, ["error"]) && (body.error === "notFound" || body.error === "ambiguousSpan")) {
        return body.error
      }
      return "malformed"
    }
    case 400: case 413: case 415: return "malformed"
    case 401: case 403: return "denied"
    case 408: case 504: return "timeout"
    case 405: case 501: return "unsupported"
    case 429: return "quota"
    default: return "offline"
  }
}

function hasFields<K extends string>(value: unknown, fields: readonly K[]):
  value is Record<K, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value) &&
    Object.keys(value).length === fields.length && fields.every(key => Object.hasOwn(value, key))
}

const knownReasons: ReadonlySet<unknown> = new Set(reasons)

function isWireOut(value: unknown): value is WireOut {
  if (!hasFields(value, ["model", "provider", "claims", "ambiguous", "qualifiers", "parsed"]) ||
    typeof value.model !== "string" || value.model.trim().length === 0 ||
    (value.provider !== "ollama" && value.provider !== "gemini") ||
    typeof value.ambiguous !== "boolean" ||
    !Array.isArray(value.qualifiers) || !value.qualifiers.every(item => typeof item === "string") ||
    !Array.isArray(value.claims) || value.claims.length === 0 ||
    !value.claims.every(claim =>
      hasFields(claim, ["quote", "start"]) && typeof claim.quote === "string" &&
      (claim.start === null || Number.isSafeInteger(claim.start)))) return false

  const parsed = value.parsed
  if (hasFields(parsed, ["task", "reason", "doc", "multiple", "negatedMissing"])) {
    return parsed.task === "note" && knownReasons.has(parsed.reason) &&
      (parsed.doc === null || parsed.doc === "income" || parsed.doc === "other") &&
      typeof parsed.multiple === "boolean" && typeof parsed.negatedMissing === "boolean"
  }
  if (!hasFields(parsed, ["task", "rule", "conflict"]) || parsed.task !== "clause" ||
    typeof parsed.conflict !== "boolean") return false

  const rule = parsed.rule
  return rule === null ||
    (hasFields(rule, ["reason", "doc", "stage", "window", "action", "modality"]) &&
      rule.reason === "missing" && rule.doc === "income" && rule.stage === "first" &&
      rule.window === "open" && rule.action === "correct" &&
      (rule.modality === "may" || rule.modality === "must"))
}
