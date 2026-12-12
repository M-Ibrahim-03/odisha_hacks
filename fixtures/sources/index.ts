import type {
  CaseFacts, Fact, Id, NonEmpty, Origin, Packet, Receipt, Ref, Replay, Rule,
  Source, Submission, Timeline,
} from "../../src/contracts"

const decisionAt = "2026-12-11T10:00:00+05:30"
const issuedAt = "2026-12-10T10:00:00+05:30"
const opensAt = "2026-12-09T09:00:00+05:30"
const closesAt = "2026-12-12T12:00:00+05:30"
const noticeAt = "2026-12-10T12:00:00+05:30"
const deadlineAt = "2026-12-11T09:00:00+05:30"

function line(source: Source, number: 1 | 2 = 1): Ref {
  const [first, second] = source.text.split("\n")
  const start = number === 1 ? 0 : first.length + 1
  const quote = number === 1 ? first : second
  return { source: source.source, rev: source.rev, quote, start, end: start + quote.length,
    line: number, page: null }
}

function confirmed<T>(value: T, raw: string, refs: NonEmpty<Ref>, origin: Origin = "record"):
  Fact<T> {
  return { state: "confirmed", value, raw, refs, origin }
}

function caseSources(id: "014" | "027", noteText: string) {
  const historical = id === "014"
  const suffix = id.slice(1)
  const submission: Submission = { caseId: id, version: `${id}-v1` }
  const metadata = { submission, policyId: "SL-1", rev: 1, scope: "actual" } as const
  const note: Source = { ...metadata, source: `n${suffix}`, kind: "note", text: noteText }
  const outcome = historical ? "Returned for correction" : "Permanent rejection proposed"
  const status = historical ? "historical" : "proposed"
  const decision: Source = {
    ...metadata, source: `d${suffix}`, kind: "record",
    text: `${submission.version} / Practice grant / 2026 / Desk A / SL-1\n${outcome} / ${status} / ${decisionAt}`,
  }
  const history: Source = {
    ...metadata, source: `h${suffix}`, kind: "history",
    text: `First review\nWindow ${opensAt} to ${closesAt}`,
  }
  const header = line(decision)
  const action = line(decision, 2)
  const facts: CaseFacts = {
    id, submission, nickname: `Case ${id}`, note: { source: note.source, rev: note.rev },
    scheme: confirmed("Practice grant", "Practice grant", [header]),
    cycle: confirmed("2026", "2026", [header]),
    office: confirmed("Desk A", "Desk A", [header]),
    policy: confirmed("SL-1", "SL-1", [header]),
    grounds: confirmed([{ reason: "missing", doc: "income" }], note.text, [line(note)], "manual"),
    timeline: confirmed<Timeline>({
      kind: "first", opens: Date.parse(opensAt), closes: Date.parse(closesAt),
    }, history.text, [line(history), line(history, 2)]),
    decision: {
      action: confirmed(historical ? "return" : "reject", outcome, [action]),
      status: confirmed(status, status, [action]),
      at: confirmed(Date.parse(decisionAt), decisionAt, [action]),
    },
  }
  return { facts, sources: [note, decision, history] }
}

const peer = caseSources("014", "Income certificate missing.")
const focus = caseSources("027", "No proof of family income attached.")
const clause: Source = {
  source: "p1", rev: 1, kind: "clause", policyId: "SL-1", scope: "actual", submission: null,
  text: "At first review, when the window is open, applicants missing income proof may correct the omission.",
}
const receipt: Source = {
  source: "r27", rev: 1, kind: "receipt", submission: focus.facts.submission,
  policyId: null, scope: "actual",
  text: `Receipt 027-v1 | ${issuedAt}\nIncome certificate listed.`,
}

function receiptFact(source: Source, doc: Receipt["entries"][number]["doc"]): Fact<Receipt> {
  const header = line(source)
  const inventory = line(source, 2)
  const issued = Date.parse(issuedAt)
  return confirmed({
    forSubmission: focus.facts.submission, issued, header, inventory,
    entries: [{ doc, at: issued, ref: inventory }],
  }, source.text, [header, inventory], source.scope === "actual" ? "record" : "simulation")
}

const base: Packet = {
  peer: peer.facts,
  focus: focus.facts,
  sources: [...peer.sources, ...focus.sources, receipt, clause],
  receipt: receiptFact(receipt, "income"),
  rule: confirmed<Rule>({
    policyId: "SL-1", reason: "missing", doc: "income", stage: "first",
    window: "open", action: "correct", modality: "may",
  }, clause.text, [line(clause)], "manual"),
}

export const packet: Replay = { packetVersion: "SL-demo-1", packet: base, saved: [] }

const finalNotice: Source = {
  source: "h27-alt", rev: 1, kind: "history", submission: focus.facts.submission,
  policyId: "SL-1", scope: "simulated",
  text: `Final notice expired\nIssued ${noticeAt} / deadline ${deadlineAt}`,
}
const alternateReceipt: Source = {
  ...receipt, source: "r27-alt", scope: "simulated",
  text: `${line(receipt).quote}\nIdentity card listed.`,
}

export const variants: Readonly<Record<Id, Packet>> = {
  base,
  expired: {
    ...base,
    sources: [...base.sources, finalNotice],
    focus: {
      ...base.focus,
      timeline: confirmed<Timeline>({
        kind: "later", complete: true,
        notices: [{ issued: Date.parse(noticeAt), deadline: Date.parse(deadlineAt),
          opportunity: "correction" }],
      }, finalNotice.text, [line(finalNotice), line(finalNotice, 2)], "simulation"),
    },
  },
  omitEntry: {
    ...base,
    sources: [...base.sources, alternateReceipt],
    receipt: receiptFact(alternateReceipt, "other"),
  },
  nickname: { ...base, focus: { ...base.focus, nickname: "Blue folder" } },
}
