import { useEffect, useRef } from "react"
import type { ExperienceProps, StudentView } from "../contracts"
import { exact } from "./Inspector"
import { Masthead } from "./Landing"

type Props = { snapshot: StudentView; dispatch: ExperienceProps["dispatch"] }

export function Student({ snapshot, dispatch }: Props) {
  const { allowed, draft, sources } = snapshot
  const heading = useRef<HTMLHeadingElement>(null)
  const original = useRef(draft.canCopy ? draft.text : null)
  useEffect(() => heading.current?.focus(), [])
  const receipts = draft.refs.filter(ref => sources.some(s =>
    s.kind === "receipt" && s.scope === "actual" && s.submission?.caseId === draft.caseId && exact(s, ref)))
  const current = receipts.length > 0 && draft.baseId === snapshot.baseId && draft.canCopy
  const editable = allowed.includes("editDraft")
  function edit(text: string) {
    dispatch({ type: "editDraft", draftId: draft.id, text })
  }
  return <main className="second-look student">
    <Masthead mode={snapshot.mode} />
    <article>
      <div className="eyebrow">My application · {draft.caseId}</div>
      <h1 tabIndex={-1} ref={heading}>Ask for <em>verification.</em></h1>
      <p>A receipt shows what was listed. Ask whether the reviewer could open the attachment.</p>
      {receipts.map(r => <div className="own-receipt" key={r.source + r.start}>
        <div className="eyebrow">My submission receipt · Line {r.line}</div>
        <blockquote><mark>{r.quote}</mark></blockquote>
      </div>)}
      <label>{editable ? "Edit request" : "Verification request"}
        <textarea rows={4} value={draft.text} readOnly={!editable} onChange={e => edit(e.currentTarget.value)} />
      </label>
      <div role="status">{!current && <p>Use only your current receipt.</p>}{snapshot.message}</div>
      <div className="student-actions">
        {allowed.includes("copy") && <button className="primary" disabled={!current} onClick={() =>
          dispatch({ type: "copy", draftId: draft.id })}>Copy request</button>}
        {!current && editable && original.current && <button onClick={() =>
          edit(original.current!)}>Restore request</button>}
        {allowed.includes("closeDraft") && <button onClick={() =>
          dispatch({ type: "closeDraft" })}>Return to review</button>}
      </div>
    </article>
  </main>
}
