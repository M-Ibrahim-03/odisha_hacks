import type { CaseFacts, Fact, Packet, Ref, Scope, Source, Submission } from "../contracts"

function splitsSurrogatePair(text: string, offset: number): boolean {
  const before = text.charCodeAt(offset - 1)
  const after = text.charCodeAt(offset)
  return before >= 0xD800 && before <= 0xDBFF && after >= 0xDC00 && after <= 0xDFFF
}

export function current(packet: Packet, scope: Scope, ref: Ref, kind: Source["kind"], owner: Submission | null) {
  const source = packet.sources.find(s => s.source === ref.source)
  if (!source || source.rev !== ref.rev || source.kind !== kind ||
      (source.scope === "simulated" && scope !== "simulated") ||
      source.submission?.caseId !== owner?.caseId || source.submission?.version !== owner?.version) return false
  const { text } = source
  const { start, end, quote, line, page } = ref
  return page === null && Number.isInteger(start) && Number.isInteger(end) &&
    start >= 0 && end <= text.length && start < end &&
    !splitsSurrogatePair(text, start) && !splitsSurrogatePair(text, end) &&
    text.slice(start, end) === quote && text.slice(0, start).split("\n").length === line
}

export function resolveCase(packet: Packet, scope: Scope, record: CaseFacts): CaseFacts {
  const { submission, decision, note } = record
  function checked<T>(fact: Fact<T>, kind: Source["kind"] = "record"): Fact<T> {
    if (record.id === submission.caseId && fact.state === "confirmed" && fact.refs.length &&
        fact.refs.every(ref => current(packet, scope, ref, kind, submission) &&
          (kind !== "note" || (ref.source === note.source && ref.rev === note.rev)))) return fact
    return { state: "unknown", why: "Current confirmation needed", refs: [] }
  }
  return {
    ...record, grounds: checked(record.grounds, "note"), timeline: checked(record.timeline, "history"),
    scheme: checked(record.scheme), cycle: checked(record.cycle),
    office: checked(record.office), policy: checked(record.policy),
    decision: { at: checked(decision.at), action: checked(decision.action), status: checked(decision.status) },
  }
}
