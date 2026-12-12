// @vitest-environment jsdom
import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { packet } from "../../fixtures/sources"
import { locate } from "../reader"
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
