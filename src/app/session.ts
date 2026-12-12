import type { Change, Ground, Fact, Provider, Q, Read, Ref, Replay, Review, Session, Source, Candidate, Token, Result, Rule, Packet } from "../contracts"
import { withExpiredNotice, withoutIncomeEntry } from "../../fixtures/shared"
import { locate } from "../reader"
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

function matches(a: Token, b: Token) {
  return a.session === b.session && a.source === b.source && a.rev === b.rev && a.request === b.request
}

function supported(candidate: Candidate, note: Source) {
  return candidate.task === note.kind && candidate.refs.length > 0 && candidate.refs.every(ref => {
    const found = locate(note, ref)
    return typeof found !== "string" && sameRef(found, ref)
  })
}

function confirmedNote(candidate: Candidate, note: Source, origin: "live" | "manual"): Fact<readonly Ground[]> | undefined {
  if (!supported(candidate, note) || candidate.task !== "note" || !candidate.doc || candidate.reason === "uncertain" || candidate.multiple ||
      (candidate.negatedMissing && candidate.reason === "missing")) return
  return { state: "confirmed", raw: note.text, refs: candidate.refs, origin,
    value: [{ reason: candidate.reason, doc: candidate.doc }] }
}

function confirmedRule(candidate: Candidate, source: Source, origin: "live" | "manual"): Fact<Rule> | undefined {
  if (candidate.task !== "clause" || !candidate.proposal || candidate.conflict ||
      candidate.proposal.policyId !== source.policyId || !supported(candidate, source) ||
      !candidate.refs.some(ref => ref.quote === source.text)) return
  return { state: "confirmed", value: candidate.proposal, raw: source.text, refs: candidate.refs, origin }
}

type Unresolved = Exclude<Fact<never>, { state: "confirmed" }>

type Options = { examples?: Readonly<Record<string, Packet>>; provider?: Provider | null }

export function createSession({ packet, packetVersion }: Replay, read: Read, options: Options = {}): Session {
  const listeners = new Set<() => void>()
  const active = new Map<string, AbortController>()
  const provider = options.provider ?? null
  const examples = Object.keys(options.examples ?? {})
  const allowed: Review["allowed"] = ["select", "reset", "simulate", "replace", "challenge", "correct", ...(provider ? ["request" as const] : []), ...(examples.length ? ["loadExample" as const] : [])]
  const initial: Review = {
    session: crypto.randomUUID(), baseId: packetVersion, build: "C3", view: "review",
    mode: "manual", message: "Manual review · Fictional cases", scope: "actual", packet,
    allowed, speech: null, provider, simulation: null, selected: null,
    jobs: {}, examples, ...evaluate(packet, "actual"),
  }
  let disposed = false
  let base = initial
  function reset() {
    base = { ...initial, session: crypto.randomUUID(), baseId: crypto.randomUUID() }
    for (const controller of active.values()) controller.abort()
    active.clear()
    publish(base)
  }
  let current: Review = { ...base, view: "landing", allowed: ["open"] }

  function publish(next: Review) {
    current = next
    listeners.forEach(listener => listener())
  }

  function applyReading(source: Source, candidate: Candidate, origin: "live" | "manual", jobs: Review["jobs"]) {
    if (source.kind === "clause") {
      const rule = confirmedRule(candidate, source, origin)
      if (rule) update(source, rule, jobs)
    } else {
      const grounds = confirmedNote(candidate, source, origin)
      if (grounds) update(source, grounds, jobs)
    }
  }

  function update(source: Source, fact: Fact<Rule> | Fact<readonly Ground[]> | Unresolved, jobs: Review["jobs"]) {
    const { source: id, rev } = source
    const { packet } = base
    const sources = packet.sources.map(s => s.source === id ? source : s)
    const role = packet.focus.note.source === id ? "focus" : "peer"
    let next: Packet
    if (source.kind === "clause") {
      if (fact.state === "confirmed" && Array.isArray(fact.value)) return
      next = { ...packet, sources, rule: fact as Fact<Rule> }
    } else {
      if (fact.state === "confirmed" && !Array.isArray(fact.value)) return
      next = { ...packet, sources, [role]: { ...packet[role], note: { source: id, rev },
        grounds: fact as Fact<readonly Ground[]> } }
    }
    const facts = [next.focus.grounds, next.peer.grounds, next.rule]
    const mode = facts.some(g => g.state !== "confirmed") ? "unresolved" :
      facts.every(g => g.state === "confirmed" && g.origin === "manual") ? "manual" : "mixed"
    const permitted = allowed.filter(type => type !== "simulate" || mode !== "unresolved")
    if (Object.values(jobs).some(job => {
      if (job?.state !== "proposed" || job.reading.ambiguous) return false
      const source = next.sources.find(s => s.source === job.reading.source && s.rev === job.reading.rev)
      return source && (source.kind === "clause" ? confirmedRule(job.reading.candidate, source, "live") :
        confirmedNote(job.reading.candidate, source, "live"))
    })) permitted.push("confirm")
    base = { ...base, baseId: crypto.randomUUID(), packet: next, jobs, mode, allowed: permitted,
      message: fact.state === "confirmed" ? null : fact.why, ...evaluate(next, "actual") }
    const selected = selectable(base, current.selected) ? current.selected : null
    publish({ ...base, selected })
  }

  return {
    get: () => current,
    dispatch(event) {
      if (disposed || !current.allowed.includes(event.type)) return
      if (event.type === "reset") return reset()
      if (event.type === "loadExample") {
        const example = options.examples && Object.hasOwn(options.examples, event.id) ? options.examples[event.id] : undefined
        if (!example) return
        base = {
          ...initial, session: crypto.randomUUID(), baseId: crypto.randomUUID(), packet: example,
          mode: example.rule.state === "confirmed" ? "manual" : "unresolved",
          message: "Practice example", ...evaluate(example, "actual"),
        }
        for (const controller of active.values()) controller.abort()
        active.clear()
        publish(base)
        return
      }
      if (event.type === "confirm") {
        const { token } = event
        const job = base.jobs[token.source]
        if (job?.state !== "proposed" || !matches(token, job.reading) || job.reading.ambiguous) return
        const note = base.packet.sources.find(s => s.source === token.source && s.rev === token.rev)
        if (!note) return
        applyReading(note, job.reading.candidate, "live", { ...base.jobs, [token.source]: { ...job, state: "confirmed" } })
        return
      }
      if (event.type === "replace" || event.type === "request" || event.type === "challenge" || event.type === "correct") {
        const { source, rev } = event.type === "correct" ? event.edit : event.target
        const note = base.packet.sources.find(s => s.source === source && s.rev === rev && s.scope === "actual" && (s.kind === "note" || s.kind === "clause"))
        if (!note) return
        const task = note.kind === "clause" ? "clause" : "note"
        const jobs = { ...base.jobs }
        if (event.type === "correct") {
          const candidate = event.edit.candidate
          const valid = task === "clause" ? confirmedRule(candidate, note, "manual") : confirmedNote(candidate, note, "manual")
          if (!valid || !event.edit.rationale.trim()) return
          active.get(source)?.abort()
          active.delete(source)
          jobs[source] = { state: "manual", edit: event.edit }
          applyReading(note, candidate, "manual", jobs)
          return
        }
        if (event.type === "challenge") {
          active.get(source)?.abort()
          active.delete(source)
          const job = jobs[source]
          if (job && "reading" in job) jobs[source] = { state: "challenged", reading: job.reading }
          else delete jobs[source]
          update(note, { state: "disputed", why: "Review the disputed note.", refs: [] }, jobs)
          return
        }
        if (event.type === "replace") {
          active.get(source)?.abort()
          active.delete(source)
          delete jobs[source]
          update({ ...note, text: event.text, rev: rev + 1 },
            { state: "unknown", why: "Review the edited note.", refs: [] }, jobs)
          return
        }
        if (!provider || !event.consent || event.mode !== "live" ||
            !note.text.trim() || note.text.length > 800) return
        active.get(source)?.abort()
        const target = jobs[source] ? { ...note, rev: rev + 1 } : note
        const controller = new AbortController()
        active.set(source, controller)
        const token = { session: base.session, source, rev: target.rev, request: crypto.randomUUID() }
        jobs[source] = { state: "running", token }
        update(target, { state: "pending", why: "Reading note.", refs: [] }, jobs)
        if (controller.signal.aborted) return
        const timer = setTimeout(() => {
          settle({ ...token, ok: false, error: "timeout", elapsedMs: 8000 })
          controller.abort()
        }, 8000)
        controller.signal.addEventListener("abort", () => clearTimeout(timer), { once: true })
        function settle(result: Result) {
          const job = base.jobs[source]
          if (controller.signal.aborted || job?.state !== "running" || !matches(token, job.token)) return
          if (!matches(token, result.ok ? result.reading : result)) return
          clearTimeout(timer)
          active.delete(source)
          if (!result.ok || result.reading.provider !== provider || result.reading.task !== task ||
              result.reading.mode !== "live" || result.reading.excerpt !== target.text ||
              !supported(result.reading.candidate, target)) {
            update(target, { state: "unknown", why: "Reader unavailable. Retry or correct with source.", refs: [] },
              { ...base.jobs, [source]: { state: "failed", error: result.ok ? "malformed" : result.error } })
            return
          }
          update(target, { state: "pending", why: "Confirm the proposed reading.", refs: [] },
            { ...base.jobs, [source]: { state: "proposed", reading: result.reading } })
        }
        const offline = () => settle({ ...token, ok: false, error: "offline", elapsedMs: 0 })
        try {
          void read({ ...token, provider, mode: "live", task, excerpt: note.text,
            policyId: note.policyId }, controller.signal).then(settle, offline)
        } catch {
          offline()
        }
        return
      }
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
      publish(current)
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    dispose() {
      disposed = true
      listeners.clear()
      reset()
    },
  }
}
