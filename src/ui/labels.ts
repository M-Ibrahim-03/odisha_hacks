import type { Doc, Reason } from "../contracts"

export const reasons: Record<Reason, string> = {
  missing: "Missing", unreadable: "Unreadable", expired: "Expired",
  present: "Present", other: "Other reason", uncertain: "Uncertain",
}
export const documents: Record<Doc, string> = { income: "Income proof", other: "Other document" }
