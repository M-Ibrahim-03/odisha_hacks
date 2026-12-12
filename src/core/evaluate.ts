import type { CaseFacts, Evaluation, Fact, Findings, Graph, Notice, Packet, Ref, Scope, Timeline } from "../contracts"
import { current, resolveCase } from "./facts"

function value<T>(fact: Fact<T>) {
  return fact.state === "confirmed" ? fact.value : undefined
}

type Window = "open" | "expired"
type ReviewHistory =
  | { stage: "first"; window: Window }
  | { stage: "later"; notices: readonly (Notice & { window: Window })[] }

function windowAt(deadline: number, at: number): Window {
  return at <= deadline ? "open" : "expired"
}

function historyAt(time: Timeline | undefined, at?: number): ReviewHistory | undefined {
  if (!time || at === undefined || !Number.isFinite(at)) return
  if (time.kind === "first") {
    if (Number.isFinite(time.opens) && Number.isFinite(time.closes) &&
        time.opens <= at && time.opens <= time.closes) {
      return { stage: "first", window: windowAt(time.closes, at) }
    }
    return
  }
  if (!time.complete || !time.notices.length) return
  const invalid = time.notices.some(({ issued, deadline }, index) => {
    const previous = time.notices[index - 1]
    return !Number.isFinite(issued) || !Number.isFinite(deadline) || issued > deadline || issued > at ||
      (previous !== undefined && (issued <= previous.issued || issued < previous.deadline))
  })
  if (invalid) return
  return { stage: "later", notices: time.notices.map(n => ({ ...n, window: windowAt(n.deadline, at) })) }
}

function sameHistory(a: ReviewHistory, b: ReviewHistory): boolean {
  if (a.stage === "first") return b.stage === "first" && a.window === b.window
  if (b.stage === "first" || a.notices.length !== b.notices.length) return false
  return a.notices.every((notice, index) => {
    const other = b.notices[index]
    return notice.issued === other.issued && notice.deadline === other.deadline &&
      notice.opportunity === other.opportunity && notice.window === other.window
  })
}

function unique(refs: readonly Ref[]): readonly Ref[] {
  return [...new Map(refs.map(ref => [JSON.stringify([ref.source, ref.rev, ref.start, ref.end]), ref])).values()]
}

function resolve(packet: Packet, scope: Scope, input: CaseFacts) {
  const record = resolveCase(packet, scope, input)
  const { decision, grounds, timeline } = record
  const reasons = value(grounds)
  const ground = reasons?.length === 1 ? reasons[0] : undefined
  const at = value(decision.at)
  const history = historyAt(value(timeline), at)
  const refs = [...grounds.refs, ...record.scheme.refs, ...decision.at.refs]
  return { record, ground, history, at, refs, action: value(decision.action), status: value(decision.status) }
}

type Case = ReturnType<typeof resolve>

function compare(a: Case, b: Case, scope: Scope): Findings["Q1"] {
  const support = [a, b].flatMap(c => unique([
    ...c.refs, ...c.record.cycle.refs, ...c.record.office.refs, ...c.record.policy.refs,
    ...c.record.decision.action.refs, ...c.record.decision.status.refs, ...c.record.timeline.refs,
  ]))
  const common = { id: "Q1", scope, support, blockers: [] } as const
  const fields = ["scheme", "cycle", "office", "policy"] as const
  const mismatch = fields.find(key => value(a.record[key]) && value(b.record[key]) &&
    value(a.record[key]) !== value(b.record[key]))
  if (a.record.id === b.record.id) {
    return { ...common, status: "excluded", support: [], blockers: a.record.scheme.refs,
      why: "Both records refer to one case.", next: "Select a different comparison case." }
  }
  if (mismatch) {
    return { ...common, status: "excluded", support: [],
      blockers: [...a.record[mismatch].refs, ...b.record[mismatch].refs],
      why: `The records differ on ${mismatch}.`, next: "Check the case records." }
  }
  if (a.ground && b.ground && (a.ground.doc !== b.ground.doc || a.ground.reason !== b.ground.reason)) {
    return { ...common, status: "excluded", support: [],
      blockers: [...a.record.grounds.refs, ...b.record.grounds.refs],
      why: "The stated reasons or documents differ.", next: "Check both notes." }
  }
  if (a.history && b.history && !sameHistory(a.history, b.history)) {
    return { ...common, status: "excluded", support: [...a.refs, ...b.refs],
      blockers: [...a.record.timeline.refs, ...b.record.timeline.refs], why: "The review histories differ.",
      next: "Check the prior notice and deadline." }
  }
  if ([a, b].some(c => !c.ground || !c.history || !c.status || !c.action ||
      fields.some(key => !value(c.record[key])))) {
    return { ...common, status: "context", why: "The comparison needs confirmed facts.",
      next: "Check both case records and histories." }
  }
  return a.action === b.action
    ? { ...common, status: "same", why: "The actions agree.", next: "No difference to investigate." }
    : { ...common, status: "different", why: "Matching grounds and histories led to different actions.",
        next: "What explains the difference in treatment?" }
}

function receipt(c: Case, packet: Packet, scope: Scope): Findings["Q2"] {
  const common = { id: "Q2", scope, support: unique([...c.refs, ...c.record.decision.status.refs]), blockers: [] } as const
  const context = { ...common, status: "context", why: "The receipt check lacks confirmed evidence.",
    next: "Verify the note, proposal and receipt." } as const
  const record = value(packet.receipt)
  if (!c.ground) return context
  if (c.ground.reason !== "missing") {
    return { ...common, status: "noClaim", why: "No missing-file claim.", next: "Review the stated reason." }
  }
  if (!record || c.status !== "proposed" || c.at === undefined ||
      !Number.isFinite(c.at) || !Number.isFinite(record.issued)) return context
  const valid = (ref: Ref) => ref.source === record.header.source &&
    current(packet, scope, ref, "receipt", record.forSubmission)
  const { caseId, version } = record.forSubmission
  const { at, ground } = c
  const mismatch = { ...common, status: "mismatch", blockers: valid(record.header) ? [record.header] : [],
    why: "The receipt does not match this submission at review.", next: "Check the submission and times." } as const
  if (caseId !== c.record.id || version !== c.record.submission.version) return mismatch
  if (!valid(record.header) || !packet.receipt.refs.every(valid)) return context
  if (record.issued > at) return mismatch
  const entries = record.entries.filter(entry => entry.doc === ground.doc)
  const match = entries.find(entry => valid(entry.ref) && Number.isFinite(entry.at) && entry.at <= at)
  if (match) return { ...common, status: "verify", support: unique([...common.support, record.header, match.ref]),
    why: "The receipt lists the attachment reported missing.",
    next: "Was the attachment available at review? Check the upload log." }
  if (entries.some(e => !valid(e.ref) || !Number.isFinite(e.at)) || !valid(record.inventory)) return context
  if (entries.length) return { ...mismatch, blockers: [record.header, entries[0].ref] }
  return { ...common, status: "noEntry", blockers: [record.inventory],
    why: "No matching entry is listed.", next: "Check the upload log." }
}

function policy(c: Case, packet: Packet, scope: Scope): Findings["Q3"] {
  const { rule: fact } = packet
  const rule = value(fact)
  if (fact.state === "pending") {
    const support = fact.refs.filter(ref => current(packet, scope, ref, "clause", null))
    return { id: "Q3", status: "await", scope, support, blockers: [], why: fact.why,
      next: "Confirm the current practice clause." }
  }
  const valid = rule && fact.refs.length > 0 && fact.refs.every(ref => current(packet, scope, ref, "clause", null) &&
    packet.sources.find(s => s.source === ref.source)?.policyId === rule.policyId)
  const common = { id: "Q3", scope, support: [...c.refs, ...(valid ? fact.refs : [])], blockers: [] } as const
  if (!valid || !rule || rule.policyId !== value(c.record.policy) || !c.ground || !c.history) {
    return { ...common, status: "context", why: "The practice rule needs confirmation.",
      next: "Check the rule and review facts." }
  }
  if (c.history.stage !== "first" || c.history.window !== "open" ||
      c.ground.reason !== rule.reason || c.ground.doc !== rule.doc) {
    return { ...common, status: "inapplicable", blockers: c.record.timeline.refs,
      why: "The first-review correction conditions do not apply.", next: "Check the applicable rule." }
  }
  return { ...common, status: rule.modality === "may" ? "permitted" : "required",
    support: [...c.refs, ...c.record.timeline.refs, ...fact.refs],
    why: `The fictional rule ${rule.modality === "may" ? "permits" : "requires"} correction.`,
    next: "Review the practice clause." }
}

function graph(packet: Packet, { Q1, Q2 }: Findings): Graph {
  const pair = [...Q1.support, ...Q1.blockers]
  const receipt = [...Q2.support, ...Q2.blockers]
  const source = (ref: Ref) => packet.sources.find(s => s.source === ref.source && s.rev === ref.rev)
  const { peer, focus } = packet
  return {
    nodes: [
      { q: "Q1", id: "Q1:peer", label: peer.id, refs: pair.filter(r => source(r)?.submission?.caseId === peer.id) },
      { q: "Q1", id: "Q1:focus", label: focus.id, refs: pair.filter(r => source(r)?.submission?.caseId === focus.id) },
      { q: "Q2", id: "Q2:claim", label: focus.id, refs: receipt.filter(r => source(r)?.kind !== "receipt") },
      { q: "Q2", id: "Q2:receipt", label: "Attachment record", refs: receipt.filter(r => source(r)?.kind === "receipt") },
    ],
    edges: [
      { q: "Q1", id: "Q1:peer-focus", from: "Q1:peer", to: "Q1:focus",
        state: Q1.status === "different" ? "active" : Q1.status === "context" ? "blocked" : "muted" },
      { q: "Q2", id: "Q2:claim-receipt", from: "Q2:claim", to: "Q2:receipt",
        state: Q2.status === "verify" ? "active" : Q2.status === "context" ? "blocked" : "muted" },
    ],
  }
}

export function evaluate(packet: Packet, scope: Scope): Evaluation {
  const focus = resolve(packet, scope, packet.focus)
  const Q1 = compare(resolve(packet, scope, packet.peer), focus, scope)
  const Q2 = receipt(focus, packet, scope)
  const findings = { Q1, Q2, Q3: policy(focus, packet, scope) }
  const pair = Q1.status === "different"
  const listed = Q2.status === "verify"
  return { findings, graph: graph(packet, findings), count: pair && listed ? 2 : pair || listed ? 1 : 0 }
}
