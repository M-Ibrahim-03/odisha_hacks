import { useRef, useState } from "react"
import type { CaseFacts, ExperienceProps, Failure, Ref, Review, Source } from "../contracts"
import { exact, Inspector } from "./Inspector"
import { Correction } from "./Correction"
import { documents, reasons } from "./labels"

type ReaderProps = {
  snapshot: Review
  dispatch: ExperienceProps["dispatch"]
  record: CaseFacts
  source: Source
}

export const modes = {
  manual: "Manual review", live: "Live AI reading", saved: "Saved AI reading",
  mixed: "Mixed readings", unresolved: "Reading unresolved", local: "Local text check",
}

const failures: Record<Failure, string> = {
  offline: "The service is offline.", timeout: "The request timed out.",
  quota: "The request limit was reached.", denied: "The service denied access.",
  malformed: "The response could not be verified.", unsupported: "The reader cannot interpret this note.",
  notFound: "No exact match was found.", ambiguousSpan: "Select the intended occurrence of the quote.",
  version: "The reading belongs to a different revision.", cancelled: "Reading cancelled.",
}

function Request({ snapshot, dispatch, source, record, onSend }: ReaderProps & { onSend: () => void }) {
  const [preview, setPreview] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const { provider } = snapshot
  if (!provider) return <p>Live reading requires the local reader.</p>
  const valid = source.text.trim().length > 0 && source.text.length <= 800
  function cancel() {
    setPreview(false)
    trigger.current?.focus()
  }
  return <div className="request" onKeyDown={event => {
    if (event.key === "Escape" && preview) {
      event.stopPropagation()
      cancel()
    }
  }}>
    <button ref={trigger} className={preview ? "" : "primary"} disabled={!valid}
      aria-expanded={preview} onClick={() => preview ? cancel() : setPreview(true)}>
      {preview ? "Cancel" : snapshot.jobs[source.source]?.state === "failed" ? "Retry" : "Analyze with AI"}
    </button>
    {!valid && <p>Enter a fictional note of 1–800 characters.</p>}
    {preview && valid && <div className="consent">
      <strong>{provider === "gemini" ? "Google Gemini · Hosted" : "Ollama · On this device"}</strong>
      <pre>{source.text}</pre>
      <p>Only send fictional text. {provider === "gemini" &&
        "Google may use free-tier content to improve its products."}</p>
      <button className="primary" onClick={() => {
        cancel()
        onSend()
        dispatch({ type: "request", target: record.note, mode: "live", consent: true })
      }}>Send this excerpt</button>
    </div>}
  </div>
}

export function Reader(props: ReaderProps) {
  const { snapshot, dispatch, source, record } = props
  const [editorOpen, setEditing] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const { grounds, note } = record
  const { text } = source
  const { allowed, session, jobs, graph, selected } = snapshot
  const job = jobs[note.source]
  const running = job?.state === "running" && job.token.session === session &&
    job.token.source === note.source && job.token.rev === note.rev
  const reading = job && "reading" in job && job.reading.session === session &&
    job.reading.source === note.source && job.reading.rev === note.rev &&
    job.reading.task === "note" && job.reading.excerpt === text ? job.reading : null
  const edit = job?.state === "manual" && job.edit.source === note.source &&
    job.edit.rev === note.rev ? job.edit : null
  const result = reading ?? edit
  const candidate = result?.candidate.task === "note" ? result.candidate : null
  const supported = candidate && candidate.refs.length > 0 && candidate.refs.every(r => exact(source, r))
  const challenged = job?.state === "challenged"
  const proposal = !!reading && job?.state === "proposed"
  const unclear = reading?.ambiguous || candidate?.multiple || candidate?.reason === "uncertain" ||
    !candidate?.doc || (candidate.negatedMissing && candidate.reason === "missing")
  const confirmed = !job && grounds.state === "confirmed" && grounds.refs.every(r => exact(source, r))
  const refs = supported && !challenged ? candidate.refs : confirmed ? grounds.refs : []
  const matches = (r: Ref) => exact(source, r) && refs.some(ref => ref.start === r.start && ref.end === r.end)
  const point = graph.nodes.find(n => n.refs.some(matches))
  const linked = point?.refs.find(matches)
  const inspecting = !!selected?.ref && matches(selected.ref)
  const location = <p className="locator">
    {note.source} · Rev {note.rev} · Line {[...new Set(refs.map(r => r.line))].join(", ")}
  </p>
  const mode = reading?.mode ?? (edit && supported ? "manual" : confirmed ? grounds.origin : "unresolved")
  const editable = allowed.includes("replace")
  const editing = editable && editorOpen
  const canRead = allowed.includes("request")
  const toolsVisible = editing || inspecting || !confirmed
  const showRequest = toolsVisible && !running && (editing || !proposal) &&
    (canRead || !snapshot.provider && (editable || inspecting))
  function close() {
    setEditing(false)
    trigger.current?.focus()
  }
  function challenge() {
    close()
    dispatch({ type: "challenge", target: note })
  }
  return <div className="reader" data-mode={mode} onKeyDown={event => {
    if (event.key === "Escape" && editing) close()
  }}>
    <div className="note-heading">
      <div className="eyebrow">Reviewer note</div>
      <span role="status">{edit && supported ? "Manual correction" :
        mode === "record" || mode === "simulation" ? "Recorded note" : modes[mode]}</span>
    </div>
    {editing && editable
      ? <textarea autoFocus aria-label={`Fictional note for case ${record.id}`} value={text}
          onChange={event => dispatch({ type: "replace", target: note, text: event.currentTarget.value })} />
      : <Inspector source={source} refs={refs} />}
    <div className="note-tools">
      {editable && <button ref={trigger} aria-expanded={editing}
        onClick={() => editing ? close() : setEditing(true)}>
        {editing ? "Done editing" : "Edit fictional note"}
      </button>}
      {!editing && linked && point && allowed.includes("select") && <button aria-expanded={inspecting}
        onClick={() => dispatch(inspecting && selected
          ? { type: "select", q: selected.q, node: null, ref: null }
          : { type: "select", q: point.q, node: point.id, ref: linked })}>
        {inspecting ? "Close evidence" : "View evidence"}
      </button>}
    </div>
    {!editing && !reading && (inspecting || edit && supported) && <div className="proposal">
      {location}
      {confirmed && grounds.value.map((g, i) =>
        <strong key={i}>{reasons[g.reason]} · {documents[g.doc]}</strong>)}
      {edit && supported && <>
        <strong>{reasons[candidate.reason]} · {candidate.doc && documents[candidate.doc]}</strong>
        <p>{edit.rationale}</p>
      </>}
      {allowed.includes("challenge") && <button onClick={challenge}>Challenge</button>}
    </div>}
    {!editing && reading && <div className="proposal" role="status">
      {challenged ? <strong>Challenged · Reading unresolved</strong>
        : !supported ? <strong>Reading unresolved · Check the source quote.</strong>
        : <>
          {location}
          <p>{proposal ? "AI proposal" : reading.mode === "saved"
            ? "Previously confirmed by reviewer" : "Confirmed by reviewer"}</p>
          <strong>{reasons[candidate.reason]} · {candidate.doc ? documents[candidate.doc] : "Document unclear"}</strong>
          {candidate.negatedMissing && <p>The note rules out a missing file.</p>}
          {candidate.qualifiers.map((q, i) => <p key={i}>{q}</p>)}
          {unclear && <p>Reading unresolved. Was it missing, unreadable or rejected for another reason?</p>}
          <p className="locator">{reading.model} · {reading.elapsedMs} ms</p>
          {proposal && !unclear && allowed.includes("confirm") && <>
            <p>Do these words support this document and one reason only?</p>
            <button className="primary" onClick={() => {
              close()
              dispatch({ type: "confirm", token: { ...note, session, request: reading.request } })
            }}>Confirm reading</button>
          </>}
        </>}
      {!challenged && allowed.includes("challenge") && <button onClick={challenge}>
        {unclear || !supported ? "Leave unresolved" : "Challenge"}
      </button>}
    </div>}
    {running && <p className="processing" role="status">Reading the note…</p>}
    {job?.state === "failed" && <p className="failure" role="status">
      <strong>Reader unavailable</strong> · {failures[job.error]}
    </p>}
    {showRequest && <Request key={JSON.stringify([source.rev, text, snapshot.provider])}
      {...props} onSend={close} />}
    {!running && allowed.includes("correct") && toolsVisible &&
      <Correction key={source.rev} source={source} dispatch={dispatch} onApply={close} />}
  </div>
}
