import { afterEach, expect, test, vi } from "vitest"
import type { RequestRead, Token, WireIn, WireOut } from "../contracts"
import { read } from "./index"

const token: Token = { session: "s2", source: "n27", rev: 2, request: "j9" }
const input: RequestRead = {
  ...token, task: "note", mode: "live", excerpt: "No proof of family income attached.",
  policyId: "SL-1", provider: "ollama",
}

// Controlled transport response for verification tests.
const response: WireOut = {
  model: "test-model", provider: "ollama", claims: [{ quote: input.excerpt, start: 0 }],
  ambiguous: false, qualifiers: [],
  parsed: { task: "note", reason: "missing", doc: "income", multiple: false, negatedMissing: false },
}

afterEach(() => vi.unstubAllGlobals())

test("reports an unconfigured route and missing saved evidence with the original token", async () => {
  const fetch = vi.fn()
  vi.stubGlobal("fetch", fetch)
  const signal = new AbortController().signal
  await expect(read({ ...input, provider: null }, signal)).resolves.toMatchObject({
    ...token, ok: false, error: "offline",
  })
  await expect(read({ ...input, mode: "saved" }, signal)).resolves.toMatchObject({
    ...token, ok: false, error: "notFound",
  })
  expect(fetch).not.toHaveBeenCalled()
})

test("rejects a fabricated provider claim and keeps the request token", async () => {
  vi.stubGlobal("fetch", async () => Response.json({
    ...response, claims: [{ quote: "Missing proof of family income.", start: 0 }],
  }))
  await expect(read(input, new AbortController().signal)).resolves.toMatchObject({
    ...token, ok: false, error: "notFound",
  })
})

test("returns a proposal with the full exact phrase and current revision", async () => {
  const fetch = vi.fn(async () => Response.json(response))
  vi.stubGlobal("fetch", fetch)
  await expect(read(input, new AbortController().signal)).resolves.toMatchObject({
    ok: true,
    reading: {
      ...token, mode: "live", excerpt: input.excerpt,
      candidate: { reason: "missing", refs: [{
        source: "n27", rev: 2, quote: "No proof of family income attached.",
        start: 0, end: 35, line: 1, page: null,
      }] },
    },
  })
  const body: WireIn = { task: "note", excerpt: input.excerpt, destination: "ollama" }
  expect(fetch).toHaveBeenCalledWith("/api/reader", expect.objectContaining({
    method: "POST", body: JSON.stringify(body),
  }))
})

test("rejects a missing proposal supported only by a word in a negated note", async () => {
  vi.stubGlobal("fetch", async () => Response.json({
    ...response, claims: [{ quote: "missing", start: null }],
  }))
  await expect(read({ ...input, excerpt: "The certificate is not missing. It is expired." },
    new AbortController().signal)).resolves.toMatchObject({ ...token, ok: false, error: "malformed" })
})

test("rejects a missing proposal even when it quotes the full negation", async () => {
  const excerpt = "The certificate is not missing. It is expired."
  vi.stubGlobal("fetch", async () => Response.json({
    ...response, claims: [{ quote: excerpt, start: 0 }],
  }))
  await expect(read({ ...input, excerpt }, new AbortController().signal)).resolves.toMatchObject({
    ...token, ok: false, error: "malformed",
  })
})

test("rejects a response for the wrong task or destination", async () => {
  const signal = new AbortController().signal
  vi.stubGlobal("fetch", async () => Response.json({ ...response, provider: "gemini" }))
  await expect(read(input, signal)).resolves.toMatchObject({ ...token, error: "malformed" })
  vi.stubGlobal("fetch", async () => Response.json({
    ...response, parsed: { task: "clause", rule: null, conflict: false },
  }))
  await expect(read(input, signal)).resolves.toMatchObject({ ...token, error: "malformed" })
})

test("binds the clause proposal to the request policy and the full clause citation", async () => {
  const excerpt = "At first review, when the window is open, applicants missing income proof may correct the omission."
  const clauseInput: RequestRead = { ...input, task: "clause", source: "p1", excerpt }
  const clauseResponse: WireOut = {
    ...response,
    claims: [{ quote: excerpt, start: null }],
    parsed: {
      task: "clause", conflict: false,
      rule: { reason: "missing", doc: "income", stage: "first", window: "open",
        action: "correct", modality: "may" },
    },
  }
  vi.stubGlobal("fetch", async () => Response.json(clauseResponse))
  const signal = new AbortController().signal
  await expect(read(clauseInput, signal)).resolves.toMatchObject({
    ok: true, reading: { candidate: {
      proposal: { policyId: "SL-1", modality: "may" },
      refs: [{ source: "p1", rev: 2, start: 0, end: 99 }],
    } },
  })
  vi.stubGlobal("fetch", async () => Response.json({
    ...clauseResponse, claims: [{ quote: "may", start: 74 }],
  }))
  await expect(read(clauseInput, signal)).resolves.toMatchObject({
    ok: false, error: "malformed", source: "p1",
  })
})

test("keeps cancellation and a missing server distinct", async () => {
  const controller = new AbortController()
  vi.stubGlobal("fetch", async () => {
    controller.abort()
    return Response.json(response)
  })
  await expect(read(input, controller.signal)).resolves.toMatchObject({
    ...token, ok: false, error: "cancelled",
  })
  vi.stubGlobal("fetch", async () => new Response(null, { status: 404 }))
  await expect(read(input, new AbortController().signal)).resolves.toMatchObject({
    ...token, ok: false, error: "offline",
  })
})

test("preserves a typed HTTP evidence failure and leaves the request eligible for manual recovery", async () => {
  vi.stubGlobal("fetch", async () => Response.json({ error: "ambiguousSpan" }, { status: 422 }))
  await expect(read(input, new AbortController().signal)).resolves.toMatchObject({
    ...token, ok: false, error: "ambiguousSpan",
  })
})
