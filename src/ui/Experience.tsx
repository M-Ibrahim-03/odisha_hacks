import { useEffect, useRef, useState } from "react"
import type { CaseFacts, ExperienceProps, Ref, Review } from "../contracts"
import { Reader } from "./Reader"
import { Landing, Masthead } from "./Landing"
import { Policy } from "./Policy"
import { Student } from "./Student"
import { Evidence, Question, type ReviewProps } from "./Evidence"

const comparison = {
  different: "Different treatment", excluded: "Comparison withdrawn",
  context: "Needs context", same: "Same treatment",
}
const attachment = {
  verify: "Attachment listed", noEntry: "No supporting entry", mismatch: "Receipt mismatch",
  noClaim: "No missing claim", context: "Needs context",
}

function HistoryChange({ snapshot, dispatch }: ReviewProps) {
  const [choosing, setChoosing] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const { simulation, allowed } = snapshot
  function cancel() {
    setChoosing(false)
    trigger.current?.focus()
  }
  if (!allowed.includes("simulate") && !allowed.includes("undo")) return null
  return <div className="history-change" onKeyDown={event => {
    if (choosing && event.key === "Escape") cancel()
  }}>
    {(!simulation || choosing || allowed.includes("undo")) &&
      <button ref={trigger} className="primary" onClick={() => {
        if (choosing) {
          cancel()
          dispatch({ type: "simulate", change: { kind: "expired" } })
        } else if (simulation) dispatch({ type: "undo" })
        else setChoosing(true)
      }}>{choosing ? "Final notice expired" : simulation ? "Undo" : "Test another explanation"}</button>}
    {simulation && !choosing && allowed.includes("simulate") &&
      <button onClick={() => { setChoosing(true); trigger.current?.focus() }}>Change again</button>}
    {choosing && <div className="choices">
      <button onClick={() => {
        cancel()
        dispatch({ type: "simulate", change: { kind: "omitEntry" } })
      }}>Receipt without the entry</button>
      <button onClick={() => {
        cancel()
        dispatch({ type: "simulate", change: { kind: "nickname", value: "Blue folder" } })
      }}>Display name only</button>
      <button onClick={cancel}>Cancel</button>
    </div>}
  </div>
}

function Delta({ snapshot, dispatch }: ReviewProps) {
  const [open, setOpen] = useState(false)
  const { simulation, allowed } = snapshot
  if (!simulation) return null
  return <div className="delta">
    <button aria-expanded={open} onClick={() => setOpen(!open)}>What changed?</button>
    {allowed.includes("actual") && <button onClick={() => dispatch({ type: "actual" })}>Back to actual case</button>}
    {open && <div>{simulation.previous.map(f =>
      <p key={f.id}><strong>Before · {f.id}</strong> {f.why}</p>)}</div>}
  </div>
}

function Note({ record, snapshot, dispatch }: ReviewProps & { record: CaseFacts }) {
  const { note, decision, timeline } = record
  const source = snapshot.packet.sources.find(s => s.kind === "note" && s.source === note.source && s.rev === note.rev)
  const { action, status } = decision
  return <article className="folder">
    <h2>Case {record.id}</h2>
    <div className="slip">
      {source ? <Reader key={snapshot.session + ":" + source.source}
        record={record} snapshot={snapshot} dispatch={dispatch} source={source} /> : "Note unavailable"}
      <p className="history" data-changed={timeline.state === "confirmed" && timeline.origin === "simulation"}>
        {timeline.state === "confirmed" ? timeline.refs[0].quote : timeline.why}
      </p>
      <div className="outcome" data-action={action.state === "confirmed" ? action.value : undefined}>
        {status.state === "confirmed" && <small>{status.value === "historical" ? "Historical" : "Proposed"}</small>}
        <strong>{action.state === "confirmed" ? action.raw : action.why}</strong>
      </div>
    </div>
  </article>
}

function sameSpan(a: Ref, b: Ref) {
  return a.source === b.source && a.rev === b.rev && a.start === b.start && a.end === b.end
}

function Receipt({ snapshot, dispatch }: ReviewProps) {
  const { packet: { receipt, sources }, selected, graph, allowed } = snapshot
  if (receipt.state !== "confirmed") return <p>{receipt.why}</p>
  const { inventory, header, forSubmission } = receipt.value
  const source = sources.find(s => s.kind === "receipt" &&
    s.source === inventory.source && s.rev === inventory.rev)
  if (source?.text.slice(inventory.start, inventory.end) !== inventory.quote) {
    return <p>Receipt line unavailable</p>
  }
  const point = graph.nodes.find(n => n.q === "Q2" && n.refs.some(r => sameSpan(r, inventory)))
  const open = selected?.q === "Q2" && !!selected.ref && sameSpan(selected.ref, inventory)
  const line = <span>
    <span className="eyebrow">Submission receipt · {forSubmission.caseId} · Line {inventory.line}</span>
    <span className="receipt-line"><mark>{inventory.quote}</mark></span>
    {open && <span className="original">{source.text.slice(header.start, header.end)}</span>}
  </span>
  if (!allowed.includes("select")) return <div className="receipt">{line}</div>
  return <button className="receipt" aria-expanded={open} onClick={() => dispatch({
    type: "select", q: "Q2", node: open ? null : point?.id ?? null, ref: open ? null : inventory,
  })}>
    {line}
    <span className="inspect">{open ? "Close receipt" : "Inspect receipt"}</span>
  </button>
}

function Findings({ snapshot, dispatch }: ReviewProps) {
  const { count, findings: { Q1, Q2 } } = snapshot
  return <aside className="findings" aria-label="Review findings">
    <h2 aria-live="polite">{count === 2 ? "Two questions" : count === 1
      ? snapshot.simulation ? "One question remains" : "One question"
      : Q1.status === "context" || Q2.status === "context" ? "Awaiting review" : "No open questions"}</h2>
    <Question snapshot={snapshot} dispatch={dispatch} q="Q1" title={comparison[Q1.status]} />
    <Question snapshot={snapshot} dispatch={dispatch} q="Q2" title={attachment[Q2.status]} />
    <Policy snapshot={snapshot} dispatch={dispatch} />
  </aside>
}

export function Experience({ snapshot, dispatch }: ExperienceProps) {
  const [map, setMap] = useState(false)
  const previous = useRef(snapshot.view)
  const title = useRef<HTMLHeadingElement>(null)
  const draft = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (previous.current === "student" && draft.current) draft.current.focus()
    else if (previous.current !== snapshot.view) title.current?.focus()
    previous.current = snapshot.view
  }, [snapshot.view])
  if (snapshot.view === "landing") return <Landing snapshot={snapshot} dispatch={dispatch} />
  if (snapshot.view === "student") return <Student key={snapshot.session + ":" + snapshot.draft.id}
    snapshot={snapshot} dispatch={dispatch} />
  if (snapshot.view !== "review") return null
  const { packet, findings, simulation } = snapshot
  const { peer, focus } = packet
  const link = snapshot.graph.edges.find(edge => edge.q === "Q1")
  const hasGraph = snapshot.allowed.includes("select") && snapshot.graph.edges.length > 0
  return <main className="second-look">
    <Masthead mode={snapshot.mode} />
    <div className="intro">
      <div>
        <h1 ref={title} tabIndex={-1}>{findings.Q1.status === "different"
          ? <>Same stated reason. <em>Different outcomes.</em></>
          : simulation?.change.kind === "expired" && findings.Q1.status === "excluded"
            ? <>The cases just <em>diverged.</em></>
            : "Compare the recorded reasons"}</h1>
        <p>{simulation ? <>Simulation · {simulation.affected.length ? "One fact changed" : "Questions unchanged"}
          <span className="change-caption">{simulation.before} → <strong>{simulation.after}</strong></span></>
          : "Review history"}</p>
      </div>
      <div className="review-actions">
        <HistoryChange key={snapshot.baseId} snapshot={snapshot} dispatch={dispatch} />
        {hasGraph && <button className="map-toggle" aria-pressed={map} onClick={() => setMap(!map)}>
          {map ? "Reviewer notes" : "Evidence map"}
        </button>}
      </div>
    </div>
    <div className="review-grid">
      <div className="evidence">
        {map && hasGraph ? <Evidence snapshot={snapshot} dispatch={dispatch}
          receipt={<Receipt snapshot={snapshot} dispatch={dispatch} />} /> : <>
        <div className="pair" data-link={link?.state}>
          <Note record={peer} snapshot={snapshot} dispatch={dispatch} />
          <Note record={focus} snapshot={snapshot} dispatch={dispatch} />
          <svg aria-hidden="true" viewBox="0 0 80 30">
            <path d="M5 6 Q40 40 75 6" pathLength="1" />
            <circle cx="5" cy="6" r="4" />
            <circle cx="75" cy="6" r="4" />
          </svg>
        </div>
        <Receipt snapshot={snapshot} dispatch={dispatch} />
        </>}
        {simulation && <Delta key={simulation.change.kind} snapshot={snapshot} dispatch={dispatch} />}
        <div className="review-foot">
          {snapshot.allowed.includes("reset") &&
            <button className="reset" onClick={() => dispatch({ type: "reset" })}>Reset replay</button>}
          {snapshot.scope === "actual" && !simulation && snapshot.allowed.includes("draft") &&
            <button ref={draft} onClick={() => dispatch({ type: "draft" })}>Draft verification request</button>}
        </div>
      </div>
      <Findings snapshot={snapshot} dispatch={dispatch} />
    </div>
  </main>
}
