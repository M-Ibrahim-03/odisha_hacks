import { createServer } from "node:http"
import { pathToFileURL } from "node:url"
import { checkClause, checkNote, resolveSpan, schemaVersion } from "../../src/reader/evidence.mjs"
import { infer } from "./provider.mjs"

const host = "127.0.0.1"
const port = 8787
const origin = "http://127.0.0.1:5173"
const bodyLimit = 8192
const duration = 8000

const failureStatus = {
  denied: 403, offline: 503, timeout: 504, quota: 429, malformed: 422,
  notFound: 422, ambiguousSpan: 422, unsupported: 501,
}

function send(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" })
  response.end(JSON.stringify(body))
}

function fail(response, error, status = failureStatus[error]) {
  send(response, status, { error })
}

async function readInput(request) {
  if (Number(request.headers["content-length"]) > bodyLimit) return { status: 413 }
  let size = 0
  const chunks = []
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length
    if (size > bodyLimit) return { status: 413 }
    chunks.push(chunk)
  }
  let input
  try {
    input = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)))
  } catch {
    return { status: 400 }
  }
  if (!input || typeof input !== "object" || Object.keys(input).length !== 3 ||
    !["task", "excerpt", "destination"].every(key => Object.hasOwn(input, key)) ||
    !["note", "clause"].includes(input.task) || !["ollama", "gemini"].includes(input.destination) ||
    typeof input.excerpt !== "string" || input.excerpt.length > 800 || !input.excerpt.trim()) {
    return { status: 400 }
  }
  return { input }
}

export function createReaderServer({
  provider,
  model,
  apiKey,
  fetchProvider = fetch,
  timeoutMs = duration,
} = {}) {
  let busy = false
  return createServer({ requestTimeout: duration, headersTimeout: duration }, async (request, response) => {
    if (request.url !== "/api/reader") return fail(response, "offline", 404)
    if (request.method !== "POST") {
      response.setHeader("Allow", "POST")
      return fail(response, "unsupported", 405)
    }
    if (request.headers.origin !== origin) return fail(response, "denied")
    if (!/^application\/json(?:\s*;|$)/iu.test(request.headers["content-type"] ?? "")) {
      return fail(response, "malformed", 415)
    }
    let body
    try {
      body = await readInput(request)
    } catch {
      if (!response.destroyed) fail(response, "malformed", 400)
      return
    }
    if (body.status) {
      if (body.status === 413) {
        response.setHeader("Connection", "close")
        request.resume()
      }
      return fail(response, "malformed", body.status)
    }
    const { destination, task, excerpt } = body.input
    if (!provider) return fail(response, "offline")
    if (destination !== provider) return fail(response, "denied")
    if (provider === "gemini" && !apiKey?.trim()) return fail(response, "denied")
    if (busy) return fail(response, "quota")

    busy = true
    const abort = new AbortController()
    const deadline = setTimeout(() => {
      abort.abort()
      if (!response.destroyed) fail(response, "timeout")
    }, timeoutMs)
    const onClose = () => { if (!response.writableEnded) abort.abort() }
    response.once("close", onClose)
    try {
      const result = await infer(task, excerpt, { provider, model, apiKey, fetchProvider }, abort.signal)
      if (abort.signal.aborted) return
      if (result.error) return fail(response, result.error)
      const { quote, ambiguous, qualifiers, ...fields } = result.extraction
      const span = resolveSpan(excerpt, { quote, start: null })
      if (typeof span === "string") return fail(response, span)
      const claims = [{ quote, start: span.start }]
      const output = { parsed: { task, ...fields }, ambiguous, qualifiers, claims }
      const checked = task === "note" ? checkNote(output, excerpt) : checkClause(output, excerpt)
      if (!checked) return fail(response, "malformed")
      response.setHeader("X-PaperShield-Prompt-Version", result.promptVersion)
      response.setHeader("X-PaperShield-Schema-Version", schemaVersion)
      send(response, 200, { model: result.model, provider, claims, qualifiers, ...checked })
    } finally {
      clearTimeout(deadline)
      response.off("close", onClose)
      busy = false
    }
  })
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const provider = process.env.PAPERSHIELD_READER_PROVIDER
  createReaderServer({
    provider,
    model: provider === "gemini" ? process.env.GEMINI_MODEL : process.env.OLLAMA_MODEL,
    apiKey: provider === "gemini" ? process.env.GEMINI_API_KEY : undefined,
  }).listen(port, host, () => console.log("PaperShield reader listening on http://127.0.0.1:8787/api/reader"))
}
