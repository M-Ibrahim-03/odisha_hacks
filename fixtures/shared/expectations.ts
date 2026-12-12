import type { Status } from "../../src/contracts"

// Test answers from §6. Never use these to decide a finding.
export const expectations = {
  base:        { Q1: "different", Q2: "verify",   Q3: "permitted" },
  expired:     { Q1: "excluded",  Q2: "verify",   Q3: "inapplicable" },
  undo:        { Q1: "different", Q2: "verify",   Q3: "permitted" },
  omitEntry:   { Q1: "different", Q2: "noEntry",  Q3: "permitted" },
  nickname:    { Q1: "different", Q2: "verify",   Q3: "permitted" },
  noHistory:   { Q1: "context",   Q2: "verify",   Q3: "context" },
  unreadable:  { Q1: "excluded",  Q2: "noClaim",  Q3: "inapplicable" },
  unconfirmed: { Q1: "different", Q2: "verify",   Q3: "await" },
  must:        { Q1: "different", Q2: "verify",   Q3: "required" },
  conflict:    { Q1: "different", Q2: "verify",   Q3: "context" },
  office:      { Q1: "excluded",  Q2: "verify",   Q3: "permitted" },
  policy:      { Q1: "excluded",  Q2: "verify",   Q3: "permitted" },
  multi:       { Q1: "context",   Q2: "context",  Q3: "context" },
  equal:       { Q1: "same",      Q2: "verify",   Q3: "permitted" },
  wrongCase:   { Q1: "different", Q2: "mismatch", Q3: "permitted" },
  revision:    { Q1: "different", Q2: "mismatch", Q3: "permitted" },
  later:       { Q1: "different", Q2: "mismatch", Q3: "permitted" },
  noReceipt:   { Q1: "different", Q2: "context",  Q3: "permitted" },
  empty:       { Q1: "different", Q2: "noEntry",  Q3: "permitted" },
  unclear:     { Q1: "context",   Q2: "context",  Q3: "context" },
  // Confirmed expired certificate. Unresolved readings stay in context.
  negated:     { Q1: "excluded",  Q2: "noClaim",  Q3: "inapplicable" },
  stale:       { Q1: "context",   Q2: "context",  Q3: "context" },
  edited:      { Q1: "context",   Q2: "context",  Q3: "context" },
  unavailable: { Q1: "context",   Q2: "context",  Q3: "context" },
} as const satisfies Record<string, Status>
