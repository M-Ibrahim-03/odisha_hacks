import { expect, test } from "vitest"
import { manualPacket } from "../../fixtures/shared"
import { evaluate } from "../../src/core"
import type { CaseFacts, Notice, Packet, Source, Timeline } from "../../src/contracts"

test("an unconfirmed or stale 027 note cannot support either question", () => {
  const packet = manualPacket()
  for (const change of [
    { focus: { ...packet.focus, grounds: { state: "pending" as const, why: "Awaiting review", refs: [] } } },
    { focus: { ...packet.focus, note: { source: "n27", rev: 2 } } },
    { sources: packet.sources.map(s => s.source === "n27" ? { ...s, text: "Received but unreadable" } : s) },
  ]) {
    const { findings, count, graph } = evaluate({ ...packet, ...change }, "actual")
    expect([count, findings.Q1.status, findings.Q2.status]).toEqual([0, "context", "context"])
    expect(graph.nodes.flatMap(node => node.refs).some(r => r.source === "n27")).toBe(false)
  }
})

test("only a current receipt for this submission at proposal time supports Q2", () => {
  const packet = manualPacket()
  const { receipt } = packet
  if (receipt.state !== "confirmed") throw new Error("Expected the inspected receipt")
  const entry = receipt.value.entries[0]
  const decision = Date.parse("2026-12-11T10:00:00+05:30")
  for (const [change, status, count] of [
    [{ entries: [{ ...entry, at: decision }] }, "verify", 2],
    [{ entries: [{ ...entry, at: decision + 1 }] }, "mismatch", 1],
    [{ forSubmission: packet.peer.submission }, "mismatch", 1],
    [{ forSubmission: { caseId: "027", version: "027-v2" } }, "mismatch", 1],
    [{ entries: [{ ...entry, ref: { ...entry.ref, rev: 2 } }] }, "context", 1],
  ] as const) {
    const result = evaluate({ ...packet, receipt: { ...receipt, value: { ...receipt.value, ...change } } }, "actual")
    expect([result.findings.Q1.status, result.findings.Q2.status, result.count])
      .toEqual(["different", status, count])
  }
  const missing = evaluate({ ...packet, sources: packet.sources.filter(s => s.source !== "r27") }, "actual")
  expect(missing.findings.Q2.status).toBe("context")
  expect(missing.graph.nodes.flatMap(n => n.refs).some(r => r.source === "r27")).toBe(false)
})

test("Q2 rejects fractional receipt offsets even when the quote matches after truncation", () => {
  const packet = manualPacket()
  const { receipt } = packet
  if (receipt.state !== "confirmed") throw new Error("Expected the inspected receipt")
  const entry = receipt.value.entries[0]
  for (const offsets of [{ start: 43.5, end: 69 }, { start: 43, end: 69.5 }]) {
    const result = evaluate({
      ...packet, receipt: { ...receipt, value: {
        ...receipt.value, entries: [{ ...entry, ref: { ...entry.ref, ...offsets } }],
      } },
    }, "actual")
    expect([result.count, result.findings.Q1.status, result.findings.Q2.status])
      .toEqual([1, "different", "context"])
  }
})

test("Q2 cites whole supplementary Unicode characters and rejects either split boundary", () => {
  const packet = manualPacket()
  const { receipt } = packet
  if (receipt.state !== "confirmed") throw new Error("Expected the inspected receipt")
  const text = "📄Income certificate listed.📄"
  const inventory = { ...receipt.value.inventory, quote: text, start: 43, end: 73 }
  const source = packet.sources.map(s => s.source === "r27" ? { ...s, text: s.text.replace(
    "Income certificate listed.", text,
  ) } : s)
  for (const [ref, status] of [
    [inventory, "verify"],
    [{ ...inventory, start: 44, quote: "\uDCC4Income certificate listed.📄" }, "context"],
    [{ ...inventory, end: 72, quote: "📄Income certificate listed.\uD83D" }, "context"],
  ] as const) {
    const result = evaluate({
      ...packet, sources: source, receipt: {
        ...receipt, refs: [receipt.value.header, inventory], value: {
          ...receipt.value, inventory, entries: [{ ...receipt.value.entries[0], ref }],
        },
      },
    }, "actual")
    expect(result.findings.Q2.status).toBe(status)
  }
})

test("a different peer office excludes Q1 with its record line and leaves Q2 intact", () => {
  const packet = manualPacket()
  const { peer } = packet
  const header = { source: "d14", rev: 2, line: 1, page: null, start: 0, end: 46,
    quote: "014-v1 / Practice grant / 2026 / Desk B / SL-1" }
  const sources = packet.sources.map(s => s.source === "d14"
    ? { ...s, rev: 2, text: s.text.replace("Desk A", "Desk B") } : s)
  const result = evaluate({ ...packet, sources, peer: { ...peer, office: {
    state: "confirmed", origin: "record", raw: "Desk B", value: "Desk B", refs: [header],
  } } }, "actual")
  expect([result.count, result.findings.Q1.status, result.findings.Q2.status]).toEqual([1, "excluded", "verify"])
  expect(result.findings.Q1.blockers).toContainEqual(header)
})

test("losing the separate practice clause leaves both investigative questions active", () => {
  const packet = manualPacket()
  const sources = packet.sources.filter(s => s.source !== "p1")
  const { findings, count } = evaluate({ ...packet, sources }, "actual")
  expect([count, findings.Q1.status, findings.Q2.status, findings.Q3.status])
    .toEqual([2, "different", "verify", "context"])
  expect(findings.Q3.support.some(ref => ref.source === "p1")).toBe(false)
})

function notice(day: string, closes: string): Notice {
  return {
    issued: Date.parse(`2026-12-${day}T09:00:00+05:30`),
    deadline: Date.parse(`2026-12-${day}T${closes}:00+05:30`),
    opportunity: "correction",
  }
}

function later(notices: readonly [Notice, ...Notice[]], complete = true): Timeline {
  return { kind: "later", complete, notices }
}

function withHistories(peer: Timeline, focus: Timeline): Packet {
  const packet = manualPacket()
  function recordedHistory(record: CaseFacts, timeline: Timeline, id: string) {
    const text = timeline.kind === "later"
      ? timeline.notices.map(n => `Correction offered ${new Date(n.issued).toISOString()} until ${new Date(n.deadline).toISOString()}`).join("\n")
      : "First review"
    const source: Source = {
      source: id, rev: 2, kind: "history", scope: "actual",
      submission: record.submission, policyId: "SL-1", text,
    }
    const updated: CaseFacts = {
      ...record, timeline: {
        state: "confirmed", value: timeline, raw: text, origin: "record",
        refs: [{ source: id, rev: 2, start: 0, end: text.length, quote: text, line: 1, page: null }],
      },
    }
    return { source, updated }
  }
  const a = recordedHistory(packet.peer, peer, "h14")
  const b = recordedHistory(packet.focus, focus, "h27")
  return {
    ...packet, peer: a.updated, focus: b.updated,
    sources: [...packet.sources.filter(s => !["h14", "h27"].includes(s.source)), a.source, b.source],
  }
}

test("different deadlines exclude Q1 even when both correction notices expired", () => {
  const packet = withHistories(later([notice("09", "12:00")]), later([notice("09", "13:00")]))
  const { count, findings } = evaluate(packet, "actual")
  expect([count, findings.Q1.status, findings.Q2.status]).toEqual([1, "excluded", "verify"])
  expect(findings.Q1.blockers.map(r => r.source)).toEqual(["h14", "h27"])
})

test("matching complete two-notice histories allow comparison", () => {
  const packet = withHistories(
    later([notice("09", "12:00"), notice("10", "12:00")]),
    later([notice("09", "12:00"), notice("10", "12:00")]),
  )
  const { count, findings } = evaluate(packet, "actual")
  expect([count, findings.Q1.status, findings.Q2.status]).toEqual([2, "different", "verify"])
})

test("changing an earlier notice excludes Q1 even when the final notices match", () => {
  const finalNotice = notice("10", "12:00")
  const packet = withHistories(
    later([notice("09", "12:00"), finalNotice]),
    later([notice("09", "13:00"), finalNotice]),
  )
  const { count, findings } = evaluate(packet, "actual")
  expect([count, findings.Q1.status, findings.Q2.status]).toEqual([1, "excluded", "verify"])
})

test("incomplete, unordered or impossible notice histories leave Q1 unresolved", () => {
  const first = notice("09", "12:00")
  const finalNotice = notice("10", "12:00")
  const complete = later([first, finalNotice])
  for (const unresolved of [
    later([first, finalNotice], false),
    later([finalNotice, first]),
    later([{ ...first, deadline: finalNotice.deadline }, finalNotice]),
    later([first, notice("12", "12:00")]),
    later([{ ...first, deadline: first.issued - 1 }, finalNotice]),
  ]) {
    const { count, findings } = evaluate(withHistories(complete, unresolved), "actual")
    expect([count, findings.Q1.status, findings.Q2.status]).toEqual([1, "context", "verify"])
  }
})
