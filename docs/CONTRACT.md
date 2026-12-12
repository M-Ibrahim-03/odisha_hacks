# How the three pieces fit

**Proposed agreement for the team to ratify in planning.** Use PRD §§6–9 as the behavioral reference. This document describes data and responsibilities. The foundation task will define the exact TypeScript types once, with examples that compile against them.

## One route from a file to a decision

1. **A → C.** The user edits a draft field, selects or removes a file, challenges a reading, asks for a check or clears the session. A emits an intent. C owns the single current session, pending state and revisions.
2. **C → B.** A read request contains the current session ID, slot, slot revision and local file. B reads only that file. A cancel in the picker creates no request. Replacing, removing or retrying invalidates the previous revision.
3. **B → C.** Return the same request identity, a recognized type or ambiguity, the original labeled lines, page and preview information, and any typed read failure. Return the observed values even if they disagree. Keep roll numbers as strings. A receipt can be detected without trusting its filename. B never declares a student eligible.
4. **C → A.** Publish a consistent snapshot with ordered checks, evidence references, blockers, source references and allowed corrective actions. A renders the same snapshot in all views. Selecting a node resolves its evidence from this snapshot. A controls view state such as focus, selection and zoom.
5. **On replacement.** C withdraws prior evidence and affected findings immediately. B releases obsolete read resources when cancelled. C accepts only the active session and slot revision, including errors and late timeouts. Recompute against the latest draft. A removes obsolete excerpts and keeps focus near the repair.

## Decisions to freeze before parallel implementation

| Shared item | Minimum agreement |
| --- | --- |
| Draft | Student name, father’s name, roll number, draft revision. Keep raw text and leading zeros. |
| File slot | Mark sheet or income certificate. A slot with an unreadable file is distinguishable from an empty one. |
| Reading | Session, slot and revision, document type, candidate fields with unique evidence IDs, raw text, interpreted value if safe, page, optional region and disposable preview reference. Preserve conflicting candidates. |
| Finding | C1–C5 ID, state, reason, evidence IDs, missing prerequisites, source or heuristic label, remedy and target. Identify the field to edit or slot to replace. |
| States | Reading, Needs file, Review, Above limit, Waiting, Matches. “Mismatch” may explain Review. It is display copy. |
| Presentation | Use the PRD order and group repeated fixes. Keep all five checks accessible. The graph can collapse matching checks. A dotted connection represents an unresolved prerequisite. |
| Cleanup | C invalidates jobs, clears IDs and state and coordinates disposal. B supplies cancellation and preview cleanup. A clears file inputs, selections and local previews. |

## Agree on these examples together

Use Ananya Das, father Ramesh Das, roll 001274 and a matching mark sheet. Vary one input at a time unless stated. Share one set of expected results across all three owners.

| Change | Expected result |
| --- | --- |
| Receipt in the income slot | C1 and C2 match. C3 needs a replacement. C4 and C5 wait. One action. |
| Issued certificate for Ananya Patra and draft roll 1274 | C2 and C4 need review. C5 waits on both. C1 and C3 match. |
| Replace that certificate with Ananya Das at ₹4,50,000 | C4 matches. C2 still needs review. C5 still waits. |
| Restore 001274 | All five match. Reuse the current readings. Keep the manual checks visible. |
| Replace with ₹4,50,001 for the same student | C5 shows Above limit by ₹1. |
| A receipt read completes after a more recent matching certificate | Ignore the receipt. Never restore an old preview or amount. |
| Parent-only name or image-only PDF | Parent-only certificate requires C4 review. A scan with no text requires review at the affected slot. C5 waits in both cases. |

C owns shared example records and expected findings. B supplies practice PDFs and proves their extracted records match the examples. A develops against the same examples and then uses the actual assembled app. Keep the six unseen evaluation packets from PRD §12 separate from these development examples.

## When a boundary is wrong

Post one small request in the issue. Example — “B found two candidate amounts. C needs to preserve both so A can show both lines. Proposed example and expected C5 Review attached.” C coordinates a small shared change and tests with the affected owners. Merge that change first. Each teammate updates from main and continues. Never maintain private copies of the shared data types.
