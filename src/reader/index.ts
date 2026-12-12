import type {
  Candidate, Failure, Locator, NonEmpty, Read, Reason, Ref, Result, Source, WireIn, WireOut,
} from "../contracts"

export function locate(source: Source, claim: Locator): Ref | Failure {
  const { text } = source
  const { quote } = claim
  if (quote.length === 0) return "notFound"

  const start = claim.start ?? text.indexOf(quote)
  const end = start + quote.length
  if (!Number.isSafeInteger(start) || start < 0 || end > text.length ||
    text.slice(start, end) !== quote ||
    splitsSurrogatePair(text, start) || splitsSurrogatePair(text, end)) {
    return "notFound"
  }

  if (claim.start === null && text.indexOf(quote, start + 1) !== -1) {
    return "ambiguousSpan"
  }

  return {
    source: source.source,
    rev: source.rev,
    start,
    end,
    line: 1 + (text.slice(0, start).match(/\n/g)?.length ?? 0),
    page: null,
    quote,
  }
}

function splitsSurrogatePair(text: string, offset: number): boolean {
  const before = text.charCodeAt(offset - 1)
  const after = text.charCodeAt(offset)
  return before >= 0xD800 && before <= 0xDBFF && after >= 0xDC00 && after <= 0xDFFF
}

export const read: Read = async (input, signal) => {
  const started = performance.now()
  const { session, source, rev, request, task, mode, excerpt, policyId, provider } = input
  const token = { session, source, rev, request }
  const elapsed = () => Math.round(performance.now() - started)
  const fail = (error: Failure): Result => ({ ok: false, ...token, error, elapsedMs: elapsed() })
  if (signal.aborted) return fail("cancelled")
  if (mode === "saved") return fail("notFound")
  if (provider === null) return fail("offline")
  if (excerpt.length < 1 || excerpt.length > 800) return fail("malformed")

  const deadline = AbortSignal.timeout(8000)
  const abort = AbortSignal.any([signal, deadline])
  const body: WireIn = { task, excerpt, destination: provider }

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
    return fail(signal.aborted ? "cancelled" : deadline.aborted ? "timeout" : "offline")
  }
  if (signal.aborted) return fail("cancelled")
  if (deadline.aborted) return fail("timeout")
  if (!response.ok) return fail(responseFailure(response.status))

  let output: unknown
  try {
    output = await response.json()
  } catch {
    return fail(signal.aborted ? "cancelled" : deadline.aborted ? "timeout" : "malformed")
  }
  if (signal.aborted) return fail("cancelled")
  if (deadline.aborted) return fail("timeout")
  if (!isWireOut(output) || output.provider !== provider || output.parsed.task !== task) {
    return fail("malformed")
  }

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
    ...token, task, excerpt, mode, candidate, ambiguous: output.ambiguous,
    model: output.model, provider, elapsedMs: elapsed(),
  } }
}

function candidateFrom(
  { parsed, qualifiers }: WireOut, refs: NonEmpty<Ref>, excerpt: string, policyId: string | null,
): Candidate | null {
  const citesWholeExcerpt = refs.some(ref => ref.quote === excerpt)
  if (parsed.task === "note") {
    if (parsed.reason === "missing" && parsed.negatedMissing) return null
    if ((parsed.reason === "missing" || parsed.negatedMissing || qualifiers.length > 0) &&
      !citesWholeExcerpt) return null
    return { ...parsed, qualifiers, refs }
  }
  if (parsed.rule && (parsed.conflict || policyId === null || !citesWholeExcerpt)) return null
  const proposal = parsed.rule && policyId !== null ? { ...parsed.rule, policyId } : null
  return { task: "clause", proposal, conflict: parsed.conflict, qualifiers, refs }
}

function responseFailure(status: number): Failure {
  switch (status) {
    case 400: case 422: return "malformed"
    case 401: case 403: return "denied"
    case 408: case 504: return "timeout"
    case 429: return "quota"
    default: return "offline"
  }
}

function hasFields<K extends string>(value: unknown, fields: readonly K[]):
  value is Record<K, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value) &&
    Object.keys(value).length === fields.length && fields.every(key => Object.hasOwn(value, key))
}

const reasons: ReadonlySet<unknown> = new Set<Reason>([
  "missing", "unreadable", "expired", "present", "other", "uncertain",
])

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
    return parsed.task === "note" && reasons.has(parsed.reason) &&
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
