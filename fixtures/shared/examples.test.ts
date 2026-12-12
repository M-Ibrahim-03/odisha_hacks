import { expect, test } from "vitest"
import { example, expectations } from "./index"

test("the shared test cases distinguish absent, inspected and mismatched receipts", () => {
  expect(expectations.noReceipt.Q2).toBe("context")
  expect(expectations.empty.Q2).toBe("noEntry")
  expect(expectations.revision.Q2).toBe("mismatch")
})

test("the manual pair opens two questions citing the full 027 note", () => {
  const { packet, findings, mode, count } = example("base")
  const note = packet.sources.find(s => s.source === "n27" && s.rev === 1)
  expect(note?.text).toBe("No proof of family income attached.")
  expect([mode, count, findings.Q1.status, findings.Q2.status, findings.Q3.status])
    .toEqual(["manual", 2, "different", "verify", "permitted"])
  for (const finding of [findings.Q1, findings.Q2]) {
    expect(finding.support).toContainEqual({
      source: "n27", rev: 1, start: 0, end: 35, line: 1, page: null,
      quote: "No proof of family income attached.",
    })
  }
})

test("the two evidence paths keep stable IDs and resolve only their current lines", () => {
  for (const id of ["base", "expired", "omitEntry", "nickname"] as const) {
    const { graph, packet, findings } = example(id)
    expect(graph.edges.map(edge => [edge.q, edge.state])).toEqual([
      ["Q1", id === "expired" ? "muted" : "active"],
      ["Q2", id === "omitEntry" ? "muted" : "active"],
    ])
    expect(graph.edges.map(edge => edge.id)).toEqual(example("base").graph.edges.map(e => e.id))
    for (const { q, from, to } of graph.edges) {
      const ends = graph.nodes.filter(node => node.q === q && [from, to].includes(node.id))
      expect(ends).toHaveLength(2)
      const refs = ends.flatMap(node => node.refs)
      const finding = findings[q]
      expect(refs).toEqual(expect.arrayContaining([...finding.support, ...finding.blockers]))
      expect(refs).toHaveLength(finding.support.length + finding.blockers.length)
    }
    for (const { support, blockers } of Object.values(findings)) {
      for (const ref of [...support, ...blockers]) {
        const source = packet.sources.find(s => s.source === ref.source && s.rev === ref.rev)
        expect(source?.text.slice(ref.start, ref.end)).toBe(ref.quote)
        expect(source?.text.split("\n")[ref.line - 1]).toBe(ref.quote)
      }
    }
    const receipt = id === "omitEntry" ? "r27-alt" : "r27"
    expect(graph.nodes.find(node => node.q === "Q2" && node.refs.some(r => r.source === receipt))
      ?.refs).toContainEqual(expect.objectContaining({ source: receipt, line: 2, start: 43 }))
  }
})

test("expiry withdraws the comparison and clause while preserving receipt evidence", () => {
  const base = example("base")
  const { findings, simulation, count, packet, allowed } = example("expired")
  expect([count, findings.Q1.status, findings.Q2.status, findings.Q3.status])
    .toEqual([1, "excluded", "verify", "inapplicable"])
  expect(findings.Q2.support).toEqual(base.findings.Q2.support)
  expect(simulation?.previous).toEqual([base.findings.Q1, base.findings.Q3])
  expect(packet.focus.timeline).toMatchObject({
    origin: "simulation", value: { kind: "later", notices: [
      { deadline: Date.parse("2026-12-11T09:00:00+05:30") },
    ] },
  })
  expect(findings.Q1.blockers).toContainEqual(expect.objectContaining({
    source: "h27-alt", quote: "Final notice expired",
  }))
  expect(allowed).toContain("undo")
  expect(allowed).not.toContain("draft")
})

test("an inspected identity-only receipt removes support for Q2 alone", () => {
  const { count, findings, packet, simulation } = example("omitEntry")
  expect([count, findings.Q1.status, findings.Q2.status, findings.Q3.status])
    .toEqual([1, "different", "noEntry", "permitted"])
  expect(simulation?.affected).toEqual(["Q2"])
  expect(packet.receipt).toMatchObject({
    origin: "simulation", value: { entries: [{ doc: "other", ref: {
      source: "r27-alt", line: 2, quote: "Identity card listed.",
    } }] },
  })
  expect(findings.Q2.support.some(ref => ref.source === "r27")).toBe(false)
  expect(findings.Q2.blockers).toContainEqual(expect.objectContaining({ source: "r27-alt", line: 2 }))
})

test("a display nickname changes no evidence or question", () => {
  const base = example("base")
  const preview = example("nickname")
  expect(preview.packet.focus.nickname).toBe("Blue folder")
  expect(preview.packet.sources).toEqual(base.packet.sources)
  expect(preview.simulation?.affected).toEqual([])
  expect(preview.count).toBe(2)
  for (const q of ["Q1", "Q2", "Q3"] as const) {
    expect(preview.findings[q]).toEqual({ ...base.findings[q], scope: "simulated" })
  }
})
