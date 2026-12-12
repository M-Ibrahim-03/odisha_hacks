import { useRef, useState } from "react"
import type { CaseFacts, ExperienceProps, Ref, Review } from "../contracts"
import { modes, Reader } from "./Reader"

type ReviewProps = { snapshot: Review; dispatch: ExperienceProps["dispatch"] }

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
  function cancel() {
    setChoosing(false)
    trigger.current?.focus()
  }
  const { simulation, allowed } = snapshot
  if (simulation) {
    return <div className="history-change">
      <span>{simulation.before} → <strong>{simulation.after}</strong></span>
      {allowed.includes("undo") && <button onClick={() => dispatch({ type: "undo" })}>Undo</button>}
    </div>
  }
  if (!allowed.includes("simulate")) return null
  return <div className="history-change" onKeyDown={event => {
    if (choosing && event.key === "Escape") cancel()
  }}>
    {choosing && <button onClick={cancel}>Cancel</button>}
    <button ref={trigger} className="primary" onClick={() => {
      if (!choosing) return setChoosing(true)
      setChoosing(false)
      dispatch({ type: "simulate", change: { kind: "expired" } })
    }}>{choosing ? "Final notice expired" : "Test another explanation"}</button>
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

function Findings({ snapshot }: { snapshot: Review }) {
  const { count, findings: { Q1, Q2, Q3 } } = snapshot
  return <aside className="findings" aria-label="Review findings">
    <h2 aria-live="polite">{count === 2 ? "Two questions" : count === 1
      ? snapshot.simulation ? "One question remains" : "One question"
      : Q1.status === "context" || Q2.status === "context" ? "Awaiting review" : "No open questions"}</h2>
    <section data-status={Q1.status}>
      <h3>{comparison[Q1.status]}</h3>
      <p>{Q1.why}</p>
      <strong>{Q1.next}</strong>
    </section>
    <section data-status={Q2.status}>
      <h3>{attachment[Q2.status]}</h3>
      <p>{Q2.why}</p>
      <strong>{Q2.next}</strong>
    </section>
    <footer>
      <h3 className="eyebrow">Fictional practice policy</h3>
      <p>{Q3.why}</p>
    </footer>
  </aside>
}

export function Experience({ snapshot, dispatch }: ExperienceProps) {
  if (snapshot.view !== "review") return null
  const { packet, findings, simulation } = snapshot
  const { peer, focus } = packet
  const link = snapshot.graph.edges.find(edge => edge.q === "Q1")
  return <main className="second-look">
    <header>
      <div className="brand">PaperShield <span>Second Look</span></div>
      <div>{modes[snapshot.mode]} · Fictional cases</div>
    </header>
    <div className="intro">
      <div>
        <h1>{findings.Q1.status === "different"
          ? <>Same stated reason. <em>Different outcomes.</em></>
          : simulation?.change.kind === "expired" && findings.Q1.status === "excluded"
            ? <>The cases just <em>diverged.</em></>
            : "Compare the recorded reasons"}</h1>
        <p>{simulation ? "Simulation · One fact changed" : "Review history"}</p>
      </div>
      <HistoryChange key={snapshot.baseId} snapshot={snapshot} dispatch={dispatch} />
    </div>
    <div className="review-grid">
      <div className="evidence">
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
        {snapshot.allowed.includes("reset") &&
          <button className="reset" onClick={() => dispatch({ type: "reset" })}>Reset replay</button>}
      </div>
      <Findings snapshot={snapshot} />
    </div>
  </main>
}
