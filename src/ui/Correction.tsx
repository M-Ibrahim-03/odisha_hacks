import { useRef, useState } from "react"
import type { Doc, ExperienceProps, Ground, Ref, Source } from "../contracts"
import { documents, reasons } from "./labels"
import { exact } from "./Inspector"

// Browsers count CRLF as one character in textarea selection offsets.
function originalOffset(text: string, offset: number) {
  for (let i = 0; i < offset; i++) {
    if (text[i] === "\r" && text[i + 1] === "\n") {
      offset++
      i++
    }
  }
  return offset
}

type Props = { source: Source; dispatch: ExperienceProps["dispatch"]; onApply: () => void }

export function Correction({ source, dispatch, onApply }: Props) {
  const trigger = useRef<HTMLButtonElement>(null)
  const field = useRef<HTMLTextAreaElement>(null)
  const [open, setOpen] = useState(false)
  const [ref, setRef] = useState<Ref | null>(null)
  const [reason, setReason] = useState<Ground["reason"] | "">("")
  const [doc, setDoc] = useState<Doc | "">("")
  const [why, setWhy] = useState("")
  const [negated, setNegated] = useState(false)
  const { text, rev } = source
  const ready = ref && reason && doc && why.trim() && !(negated && reason === "missing")
  function select() {
    const area = field.current!
    const start = originalOffset(text, area.selectionStart)
    const end = originalOffset(text, area.selectionEnd)
    const selected = { source: source.source, rev, start, end, page: null,
      quote: text.slice(start, end), line: text.slice(0, start).split("\n").length }
    setRef(exact(source, selected) && selected.quote.trim() ? selected : null)
  }
  function close() {
    setOpen(false)
    setRef(null)
    setReason("")
    setDoc("")
    setWhy("")
    setNegated(false)
    trigger.current?.focus()
  }
  return <div className="correction" onKeyDown={event => {
    if (open && event.key === "Escape") {
      event.stopPropagation()
      close()
    }
  }}>
    <button ref={trigger} aria-expanded={open} disabled={!text.trim()}
      onClick={() => open ? close() : setOpen(true)}>
      {open ? "Cancel correction" : "Correct with source"}
    </button>
    {open && <form onSubmit={event => {
      event.preventDefault()
      if (!ready || !ref || !reason || !doc) return
      dispatch({ type: "correct", edit: {
        source: source.source, rev, rationale: why, candidate: {
          task: "note", reason, doc, negatedMissing: negated, multiple: false, qualifiers: [], refs: [ref],
        },
      } })
      close()
      onApply()
    }}>
      <label>Select the supporting words
        <textarea ref={field} readOnly autoFocus value={text} onSelect={select} onKeyUp={select} />
      </label>
      <button type="button" onClick={() => {
        field.current!.select()
        select()
      }}>Use whole note</button>
      {ref && <p className="locator">Line {ref.line} · <mark>{ref.quote}</mark></p>}
      <div className="categories">
        <label>Sole reason
          <select value={reason} onChange={e => setReason(e.target.value as Ground["reason"])}>
            <option value="">Choose…</option>
            {Object.entries(reasons).map(([value, label]) => value !== "uncertain" &&
              <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label>Document
          <select value={doc} onChange={e => setDoc(e.target.value as Doc)}>
            <option value="">Choose…</option>
            {Object.entries(documents).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>
      <label><input type="checkbox" checked={negated} onChange={e => setNegated(e.target.checked)} />
        The note explicitly says the file is not missing.</label>
      {negated && reason === "missing" && <p>Choose a reason consistent with the note.</p>}
      <label>Why is this the correct reading?
        <textarea rows={2} value={why} onChange={e => setWhy(e.target.value)} />
      </label>
      <button className="primary" disabled={!ready}>Apply correction</button>
    </form>}
  </div>
}
