import type { Failure, Locator, Reason, Span, WireOut } from "../contracts"

type Note = Extract<WireOut["parsed"], { task: "note" }>

export const reasons: readonly Reason[]
export function resolveSpan(text: string, claim: Locator): Span | Failure
export function checkNote(
  output: Pick<WireOut, "ambiguous" | "qualifiers" | "claims"> & { parsed: Note }, excerpt: string,
): { parsed: Note; ambiguous: boolean } | null
