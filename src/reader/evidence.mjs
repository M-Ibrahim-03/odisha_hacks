export const reasons = Object.freeze(["missing", "unreadable", "expired", "present", "other", "uncertain"])

export function resolveSpan(text, { quote, start: position }) {
  if (quote.length === 0) return "notFound"
  const start = position ?? text.indexOf(quote)
  const end = start + quote.length
  if (!Number.isSafeInteger(start) || start < 0 || end > text.length ||
    text.slice(start, end) !== quote || splitsSurrogatePair(text, start) || splitsSurrogatePair(text, end)) {
    return "notFound"
  }
  if (position === null && text.indexOf(quote, start + 1) !== -1) return "ambiguousSpan"
  return { start, end, quote, line: 1 + (text.slice(0, start).match(/\n/g)?.length ?? 0), page: null }
}

function splitsSurrogatePair(text, offset) {
  const before = text.charCodeAt(offset - 1)
  const after = text.charCodeAt(offset)
  return before >= 0xD800 && before <= 0xDBFF && after >= 0xDC00 && after <= 0xDFFF
}

// Catch explicit contradictions while leaving interpretation to the reviewer.
const missingNegation = /(?:\b(?:not|never)|n['’]t)\s+(?:(?:actually|currently)\s+)?(?:missing|absent|omitted)\b|\bno\b[^.!?\r\n]{0,48}\b(?:is|are|was|were)\s+missing\b/iu
const receivedProof = /\b(?:proof|certificate|document|scan|attachment)\s+(?:is|was|has been)\s+(?:received|attached|provided|submitted|present)\b/iu
const vagueAssessment = /^\s*(?:income\s+(?:proof|certificate)|proof(?:\s+of\s+income)?)\s+(?:(?:is|was)\s+)?(?:unacceptable|inadequate|unsatisfactory)[.!]?\s*$/iu

export function checkNote({ parsed, ambiguous, qualifiers, claims }, excerpt) {
  const negatedMissing = parsed.negatedMissing || missingNegation.test(excerpt)
  if (parsed.reason === "missing" && (negatedMissing || receivedProof.test(excerpt))) return null
  const unresolved = ambiguous || parsed.multiple || parsed.reason === "uncertain" || vagueAssessment.test(excerpt)
  if ((parsed.reason === "missing" || negatedMissing || unresolved || qualifiers.length > 0) &&
    !claims.some(({ quote }) => quote === excerpt)) return null
  if (qualifiers.some(qualifier => !qualifier.trim() || !excerpt.includes(qualifier))) return null
  return {
    parsed: { ...parsed, negatedMissing, reason: unresolved ? "uncertain" : parsed.reason },
    ambiguous: unresolved,
  }
}
