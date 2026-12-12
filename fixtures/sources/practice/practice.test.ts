import { expect, test } from "vitest"
import { practiceFiles } from "./index"

test("bundles each DC-1 practice file as a PDF that can be opened locally", () => {
  expect(Object.keys(practiceFiles)).toEqual(["marks", "pending", "other", "match", "above"])
  for (const file of Object.values(practiceFiles)) {
    expect(file).toMatch(/^data:application\/pdf;base64,/)
    expect(atob(file.slice(file.indexOf(",") + 1)).slice(0, 8)).toMatch(/^%PDF-1\./)
  }
})
