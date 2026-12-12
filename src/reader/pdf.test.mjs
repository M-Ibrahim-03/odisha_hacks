import { expect, test } from "vitest"
import { practiceFiles } from "../../fixtures/sources/practice"
import { readPage } from "./pdf.mjs"

const token = { session: "files-1", source: "picked-income", rev: 1, request: "page-1", slot: "income" }
const signal = () => new AbortController().signal
const sampleBytes = sample => Buffer.from(practiceFiles[sample].split(",")[1], "base64")

test("recognizes a real acknowledgement renamed income-certificate.pdf", async () => {
  const picked = new File([sampleBytes("pending")], "income-certificate.pdf", { type: "application/pdf" })
  const result = await readPage({ picked }, token, signal())
  expect(result).toMatchObject({ ok: true, page: {
    token, kind: "acknowledgement", fields: {},
    source: { source: "picked-income", rev: 1, kind: "page", scope: "actual", submission: null, policyId: null },
    cues: expect.arrayContaining([{
      source: "picked-income", rev: 1, quote: "Application Acknowledgement", line: 1, page: 1, start: 0, end: 27,
    }]),
  } })
}, 12000)

test("extracts fields and exact citations from both local PDF slots", async () => {
  const marksToken = { ...token, source: "picked-marks", slot: "marks" }
  const [marks, certificate] = await Promise.all([
    readPage({ sample: "marks" }, marksToken, signal()),
    readPage({ sample: "match" }, token, signal()),
  ])
  expect(marks).toMatchObject({ ok: true, page: { token: marksToken, kind: "marks", issues: [], fields: {
    student: { raw: "Ananya Das", disputed: false, ref: { line: 2, quote: "Student name: Ananya Das" } },
    father: { raw: "Ramesh Das", disputed: false, ref: { line: 3, quote: "Father’s name: Ramesh Das" } },
    roll: { raw: "001274", disputed: false, ref: { line: 4, quote: "Roll number: 001274" } },
  } } })
  expect(certificate).toMatchObject({ ok: true, page: { token, kind: "certificate", issues: [], fields: {
    student: { raw: "Ananya Das", disputed: false, ref: { line: 3, quote: "Student name: Ananya Das" } },
    annual: { raw: "₹4,50,000", disputed: false, ref: { line: 4, quote: "Gross annual family income: ₹4,50,000" } },
  } } })
  for (const result of [marks, certificate]) {
    const { source, fields, cues } = result.page
    for (const { quote, start, end, page, line } of [...cues, ...Object.values(fields).map(field => field.ref)]) {
      expect(source.text.slice(start, end)).toBe(quote)
      expect(source.text.split("\n")[line - 1]).toBe(quote)
      expect(page).toBe(1)
    }
  }
})

test("keeps the different student and one-rupee difference in their own file revisions", async () => {
  const different = await readPage({ sample: "other" }, token, signal())
  const replacement = { ...token, rev: 2, request: "page-2" }
  const above = await readPage({ sample: "above" }, replacement, signal())
  expect(different).toMatchObject({ ok: true, page: {
    kind: "certificate", fields: { student: { raw: "Ananya Patra" }, annual: { raw: "₹3,20,000" } },
  } })
  expect(above).toMatchObject({ ok: true, page: {
    token: replacement, fields: {
      student: { raw: "Ananya Das" }, annual: { raw: "₹4,50,001", ref: { rev: 2 } },
    },
  } })
})

// Creates a fresh PDF without relying on the bundled sample bytes or its printer.
function freshPdf(lines, pageCount = 1, padding = 0) {
  const text = lines.map(line => "(" + line.replace(/[\\()]/gu, "\\$&") + ") Tj T*").join("\n")
  const stream = "BT /F1 12 Tf 16 TL 50 740 Td " + text + " ET\n" + " ".repeat(padding)
  const pageRefs = Array.from({ length: pageCount }, (_, i) => (i + 3) + " 0 R").join(" ")
  const fontObject = pageCount + 3
  const contentsObject = pageCount + 4
  const page = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 " +
    fontObject + " 0 R >> >> /Contents " + contentsObject + " 0 R >>"
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Count " + pageCount + " /Kids [" + pageRefs + "] >>",
    ...Array.from({ length: pageCount }, () => page),
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Length " + stream.length + " >>\nstream\n" + stream + "\nendstream",
  ]
  let pdf = "%PDF-1.7\n"
  const xref = ["0000000000 65535 f "]
  for (const [index, object] of objects.entries()) {
    xref.push(String(pdf.length).padStart(10, "0") + " 00000 n ")
    pdf += (index + 1) + " 0 obj\n" + object + "\nendobj\n"
  }
  const xrefOffset = pdf.length
  pdf += "xref\n0 " + xref.length + "\n" + xref.join("\n") + "\ntrailer\n<< /Size " + xref.length +
    " /Root 1 0 R >>\nstartxref\n" + xrefOffset + "\n%%EOF\n"
  return new File([pdf], "fresh-practice.pdf", { type: "application/pdf" })
}

const certificateHeader = ["Income Certificate", "This is to certify", "Student name: Mira Jain"]

test("checks a fresh certificate while withholding disputed, monthly, or malformed amounts", async () => {
  const read = lines => readPage({ picked: freshPdf([...certificateHeader, ...lines]) }, token, signal())
  for (const raw of ["INR 450000", "INR 450,000", "INR 4,50,000"]) {
    expect(await read(["Annual gross family income: " + raw])).toMatchObject({
      ok: true, page: { kind: "certificate", issues: [], fields: { annual: { raw, disputed: false } } },
    })
  }
  for (const raw of ["INR 4,5,000", "INR -1", "INR 1.25", "INR 9007199254740992"]) {
    expect(await read(["Annual gross family income: " + raw])).toMatchObject({
      ok: true, page: { kind: "certificate", fields: { annual: { raw, disputed: true } } },
    })
  }
  expect(await read(["Gross monthly family income: INR 20,000"])).toMatchObject({
    ok: true, page: { kind: "certificate", fields: { student: { raw: "Mira Jain" } },
      issues: ["The page does not give a labeled annual gross family income."] },
  })
  expect(await read(["Gross annual family income: INR 450000", "Annual gross family income: INR 450001"]))
    .toMatchObject({ ok: true, page: { fields: { annual: { disputed: true } } } })
})

test("withholds fields when the page mixes certificate and request cues", async () => {
  const picked = freshPdf([...certificateHeader, "Status: Pending", "Gross annual family income: INR 450000"])
  expect(await readPage({ picked }, token, signal())).toMatchObject({
    ok: true, page: { kind: "unclear", fields: {}, issues: ["The page contains conflicting document cues."] },
  })
})

test("distinguishes invalid, damaged, multipage, blank, and oversize inputs", async () => {
  const fake = new File(["not a PDF"], "income-certificate.pdf", { type: "application/pdf" })
  const broken = new File(["%PDF-1.7\nUnreadable container"], "damaged.pdf")
  const large = new File([new Uint8Array(5 * 1024 * 1024 + 1)], "large.pdf")
  const lines = ["Application Acknowledgement", "Status: Pending"]
  const limit = 5 * 1024 * 1024
  const estimate = limit - freshPdf(lines).size
  const exactValid = freshPdf(lines, 1, estimate + limit - freshPdf(lines, 1, estimate).size)
  expect(exactValid.size).toBe(limit)
  for (const [picked, error] of [
    [fake, "format"], [broken, "damaged"], [freshPdf([], 2), "pages"],
    [freshPdf([]), "noText"], [large, "oversize"],
  ]) {
    expect(await readPage({ picked }, token, signal())).toEqual({ ok: false, token, error })
  }
  expect(await readPage({ picked: exactValid }, token, signal())).toMatchObject({
    ok: true, page: { kind: "acknowledgement" },
  })
})

test("cancels a picked file even when its bytes finish after the replacement", async () => {
  const bytes = Promise.withResolvers()
  const old = new File([sampleBytes("pending")], "old.pdf")
  old.arrayBuffer = () => bytes.promise
  const controller = new AbortController()
  const pending = readPage({ picked: old }, token, controller.signal)
  controller.abort()
  const replacement = { ...token, rev: 2, request: "page-2" }
  expect(await readPage({ sample: "match" }, replacement, signal())).toMatchObject({
    ok: true, page: { token: replacement, kind: "certificate" },
  })
  bytes.resolve(await new Blob([sampleBytes("pending")]).arrayBuffer())
  expect(await pending).toEqual({ ok: false, token, error: "cancelled" })
})
