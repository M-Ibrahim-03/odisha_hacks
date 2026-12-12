// @vitest-environment jsdom
import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { packet } from "../../fixtures/sources"
import { locate } from "../reader"
import * as ui from "../ui"
import { Shell } from "./Shell"

const host = document.createElement("div")
let root: ReturnType<typeof createRoot>

beforeEach(async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  root = createRoot(host)
  await act(() => root.render(<Shell />))
})

afterEach(async () => {
  await act(() => root.unmount())
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

async function click(label: string) {
  const control = [...host.querySelectorAll("button")].find(button => button.textContent?.includes(label))
  expect(control, label).toBeDefined()
  await act(() => control!.click())
}

test("the joined manual replay uses A1 controls and keeps B1's receipt through expiry and Undo", async () => {
  expect(packet.saved).toEqual([])
  const source = packet.packet.sources.find(s => s.source === "r27")
  if (!source) throw new Error("Missing B1 receipt source")
  const quote = "Income certificate listed."
  expect(locate(source, { quote, start: null })).toEqual({
    source: "r27", rev: 1, start: 43, end: 69, page: null, line: 2, quote,
  })
  expect(host.textContent).toContain("Manual review")
  expect(host.textContent).toContain("Income certificate missing.")
  expect(host.textContent).toContain("No proof of family income attached.")
  expect(host.textContent).toContain("Two questions")
  await click("Inspect receipt")
  const receipt = host.querySelector("button.receipt")
  expect(receipt?.getAttribute("aria-expanded")).toBe("true")
  const selectedReceipt = receipt?.textContent
  expect(selectedReceipt).toContain("Line 2")
  expect(selectedReceipt).toContain(quote)

  await click("Test another explanation")
  await click("Final notice expired")
  expect(host.textContent).toContain("One question remains")
  expect(host.textContent).toContain("Comparison withdrawn")
  expect(host.textContent).toContain("Attachment listed")
  expect(host.querySelector("button.receipt")?.textContent).toBe(selectedReceipt)

  await click("Undo")
  expect(host.textContent).toContain("Two questions")
  expect(host.textContent).toContain("Different treatment")
  expect(host.textContent).not.toContain("Final notice expired")
  expect(host.querySelector("button.receipt")?.textContent).toBe(selectedReceipt)
})

// PR #6 adds the editor and Inspector together. Run this on the joined checkout.
test.runIf("Inspector" in ui)("A2 previews an edited note and waits for confirmation before restoring the findings", async () => {
  const phrase = "The packet came without proof of household earnings."
  vi.stubEnv("READER_PROVIDER", "gemini")
  const transport = vi.fn(async (_url: string, _options: RequestInit) => Response.json({
    model: "test", provider: "gemini", ambiguous: false, qualifiers: [],
    claims: [{ quote: phrase, start: 0 }],
    parsed: { task: "note", doc: "income", reason: "missing", multiple: false, negatedMissing: false },
  }))
  vi.stubGlobal("fetch", transport)
  await act(() => root.unmount())
  root = createRoot(host)
  await act(() => root.render(<Shell />))
  const note = [...host.querySelectorAll("article")].find(el => el.querySelector("h2")?.textContent === "Case 027")!
  async function clickNote(label: string) {
    const button = [...note.querySelectorAll("button")].find(el => el.textContent?.includes(label))
    expect(button, label).toBeDefined()
    await act(() => button!.click())
  }
  await clickNote("Edit fictional note")
  const field = note.querySelector("textarea")!
  const setValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!
  await act(() => {
    setValue.call(field, phrase)
    field.dispatchEvent(new Event("input", { bubbles: true }))
  })
  expect(host.textContent).not.toContain("Two questions")
  await clickNote("Analyze with AI")
  expect(note.querySelector(".consent pre")?.textContent).toBe(phrase)
  expect(note.textContent).toContain("Google Gemini · Hosted")
  expect(transport).not.toHaveBeenCalled()
  await clickNote("Send this excerpt")
  expect(transport.mock.calls[0][0]).toBe("/api/reader")
  expect(JSON.parse(String(transport.mock.calls[0][1].body))).toEqual({
    task: "note", excerpt: phrase, destination: "gemini",
  })
  expect(note.textContent).toContain("AI proposal")
  expect(host.textContent).not.toContain("Two questions")
  await clickNote("Confirm reading")
  expect(note.textContent).toContain("Confirmed by reviewer")
  expect(host.textContent).toContain("Two questions")
  await click("Reset replay")
  expect(host.textContent).toContain("No proof of family income attached.")
  expect(host.textContent).not.toContain(phrase)
})
