import type { Findings, Ref, Review } from "../../src/contracts"
import { manualPacket, withExpiredNotice, withoutIncomeEntry } from "./prepared"

type Example = "base" | "expired" | "omitEntry" | "nickname"
type ManualView = Omit<Review, "graph">

export function example(id: Example): Review {
  const view = manualView(id)
  const { Q1, Q2 } = view.findings
  const pair = [...Q1.support, ...Q1.blockers]
  const receipt = [...Q2.support, ...Q2.blockers]
  const sourceOf = (ref: Ref) => view.packet.sources.find(s => s.source === ref.source && s.rev === ref.rev)
  return {
    ...view,
    graph: {
      nodes: [
        { q: "Q1", id: "Q1:peer", label: "014",
          refs: pair.filter(r => sourceOf(r)?.submission?.caseId === "014") },
        { q: "Q1", id: "Q1:focus", label: "027",
          refs: pair.filter(r => sourceOf(r)?.submission?.caseId === "027") },
        { q: "Q2", id: "Q2:claim", label: "027",
          refs: receipt.filter(r => sourceOf(r)?.kind !== "receipt") },
        { q: "Q2", id: "Q2:receipt", label: "Attachment record",
          refs: receipt.filter(r => sourceOf(r)?.kind === "receipt") },
      ],
      edges: [
        { q: "Q1", id: "Q1:peer-focus", from: "Q1:peer", to: "Q1:focus",
          state: Q1.status === "different" ? "active" : "muted" },
        { q: "Q2", id: "Q2:claim-receipt", from: "Q2:claim", to: "Q2:receipt",
          state: Q2.status === "verify" ? "active" : "muted" },
      ],
    },
  }
}

function manualView(id: Example): ManualView {
  if (id === "base") return baseline()
  const base = baseline()
  const { packet, findings, baseId } = base
  const preview: ManualView = {
    ...base, scope: "simulated", allowed: [...base.allowed, "undo", "actual"],
    message: "Manual review · Fictional cases · Simulation",
  }
  if (id === "expired") {
    const expired = withExpiredNotice(packet)
    const blockers = expired.focus.timeline.refs
    return {
      ...preview, count: 1,
      packet: expired,
      simulation: {
        baseId, change: { kind: id }, before: "First review", after: "Final notice expired",
        affected: ["Q1", "Q3"], previous: [findings.Q1, findings.Q3],
      },
      findings: {
        Q1: {
          id: "Q1", scope: "simulated", status: "excluded", blockers,
          support: findings.Q1.support.filter(ref => ref.source !== "h27"),
          why: "The review histories differ.", next: "Check the prior notice and deadline.",
        },
        Q2: { ...findings.Q2, scope: "simulated" },
        Q3: {
          id: "Q3", scope: "simulated", status: "inapplicable", blockers,
          support: findings.Q3.support.filter(ref => ref.source !== "h27"),
          why: "The first-review window no longer applies.", next: "Check the applicable rule.",
        },
      },
    }
  }
  if (id === "omitEntry") {
    const omitted = withoutIncomeEntry(packet)
    const [header, inventory] = omitted.receipt.refs
    return {
      ...preview, count: 1,
      packet: omitted,
      simulation: {
        baseId, change: { kind: id }, before: "Income certificate listed.", after: inventory.quote,
        affected: ["Q2"], previous: [findings.Q2],
      },
      findings: {
        Q1: { ...findings.Q1, scope: "simulated" },
        Q2: {
          id: "Q2", scope: "simulated", status: "noEntry", blockers: [inventory],
          support: [...findings.Q2.support.filter(ref => ref.source !== "r27"), header],
          why: "This receipt lists only an identity card.",
          next: "Check the upload log before concluding the certificate was absent.",
        },
        Q3: { ...findings.Q3, scope: "simulated" },
      },
    }
  }
  const value = "Blue folder"
  return {
    ...preview, packet: { ...packet, focus: { ...packet.focus, nickname: value } },
    simulation: {
      baseId, change: { kind: id, value }, before: packet.focus.nickname, after: value,
      affected: [], previous: [],
    },
    findings: {
      Q1: { ...findings.Q1, scope: "simulated" },
      Q2: { ...findings.Q2, scope: "simulated" },
      Q3: { ...findings.Q3, scope: "simulated" },
    },
  }
}

function baseline(): ManualView {
  const packet = manualPacket()
  const evidence = ({ grounds, scheme, decision }: Review["packet"]["focus"]) =>
    [...grounds.refs, ...scheme.refs, ...decision.at.refs]
  const { peer, focus } = packet
  const findings: Findings = {
    Q1: {
      id: "Q1", scope: "actual", status: "different", blockers: [],
      why: "The same stated reason and review history led to different actions.",
      next: "What explains the difference in treatment?",
      support: [...evidence(peer), ...peer.timeline.refs, ...evidence(focus), ...focus.timeline.refs],
    },
    Q2: {
      id: "Q2", scope: "actual", status: "verify", blockers: [],
      why: "The receipt lists the income certificate reported missing.",
      next: "Was the attachment available at review? Check the upload log.",
      support: [...evidence(focus), ...packet.receipt.refs],
    },
    Q3: {
      id: "Q3", scope: "actual", status: "permitted", blockers: [],
      why: "The fictional first-review rule permits correction while the window is open.",
      next: "Check whether to offer correction.",
      support: [...evidence(focus), ...focus.timeline.refs, ...packet.rule.refs],
    },
  }
  return {
    session: "manual", baseId: "SL-demo-1", build: "C0", mode: "manual",
    view: "review", scope: "actual", message: "Manual review · Fictional cases",
    allowed: ["select", "simulate", "reset"], selected: null, jobs: {}, examples: [],
    speech: null, provider: null, simulation: null, count: 2, findings,
    packet,
  }
}
