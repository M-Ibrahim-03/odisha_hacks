import { expect, test } from "vitest"
import { packet, variants } from "../../fixtures/sources"
import { createSession } from "../../src/app"
import { evaluate } from "../../src/core"
import type { Packet, Read, Review } from "../../src/contracts"

const rule = packet.packet.rule
const pending: Packet = { ...packet.packet, rule: { state: "pending", refs: rule.refs, why: "Check the practice rule." } }
const disputed: Packet = { ...packet.packet, rule: { state: "disputed", refs: rule.refs, why: "Rule in dispute." } }

test("a pending practice clause leaves both investigative questions independent", () => {
  const result = evaluate(pending, "actual")
  expect(result.count).toBe(2)
  expect(result.findings.Q3.status).toBe("await")
  expect(evaluate(disputed, "actual").findings.Q3.status).toBe("context")
})

test("a challenged policy can be restored only with the complete current clause", () => {
  if (rule.state !== "confirmed") throw Error("Expected the confirmed practice rule")
  const session = createSession(packet, async () => { throw Error("Manual review must stay local") })
  const view = () => session.get() as Review
  session.dispatch({ type: "open" })
  const ref = rule.refs[0]
  const proposal = rule.value
  const target = { source: ref.source, rev: ref.rev }
  session.dispatch({ type: "challenge", target })
  expect(view().findings.Q3.status).toBe("context")
  expect(view().count).toBe(2)
  function correct(quote: string) {
    session.dispatch({ type: "correct", edit: { ...target, rationale: "Checked each practice condition",
      candidate: { task: "clause", proposal, conflict: false,
        qualifiers: [], refs: [{ ...ref, quote, end: ref.start + quote.length }] } } })
  }
  correct(ref.quote.slice(0, 12))
  expect(view().findings.Q3.status).toBe("context")
  correct(ref.quote)
  expect(view().findings.Q3.status).toBe("permitted")
  expect(view().count).toBe(2)
  session.dispose()
})

// B3 provides the coordinated SL-2 amendment to the clause and both decisions.
test.runIf(Object.hasOwn(variants, "must"))("confirming an amended practice clause changes Q3 alone and binds current evidence", async () => {
  const read: Read = async input => ({ ok: true, reading: { ...input, provider: "gemini",
    model: "test", elapsedMs: 12, ambiguous: false, candidate: {
      task: "clause", conflict: false, qualifiers: [],
      proposal: { policyId: "SL-2", reason: "missing", doc: "income", stage: "first",
        window: "open", action: "correct", modality: "must" },
      refs: [{ source: "p1", rev: 2, start: 0, end: 100, line: 1, page: null,
        quote: "At first review, when the window is open, applicants missing income proof must correct the omission." }],
    } } })
  const session = createSession({ ...packet, packet: variants.must }, read, { provider: "gemini" })
  const view = () => session.get() as Review
  session.dispatch({ type: "open" })
  expect(view().count).toBe(2)
  session.dispatch({ type: "request", target: { source: "p1", rev: 2 }, consent: true, mode: "live" })
  await Promise.resolve()
  const job = view().jobs.p1
  expect(job?.state).toBe("proposed")
  expect(view().findings.Q3.status).toBe("await")
  if (job?.state !== "proposed") throw new Error("Expected a clause proposal")
  session.dispatch({ type: "confirm", token: job.reading })
  expect(view().findings.Q3.status).toBe("required")
  expect(view().findings.Q3.support).toContainEqual(job.reading.candidate.refs[0])
  expect(view().count).toBe(2)
  session.dispatch({ type: "challenge", target: { source: "p1", rev: 2 } })
  expect(view().findings.Q3.status).toBe("context")
  expect(view().count).toBe(2)
  session.dispose()
})
test("a display nickname changes no citations and switching alternatives never stacks them", () => {
  const session = createSession(packet, async () => { throw new Error("Manual replay needs no reader") })
  const view = () => session.get() as Review
  session.dispatch({ type: "open" })
  const base = view()
  session.dispatch({ type: "simulate", change: { kind: "expired" } })
  session.dispatch({ type: "simulate", change: { kind: "omitEntry" } })
  expect(view().findings.Q1.status).toBe("different")
  expect(view().findings.Q2.status).toBe("noEntry")
  expect(view().packet.sources.find(s => s.source === "h27-alt")).toBeUndefined()
  session.dispatch({ type: "simulate", change: { kind: "nickname", value: "Blue folder" } })
  expect(view().packet.focus.nickname).toBe("Blue folder")
  expect(view().simulation?.affected).toEqual([])
  expect(view().graph).toStrictEqual(base.graph)
  session.dispatch({ type: "undo" })
  expect(view()).toStrictEqual(base)
})

test("each decision and comparison field in a separate record line stays inspectable", () => {
  const base = structuredClone(packet.packet)
  const record = base.sources.find(s => s.source === "d14")!
  const quote = "Desk A"
  const start = record.text.length + 1
  record.text += "\n" + quote
  base.peer.office = { state: "confirmed", value: "Desk A", raw: quote, origin: "record",
    refs: [{ source: "d14", rev: 1, start, end: start + quote.length, quote, line: 3, page: null }] }
  const result = evaluate(base, "actual")
  expect(result.findings.Q1.status).toBe("different")
  expect(result.graph.nodes.find(node => node.id === "Q1:peer")?.refs).toContainEqual(base.peer.office.refs[0])
})

test("only named practice examples can replace the current session, and reset restores the manual pair", async () => {
  const session = createSession(packet, async () => { throw Error("No provider used") }, {
    examples: { unconfirmed: pending, conflict: disputed },
  })
  const view = () => session.get() as Review
  session.dispatch({ type: "open" })
  const baseline = view()
  session.dispatch({ type: "loadExample", id: "missing" })
  expect(view()).toBe(baseline)
  session.dispatch({ type: "loadExample", id: "unconfirmed" })
  expect(view().session).not.toBe(baseline.session)
  expect(view().findings.Q3.status).toBe("await")
  expect(view().count).toBe(2)
  expect(view().message).toContain("Practice example")
  session.dispatch({ type: "reset" })
  expect(view().findings.Q3.status).toBe("permitted")
  expect(view().mode).toBe("manual")
})
