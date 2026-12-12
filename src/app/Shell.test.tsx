// @vitest-environment jsdom
import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { Shell } from "./Shell"

const container = document.createElement("div")
let root: ReturnType<typeof createRoot>

beforeEach(async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  root = createRoot(container)
  await act(() => root.render(<Shell />))
})

afterEach(async () => {
  await act(() => root.unmount())
  vi.unstubAllGlobals()
})

test("the development shell shows two manual questions and the original evidence", () => {
  const text = container.textContent
  expect(text).toContain("Manual review · Fictional cases")
  expect(text).toContain("Case 014 · Returned for correction")
  expect(text).toContain("Income certificate missing.")
  expect(text).toContain("Case 027 · Permanent rejection proposed")
  expect(text).toContain("No proof of family income attached.")
  expect(text).toContain("Income certificate listed.")
  expect(text).toContain("2 questions")
  expect(text).toContain("Different treatment")
  expect(text).toContain("Attachment listed")
  expect(text).toContain("Fictional practice policy")
})

test("developers can inspect each prepared example without mixing its evidence", async () => {
  async function choose(label: string) {
    const button = [...container.querySelectorAll("button")].find(b => b.textContent === label)
    expect(button, label).toBeDefined()
    await act(() => button!.click())
    return container.textContent
  }
  expect(await choose("Expired history")).toContain("Comparison withdrawn")
  expect(container.textContent).toContain("1 question")
  expect(container.textContent).toContain("Income certificate listed.")
  expect(await choose("Omitted entry")).toContain("Identity card listed.")
  expect(container.textContent).not.toContain("Comparison withdrawn")
  expect(await choose("Nickname")).toContain("Blue folder")
  expect(container.textContent).toContain("2 questions")
  expect(await choose("Baseline")).not.toContain("Simulation")
})
