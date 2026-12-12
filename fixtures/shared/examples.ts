import type {
  CaseFacts, Fact, Findings, NonEmpty, Origin, Ref, Review, Source, Submission, Timeline,
} from "../../src/contracts"

// Temporary §6 literals for A1 and B1. Replace the packet with B's sources at the join.
const decisionAt = "2026-12-11T10:00:00+05:30"
const issued = "2026-12-10T10:00:00+05:30"
const opens = "2026-12-09T09:00:00+05:30"
const closes = "2026-12-12T12:00:00+05:30"

function line({ source, rev, text }: Source, number: 1 | 2 = 1): Ref {
  const start = number === 1 ? 0 : text.indexOf("\n") + 1
  const quote = text.split("\n")[number - 1]
  return { source, rev, line: number, page: null, quote, start, end: start + quote.length }
}

function fact<T>(value: T, raw: string, refs: NonEmpty<Ref>, origin: Origin = "record"): Fact<T> {
  return { state: "confirmed", value, raw, refs, origin }
}

function record(id: "014" | "027", text: string) {
  const prior = id === "014"
  const suffix = prior ? "14" : "27"
  const submission: Submission = { caseId: id, version: `${id}-v1` }
  const meta = { rev: 1, scope: "actual", policyId: "SL-1", submission } as const
  const action = prior ? "Returned for correction" : "Permanent rejection proposed"
  const status = prior ? "historical" : "proposed"
  const note: Source = { ...meta, kind: "note", source: "n" + suffix, text }
  const decision: Source = {
    ...meta, kind: "record", source: "d" + suffix,
    text: `${submission.version} / Practice grant / 2026 / Desk A / SL-1\n${action} / ${status} / ${decisionAt}`,
  }
  const history: Source = {
    ...meta, kind: "history", source: "h" + suffix,
    text: `First review\nWindow ${opens} to ${closes}`,
  }
  const header = line(decision)
  const outcome = line(decision, 2)
  const facts: CaseFacts = {
    id, submission, nickname: "Case " + id,
    scheme: fact("Practice grant", "Practice grant", [header]),
    cycle: fact("2026", "2026", [header]),
    office: fact("Desk A", "Desk A", [header]),
    policy: fact("SL-1", "SL-1", [header]),
    note: { source: note.source, rev: 1 },
    grounds: fact([{ reason: "missing", doc: "income" }], text, [line(note)], "manual"),
    timeline: fact({ kind: "first", opens: Date.parse(opens), closes: Date.parse(closes) },
      history.text, [line(history), line(history, 2)]),
    decision: {
      action: fact(prior ? "return" : "reject", action, [outcome]),
      status: fact(status, status, [outcome]),
      at: fact(Date.parse(decisionAt), decisionAt, [outcome]),
    },
  }
  return { facts, note, history, decision }
}

type Example = "base" | "expired" | "omitEntry" | "nickname"
type ManualView = Omit<Review, "graph">

export function example(id: Example): Review {
  const view = manualView(id)
  const { Q1, Q2 } = view.findings
  const pair = [...Q1.support, ...Q1.blockers]
  const receipt = [...Q2.support, ...Q2.blockers]
  const sourceOf = (ref: Ref) => view.packet.sources.find(s => s.source === ref.source && s.rev === ref.rev)
  return {
    ...view,
    graph: {
      nodes: [
        { q: "Q1", id: "Q1:peer", label: "014",
          refs: pair.filter(r => sourceOf(r)?.submission?.caseId === "014") },
        { q: "Q1", id: "Q1:focus", label: "027",
          refs: pair.filter(r => sourceOf(r)?.submission?.caseId === "027") },
        { q: "Q2", id: "Q2:claim", label: "027",
          refs: receipt.filter(r => sourceOf(r)?.kind !== "receipt") },
        { q: "Q2", id: "Q2:receipt", label: "Attachment record",
          refs: receipt.filter(r => sourceOf(r)?.kind === "receipt") },
      ],
      edges: [
        { q: "Q1", id: "Q1:peer-focus", from: "Q1:peer", to: "Q1:focus",
          state: Q1.status === "different" ? "active" : "muted" },
        { q: "Q2", id: "Q2:claim-receipt", from: "Q2:claim", to: "Q2:receipt",
          state: Q2.status === "verify" ? "active" : "muted" },
      ],
    },
  }
}

function manualView(id: Example): ManualView {
  if (id === "base") return baseline()
  const base = baseline()
  const { packet, findings, baseId } = base
  const preview: ManualView = {
    ...base, scope: "simulated", allowed: [...base.allowed, "undo", "actual"],
    message: "Manual review · Fictional cases · Simulation",
  }
  if (id === "expired") {
    const sent = "2026-12-10T12:00:00+05:30"
    const deadline = "2026-12-11T09:00:00+05:30"
    const history: Source = {
      source: "h27-alt", rev: 1, kind: "history", scope: "simulated",
      submission: packet.focus.submission, policyId: "SL-1",
      text: `Final notice expired\nIssued ${sent} / deadline ${deadline}`,
    }
    const blockers = [line(history), line(history, 2)] as const
    const timeline = fact<Timeline>({
      kind: "later", complete: true,
      notices: [{ issued: Date.parse(sent), deadline: Date.parse(deadline), opportunity: "correction" }],
    }, history.text, blockers, "simulation")
    return {
      ...preview, count: 1,
      packet: {
        ...packet, sources: [...packet.sources, history], focus: { ...packet.focus, timeline },
      },
      simulation: {
        baseId, change: { kind: id }, before: "First review", after: "Final notice expired",
        affected: ["Q1", "Q3"], previous: [findings.Q1, findings.Q3],
      },
      findings: {
        Q1: {
          id: "Q1", scope: "simulated", status: "excluded", blockers,
          support: findings.Q1.support.filter(ref => ref.source !== "h27"),
          why: "The review histories differ.", next: "Check the prior notice and deadline.",
        },
        Q2: { ...findings.Q2, scope: "simulated" },
        Q3: {
          id: "Q3", scope: "simulated", status: "inapplicable", blockers,
          support: findings.Q3.support.filter(ref => ref.source !== "h27"),
          why: "The first-review window no longer applies.", next: "Check the applicable rule.",
        },
      },
    }
  }
  if (id === "omitEntry") {
    const receipt: Source = {
      source: "r27-alt", rev: 1, kind: "receipt", scope: "simulated",
      submission: packet.focus.submission, policyId: null,
      text: `Receipt 027-v1 | ${issued}\nIdentity card listed.`,
    }
    const header = line(receipt)
    const inventory = line(receipt, 2)
    const at = Date.parse(issued)
    return {
      ...preview, count: 1,
      packet: {
        ...packet, sources: [...packet.sources, receipt],
        receipt: fact({
          forSubmission: packet.focus.submission, issued: at, header, inventory,
          entries: [{ doc: "other", at, ref: inventory }],
        }, receipt.text, [header, inventory], "simulation"),
      },
      simulation: {
        baseId, change: { kind: id }, before: "Income certificate listed.", after: inventory.quote,
        affected: ["Q2"], previous: [findings.Q2],
      },
      findings: {
        Q1: { ...findings.Q1, scope: "simulated" },
        Q2: {
          id: "Q2", scope: "simulated", status: "noEntry", blockers: [inventory],
          support: [...findings.Q2.support.filter(ref => ref.source !== "r27"), header],
          why: "This receipt lists only an identity card.",
          next: "Check the upload log before concluding the certificate was absent.",
        },
        Q3: { ...findings.Q3, scope: "simulated" },
      },
    }
  }
  const value = "Blue folder"
  return {
    ...preview, packet: { ...packet, focus: { ...packet.focus, nickname: value } },
    simulation: {
      baseId, change: { kind: id, value }, before: packet.focus.nickname, after: value,
      affected: [], previous: [],
    },
    findings: {
      Q1: { ...findings.Q1, scope: "simulated" },
      Q2: { ...findings.Q2, scope: "simulated" },
      Q3: { ...findings.Q3, scope: "simulated" },
    },
  }
}

function baseline(): ManualView {
  const a = record("014", "Income certificate missing.")
  const b = record("027", "No proof of family income attached.")
  const receipt: Source = {
    source: "r27", rev: 1, kind: "receipt", scope: "actual",
    submission: b.facts.submission, policyId: null,
    text: `Receipt 027-v1 | ${issued}\nIncome certificate listed.`,
  }
  const clause: Source = {
    source: "p1", rev: 1, kind: "clause", scope: "actual", submission: null, policyId: "SL-1",
    text: "At first review, when the window is open, applicants missing income proof may correct the omission.",
  }
  const header = line(receipt)
  const inventory = line(receipt, 2)
  const at = Date.parse(issued)
  const findings: Findings = {
    Q1: {
      id: "Q1", scope: "actual", status: "different", blockers: [],
      why: "The same stated reason and review history led to different actions.",
      next: "What explains the difference in treatment?",
      support: [a, b].flatMap(r => [line(r.note), line(r.decision), line(r.decision, 2),
        line(r.history), line(r.history, 2)]),
    },
    Q2: {
      id: "Q2", scope: "actual", status: "verify", blockers: [],
      why: "The receipt lists the income certificate reported missing.",
      next: "Was the attachment available at review? Check the upload log.",
      support: [line(b.note), line(b.decision), line(b.decision, 2), header, inventory],
    },
    Q3: {
      id: "Q3", scope: "actual", status: "permitted", blockers: [],
      why: "The fictional first-review rule permits correction while the window is open.",
      next: "Check whether to offer correction.",
      support: [line(b.note), line(b.decision), line(b.decision, 2), line(b.history),
        line(b.history, 2), line(clause)],
    },
  }
  return {
    session: "manual", baseId: "SL-demo-1", build: "C0", mode: "manual",
    view: "review", scope: "actual", message: "Manual review · Fictional cases",
    allowed: ["select", "simulate", "reset"], selected: null, jobs: {}, examples: [],
    speech: null, provider: null, simulation: null, count: 2, findings,
    packet: {
      peer: a.facts, focus: b.facts,
      sources: [a.note, a.decision, a.history, b.note, b.decision, b.history, receipt, clause],
      receipt: fact({
        forSubmission: b.facts.submission, issued: at, header, inventory,
        entries: [{ doc: "income", at, ref: inventory }],
      }, receipt.text, [header, inventory]),
      rule: fact({
        policyId: "SL-1", reason: "missing", doc: "income", stage: "first", window: "open",
        action: "correct", modality: "may",
      }, clause.text, [line(clause)], "manual"),
    },
  }
}
