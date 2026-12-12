import { expect, test } from "vitest"
import { packet } from "../../fixtures/sources"
import { createSession } from "../../src/app"
import type { Read, RequestRead, Result, Review, Session } from "../../src/contracts"

function review(session: Session): Review {
  const view = session.get()
  if (view.view !== "review") throw new Error("Expected a reviewer session")
  return view
}

function setup() {
  const calls: { input: RequestRead; signal: AbortSignal; finish: (result: Result) => void }[] = []
  const read: Read = (input, signal) => new Promise(finish => calls.push({ input, signal, finish }))
  const session = createSession(packet, read, { provider: "ollama" })
  session.dispatch({ type: "open" })
  const view = () => review(session)
  const target = () => view().packet.focus.note
  const edit = (text: string) => session.dispatch({ type: "replace", target: target(), text })
  const request = (consent = true) => session.dispatch({ type: "request", target: target(), mode: "live", consent })
  return { session, calls, view, edit, request, target }
}

function success(input: RequestRead): Result & { ok: true } {
  const { session, source, rev, request, excerpt } = input
  return { ok: true, reading: {
    session, source, rev, request, excerpt, mode: "live", task: "note", provider: "ollama",
    elapsedMs: 12, model: "test", ambiguous: false,
    candidate: { task: "note", reason: "missing", doc: "income", multiple: false,
      negatedMissing: false, qualifiers: [], refs: [
        { source, rev, quote: excerpt, start: 0, end: excerpt.length, line: 1, page: null },
      ] },
  } }
}

test("editing 027 revokes its citations immediately and a late success cannot restore them", async () => {
  const { session, calls, view, edit, request, target } = setup()
  const ref = view().packet.focus.grounds.refs[0]
  session.dispatch({ type: "select", q: "Q1", node: "Q1:focus", ref })
  request()
  expect(calls).toHaveLength(1)
  const old = calls[0]
  edit("Received but unreadable")
  expect(old.signal.aborted).toBe(true)
  expect(target()).toEqual({ source: "n27", rev: old.input.rev + 1 })
  const edited = view()
  expect(edited).toMatchObject({ count: 0, selected: null, mode: "unresolved",
    findings: { Q1: { status: "context" }, Q2: { status: "context" }, Q3: { status: "context" } },
  })
  expect(edited.graph.nodes.flatMap(node => node.refs)).not.toContainEqual(ref)
  expect(edited.jobs.n27).toBeUndefined()
  old.finish(success(old.input))
  await Promise.resolve()
  expect(view()).toBe(edited)
  session.dispose()
})


test("retry supersedes an identical request, and only the latest confirmed proposal restores findings", async () => {
  const { session, view, request, calls, edit } = setup()
  edit("Income certificate missing.")
  request()
  request()
  const [first, second] = calls
  expect(first.signal.aborted).toBe(true)
  expect(second.input.rev).toBe(3)
  expect(second.input.request).not.toBe(first.input.request)
  second.finish(success(second.input))
  await Promise.resolve()
  const proposed = view()
  expect(proposed.jobs.n27?.state).toBe("proposed")
  expect(proposed.count).toBe(0)
  first.finish(success(first.input))
  await Promise.resolve()
  session.dispatch({ type: "confirm", token: first.input })
  expect(view()).toBe(proposed)
  session.dispatch({ type: "confirm", token: second.input })
  expect(view()).toMatchObject({ count: 2, mode: "mixed", jobs: { n27: { state: "confirmed" } },
    packet: { focus: { grounds: { origin: "live", raw: "Income certificate missing." } } },
    findings: { Q3: { status: "permitted" } } })
  expect(view().findings.Q2.support).toContainEqual({ source: "n27", rev: 3, line: 1,
    start: 0, end: 27, quote: "Income certificate missing.", page: null })
})

test("a failed read stays unresolved until an explicit, cited manual correction, which can be challenged", async () => {
  const { session, view, request, calls, edit, target } = setup()
  edit("Received but unreadable")
  request()
  const { input, finish } = calls[0]
  finish({ ...input, ok: false, error: "offline", elapsedMs: 4 })
  await Promise.resolve()
  expect(view().jobs.n27).toEqual({ state: "failed", error: "offline" })
  const candidate = { task: "note", reason: "unreadable", doc: "income", multiple: false,
    negatedMissing: false, qualifiers: [], refs: [{ ...target(), line: 1, page: null, start: 0, end: 23,
      quote: "Received but unreadable" }] } as const
  const correction = { ...target(), rationale: "Verified income document with the reviewer", candidate }
  session.dispatch({ type: "correct", edit: { ...correction, rationale: " " } })
  session.dispatch({ type: "correct", edit: { ...correction, candidate: { ...candidate,
    refs: [{ ...candidate.refs[0], quote: "Missing" }] } } })
  expect(view().findings.Q2.status).toBe("context")
  session.dispatch({ type: "correct", edit: correction })
  expect(view()).toMatchObject({ mode: "manual", jobs: { n27: { state: "manual", edit: correction } },
    findings: { Q1: { status: "excluded" }, Q2: { status: "noClaim" }, Q3: { status: "inapplicable" } } })
  session.dispatch({ type: "challenge", target: target() })
  expect(view().packet.focus.grounds.state).toBe("disputed")
  expect(view().jobs.n27).toBeUndefined()
  expect(view().findings.Q2.status).toBe("context")
})

test("reset rotates session and disposal aborts an outstanding request even if transport settles late", async () => {
  const { session, view, calls, request, edit } = setup()
  edit("Income certificate missing.")
  request()
  const [old] = calls
  session.dispatch({ type: "reset" })
  expect(view().session).not.toBe(old.input.session)
  expect(old.signal.aborted).toBe(true)
  expect(view()).toMatchObject({ count: 2, mode: "manual", jobs: {}, packet: packet.packet })
  request()
  const pending = view()
  old.finish({ ...old.input, ok: false, elapsedMs: 0, error: "timeout" })
  await Promise.resolve()
  expect(view()).toBe(pending)
  session.dispose()
  expect(calls[1].signal.aborted).toBe(true)
  calls[1].finish(success(calls[1].input))
  await Promise.resolve()
  expect(view().jobs.n27).toBeUndefined()
})

test("only consented live requests send an excerpt, never fallback to an invented saved response", () => {
  const { session, view, calls, target, edit, request } = setup()
  request(false)
  session.dispatch({ type: "request", mode: "saved", consent: true, target: target() })
  edit(" ".repeat(3))
  request()
  edit("a".repeat(801))
  request()
  expect(calls).toHaveLength(0)
  expect(view().mode).toBe("unresolved")
  session.dispose()
})

test("a stale quote or changed provider never reaches the editor as a valid proposal", async () => {
  const { calls, request, view } = setup()
  request()
  const response = success(calls[0].input)
  response.reading.candidate.refs[0].rev = 99
  calls[0].finish(response)
  await Promise.resolve()
  expect(view().jobs.n27).toEqual({ state: "failed", error: "malformed" })
  request()
  const wrong = success(calls[1].input)
  wrong.reading.provider = "gemini"
  calls[1].finish(wrong)
  await Promise.resolve()
  expect(view().jobs.n27?.state).toBe("failed")
  expect(view().count).toBe(0)
})

test("an unresponsive reader is cancelled at eight seconds and cannot replace recovery", async () => {
  const { vi } = await import("vitest")
  vi.useFakeTimers()
  try {
    const { calls, view, request } = setup()
    request()
    await vi.advanceTimersByTimeAsync(8000)
    expect(view().jobs.n27).toEqual({ state: "failed", error: "timeout" })
    expect(calls[0].signal.aborted).toBe(true)
    calls[0].finish(success(calls[0].input))
    await Promise.resolve()
    expect(view().count).toBe(0)
    expect(view().allowed).toContain("correct")
    expect(view().allowed).toContain("request")
  } finally {
    vi.useRealTimers()
  }
})

test("ambiguous suggestions stay visible for review but never enable confirmation", async () => {
  const { calls, view, request, session } = setup()
  request()
  const response = success(calls[0].input)
  response.reading.ambiguous = true
  calls[0].finish(response)
  await Promise.resolve()
  expect(view().jobs.n27?.state).toBe("proposed")
  expect(view().allowed).not.toContain("confirm")
  session.dispatch({ type: "confirm", token: calls[0].input })
  expect(view().count).toBe(0)
})

test("editing during a preview exits it and does not reactivate simulated evidence on Undo", () => {
  const { session, edit, view } = setup()
  session.dispatch({ type: "simulate", change: { kind: "expired" } })
  const id = view().baseId
  edit("No proof of family income attached.")
  expect(view().scope).toBe("actual")
  expect(view().baseId).not.toBe(id)
  expect(view().packet.sources.some(s => s.scope === "simulated")).toBe(false)
  session.dispatch({ type: "undo" })
  expect(view().count).toBe(0)
  expect(view().allowed).not.toContain("simulate")
})

test("a challenge with a pending reader cancels it and an unresolved baseline never sends a request without a provider", () => {
  const { session, request, target, calls, view } = setup()
  request()
  session.dispatch({ type: "challenge", target: target() })
  expect(calls[0].signal.aborted).toBe(true)
  expect(view().findings.Q1.status).toBe("context")
  const offline = createSession(packet, async () => { throw Error("No provider configured") })
  offline.dispatch({ type: "open" })
  const focus = review(offline).packet.focus.note
  offline.dispatch({ type: "replace", target: focus, text: "Scan unreadable" })
  expect(review(offline).allowed).not.toContain("request")
  expect(review(offline).allowed).toContain("correct")
  expect(review(offline).count).toBe(0)
  offline.dispatch({ type: "reset" })
  expect(review(offline).count).toBe(2)
})

test("editing the peer leaves an independently selected 027 receipt inspectable", () => {
  const { session, view } = setup()
  const receipt = view().findings.Q2.support.find(ref => ref.source === "r27" && ref.line === 2)!
  const selection = { type: "select", q: "Q2", node: "Q2:receipt", ref: receipt } as const
  session.dispatch(selection)
  const target = view().packet.peer.note
  session.dispatch({ type: "replace", target, text: "Received but unreadable" })
  expect(view().findings.Q1.status).toBe("context")
  expect(view().findings.Q2.status).toBe("verify")
  expect(view().selected).toEqual(selection)
  session.dispose()
})
