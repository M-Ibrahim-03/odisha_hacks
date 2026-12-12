import type { CaseFacts, Snapshot } from "../contracts"
import type { ReviewProps } from "./Evidence"
import { modes } from "./Reader"

export function Masthead({ mode }: { mode: Snapshot["mode"] }) {
  return <header>
    <div className="brand">PaperShield <span>Second Look</span></div>
    <div>{modes[mode]} · Fictional cases</div>
  </header>
}

function Cover({ record }: { record: CaseFacts }) {
  const { action, status } = record.decision
  return <div className="cover" data-action={action.state === "confirmed" ? action.value : undefined}>
    <div className="leaves" aria-hidden="true" />
    <div className="cover-front">
      <div className="rag">
        <strong>{record.id}</strong>
        <span>{action.state === "confirmed" ? action.raw : action.why}</span>
        {status.state === "confirmed" && status.value === "historical" && <small>Historical</small>}
      </div>
      <i className="clip" aria-hidden="true" />
    </div>
  </div>
}

export function Landing({ snapshot, dispatch }: ReviewProps) {
  const { packet: { peer, focus }, allowed } = snapshot
  return <main className="second-look opening">
    <Masthead mode={snapshot.mode} />
    <div className="hero">
      <h1>Two students.<br />Same stated reason.<br /><em>Two outcomes.</em></h1>
      <div className="case-art">
        <Cover record={peer} />
        <Cover record={focus} />
        <svg viewBox="0 0 600 520" fill="none" aria-hidden="true">
          <path d="M280 420 C417 443 475 318 409 311 C324 302 389 465 518 277" />
          <circle cx="280" cy="420" r="7" /><circle cx="518" cy="277" r="7" />
        </svg>
      </div>
      <div className="invite">
        <p>What explains the difference?</p>
        {allowed.includes("open") && <button className="primary" onClick={() =>
          dispatch({ type: "open" })}>Investigate case {focus.id}</button>}
      </div>
    </div>
    <footer>
      <span>Inspired by an Odisha audit</span>
      <a href="https://cag.gov.in/uploads/download_audit_report/2023/Consolidated-Audit-Report_DBT-0651c1cabe41487.56534472.pdf#page=57"
        target="_blank" rel="noreferrer">Read the audit ↗</a>
    </footer>
  </main>
}
