import type { ReactNode } from "react"
import type { ExperienceProps, Q, Ref, Review } from "../contracts"
import { exact, Inspector } from "./Inspector"

export type ReviewProps = { snapshot: Review; dispatch: ExperienceProps["dispatch"] }

const same = (a: Ref, b: Ref) => a.source === b.source && a.rev === b.rev &&
  a.start === b.start && a.end === b.end && a.quote === b.quote && a.line === b.line && a.page === b.page

function sourceFor(snapshot: Review, ref: Ref) {
  return snapshot.packet.sources.find(s => exact(s, ref))
}

export function Question({ snapshot, dispatch, q, title }: ReviewProps & { q: Q; title: string }) {
  const { selected, graph, findings, allowed } = snapshot
  const finding = findings[q]
  const open = selected?.q === q
  const refs = [...finding.support, ...finding.blockers].filter((r, i, list) =>
    sourceFor(snapshot, r) && list.findIndex(a => same(a, r)) === i)
  const ref = open && selected.ref && refs.find(r => same(selected.ref!, r))
  const source = ref && sourceFor(snapshot, ref)
  return <section data-status={finding.status}>
    <h3>{allowed.includes("select") ? <button aria-expanded={open} onClick={() =>
      dispatch({ type: "select", q, node: null, ref: null })}>{title}</button> : title}</h3>
    <p>{finding.why}</p>
    <strong>{finding.next}</strong>
    {open && <div className="citations">
      {refs.map(r => {
        const point = graph.nodes.find(n => n.q === q && n.refs.some(a => same(a, r)))
        return <button key={JSON.stringify([r.source, r.start, r.end])} aria-pressed={r === ref}
          onClick={() => dispatch({ type: "select", q, node: point?.id ?? null, ref: r })}>
          {r.source} · Line {r.line}
        </button>
      })}
      {source && ref && <div className="linked-quote" aria-live="polite">
        <div className="locator">{ref.source} · Rev {ref.rev} · Line {ref.line}</div>
        <Inspector source={source} refs={[ref]} />
      </div>}
    </div>}
  </section>
}

export function Evidence({ snapshot, dispatch, receipt }: ReviewProps & { receipt: ReactNode }) {
  const { graph, selected } = snapshot
  return <div className="map" aria-label="Evidence map">
    {graph.edges.map(edge => {
      const history = edge.q === "Q1"
      return <div className="path-row" data-state={edge.state} key={edge.id}>
        <div className="source-stack">
          {[edge.from, edge.to].map((id, index) => {
            const node = graph.nodes.find(n => n.id === id && n.q === edge.q)
            if (!node) return null
            if (!history && index === 1) return <div className="map-receipt" key={id}>{receipt}</div>
            const kind = history ? "history" : "note"
            const ref = node.refs.find(r => sourceFor(snapshot, r)?.kind === kind)
            return <button key={id} className="source-slip" data-kind={kind}
              aria-pressed={selected?.node === id} onClick={() => dispatch({
                type: "select", q: node.q, node: id, ref: ref ?? null,
              })}>
              <span className="eyebrow">{history ? "Case " : "Note · "}{node.label}</span>
              {ref ? <span><mark>{ref.quote}</mark></span> : <span>Check source</span>}
            </button>
          })}
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 24 C55 24 48 50 100 50 M0 76 C55 76 48 50 100 50" pathLength="1" />
        </svg>
        <button className="junction" aria-pressed={selected?.q === edge.q}
          onClick={() => dispatch({ type: "select", q: edge.q, node: null, ref: null })}>
          <strong>{history ? "Review history" : "Attachment record"}</strong>
          <span>{edge.state === "active" ? "Inspect evidence" : edge.state === "blocked"
            ? "Needs context" : history ? "Comparison withdrawn" : "Connection withdrawn"}</span>
        </button>
      </div>
    })}
  </div>
}
