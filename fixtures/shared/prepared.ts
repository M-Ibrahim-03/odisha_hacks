import type { Packet } from "../../src/contracts"
import { packet, variants } from "../sources"

export function manualPacket(): Packet {
  return structuredClone(packet.packet)
}

export function withExpiredNotice(base: Packet): Packet {
  const { focus, sources } = variants.expired
  const history = sources.find(s => s.kind === "history" && s.scope === "simulated")
  if (!history) throw new Error("Missing final notice in the practice packet")
  return {
    ...base,
    sources: [...base.sources, { ...history, submission: base.focus.submission }],
    focus: { ...base.focus, timeline: focus.timeline },
  }
}

export function withoutIncomeEntry(base: Packet): Packet {
  const { receipt, sources } = variants.omitEntry
  const template = sources.find(s => s.kind === "receipt" && s.scope === "simulated")
  if (!template || receipt.state !== "confirmed") throw new Error("Missing alternate practice receipt")

  const { submission } = base.focus
  const { header, inventory, forSubmission, entries } = receipt.value
  const quote = header.quote.replace(forSubmission.version, () => submission.version)
  const updatedHeader = { ...header, quote, end: header.start + quote.length }
  const start = updatedHeader.end + 1
  const updatedInventory = { ...inventory, start, end: start + inventory.quote.length }
  const text = quote + "\n" + inventory.quote

  return {
    ...base,
    sources: [...base.sources, { ...template, submission, text }],
    receipt: {
      ...receipt, raw: text, refs: [updatedHeader, updatedInventory],
      value: {
        ...receipt.value, forSubmission: submission, header: updatedHeader, inventory: updatedInventory,
        entries: entries.map(entry => ({ ...entry, ref: updatedInventory })),
      },
    },
  }
}
