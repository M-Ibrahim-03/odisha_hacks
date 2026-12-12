import { useState } from "react"
import type { ReviewProps } from "./Evidence"
import { exact, Inspector } from "./Inspector"
import { modes } from "./Reader"

const advice = {
  permitted: "Correction permitted", required: "Correction required under this practice rule",
  inapplicable: "Conditions not met", await: "Awaiting confirmation", context: "Policy needs review",
}

export function Policy({ snapshot, dispatch }: ReviewProps) {
  const [open, setOpen] = useState(false)
  const { packet, jobs, session, allowed, findings: { Q3 } } = snapshot
  const fact = packet.rule
  const clauses = packet.sources.filter(s => s.kind === "clause")
  const source = clauses.find(s => fact.refs.some(r => exact(s, r))) ??
    (clauses.length === 1 ? clauses[0] : undefined)
  const job = source && jobs[source.source]
  const reading = job && "reading" in job && job.reading.session === session &&
    job.reading.source === source?.source && job.reading.rev === source.rev &&
    job.reading.excerpt === source.text && job.reading.task === "clause" ? job.reading : null
  const clause = reading?.candidate.task === "clause" ? reading.candidate : null
  const refs = clause?.refs ?? fact.refs
  const cited = source && refs.length > 0 && refs.every(r => exact(source, r))
  const rule = clause ? clause.proposal : fact.state === "confirmed" ? fact.value : null
  const proposed = job?.state === "proposed"
  const supported = cited && rule && rule.policyId === source.policyId &&
    !clause?.conflict && !reading?.ambiguous && (!proposed || !!clause)
  const inspect = source && (allowed.includes("select") || proposed && allowed.includes("confirm"))
  return <footer className="policy">
    <h3 className="eyebrow">Fictional practice policy</h3>
    <strong>{supported ? advice[Q3.status] : "Policy needs review"}</strong>
    <p>{Q3.why}</p>
    {inspect && <button aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? "Close policy" : "Inspect policy"}</button>}
    {open && inspect && <div>
      <p className="locator">{source.source} · Rev {source.rev} · {source.policyId}
        {reading && " · " + modes[reading.mode]}</p>
      <Inspector source={source} refs={cited ? refs : []} />
      {supported && <p>Rule conditions · First review · Window open · Income proof missing<br />
        Applicant <strong>{rule.modality}</strong> correct the omission.</p>}
      {clause?.qualifiers.map((text, i) => <p key={i}>{text}</p>)}
      {supported && proposed && reading && allowed.includes("confirm") &&
        <button className="primary" onClick={() => dispatch({ type: "confirm", token: {
          session, source: source.source, rev: source.rev, request: reading.request,
        } })}>Confirm clause</button>}
      {allowed.includes("challenge") && job?.state !== "challenged" &&
        <button onClick={() => dispatch({ type: "challenge",
          target: { source: source.source, rev: source.rev } })}>Challenge clause</button>}
    </div>}
  </footer>
}
