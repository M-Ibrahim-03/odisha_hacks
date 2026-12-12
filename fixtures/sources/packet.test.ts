import { expect, test } from "vitest"
import { locate } from "../../src/reader"
import type { Fact, Packet, Ref } from "../../src/contracts"
import { packet, variants } from "./index"

test("exports the exact §6 actual sources with an empty saved-reading list", () => {
  expect(packet.packetVersion).toBe("SL-demo-1")
  expect(packet.saved).toEqual([])
  const sources = packet.packet.sources
  expect(Object.fromEntries(sources.map(source => [source.source, source.text]))).toEqual({
    n14: "Income certificate missing.",
    n27: "No proof of family income attached.",
    p1: "At first review, when the window is open, applicants missing income proof may correct the omission.",
    r27: "Receipt 027-v1 | 2026-12-10T10:00:00+05:30\nIncome certificate listed.",
    d14: "014-v1 / Practice grant / 2026 / Desk A / SL-1\nReturned for correction / historical / 2026-12-11T10:00:00+05:30",
    d27: "027-v1 / Practice grant / 2026 / Desk A / SL-1\nPermanent rejection proposed / proposed / 2026-12-11T10:00:00+05:30",
    h14: "First review\nWindow 2026-12-09T09:00:00+05:30 to 2026-12-12T12:00:00+05:30",
    h27: "First review\nWindow 2026-12-09T09:00:00+05:30 to 2026-12-12T12:00:00+05:30",
  })
  for (const source of sources) {
    expect(source).toMatchObject({ rev: 1, scope: "actual" })
    if (source.source === "p1") {
      expect(source).toMatchObject({ submission: null, policyId: "SL-1" })
    } else {
      const caseId = source.source.endsWith("14") ? "014" : "027"
      expect(source.submission).toEqual({ caseId, version: `${caseId}-v1` })
    }
  }
})

test("ships the agreed variants with the original evidence still inspectable", () => {
  const base = packet.packet
  expect(Object.keys(variants)).toEqual(["base", "expired", "omitEntry", "nickname", "unconfirmed", "must", "conflict"])
  expect(variants.base).toEqual(base)
  expect(variants.expired.sources).toEqual([...base.sources, expect.objectContaining({
    source: "h27-alt", rev: 1, scope: "simulated", submission: base.focus.submission,
    text: "Final notice expired\nIssued 2026-12-10T12:00:00+05:30 / deadline 2026-12-11T09:00:00+05:30",
  })])
  expect(variants.expired.focus.timeline).toMatchObject({
    state: "confirmed", origin: "simulation", value: {
      kind: "later", complete: true, notices: [{
        issued: Date.parse("2026-12-10T12:00:00+05:30"),
        deadline: Date.parse("2026-12-11T09:00:00+05:30"), opportunity: "correction",
      }],
    },
  })
  expect(variants.expired.receipt).toEqual(base.receipt)
  expect(variants.omitEntry.sources).toEqual([...base.sources, expect.objectContaining({
    source: "r27-alt", rev: 1, scope: "simulated", submission: base.focus.submission,
    text: "Receipt 027-v1 | 2026-12-10T10:00:00+05:30\nIdentity card listed.",
  })])
  expect(variants.omitEntry.receipt).toMatchObject({
    state: "confirmed", origin: "simulation", value: { entries: [{ doc: "other" }] },
  })
  expect(variants.omitEntry.focus).toEqual(base.focus)
  expect(variants.nickname).toEqual({ ...base, focus: { ...base.focus, nickname: "Blue folder" } })
})

test("ships policy amendments as inspectable sources pending confirmation or disputed", () => {
  const { unconfirmed, must, conflict } = variants
  expect(unconfirmed.rule).toMatchObject({ state: "pending", refs: [{ source: "p1", rev: 1 }] })
  expect(must.peer.policy).toMatchObject({ state: "confirmed", value: "SL-2", refs: [{ source: "d14", rev: 2 }] })
  expect(must.focus.policy).toMatchObject({ state: "confirmed", value: "SL-2", refs: [{ source: "d27", rev: 2 }] })
  expect(must.rule).toMatchObject({ state: "pending", refs: [{
    source: "p1", rev: 2, quote: "At first review, when the window is open, applicants missing income proof must correct the omission.",
  }] })
  expect(conflict.rule).toMatchObject({ state: "disputed", refs: [
    { source: "p1", rev: 2, line: 1 },
    { source: "p1", rev: 2, line: 2, quote: "At first review no omissions may be corrected." },
  ] })
  expect(conflict.focus.policy).toEqual(packet.packet.focus.policy)
})

test("every fact resolves to its exact current source revision", () => {
  for (const example of Object.values(variants)) {
    for (const ref of packetRefs(example)) {
      const source = example.sources.find(s => s.source === ref.source && s.rev === ref.rev)
      expect(source).toBeDefined()
      if (!source) throw new Error("Unresolved source revision")
      expect(locate(source, { quote: ref.quote, start: ref.start })).toEqual(ref)
    }
  }
  const { peer, focus, receipt, rule } = packet.packet
  expect(peer.grounds).toMatchObject({ state: "confirmed", origin: "manual",
    value: [{ doc: "income", reason: "missing" }],
    refs: [{ source: "n14", rev: 1, start: 0, end: 27, line: 1 }] })
  expect(focus.grounds).toMatchObject({ state: "confirmed", origin: "manual",
    value: [{ doc: "income", reason: "missing" }],
    refs: [{ source: "n27", rev: 1, start: 0, end: 35, line: 1,
      quote: "No proof of family income attached." }] })
  expect(rule).toMatchObject({ state: "confirmed", origin: "manual",
    refs: [{ source: "p1", rev: 1, start: 0, end: 99, line: 1 }] })
  expect(packet.packet.sources.find(s => s.source === "p1")?.text.slice(74, 77)).toBe("may")
  expect(receipt).toMatchObject({ state: "confirmed", origin: "record", value: {
    forSubmission: { caseId: "027", version: "027-v1" },
    issued: Date.parse("2026-12-10T10:00:00+05:30"),
    header: { source: "r27", rev: 1, start: 0, end: 42, line: 1 },
    inventory: { source: "r27", rev: 1, start: 43, end: 69, line: 2 },
    entries: [{ doc: "income", at: Date.parse("2026-12-10T10:00:00+05:30"),
      ref: { source: "r27", rev: 1, start: 43, end: 69, line: 2 } }],
  } })
})

function packetRefs(example: Packet): readonly Ref[] {
  const facts: Fact<unknown>[] = [example.receipt, example.rule]
  for (const item of [example.peer, example.focus]) {
    facts.push(item.scheme, item.cycle, item.office, item.policy, item.grounds, item.timeline,
      item.decision.action, item.decision.status, item.decision.at)
  }
  const refs = facts.flatMap(fact => fact.refs)
  if (example.receipt.state !== "confirmed") return refs
  const { header, inventory, entries } = example.receipt.value
  return [...refs, header, inventory, ...entries.map(entry => entry.ref)]
}
