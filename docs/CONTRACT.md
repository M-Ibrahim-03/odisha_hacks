# PaperShield Second Look · shared contract

Use this agreement for both workflows. The [PRD](PaperShield-PRD.md) defines behavior. C freezes the exact types and one example at kickoff. All owners consume the same example and expected results.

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

Store source text and exact span using zero-based UTF-16 offsets, end exclusive, relative to the current unmodified text. Validate the substring, source ID and revision. If a phrase occurs repeatedly require an unambiguous locator. Display the corresponding human-readable line number. For Document Check use page and excerpt from the local text layer. Missing evidence suspends that claim.

### State transitions

- **Read modes.** Live inference for an edited fictional note or clause. Saved readings for exactly matching bundled input and version. Manual confirmation or correction with an explicit label. An edited input invalidates the previous saved result. No model keys are needed to replay, simulate, inspect and undo.
- **Races.** Change session on reset and increment revision on replacement. New requests supersede prior requests even when the text is identical. Discard late successes, errors and timeouts. Withhold obsolete citations, affected draft and pending findings immediately.
- **Simulation.** Apply a single alternative on an immutable baseline, label the delta and recompute. Selecting another replaces the previous alternative. Undo restores the baseline. A real source edit first exits simulation. Disable drafting in simulation. Exclude 014 from the student's view.
- **Graph.** Each finding points to its own evidence. Keep the receipt path visually anchored when the pair loses relevance. Preserve the withdrawn comparison in a muted explanation until undo. Expose the same reasons on mobile.
- **Testing.** C owns expected transitions. B supplies source text and obtains actual model readings. A uses the same examples for screenshot review. Keep PRD §12 holdouts separate. On release record commit, source mode, human corrections and observed failures.

## Document Check

The student works in a clean **practice draft** session. The two experiences share the evidence conventions, design and cancellation logic. They never share applicant data. Case 027’s submission receipt records a listed attachment. Ananya’s certificate request acknowledgement records an application for a certificate. Neither proves issuance, validity or access. Never use one as the other.

### DC-1 practice packet

The mark sheet, acknowledgement and certificates below are fictional, English, single-page text PDFs. The draft and DC-1 are local text records. The symbol ↵ stands for a line break. Line numbers start at 1. B owns the exact files and local page transcripts. C owns the expected rows. A uses C’s projected states. Keep the sample and picked files on the same reader path.

| Source | Lines in order |
| --- | --- |
| draft | Student name: Ananya Das ↵ Father’s name: Ramesh Das ↵ Roll number: 001274 |
| marks | Class XII Mark Sheet ↵ Student name: Ananya Das ↵ Father’s name: Ramesh Das ↵ Roll number: 001274 |
| pending | Application Acknowledgement ↵ Service requested: Income Certificate ↵ Status: Pending |
| other | Income Certificate ↵ This is to certify ↵ Student name: Ananya Patra ↵ Gross annual family income: ₹3,20,000 |
| match | Income Certificate ↵ This is to certify ↵ Student name: Ananya Das ↵ Gross annual family income: ₹4,50,000 |
| above | Same as match except L4 reads “Gross annual family income: ₹4,50,001” |
| DC-1 | Practice limit: gross annual family income up to ₹4,50,000 inclusive. |

**DC-1 is fictional.** Never mix it with SL-1, present it as a current scheme rule, infer eligibility or label a name discrepancy fraud. The draft has three editable text fields. The amount comes from the income certificate. The limit comes from DC-1.

### Field checks

| Input, starting with marks and the matching draft | D1 mark sheet | D2 draft | D3 certificate | D4 link | D5 annual amount | First action |
| --- | --- | --- | --- | --- | --- | --- |
| No files | needs file | waiting | needs file | waiting | waiting | Add mark sheet |
| pending named income-certificate.pdf | match | match | needs file | waiting | waiting | Replace income file |
| other | match | match | match | review | waiting | Inspect both names at marks L2 and other L3 |
| match | match | match | match | match | at limit | Show remaining checks |
| above | match | match | match | match | above by ₹1 | Compare L4 to DC-1 L1 |
| match with roll 1274 | match | review | match | match | waiting | Restore 001274 or verify the source |
| pending and wrong roll | match | review | needs file | waiting | waiting | Replace income file, keep roll issue visible |
| match without named student | match | match | match | review | waiting | Verify whose certificate this is |
| match with disputed amount | match | match | match | match | review | Inspect L4, no comparison |
| Remove marks after match | needs file | waiting | match | waiting | waiting | Add mark sheet |

1. **Read locally.** Accept one English text page per slot, at most 5,242,880 bytes inclusive. Validate actual PDF and page count. Reject renamed images, damage, encryption, multiple pages and scans with a specific recovery. No OCR. Use the original extracted text for ranges. Store the page number, exact label and line. Inspect raw lines if the text layer is out of order. Missing, repeated or conflicting labels require review.
2. **Recognize content.** “Class XII Mark Sheet” or “Class 12 Mark Sheet” plus a roll label supports D1. A certificate heading plus an issuance statement supports D3. An acknowledgement and pending/request cues indicate a request. A service name or filename alone proves nothing. Mixed issuance and receipt cues require review. Accept “Roll number” and “Roll No.”. Normalize case, spaces and apostrophe style for labels only.
3. **Compare.** Trim outer whitespace and normalize values to Unicode NFC for comparison only. Keep internal spaces, punctuation, case, word order and leading zeroes. D2 groups all differences across three fields. D4 uses explicitly labeled student names on both documents. Missing values never match, even if both are blank. Show the draft field and original line or both pages. Never alter original evidence.
4. **Gate D5.** Require D2, D3 and D4 to match. Use one annual gross family amount in INR, labeled “Gross annual family income” or “Annual gross family income”. Require ₹ or INR, whole nonnegative rupees and valid ungrouped, Indian or international grouping. Validate grouping before removing commas. Use integer arithmetic, reject unsafe integers. Duplicate totals, negative or fractional amounts, monthly periods, malformed numbers and ambiguous labels require review. Compare to 450000 inclusively. Show difference only when supported.
5. **Recompute.** Require current session, slot, revision and job ID. Cancel picker leaves state untouched. On replacement or removal revoke previews and old refs, cancel reading and withdraw dependent matches immediately. Recompute the five checks from current values. Draft edits never trigger PDF parsing. A challenge survives unrelated edits. Restore only after a supported replacement or verified correction with current evidence. A failed job offers retry by eight seconds. Prioritize missing or wrong files in slot order, then unresolved readings, draft discrepancies, student link and amount. Show independent issues once each.
6. **Clear.** Empty the draft and slots, abort work and audio, destroy parser tasks, release object URLs, clear selections and ignore old completions. Switching to review starts a new session. The reviewer’s Reset replay restores 014/027. The student’s Clear session stays empty until an explicit sample choice.

**AI boundary.** Local page text plus label checks suffice for all file checks. On bundled samples only, B may request an additional Gemini field proposal on a previewed, explicitly approved fictional excerpt. Bind every proposal to the current source revision and require the student to confirm. A disagreement blocks its dependent checks. Never transmit picked file bytes, names, extracted values, typed draft fields or paths. No hidden model call on file selection. Where a model never ran, say “Local text check”.

## Optional speech

Only after the core and Document Check pass. C maps the active finding and audience to one versioned, reviewed message ID. A shows the exact message and language before “Listen to this check”. B sends the matching fixed text to Gnani through a private server. The request contains a message ID and allowed language only. Reject arbitrary text. No names, IDs of applicants, amounts, peer facts, file contents, raw notes or editable drafts. No microphone or autoplay.

| Message | Exact English copy |
| --- | --- |
| replace | This page acknowledges a request. Please select the issued income certificate. |
| names | The student names on these two documents differ. Please check that you selected the right certificate. |
| log | The receipt lists an attachment. Please check whether it was available during review. |
| preview | In this simulation, the histories differ. The receipt still needs checking. |

Use a message only if the complete wording is current. The preview message requires simulated expiry with Q1 excluded by history and Q2 still active. Only the log message may appear in the private 027 view, and only with actual Q2 support. Disable unsupported contexts. Stop and invalidate playback on any relevant state, selection, language or audience change. Never replay a stale answer. When the service is unavailable, retain the text. English first, Hindi only after review. Do not claim Odia support.
