# PaperShield Second Look · shared contract

Use this agreement to plan the first integration. The [PRD](PaperShield-PRD.md) defines behavior. C freezes the exact types and one example at kickoff. All owners consume the same example and expected results.

## The practice packet

**Policy SL-1, fictional.** “At first review, when the window is open, applicants missing income proof may correct the omission.” One policy version, one correction route and one type of proof. A reviewer confirms that income certificate and family income proof refer to this scheme’s single requested document.

| Facts | 014 | 027 |
| --- | --- | --- |
| Scheme, cycle, review office, policy | Practice grant, 2026, Desk A, SL-1 | Practice grant, 2026, Desk A, SL-1 |
| Reviewer note, line 1 | Income certificate missing. | No proof of family income attached. |
| History at review | First review, window open | First review, window open |
| Action | Returned for correction, historical | Permanent rejection, proposed |
| Submission | 014-v1 | 027-v1 |
| Additional evidence | Outside the receipt check | 027-v1 receipt, line 2, “Income certificate listed.” |

For reproducible timing use 10 December 2026 at 10:00 IST for receipt 027-v1 and 11 December at 10:00 IST for the proposed decision. The baseline fictional window closes 12 December at noon. The alternate history records a final notice on 10 December at noon with deadline 11 December at 09:00. Freeze the case clock at decision time. Preserve the original history. These timestamps are invented for the demo.

## Replay truth table

Each row starts from baseline unless indicated. Actions change facts in memory. The application recomputes the findings. For the two headline questions, count only active investigative flags.

| Input change | Q1 · Different treatment | Q2 · Attachment listed | Q3 · Practice rule |
| --- | --- | --- | --- |
| Baseline, confirmed evidence | Flag pair | Check upload log | Correction permitted |
| Simulate final notice expired for 027 | Exclude pair, history differs | Check upload log | First-review clause inapplicable |
| Undo | Flag pair | Check upload log | Correction permitted |
| Simulate receipt without the entry | Flag pair | No supporting entry | Correction permitted |
| Change a display nickname | Flag pair | Check upload log | Correction permitted |
| Remove 027 history | Needs context | Check upload log | Needs context |
| Confirm “Received but unreadable” as the sole 027 reason | Exclude pair, reasons differ | Missing-file claim absent | Clause inapplicable |
| Unconfirmed practice policy interpretation, same version known | Flag pair | Check upload log | Await confirmation |
| Confirm “must” in a revised practice clause shared by both | Flag pair | Check upload log | Correction required under that fictional clause |

Two records with equal actions yield no Q1 alert. Match both cases exactly on scheme, cycle, office, policy version, sole confirmed reason, document type, stage and opportunity state. Reject self-pairs. A known material difference excludes the pair. Otherwise unknowns block the comparison. If both stages are later reviews, require the same documented correction opportunity history. A comparable pair supplies a reason to investigate only.

For Q2, require the same case ID, same submission revision, matching document category, confirmed missing claim and a receipt entry at or before the proposed decision. A different case, version or later upload cannot establish the tension. Distinguish unavailable evidence from an available receipt with no entry. Never infer document quality from an entry.

## Data and ownership

| Boundary | Agreed fields and operation |
| --- | --- |
| A to C | Intent with case/source ID, action and value. Select, replace note, request read, confirm, challenge, simulate one change, undo, return to actual, open draft or reset. A owns only view state. |
| C to B | Session, source ID and revision, request ID, task kind, mode, exact practice excerpt. C provides cancellation. B releases work and returns either typed failure or reading. |
| B to C | Echo identifiers. Return raw excerpt, source location and exact quote per proposed fact. Include candidate category, qualifiers, mode and ambiguity. Treat text as data. |
| C to A | Snapshot with two cases, active evidence references, Q1–Q3 statuses, reasons, changed fields, graph paths, active scope, and allowed next actions. A never recalculates findings. |
| Student draft | C builds an allowlisted view of actual 027 facts only. A offers an editable draft. Clear and revalidate on changes. Keep 014 and all hypothetical values outside the draft and its copy action. |

### AI boundary

Recognize missing, unreadable, expired, present, other and uncertain. Preserve negation. Unresolved multi-ground notes require review. A short notice yields one proposed conjunction of reason, review stage, window, action and modality. Mixed or unhandled exceptions require review. Expose the exact source, accepted category and any human edit. Wording alone cannot establish context or outcomes.

Store source text and exact span using zero-based UTF-16 offsets, end exclusive, relative to the current unmodified text. Validate the substring, source ID and revision. If a phrase occurs repeatedly require an unambiguous locator. Display the corresponding human-readable line number. For optional PDF input use page and excerpt. Missing evidence suspends that claim.

### State transitions

- **Read modes.** Live inference for an edited fictional note or clause. Saved readings for exactly matching bundled input and version. Manual confirmation or correction with an explicit label. An edited input invalidates the previous saved result. No model keys are needed to replay, simulate, inspect and undo.
- **Races.** Change session on reset and increment revision on replacement. New requests supersede prior requests even when the text is identical. Discard late successes, errors and timeouts. Withhold obsolete citations, affected draft and pending findings immediately.
- **Simulation.** Apply a single alternative on an immutable baseline, label the delta and recompute. Selecting another replaces the previous alternative. Undo restores the baseline. A real source edit first exits simulation. Disable drafting in simulation. Exclude 014 from the student's view.
- **Graph.** Each finding points to its own evidence. Keep the receipt path visually anchored when the pair loses relevance. Preserve the withdrawn comparison in a muted explanation until undo. Expose the same reasons on mobile.
- **Testing.** C owns expected transitions. B supplies source text and obtains actual model readings. A uses the same examples for screenshot review. Keep PRD §12 holdouts separate. On release record commit, source mode, human corrections and observed failures.
