import type { Change, Q, Read, Ref, Replay, Review, Session } from "../contracts"
import { withExpiredNotice, withoutIncomeEntry } from "../../fixtures/shared"
import { evaluate } from "../core"

function sameRef(a: Ref, b: Ref) {
  return a.source === b.source && a.rev === b.rev && a.start === b.start && a.end === b.end &&
    a.quote === b.quote && a.line === b.line && a.page === b.page
}

function sameRefs(a: readonly Ref[], b: readonly Ref[]) {
  return a.length === b.length && a.every((ref, i) => sameRef(ref, b[i]))
}

function selectable(view: Review, selection: Review["selected"]) {
  if (!selection) return true
  const { q, node, ref } = selection
  const point = view.graph.nodes.find(n => n.q === q && n.id === node)
  if (node !== null && !point) return false
  const finding = view.findings[q]
  const refs = point?.refs ?? [...finding.support, ...finding.blockers]
  return !ref || refs.some(r => sameRef(r, ref))
}

function overlay({ packet }: Review, change: Change) {
  switch (change.kind) {
    case "expired": {
      if (packet.focus.timeline.state !== "confirmed") return
      const next = withExpiredNotice(packet)
      return { packet: next, before: packet.focus.timeline.refs[0].quote, after: next.focus.timeline.refs[0].quote }
    }
    case "omitEntry": {
      if (packet.receipt.state !== "confirmed") return
      const next = withoutIncomeEntry(packet)
      return { packet: next, before: packet.receipt.value.inventory.quote, after: next.receipt.refs[1].quote }
    }
    case "nickname":
      return { packet: { ...packet, focus: { ...packet.focus, nickname: change.value } },
        before: packet.focus.nickname, after: change.value }
  }
}

function preview(base: Review, change: Change): Review | undefined {
  const delta = overlay(base, change)
  if (!delta) return
  const { packet, before, after } = delta
  const result = evaluate(packet, "simulated")
  const questions: Q[] = ["Q1", "Q2", "Q3"]
  const affected = questions.filter(id => {
    const before = base.findings[id]
    const after = result.findings[id]
    return before.status !== after.status ||
      !sameRefs(before.support, after.support) || !sameRefs(before.blockers, after.blockers)
  })
  return {
    ...base, ...result, scope: "simulated", packet, allowed: [...base.allowed, "undo", "actual"],
    simulation: {
      baseId: base.baseId, change, before, after,
      affected, previous: affected.map(q => base.findings[q]),
    },
  }
}

export function createSession({ packet, packetVersion }: Replay, _read: Read): Session {
  const listeners = new Set<() => void>()
  const base: Review = {
    session: crypto.randomUUID(), baseId: packetVersion, build: "C1", view: "review",
    mode: "manual", message: "Manual review · Fictional cases", scope: "actual", packet,
    allowed: ["select", "simulate"], speech: null, provider: null, simulation: null, selected: null,
    jobs: {}, examples: [], ...evaluate(packet, "actual"),
  }
  let current: Review = { ...base, view: "landing", allowed: ["open"] }
  return {
    get: () => current,
    dispatch(event) {
      if (!current.allowed.includes(event.type)) return
      const { selected } = current
      if (event.type === "select") {
        if (!selectable(current, event)) return
        current = { ...current, selected: event }
      } else if (event.type === "simulate") {
        const next = preview(base, event.change)
        if (!next) return
        current = next
      } else {
        current = base
      }
      if (event.type !== "select" && selected && selectable(current, selected)) {
        current = { ...current, selected }
      }
      listeners.forEach(listener => listener())
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    dispose() { listeners.clear() },
  }
}
