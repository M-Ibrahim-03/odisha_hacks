import { expect, test } from "vitest"
import { manualPacket } from "../../fixtures/shared"
import { createSession } from "../../src/app"
import type { Read, Review, Session } from "../../src/contracts"

const offline: Read = async () => { throw new Error("Confirmed replay needs no reader") }

function review(session: Session): Review {
  const snapshot = session.get()
  if (snapshot.view !== "review") throw new Error("Expected an open review")
  return snapshot
}

test("confirmed 014 and 027 lose only the comparison on expiry and Undo restores exact evidence", () => {
  const packet = manualPacket()
  const original = structuredClone(packet)
  const session = createSession({ packetVersion: "SL-demo-1", packet, saved: [] }, offline)
  session.dispatch({ type: "open" })
  const base = review(session)
  const citations = structuredClone(base.findings)
  const entry = {
    source: "r27", rev: 1, line: 2, page: null, start: 43, end: 69,
    quote: "Income certificate listed.",
  }
  expect(base).toMatchObject({
    scope: "actual", count: 2,
    findings: { Q1: { status: "different" }, Q2: { status: "verify" }, Q3: { status: "permitted" } },
  })
  expect(base.findings.Q1.support).toEqual(expect.arrayContaining([
    { source: "n14", rev: 1, line: 1, page: null, start: 0, end: 27, quote: "Income certificate missing." },
    { source: "n27", rev: 1, line: 1, page: null, start: 0, end: 35, quote: "No proof of family income attached." },
  ]))
  expect(base.findings.Q2.support).toContainEqual(entry)

  session.dispatch({ type: "simulate", change: { kind: "expired" } })
  const preview = review(session)
  expect(preview).toMatchObject({
    scope: "simulated", count: 1, baseId: base.baseId,
    findings: { Q1: { status: "excluded" }, Q2: { status: "verify" }, Q3: { status: "inapplicable" } },
    simulation: { affected: ["Q1", "Q3"], previous: [citations.Q1, citations.Q3] },
    graph: { edges: [{ q: "Q1", state: "muted" }, { q: "Q2", state: "active" }] },
  })
  expect(preview.findings.Q1.blockers).toContainEqual(expect.objectContaining({
    source: "h27-alt", line: 1, quote: "Final notice expired",
  }))
  expect(preview.findings.Q2.support).toContainEqual(entry)
  expect(preview.findings.Q2.support).toStrictEqual(citations.Q2.support)
  expect(preview.allowed).not.toContain("draft")
  expect(packet).toStrictEqual(original)

  session.dispatch({ type: "undo" })
  const restored = review(session)
  expect(restored).toMatchObject({ scope: "actual", simulation: null, count: 2 })
  expect(restored.packet).toStrictEqual(original)
  expect(restored.findings).toStrictEqual(citations)
  expect(restored.graph).toStrictEqual(base.graph)
  session.dispose()
})

test("a selected receipt stays inspectable across expiry and cannot be selected as comparison evidence", () => {
  const session = createSession({ packetVersion: "SL-demo-1", packet: manualPacket(), saved: [] }, offline)
  session.dispatch({ type: "open" })
  const select = {
    type: "select", q: "Q2", node: "Q2:receipt",
    ref: { source: "r27", rev: 1, line: 2, page: null, start: 43, end: 69, quote: "Income certificate listed." },
  } as const
  session.dispatch(select)
  expect(review(session).selected).toEqual(select)
  session.dispatch({ type: "simulate", change: { kind: "expired" } })
  expect(review(session).selected).toEqual(select)
  session.dispatch({ ...select, q: "Q1", node: "Q1:focus" })
  expect(review(session).selected).toEqual(select)
  session.dispatch({ type: "undo" })
  expect(review(session).selected).toEqual(select)
  session.dispose()
})

function revisedSubmission(version: string) {
  const packet = manualPacket()
  const { focus, receipt } = packet
  if (receipt.state !== "confirmed") throw new Error("Expected a reviewed receipt")
  const original = focus.submission.version
  const submission = { caseId: focus.id, version }
  const difference = version.length - original.length
  const sources = packet.sources.map(source => source.submission?.caseId === focus.id
    ? { ...source, submission, text: source.text.replace(original, version) }
    : source)
  // Each d27 record field shares its line with the other fields in that row.
  const recordHeader = focus.scheme.refs[0]
  recordHeader.quote = recordHeader.quote.replace(original, version)
  recordHeader.end += difference
  const outcome = focus.decision.action.refs[0]
  outcome.start += difference
  outcome.end += difference
  const { header, inventory } = receipt.value
  header.quote = header.quote.replace(original, version)
  header.end += difference
  inventory.start += difference
  inventory.end += difference
  receipt.raw = receipt.raw.replace(original, version)
  receipt.value.forSubmission = submission
  return { ...packet, sources, focus: { ...focus, submission } }
}

test("027-v2 previews use the current submission and Undo restores every actual citation", () => {
  const packet = revisedSubmission("027-v2")
  const session = createSession({ packetVersion: "SL-demo-1", packet, saved: [] }, offline)
  session.dispatch({ type: "open" })
  const baseline = structuredClone(review(session))
  expect(baseline.count).toBe(2)
  const originalEntry = {
    source: "r27", rev: 1, line: 2, page: null, start: 43, end: 69, quote: "Income certificate listed.",
  }
  expect(baseline.findings.Q2.support).toContainEqual(originalEntry)

  session.dispatch({ type: "simulate", change: { kind: "expired" } })
  const expired = review(session)
  expect([expired.count, expired.findings.Q1.status, expired.findings.Q2.status])
    .toEqual([1, "excluded", "verify"])
  expect(expired.packet.sources.find(s => s.source === "h27-alt")?.submission)
    .toEqual({ caseId: "027", version: "027-v2" })
  expect(expired.findings.Q2.support).toStrictEqual(baseline.findings.Q2.support)
  session.dispatch({ type: "undo" })
  expect(review(session)).toStrictEqual(baseline)

  session.dispatch({ type: "simulate", change: { kind: "omitEntry" } })
  const omitted = review(session)
  expect([omitted.count, omitted.findings.Q1.status, omitted.findings.Q2.status])
    .toEqual([1, "different", "noEntry"])
  expect(omitted.packet.receipt).toMatchObject({ value: {
    forSubmission: { caseId: "027", version: "027-v2" },
    header: { quote: "Receipt 027-v2 | 2026-12-10T10:00:00+05:30" },
  } })
  session.dispatch({ type: "undo" })
  expect(review(session)).toStrictEqual(baseline)
  session.dispose()
})

test("a longer submission ID moves the alternate receipt inventory and all its citations", () => {
  const packet = revisedSubmission("027-v12")
  const session = createSession({ packetVersion: "SL-demo-1", packet, saved: [] }, offline)
  session.dispatch({ type: "open" })
  expect(review(session).count).toBe(2)
  session.dispatch({ type: "simulate", change: { kind: "omitEntry" } })
  const { packet: preview, findings } = review(session)
  const header = { source: "r27-alt", rev: 1, line: 1, page: null, start: 0, end: 43,
    quote: "Receipt 027-v12 | 2026-12-10T10:00:00+05:30" }
  const inventory = { source: "r27-alt", rev: 1, line: 2, page: null, start: 44, end: 65,
    quote: "Identity card listed." }
  const text = "Receipt 027-v12 | 2026-12-10T10:00:00+05:30\nIdentity card listed."
  expect(preview.sources.find(s => s.source === "r27-alt")).toMatchObject({
    text, submission: { caseId: "027", version: "027-v12" },
  })
  expect(preview.receipt).toMatchObject({ raw: text, refs: [header, inventory],
    value: { header, inventory, entries: [{ ref: inventory }] } })
  expect(findings.Q2.status).toBe("noEntry")
  expect(findings.Q2.blockers).toEqual([inventory])
  session.dispose()
})
