import { useState } from "react"
import { example } from "../../fixtures/shared"

// C0 only. C1 replaces this fixture consumer with the connected experience.
export function Shell() {
  const [snapshot, show] = useState(() => example("base"))
  const { message, packet, count, findings, simulation } = snapshot
  return (
    <main>
      <h1>PaperShield Second Look</h1>
      <p>{message} · C0 development example</p>
      <fieldset>
        <legend>Prepared snapshots</legend>
        <button onClick={() => show(example("base"))}>Baseline</button>
        <button onClick={() => show(example("expired"))}>Expired history</button>
        <button onClick={() => show(example("omitEntry"))}>Omitted entry</button>
        <button onClick={() => show(example("nickname"))}>Nickname</button>
      </fieldset>
      {simulation && <p>Simulation · {simulation.before} → {simulation.after}</p>}
      {[packet.peer, packet.focus].map(({ id, grounds, decision }) => (
        <section key={id}>
          <h2>Case {id} · {decision.action.state === "confirmed" && decision.action.raw}</h2>
          <q>{grounds.refs[0]?.quote}</q>
        </section>
      ))}
      <h2>{count} {count === 1 ? "question" : "questions"}</h2>
      <ol>
        <li>
          <strong>{findings.Q1.status === "different" ? "Different treatment" : "Comparison withdrawn"}</strong>
          {" · "}{findings.Q1.next}
        </li>
        <li>
          <strong>{findings.Q2.status === "verify" ? "Attachment listed" : "No supporting entry"}</strong>
          {" · "}{findings.Q2.next}
        </li>
      </ol>
      {packet.receipt.state === "confirmed" && (
        <p>
          Submission receipt {packet.receipt.value.forSubmission.caseId}
          {" · "}Line {packet.receipt.value.inventory.line} · <q>{packet.receipt.value.inventory.quote}</q>
        </p>
      )}
      <h2>Fictional practice policy</h2>
      <p>{findings.Q3.why}</p>
    </main>
  )
}
