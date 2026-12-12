import { expect, test } from "vitest"
import type { Source } from "../contracts"
import { locate } from "./index"

const n27: Source = {
  source: "n27",
  rev: 2,
  kind: "note",
  submission: { caseId: "027", version: "027-v1" },
  policyId: "SL-1",
  scope: "actual",
  text: "No proof of family income attached.",
}

test("rejects a fabricated n27 quote at a plausible offset", () => {
  expect(locate(n27, { quote: "Missing proof of family income.", start: 0 })).toBe("notFound")
})

test("locates the full n27 quote on the supplied revision", () => {
  expect(locate(n27, { quote: "No proof of family income attached.", start: null })).toEqual({
    source: "n27", rev: 2, quote: "No proof of family income attached.",
    start: 0, end: 35, line: 1, page: null,
  })
  expect(locate({ ...n27, rev: 3, text: "Income certificate missing." }, {
    quote: "No proof of family income attached.", start: 0,
  })).toBe("notFound")
})

test("preserves UTF-16 coordinates and counts a CRLF once", () => {
  const source = { ...n27, text: "📄\r\n📎 Income certificate missing." }
  expect(locate(source, { quote: "Income certificate missing.", start: 7 })).toMatchObject({
    start: 7, end: 34, line: 2,
  })
  expect(locate(source, { quote: "\uD83D", start: 0 })).toBe("notFound")
  expect(locate(source, { quote: "\uDCC4", start: 1 })).toBe("notFound")
})

test("requires an exact position to disambiguate repeated, overlapping text", () => {
  const source = { ...n27, text: "ababa" }
  expect(locate(source, { quote: "aba", start: null })).toBe("ambiguousSpan")
  expect(locate(source, { quote: "aba", start: 2 })).toMatchObject({ start: 2, end: 5 })
  expect(locate(source, { quote: "aba", start: 1 })).toBe("notFound")
})

test("rejects empty quotes, invalid offsets, and text with altered casing or whitespace", () => {
  expect(locate(n27, { quote: "", start: 0 })).toBe("notFound")
  for (const start of [-1, 0.5, Number.NaN, 35, 100]) {
    expect(locate(n27, { quote: "No", start })).toBe("notFound")
  }
  expect(locate(n27, { quote: "no proof", start: null })).toBe("notFound")
  expect(locate(n27, { quote: "No  proof", start: null })).toBe("notFound")
})
