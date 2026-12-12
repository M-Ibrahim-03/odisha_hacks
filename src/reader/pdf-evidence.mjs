const aliases = new Map([
  ["student name", "student"], ["father's name", "father"], ["roll number", "roll"], ["roll no.", "roll"],
  ["gross annual family income", "annual"], ["annual gross family income", "annual"],
])

function normalized(label) {
  return label.normalize("NFC").trim().toLowerCase().replaceAll("’", "'").replace(/\s+/gu, " ")
}

function annualAmount(raw) {
  const number = /^(?:₹|INR)\s*([0-9,]+)$/iu.exec(raw.trim())?.[1]
  if (!number) return false
  const grouped = /^[0-9]{1,3}(?:,[0-9]{3})+$/u.test(number) ||
    /^[0-9]{1,2}(?:,[0-9]{2})*,[0-9]{3}$/u.test(number)
  return (grouped || /^[0-9]+$/u.test(number)) && Number.isSafeInteger(Number(number.replaceAll(",", "")))
}

export function pageEvidence(text, token) {
  const source = {
    source: token.source, rev: token.rev, kind: "page", submission: null, policyId: null, text, scope: "actual",
  }
  const labels = []
  const headings = []
  const cues = []
  let start = 0
  for (const [index, quote] of text.split("\n").entries()) {
    const end = start + quote.length
    const ref = { source: token.source, rev: token.rev, start, end, quote, line: index + 1, page: 1 }
    start = end + 1
    const line = normalized(quote)
    if (!line) continue
    if (/^class (?:xii|12) mark sheet$/u.test(line)) headings.push({ type: "marks", ref })
    if (line === "application acknowledgement") headings.push({ type: "acknowledgement", ref })
    if (line === "income certificate") headings.push({ type: "certificate", ref })
    if (/^this is to certify\b/u.test(line)) cues.push({ type: "issuance", ref })

    const separator = quote.indexOf(":")
    if (separator === -1) continue
    const label = normalized(quote.slice(0, separator))
    const raw = quote.slice(separator + 1)
    const field = aliases.get(label)
    if (field) labels.push({ field, raw: raw.replace(/^[ \t]/u, ""), ref })
    if ((label === "service requested" && normalized(raw) === "income certificate") ||
      (label === "status" && /^(?:pending|applied|submitted|under review)$/u.test(normalized(raw)))) {
      cues.push({ type: "request", ref })
    }
  }

  const issues = []
  const fields = {}
  const isRequest = cues.some(cue => cue.type === "request")
  const isIssued = cues.some(cue => cue.type === "issuance")
  const rollLabels = labels.filter(tag => tag.field === "roll")
  const heading = headings[0]?.type
  let kind = "unclear"
  if (headings.length > 1 || (isRequest && isIssued) ||
    (heading === "certificate" && isRequest) || (heading === "acknowledgement" && isIssued)) {
    issues.push("The page contains conflicting document cues.")
  } else if (heading === "acknowledgement" && isRequest) {
    kind = "acknowledgement"
    issues.push("This page records a request. Select the issued income certificate.")
  } else if (heading === "certificate" && isIssued) {
    kind = "certificate"
  } else if (heading === "marks" && rollLabels.length > 0) {
    kind = "marks"
    cues.push(...rollLabels.map(({ ref }) => ({ type: "roll", ref })))
  } else {
    issues.push("The page does not identify a supported practice document.")
  }

  const wanted = kind === "marks" ? ["student", "father", "roll"]
    : kind === "certificate" ? ["student", "annual"] : []
  const fieldNames = { student: "student name", father: "father’s name", roll: "roll number", annual: "annual gross family income" }
  for (const field of wanted) {
    const matches = labels.filter(label => label.field === field)
    const [first] = matches
    const name = fieldNames[field]
    if (!first) {
      issues.push("The page does not give a labeled " + name + ".")
      continue
    }
    const raw = first.raw
    const disputed = matches.length > 1 || !raw.trim() || (field === "annual" && !annualAmount(raw))
    fields[field] = { raw, ref: first.ref, disputed }
    if (matches.length > 1) issues.push("Verify the repeated " + name + " labels.")
    else if (disputed) issues.push("Verify the value on the " + name + " line.")
  }

  const refs = [...headings, ...cues].map(cue => cue.ref).sort((a, b) => a.start - b.start)
  return { token, source, kind, cues: refs, fields, issues }
}
