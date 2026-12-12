import { practiceFiles } from "../../fixtures/sources/practice"
import { pageEvidence } from "./pdf-evidence.mjs"

const maximumSize = 5 * 1024 * 1024
const duration = 8000
let workerScript

async function loadWorkerScript() {
  const { default: asset } = await import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?url")
  const url = new URL(asset, window.location.href)
  if (url.origin !== window.location.origin) throw new Error("Expected a local PDF worker")
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(duration) })
  if (!response.ok) throw new Error("Unable to load the local PDF worker")
  return URL.createObjectURL(new Blob([await response.arrayBuffer()], { type: "text/javascript" }))
}

async function localPdfEngine() {
  const engine = await import("pdfjs-dist/legacy/build/pdf.mjs")
  if (typeof window !== "undefined" && !engine.GlobalWorkerOptions.workerSrc) {
    // The static script remains available offline. Each PDF task owns and destroys its worker.
    workerScript ??= loadWorkerScript().catch(error => {
      workerScript = undefined
      throw error
    })
    engine.GlobalWorkerOptions.workerSrc = await workerScript
  }
  return engine
}

function waitForResult(work, signal) {
  return new Promise((resolve, reject) => {
    const cancel = () => reject(signal.reason)
    if (signal.aborted) cancel()
    else signal.addEventListener("abort", cancel, { once: true })
    void work.then(resolve, reject).finally(() => signal.removeEventListener("abort", cancel))
  })
}

async function inputBytes(input) {
  if ("picked" in input) return new Uint8Array(await input.picked.arrayBuffer())
  const bundled = practiceFiles[input.sample]
  if (typeof bundled !== "string") return null
  const contents = atob(bundled.slice(bundled.indexOf(",") + 1))
  return Uint8Array.from(contents, char => char.charCodeAt(0))
}

async function inspectPdf(input, token, signal) {
  if ("picked" in input && input.picked.size > maximumSize) return { error: "oversize" }
  const bytes = await inputBytes(input)
  signal.throwIfAborted()
  if (!bytes || !/^%PDF-[12]\.[0-9]$/u.test(new TextDecoder().decode(bytes.subarray(0, 8)))) {
    return { error: "format" }
  }
  const engine = await localPdfEngine()
  signal.throwIfAborted()
  const task = engine.getDocument({
    data: bytes, stopAtErrors: true, useSystemFonts: false, useWorkerFetch: false, useWasm: false,
    isEvalSupported: false, enableXfa: false,
  })
  let disposal
  const dispose = () => { disposal ??= task.destroy().catch(() => {}) }
  signal.addEventListener("abort", dispose, { once: true })
  try {
    const pdf = await task.promise
    if (pdf.numPages !== 1) return { error: "pages" }
    const page = await pdf.getPage(1)
    const { items } = await page.getTextContent({ disableNormalization: true })
    const text = items.map(item => "str" in item ? item.str + (item.hasEOL ? "\n" : "") : "").join("")
    if (!text.trim()) return { error: "noText" }
    return { page: pageEvidence(text, token) }
  } finally {
    signal.removeEventListener("abort", dispose)
    dispose()
  }
}

export async function readPage(input, token, signal) {
  const deadline = AbortSignal.timeout(duration)
  const abort = AbortSignal.any([signal, deadline])
  const fail = error => ({ ok: false, token, error })
  try {
    abort.throwIfAborted()
    const result = await waitForResult(inspectPdf(input, token, abort), abort)
    abort.throwIfAborted()
    return result.error ? fail(result.error) : { ok: true, page: result.page }
  } catch (error) {
    if (signal.aborted) return fail("cancelled")
    if (deadline.aborted) return fail("timeout")
    return fail(error?.name === "PasswordException" ? "encrypted" : "damaged")
  }
}
