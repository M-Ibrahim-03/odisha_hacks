// @vitest-environment jsdom
import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { example } from "../../fixtures/shared"
import type { ExperienceProps, Snapshot } from "../contracts"
import { Experience } from "./index"

const host = document.createElement("div")
const dispatch = vi.fn<ExperienceProps["dispatch"]>()
let root: ReturnType<typeof createRoot>

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  document.body.append(host)
  root = createRoot(host)
  dispatch.mockClear()
})

afterEach(async () => {
  await act(() => root.unmount())
  host.remove()
  vi.unstubAllGlobals()
})

async function show(snapshot: Snapshot) {
  await act(() => root.render(<Experience snapshot={snapshot} dispatch={dispatch} />))
}

async function click(label: string) {
  const button = [...host.querySelectorAll("button")].find(b => b.textContent?.includes(label))
  expect(button, label).toBeDefined()
  await act(() => button!.click())
}

test("choosing expired history requests a simulation and waits for C's snapshot", async () => {
  await show(example("base"))
  await click("Test another explanation")
  expect(dispatch).not.toHaveBeenCalled()
  await click("Final notice expired")
  expect(dispatch).toHaveBeenCalledExactlyOnceWith({ type: "simulate", change: { kind: "expired" } })
  expect(host.textContent).not.toContain("Comparison withdrawn")
})

test("expiry withdraws only the comparison and Undo requests the actual pair", async () => {
  const base = example("base")
  await show(base)
  const evidence = [
    "Case 014", "Income certificate missing.", "Returned for correction", "Historical",
    "Case 027", "No proof of family income attached.", "Permanent rejection proposed",
    "Manual review", "Fictional cases", "Attachment listed", "Income certificate listed.",
    "Fictional practice policy", base.findings.Q2.next,
  ]
  for (const text of [...evidence, "Two questions", "Different treatment", base.findings.Q1.next]) {
    expect(host.textContent).toContain(text)
  }
  const expired = example("expired")
  await show(expired)
  for (const text of [...evidence, "Simulation", "First review → Final notice expired",
    "Comparison withdrawn", "One question remains", expired.findings.Q1.why, expired.findings.Q3.why]) {
    expect(host.textContent).toContain(text)
  }
  expect(host.textContent).not.toContain(base.findings.Q1.next)
  await click("Undo")
  expect(dispatch).toHaveBeenCalledExactlyOnceWith({ type: "undo" })
  await show(base)
  expect(host.textContent).toContain("Two questions")
  expect(host.textContent).not.toContain("Final notice expired")
})

test("Inspect receipt selects the original line 2 in either history", async () => {
  for (const id of ["base", "expired"] as const) {
    const frame = example(id)
    await show(frame)
    expect(host.textContent).toContain("Line 2")
    await click("Inspect receipt")
    const selected = {
      type: "select", q: "Q2", node: "Q2:receipt",
      ref: { source: "r27", rev: 1, line: 2, page: null, start: 43, end: 69,
        quote: "Income certificate listed." },
    } as const
    expect(dispatch).toHaveBeenLastCalledWith(selected)
    await show({ ...frame, selected })
    expect(host.textContent).toContain("Receipt 027-v1 | 2026-12-10T10:00:00+05:30")
    expect(host.textContent).toContain("Income certificate listed.")
  }
})

function proposedNote() {
  const base = example("base")
  const { focus } = base.packet
  const ref = focus.grounds.refs[0]
  const token = { ...focus.note, session: base.session, request: "j9" }
  const reading = {
    ...token, task: "note", excerpt: ref.quote, mode: "saved", ambiguous: false,
    model: "test", provider: "ollama", elapsedMs: 100,
    candidate: { task: "note", reason: "missing", doc: "income", multiple: false,
      negatedMissing: false, qualifiers: [], refs: [ref] },
  } as const
  const pending = {
    status: "context", why: "Reading pending", next: "Review the note.", support: [],
  } as const
  const proposal = {
    ...base, mode: "mixed", allowed: ["confirm"], count: 0,
    findings: {
      Q1: { ...base.findings.Q1, ...pending },
      Q2: { ...base.findings.Q2, ...pending },
      Q3: { ...base.findings.Q3, ...pending },
    },
    graph: { nodes: [], edges: [] },
    packet: { ...base.packet, focus: { ...focus, grounds: {
      state: "pending", why: "Awaiting review", refs: [],
    } } },
    jobs: { [token.source]: { state: "proposed", reading } },
  } as const
  return { proposal, token, reading, base }
}

test("only a current, permitted proposal can send the reviewer's confirmation", async () => {
  const { proposal, token, reading, base } = proposedNote()
  await show(proposal)
  expect(host.textContent).toContain("Saved AI reading")
  expect(host.textContent).not.toContain("Same stated reason")
  expect(host.textContent).not.toContain("Attachment listed")
  await click("Confirm reading")
  expect(dispatch).toHaveBeenCalledExactlyOnceWith({ type: "confirm", token })
  await show({ ...proposal, allowed: [] })
  expect(host.querySelector("button")).toBeNull()
  await show({ ...proposal, session: "new-session" })
  expect(host.textContent).not.toContain("Confirm reading")
  await show({ ...proposal, jobs: { [token.source]: {
    state: "proposed", reading: { ...reading, rev: 2 },
  } } })
  expect(host.textContent).not.toContain("Confirm reading")
  await show(base)
  expect(host.textContent).not.toContain("Confirm reading")
})

test("the keyboard action stays focused through the choice, change and Undo", async () => {
  await show(example("base"))
  host.querySelector("button")!.focus()
  await click("Test another explanation")
  expect(document.activeElement?.textContent).toBe("Final notice expired")
  await click("Final notice expired")
  await show(example("expired"))
  expect(document.activeElement?.textContent).toBe("Undo")
  await click("Undo")
  await show(example("base"))
  expect(document.activeElement?.textContent).toBe("Test another explanation")
})

test("Escape closes the history choice without changing the review", async () => {
  await show(example("base"))
  const trigger = host.querySelector("button")!
  trigger.focus()
  await click("Test another explanation")
  await act(() => {
    trigger.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))
  })
  expect(document.activeElement?.textContent).toBe("Test another explanation")
  expect(dispatch).not.toHaveBeenCalled()
})

test("the receipt quote itself selects its reference and the open source can be closed", async () => {
  const base = example("base")
  await show(base)
  const quote = [...host.querySelectorAll("mark")].find(m => m.textContent === "Income certificate listed.")
  await act(() => quote!.click())
  const selection = dispatch.mock.calls[0]?.[0]
  expect(selection?.type).toBe("select")
  if (selection?.type !== "select") return
  await show({ ...base, selected: selection })
  await click("Close receipt")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "select", q: "Q2", node: null, ref: null })
})

function case027() {
  return host.querySelectorAll("article")[1]
}

function input(field: HTMLTextAreaElement, value: string) {
  Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(field, value)
  field.dispatchEvent(new Event("input", { bubbles: true }))
}

test("the first edit targets the current revision and drops stale ink without losing focus", async () => {
  const base = example("base")
  const editable = { ...base, allowed: ["replace"] } as const
  await show(editable)
  expect(case027().querySelector("mark")?.textContent).toBe("No proof of family income attached.")
  const edit = case027().querySelector("button")!
  expect(edit?.textContent).toBe("Edit fictional note")
  await act(() => edit.click())
  const field = case027().querySelector("textarea")!
  expect(document.activeElement).toBe(field)
  const text = "No proof of family income attached. Yet."
  await act(() => input(field, text))
  expect(dispatch).toHaveBeenCalledExactlyOnceWith({
    type: "replace", target: { source: "n27", rev: 1 }, text,
  })
  const { packet } = base
  await show({ ...editable, baseId: "changed", packet: {
    ...packet, focus: { ...packet.focus, note: { source: "n27", rev: 2 } },
    sources: packet.sources.map(s => s.source === "n27" ? { ...s, rev: 2, text } : s),
  } })
  expect(document.activeElement).toBe(field)
  expect(field.value).toBe(text)
  await act(() => { field.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: "Escape" })) })
  expect(document.activeElement).toBe(edit)
  expect(case027().querySelector("mark")).toBeNull()
  expect(case027().textContent).toContain("Reading unresolved")
  expect(host.querySelector("mark")?.textContent).toBe("Income certificate missing.")
})

async function noteClick(label: string) {
  const button = [...case027().querySelectorAll("button")].find(b => b.textContent === label)
  expect(button, label).toBeDefined()
  await act(() => button!.click())
}

test("preview exact fictional text before each request and revoke permission when the destination changes", async () => {
  const base = example("base")
  const text = "  Proof 🗂\n  came late.  "
  const frame = {
    ...base, provider: "gemini", allowed: ["replace", "request"],
    packet: { ...base.packet, sources: base.packet.sources.map(s => s.source === "n27" ? { ...s, text } : s) },
  } as const
  await show(frame)
  await noteClick("Edit fictional note")
  await noteClick("Analyze with AI")
  expect(case027().querySelector("pre")?.textContent).toBe(text)
  expect(case027().textContent).toContain("Google Gemini")
  expect(dispatch).not.toHaveBeenCalled()
  await show({ ...frame, provider: "ollama" })
  expect(host.textContent).not.toContain("Send this excerpt")
  await noteClick("Analyze with AI")
  expect(case027().textContent).toContain("Ollama")
  await noteClick("Cancel")
  expect(dispatch).not.toHaveBeenCalled()
  await show(frame)
  await noteClick("Analyze with AI")
  await noteClick("Send this excerpt")
  expect(dispatch).toHaveBeenCalledExactlyOnceWith({
    type: "request", target: { source: "n27", rev: 1 }, mode: "live", consent: true,
  })
  expect(host.textContent).not.toContain("Send this excerpt")
  await show({ ...frame, provider: null })
  expect(host.textContent).not.toContain("Analyze with AI")
  expect(host.textContent).toContain("Live reading requires the local reader")
})

test("a live proposal marks only its current exact words and exposes ambiguity and challenge", async () => {
  const { proposal, reading } = proposedNote()
  const ref = { ...reading.candidate.refs[0], start: 3, end: 25, quote: "proof of family income" }
  const live = { ...reading, mode: "live", candidate: {
    ...reading.candidate, refs: [ref], qualifiers: ["Verify the document category."],
  } } as const
  const frame = { ...proposal, allowed: ["confirm", "challenge"],
    jobs: { n27: { state: "proposed", reading: live } } } as const
  await show(frame)
  expect(case027().querySelector("mark")?.textContent).toBe("proof of family income")
  expect(case027().querySelector("blockquote")?.textContent).toBe("No proof of family income attached.")
  for (const label of ["Live AI reading", "Missing", "Income proof", "Line 1", "n27", "Rev 1",
    "Verify the document category.", "Confirm reading"]) expect(case027().textContent).toContain(label)
  await noteClick("Challenge")
  expect(dispatch).toHaveBeenCalledExactlyOnceWith({ type: "challenge", target: { source: "n27", rev: 1 } })
  await show({ ...frame, jobs: { n27: { state: "challenged", reading: live } } })
  expect(case027().textContent).toContain("Reading unresolved")
  expect(case027().querySelector("mark")).toBeNull()
  for (const change of [{ ambiguous: true }, { candidate: { ...live.candidate, multiple: true } },
    { candidate: { ...live.candidate, refs: [{ ...ref, start: 2 }] } }] as const) {
    await show({ ...frame, jobs: { n27: { state: "proposed", reading: { ...live, ...change } } } })
    expect(host.textContent).not.toContain("Confirm reading")
    expect(case027().textContent).toContain("Reading unresolved")
  }
  expect(case027().querySelector("mark")).toBeNull()
})

test("processing, offline and retry keep the note local until the next explicit send", async () => {
  const { token, proposal } = proposedNote()
  const frame = { ...proposal, provider: "gemini", allowed: ["request", "reset", "replace", "correct"],
    jobs: { n27: { state: "running", token } } } as const
  await show(frame)
  expect(case027().textContent).toContain("Reading the note")
  expect(case027().textContent).not.toContain("Analyze with AI")
  expect(case027().querySelector("mark")).toBeNull()
  const failed = { ...frame, jobs: { n27: { state: "failed", error: "offline" } } } as const
  await show(failed)
  expect(case027().textContent).toContain("Reader unavailable")
  expect(case027().textContent).toContain("offline")
  await noteClick("Retry")
  expect(dispatch).not.toHaveBeenCalled()
  await noteClick("Send this excerpt")
  expect(dispatch).toHaveBeenCalledExactlyOnceWith({ type: "request", target: { source: "n27", rev: 1 },
    consent: true, mode: "live" })
  await show({ ...failed, provider: null })
  expect(case027().textContent).not.toContain("Retry")
  await click("Reset replay")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "reset" })
})

test("manual correction cites the chosen repeated occurrence, with CRLF offsets and a rationale", async () => {
  const { proposal } = proposedNote()
  const text = "📄 late\r\nlate"
  const frame = { ...proposal, jobs: {}, allowed: ["correct"], packet: { ...proposal.packet,
    sources: proposal.packet.sources.map(s => s.source === "n27" ? { ...s, text } : s) } } as const
  await show(frame)
  await noteClick("Correct with source")
  const [source, why] = case027().querySelectorAll("textarea")
  expect(source.readOnly).toBe(true)
  expect(document.activeElement).toBe(source)
  await noteClick("Apply correction")
  expect(dispatch).not.toHaveBeenCalled()
  await act(() => {
    source.setSelectionRange(8, 12)
    source.dispatchEvent(new KeyboardEvent("keyup", { key: "Shift", bubbles: true }))
    const [reason, doc] = case027().querySelectorAll("select")
    reason.value = "other"
    reason.dispatchEvent(new Event("change", { bubbles: true }))
    doc.value = "income"
    doc.dispatchEvent(new Event("change", { bubbles: true }))
    input(why, "The second entry describes the income proof.")
  })
  expect(case027().querySelector("mark")?.textContent).toBe("late")
  expect(case027().textContent).toContain("Line 2")
  await noteClick("Apply correction")
  const edit = { source: "n27", rev: 1, rationale: "The second entry describes the income proof.",
    candidate: { task: "note", reason: "other", doc: "income", multiple: false, negatedMissing: false,
      qualifiers: [], refs: [{ source: "n27", rev: 1, start: 9, end: 13, line: 2, page: null, quote: "late" }] } } as const
  expect(dispatch).toHaveBeenCalledExactlyOnceWith({ type: "correct", edit })
  await show({ ...frame, jobs: { n27: { state: "manual", edit } } })
  expect(case027().textContent).toContain("Manual correction")
  expect(case027().textContent).toContain(edit.rationale)
  expect(case027().querySelector("mark")?.textContent).toBe("late")
})

test("View evidence selects the matched graph reference and opens its original line", async () => {
  const base = example("base")
  await show(base)
  await noteClick("View evidence")
  const selection = { type: "select", q: "Q1", node: "Q1:focus", ref: {
    source: "n27", rev: 1, start: 0, end: 35, line: 1, page: null, quote: "No proof of family income attached.",
  } } as const
  expect(dispatch).toHaveBeenCalledExactlyOnceWith(selection)
  await show({ ...base, selected: selection })
  expect(case027().textContent).toContain("n27 · Rev 1 · Line 1")
  expect(case027().textContent).toContain("Live reading requires the local reader")
  await noteClick("Close evidence")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "select", q: "Q1", node: null, ref: null })
})

test("a manual fix from the editor returns to the source and a new revision cancels consent", async () => {
  const { proposal } = proposedNote()
  const frame = { ...proposal, provider: "gemini", jobs: {}, allowed: ["replace", "correct", "request"] } as const
  await show(frame)
  await noteClick("Edit fictional note")
  await noteClick("Analyze with AI")
  const { packet } = frame
  const next = { ...frame, packet: { ...packet,
    focus: { ...packet.focus, note: { source: "n27", rev: 2 } },
    sources: packet.sources.map(s => s.source === "n27" ? { ...s, rev: 2 } : s),
  } }
  await show(next)
  expect(case027().textContent).not.toContain("Send this excerpt")
  await noteClick("Correct with source")
  await noteClick("Use whole note")
  await act(() => {
    const [reason, doc] = case027().querySelectorAll("select")
    reason.value = "missing"
    reason.dispatchEvent(new Event("change", { bubbles: true }))
    doc.value = "income"
    doc.dispatchEvent(new Event("change", { bubbles: true }))
    input([...case027().querySelectorAll("textarea")].at(-1)!, "This is the requested proof.")
  })
  await noteClick("Apply correction")
  const event = dispatch.mock.calls.at(-1)?.[0]
  expect(event?.type).toBe("correct")
  if (event?.type !== "correct") return
  await show({ ...next, jobs: { n27: { state: "manual", edit: event.edit } } })
  expect(case027().querySelector("mark")?.textContent).toBe("No proof of family income attached.")
  expect(case027().querySelector("textarea")).toBeNull()
})

test("unresolved readings keep the review visibly pending and return focus on challenge", async () => {
  const { proposal, reading } = proposedNote()
  const frame = { ...proposal, allowed: ["confirm", "replace", "challenge", "correct"] } as const
  await show(frame)
  expect(host.querySelector("aside h2")?.textContent).toBe("Awaiting review")
  const challenge = [...case027().querySelectorAll("button")].find(b => b.textContent === "Challenge")!
  challenge.focus()
  await noteClick("Challenge")
  await show({ ...frame, jobs: { n27: { state: "challenged", reading } } })
  expect(document.activeElement?.textContent).toBe("Edit fictional note")
  expect(case027().textContent).not.toContain("Confirm reading")
  expect(case027().textContent).toContain("Correct with source")
})

test("the evidence map and question list select current sources through the same snapshot", async () => {
  const base = example("base")
  await show(base)
  await click("Evidence map")
  await click("Case 027")
  const selected = { type: "select", q: "Q1", node: "Q1:focus", ref: {
    source: "h27", rev: 1, start: 0, end: 12, quote: "First review", page: null, line: 1,
  } } as const
  expect(dispatch).toHaveBeenLastCalledWith(selected)
  await show({ ...base, selected })
  expect(host.textContent).toContain("h27 · Rev 1 · Line 1")
  await click("Attachment listed")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "select", q: "Q2", node: null, ref: null })
  await show({ ...base, selected: { type: "select", q: "Q2", node: null, ref: null } })
  expect(host.textContent).not.toContain("h27 · Rev")
  await click("r27 · Line 2")
  expect(dispatch).toHaveBeenLastCalledWith(expect.objectContaining({
    node: "Q2:receipt", ref: expect.objectContaining({ quote: "Income certificate listed." }),
  }))
})

test("simulation choices replace each other, keep the prior reason in the delta and return to actual", async () => {
  await show(example("base"))
  await click("Test another explanation")
  await click("Receipt without the entry")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "simulate", change: { kind: "omitEntry" } })
  await show(example("omitEntry"))
  expect(host.textContent).toContain("No supporting entry")
  await click("What changed")
  expect(host.textContent).toContain(example("base").findings.Q2.why)
  await click("Change again")
  await click("Display name only")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "simulate", change: { kind: "nickname", value: "Blue folder" } })
  await show(example("nickname"))
  expect(host.textContent).toContain("Questions unchanged")
  await click("Back to actual case")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "actual" })
})

test("inspect the full fictional clause and confirm only its current conflict-free proposal", async () => {
  const base = example("base")
  const fact = base.packet.rule
  if (fact.state !== "confirmed") throw Error("Expected a reviewed rule")
  const ref = fact.refs[0]
  const token = { source: ref.source, rev: ref.rev, request: "policy", session: base.session }
  const reading = { ...token, task: "clause", mode: "saved", model: "example", provider: "ollama",
    elapsedMs: 5, excerpt: ref.quote, ambiguous: false, candidate: { task: "clause",
      proposal: fact.value, refs: [ref], conflict: false, qualifiers: [] } } as const
  const proposal = { ...base, allowed: ["confirm", "challenge", "select"],
    packet: { ...base.packet, rule: { state: "pending", refs: [ref], why: "Awaiting confirmation" } },
    findings: { ...base.findings, Q3: { ...base.findings.Q3, status: "await", why: "Awaiting confirmation" } },
    jobs: { p1: { state: "proposed", reading } } } as const
  await show(proposal)
  await click("Inspect policy")
  expect(host.querySelector("footer mark")?.textContent).toBe(ref.quote)
  expect(host.querySelector("footer")?.textContent).toContain("may")
  expect(host.textContent).not.toContain("Correction permitted")
  await click("Confirm clause")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "confirm", token })
  await show({ ...proposal, jobs: { p1: { state: "proposed", reading: { ...reading,
    candidate: { ...reading.candidate, conflict: true } } } } })
  expect(host.textContent).not.toContain("Confirm clause")
  expect(host.textContent).toContain("Policy needs review")
  await show(base)
  expect(host.textContent).toContain("Correction permitted")
})

test("landing keeps both outcomes visible and hands focus to the opened review", async () => {
  const base = example("base")
  await show({ ...base, view: "landing", allowed: ["open"] })
  for (const words of ["Two students.", "Same stated reason.", "Two outcomes.", "Fictional cases",
    "014", "027", "Returned for correction", "Permanent rejection proposed"]) {
    expect(host.textContent).toContain(words)
  }
  expect(host.querySelector("a")?.textContent).toContain("Read the audit")
  await click("Investigate case 027")
  expect(dispatch).toHaveBeenCalledExactlyOnceWith({ type: "open" })
  await show(base)
  expect(document.activeElement).toBe(host.querySelector("h1"))
})

test("drafting requires actual evidence, limits content to 027 and restores focus after returning", async () => {
  const base = example("base")
  const active = { ...base, allowed: [...base.allowed, "draft"] } as const
  await show({ ...example("expired"), allowed: ["draft", "actual"] })
  expect(host.textContent).not.toContain("Draft verification request")
  await show(active)
  await click("Draft verification request")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "draft" })
  const receipt = base.packet.receipt
  if (receipt.state !== "confirmed") throw Error("Receipt required")
  const student = { ...base, view: "student", scope: "actual", message: null,
    allowed: ["copy", "editDraft", "closeDraft"],
    sources: base.packet.sources.filter(s => s.submission?.caseId === "027"),
    draft: { id: "d1", caseId: "027", baseId: base.baseId, canCopy: true,
      text: "Please check whether my attachment was available.", refs: [receipt.value.inventory] } } as const
  await show(student)
  expect(host.innerHTML).not.toContain("014")
  expect(host.textContent).toContain("Income certificate listed.")
  expect(document.activeElement).toBe(host.querySelector("h1"))
  await click("Copy request")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "copy", draftId: "d1" })
  await act(() => input(host.querySelector("textarea")!, "Unverified"))
  expect(dispatch).toHaveBeenLastCalledWith({ type: "editDraft", draftId: "d1", text: "Unverified" })
  await show({ ...student, draft: { ...student.draft, canCopy: false, text: "Unverified" } })
  expect(host.textContent).toContain("Use only your current receipt")
  dispatch.mockClear()
  await click("Copy request")
  expect(dispatch).not.toHaveBeenCalled()
  await click("Restore request")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "editDraft", draftId: "d1", text: student.draft.text })
  await click("Return to review")
  expect(dispatch).toHaveBeenLastCalledWith({ type: "closeDraft" })
  await show(active)
  expect(document.activeElement?.textContent).toBe("Draft verification request")
})
