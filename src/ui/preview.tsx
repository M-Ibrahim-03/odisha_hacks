// Standalone Vite development examples. Never imported by the application.
// The selector supplies prepared responses. No inference or decision engine runs here.
import { useState } from "react"
import { createRoot } from "react-dom/client"
import { example } from "../../fixtures/shared"
import type { Intent, Job, Reading, Review, StudentView } from "../contracts"
import { Experience } from "./index"
import "../styles/preview.css"

function pair(): Review {
  const frame = example("base")
  return { ...frame, provider: "gemini",
    allowed: [...frame.allowed, "replace", "request", "challenge", "correct", "reset", "draft"] }
}

function pending(frame: Review, id: string, job?: Job, text?: string): Review {
  const { packet, findings } = frame
  const role = packet.focus.note.source === id ? "focus" : "peer"
  const record = packet[role]
  const rev = record.note.rev + (text === undefined ? 0 : 1)
  const waiting = { status: "context", why: "The note needs review.", next: "Check the source words.",
    support: [], blockers: [] } as const
  return {
    ...frame, mode: "mixed", selected: null, count: 0, graph: { nodes: [], edges: [] },
    allowed: ["replace", "request", "confirm", "challenge", "correct", "reset", "select"],
    packet: {
      ...packet, [role]: { ...record, note: { source: id, rev },
        grounds: { state: "pending", why: waiting.why, refs: [] } },
      sources: packet.sources.map(s => s.source === id && text !== undefined ? { ...s, rev, text } : s),
    },
    jobs: { ...frame.jobs, [id]: job },
    findings: {
      Q1: { ...findings.Q1, ...waiting, why: "The comparison needs a confirmed reason." },
      Q2: { ...findings.Q2, ...waiting, why: "The receipt alone cannot establish a missing file.",
        next: "Verify what the note says." },
      Q3: { ...findings.Q3, ...waiting, why: "Review the reading before applying the practice rule." },
    },
  }
}

function sample(name: string): Review {
  const base = pair()
  const { note, grounds } = base.packet.focus
  const token = { ...note, session: base.session, request: "example" }
  const ref = grounds.refs[0]
  const reading: Reading = { ...token, task: "note", excerpt: ref.quote, ambiguous: false,
    mode: name === "Saved" ? "saved" : "live", provider: "gemini", model: "Example only", elapsedMs: 0,
    candidate: { task: "note", doc: "income", reason: "missing", refs: [ref],
      qualifiers: [], negatedMissing: false, multiple: false } }
  switch (name) {
    case "Landing": return { ...base, view: "landing", allowed: ["open"] }
    case "Proposal":
    case "Saved": return pending(base, note.source, { state: "proposed", reading })
    case "Processing": return pending(base, note.source, { state: "running", token })
    case "Offline": return pending(base, note.source, { state: "failed", error: "offline" })
    case "Static": return { ...base, provider: null }
    default: return base
  }
}

const request = "My submission receipt lists an income certificate. Please check whether that attachment was available when my application was reviewed."

function Preview() {
  const [frame, show] = useState(pair)
  const [sheet, showSheet] = useState<StudentView | null>(null)
  const [action, report] = useState("Choose a state")
  const [version, reset] = useState(0)
  function load(name: string) {
    showSheet(null)
    show(sample(name))
    reset(v => v + 1)
    report(name)
  }
  function dispatch(event: Intent) {
    report("Intent · " + event.type)
    switch (event.type) {
      case "draft": {
        const { receipt, focus, sources } = frame.packet
        if (receipt.state !== "confirmed") return
        return showSheet({
          view: "student", session: frame.session, baseId: frame.baseId, build: frame.build,
          mode: "manual", scope: "actual", speech: null, message: null,
          sources: sources.filter(s => s.kind === "receipt" && s.submission?.caseId === focus.id),
          allowed: ["copy", "editDraft", "closeDraft"],
          draft: { id: "demo", caseId: focus.id, baseId: frame.baseId, text: request,
            refs: [receipt.value.inventory], canCopy: true },
        })
      }
      case "closeDraft": return showSheet(null)
      case "editDraft": return sheet && showSheet({ ...sheet, message: null, draft: {
        ...sheet.draft, text: event.text, canCopy: event.text === request,
      } })
      case "copy": return sheet && showSheet({ ...sheet, message: "Example only · Copy requested. Clipboard unchanged." })
      case "open": return show(pair())
      case "select": return show({ ...frame, selected: event })
      case "simulate": return show({ ...example(event.change.kind), selected: frame.selected })
      case "actual":
      case "undo": return show({ ...pair(), selected: frame.selected })
      case "reset": return load("Pair")
      case "replace": return show(pending(frame, event.target.source, undefined, event.text))
      case "request":
        report("Request · choose a response")
        return show(pending(frame, event.target.source, { state: "running",
          token: { ...event.target, session: frame.session, request: "example" } }))
      case "challenge": {
        const job = frame.jobs[event.target.source]
        return show(pending(frame, event.target.source, job && "reading" in job
          ? { state: "challenged", reading: job.reading } : undefined))
      }
      case "correct": return show(pending(frame, event.edit.source, { state: "manual", edit: event.edit }))
      case "confirm": {
        const job = frame.jobs[event.token.source]
        if (job?.state === "proposed") show({ ...frame,
          jobs: { ...frame.jobs, [event.token.source]: { ...job, state: "confirmed" } } })
      }
    }
  }
  return <>
    <div className="dev-strip">
      <strong>Development examples · No AI calls</strong>
      <select aria-label="Prepared state" value="" onChange={e => load(e.target.value)}>
        <option disabled value="">Load example…</option>
        {["Landing", "Pair", "Proposal", "Saved", "Processing", "Offline", "Static"].map(s => <option key={s}>{s}</option>)}
      </select>
      <output>{action}</output>
    </div>
    <Experience key={version} snapshot={sheet ?? frame} dispatch={dispatch} />
  </>
}

if (import.meta.env.DEV) createRoot(document.getElementById("root")!).render(<Preview />)
