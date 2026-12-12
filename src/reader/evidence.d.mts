import type { Failure, Locator, Reason, Span, WireOut } from "../contracts"

type Note = Extract<WireOut["parsed"], { task: "note" }>
type Clause = Extract<WireOut["parsed"], { task: "clause" }>
type Evidence = Pick<WireOut, "ambiguous" | "qualifiers" | "claims">

export const reasons: readonly Reason[]
export const schemaVersion: string
export function resolveSpan(text: string, claim: Locator): Span | Failure
export function checkNote(
  output: Evidence & { parsed: Note }, excerpt: string,
): { parsed: Note; ambiguous: boolean } | null
export function checkClause(
  output: Evidence & { parsed: Clause }, excerpt: string,
): { parsed: Clause; ambiguous: boolean } | null
