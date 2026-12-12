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

test("only a current, permitted proposal can send the reviewer's confirmation", async () => {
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
