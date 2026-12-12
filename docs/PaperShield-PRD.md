# PaperShield Second Look

**Product requirements · v3.0 · 12 December 2026**
HackOdisha 6.0 · Open Innovation · Three developers · Design stage

> Two records cite missing proof. One gets a second chance. The other faces rejection. What would make that difference reasonable?

PaperShield helps students check their files before submitting and reviewers check proposed decisions before sending them. Both can inspect the evidence and see what changes when a mistake is corrected.

A scholarship reviewer sees two decisions side by side. An AI reader links the differently worded reasons to their original lines. The video changes one fact in front of the viewer. The comparison falls away, yet the student’s submission receipt still deserves a closer look.

### Reading guide

| Sections | Team decision |
| --- | --- |
| 1-2 | The Odisha evidence, audience and product focus |
| 3-5 | Opening shot, reviewer experience and live reversal |
| 6-9 | Functional requirements, AI, comparison logic and evidence |
| 10-12 | Acceptance cases and a blind test of the claims |
| 13-15 | Team ownership, film script and submission |
| 16-17 | Document Check and the optional voice explanation |

**Design status.** The images are concepts. Cases 014 and 027, Ananya’s draft, both practice rules and all outcomes are fictional. The target is a 140-second film, a self-contained deck and a repeatable repository walkthrough.

## 1. Who gets a second chance?

A scholarship reviewer has a queue of decisions to check before notices go out. One record says an attachment is missing. A second appears to describe the same problem in different words. Only one student gets an opportunity to correct it. A staff member needs to know whether the difference has a documented explanation.

### Why this belongs in Odisha

India’s Comptroller and Auditor General examined Odisha post-matric scholarship applications from 2017–21. The audit reported inconsistent treatment and gaps in criteria for temporary and permanent rejection. These are historical aggregates from the audit. [CAG report, section 4.5.3, table 4.7, printed pages 35–36](https://cag.gov.in/uploads/download_audit_report/2023/Consolidated-Audit-Report_DBT-0651c1cabe41487.56534472.pdf#page=57)

| Recorded reason | Temporary rejections | Permanent rejections |
| --- | --- | --- |
| Incomplete application | 37,867 | 702 |
| Required document missing | 12,451 | 91 |
| Wrong bank details | 13,939 | 173 |
| All six categories in table 4.7 | 81,894 | 1,117 |

**Interpretation.** The two counts for missing documents motivate an investigation. The table alone cannot establish that any two applicants had identical circumstances, which decision was correct or what happens today. The app uses fictional cases to demonstrate how an inquiry could work.

### The human outcome

**Reviewer.** See exactly which fact makes the comparison relevant, locate the original words and decide what to verify before issuing a notice.

**Student.** Before submission, compare a practice draft, mark sheet and income certificate. After review, get a specific request that a reviewer can act on, such as checking an attachment log. In student view, see only evidence from the student’s own file.

**Success.** In one minute a new viewer can say why a case deserves attention, what fact changes that judgment and which question is still open.

## 2. What earns a place on stage

Upload checkers such as [ScholarSense AI](https://github.com/Shalinihr1402/ScholarSense-AI-) address similar document problems. Our demonstration asks a viewer to change one piece of evidence and predict which conclusion should disappear. The same test works before submission and during review.

| Priority | Deliverable | Proof for judges |
| --- | --- | --- |
| P0 · Stage | Art-directed opening, reproducible sample, live AI reading of a fictional reviewer note, two cases, exact excerpts and a clickable evidence map. | Change the wording. Inspect which source text supports each connection. |
| P0 · Reversal | Separate comparison and receipt findings, a replayable change, undo and a student-safe review draft. | One signal retracts while another persists. The original record stays inspectable. |
| P0 · Policy | Extract one narrow correction rule from a short fictional notice. Show source and confirm before applying it. | A different rule changes the suggested next step independently. |
| P1 · Document Check | Deliver the focused five checks in §16, including actual file replacement. | See a renamed acknowledgement, a different student and a corrected certificate in sequence. |
| P2 · Gnani, last and optional | Read a verified next step aloud on request. | A change stops stale speech. Silent playback remains sufficient to understand the demo. |

**Scope.** Spend the first design effort on a striking, usable comparison and its transition. Use one practice correction clause and a separate fictional income exercise. Keep sessions in memory. Defer cohorts, ranking, general OCR, exports and elaborate 3D. Accounts, production queues, government integrations, general legal advice, arbitrary document parsing and a multi-scheme platform fall outside this build.

**Fallback.** If one P0 capability fails, label the reduced demo accurately. Preserve clickable evidence and the simulation control. Cut breadth before visual legibility or correctness.

## 3. The opening comparison

**Proposed headline.** “Same stated reason. Different outcomes.” The outcome for 027 is a proposal awaiting review. Make that distinction visible everywhere, including the stage recording.

| Case 014 · prior record | Case 027 · proposed decision |
| --- | --- |
| “Income certificate missing.” | “No proof of family income attached.” |
| First review. Window open. | First review. Window open. |
| Returned for correction | Permanent rejection proposed |

**What connects them?** Both belong to the same fictional scholarship, cycle, policy version and review office. Each record lists one ground. A reviewer confirms that the phrases refer to the same missing proof under this practice policy. PaperShield highlights the two exact phrases and asks what explains the difference.

**What else should we check?** A receipt for case 027 lists an income certificate. A second finding asks for the upload log to be checked. Call these two questions “Different treatment” and “Attachment listed”. The receipt establishes a recorded entry. Whether the file was readable, complete and valid remains open.

**Primary action.** Choose “Test another explanation”. Any viewer can change the review history, change an unrelated detail or provide a different receipt. All three options must run through the same evaluation logic.

## 4. The review journey

Open the investigation in one click. Keep the fictional-data label and AI source mode visible on every screen.

| Surface | What the reviewer does | What must happen |
| --- | --- | --- |
| Landing | Select “Investigate case 027”. | The cobalt folders open into the same two case records. Offer a direct path past motion. |
| Investigation | Edit a short fictional reviewer note or load a sample. Inspect the AI reading. | Highlight its exact evidence. Allow confirmation, correction with a source, or uncertainty. |
| Pair view | Select one matching fact or a distinguishing fact. | Show both source excerpts and the field being compared. Explain unavailable facts. |
| Evidence map | Select “Review history” or “Attachment record”. | Trace the corresponding path to the originals. Highlight only the relevant nodes and lines. |
| Simulation | Select a change, inspect the difference and undo. | Show the old and simulated value. Update only affected results. Never overwrite the original case. |
| Student view | Open the verification request after returning to the actual record. | Show case 027 evidence only. Let the user edit and copy a draft. Sending is a human action outside the prototype. |

A quieter **Check practice files** link opens Document Check without a reviewer record. Switching workspaces starts a clean session after warning about unsaved changes. The optional voice control belongs inside an existing explanation.

### Copy for a real moment of uncertainty

When a note says “income proof unacceptable,” ask “Was it missing, unreadable or rejected for another reason?” The reviewer can open the underlying note or leave it unresolved. A vague reason must never silently become “missing”.

**Small screens.** Stack the two notes. Put the selected question and source lines above its action. Preserve all evidence through a list even when the graph is collapsed. Test long phrases and keyboard focus.

## 5. The fact that changes the story

> Show the reversal within 30 seconds. When a plausible distinction appears, withdraw precisely the comparison that relied on the old fact.

The practice timeline has two selectable histories. “First review” means the initial correction opportunity is open. “Final notice expired” means a prior notice was issued and its correction deadline passed. The selector changes one timeline record. Stage and window are derived together to prevent contradictory states.

| Intervention | Expected visible change |
| --- | --- |
| Select final notice expired for 027. | Withdraw the pair comparison. Retain the attachment question. Re-evaluate the policy suggestion. |
| Change only a display nickname. | Keep the findings identical. This field never participates in comparison. |
| Undo, then replace the receipt with one that omits the entry. | Restore the comparable pair. Withdraw receipt support. Absence from a receipt alone cannot prove a file was missing. |

**Presentation rule.** A simulated timeline can explain why the records differ. It cannot establish that the proposed rejection was correct. “Back to actual case” restores the source-backed results before drafting.

## 6. Functional requirements

Demonstrate FR01–FR16 through the ordinary interface. Show FR17 only if tested. A owns visible behavior, B owns reading and C owns the decision state. Acceptance cases are in sections 10 and 11.

| ID | Capability | Acceptance condition |
| --- | --- | --- |
| FR01 | Start | One action opens 014 and 027 in labeled replay without a login or key. Display the case status, source mode and anonymized audit reference. AT01. |
| FR02 | Read | A live model reads a new fictional note. Show the quoted span and proposed reason. Reject unsupported evidence. AT02–AT04. |
| FR03 | Policy | Show the source clause and parsed condition, action and modality. A reviewer confirms it or leaves it unresolved. AT05–AT06. |
| FR04 | Compare | Compare documented reasons and relevant facts. Expose exclusions and unknowns. AT01, AT07–AT09. |
| FR05 | Verify receipt | Bind the receipt to the same case, submission and document category. Explain any tension. AT10–AT11. |
| FR06 | Inspect | Each finding opens the supporting sources through the list and the evidence graph. AT12. |
| FR07 | Simulate | Preview a different timeline, retain independent evidence and undo. AT13–AT15. |
| FR08 | Draft | Generate an editable source-backed verification request from actual own-case evidence. AT16. |
| FR09 | Correct | Allow a reviewer to challenge or replace a reading. Clear stale dependent output immediately. AT04, AT17. |
| FR10 | Recover | Handle a failed model call, late results and reset. AT17–AT19. |
| FR11 | Present | Support the complete laptop demo and a readable stacked phone path, with reduced motion and keyboard support. AT20. |
| FR12 | Label | Distinguish live inference, replay, manual corrections, hypothetical facts and practice policy throughout. AT05, AT14, AT16, AT18. |
| FR13 | Read practice files | Inspect real supported pages and samples through the same content rules. Reject unsupported files safely. AT21, AT25, AT26. |
| FR14 | Compare details | Show draft differences and the two student names with citations. AT22, AT23, AT28. |
| FR15 | Check the amount | Gate the comparison on identity and document checks. Preserve the printed amount and practice rule. AT24, AT25. |
| FR16 | Replace safely | Recompute affected checks, preserve independent results, clear private data and suppress stale completions. AT26–AT28. |
| FR17 | Speak a verified finding, optional | Require explicit playback and a current, approved summary. Text remains available. AT29–AT30. |

## 7. AI with a visible job

The language model reads free text. It proposes what the words mean and points to the passage. A reviewer confirms the interpretation. Code then compares the facts. A viewer can replace a sentence without editing a form full of classifications.

### Two review tasks

| Input | Expected reading |
| --- | --- |
| “The family earnings certificate was left out of the packet.” | Propose missing income proof and quote the phrase. Confirm that the scheme calls this the same document. |
| “Proof of income was received but cannot be read.” | Propose unreadable. Exclude it from a pair about an absent file. |
| “The certificate is not missing. It is expired.” | Propose expired. The word “missing” by itself is insufficient. |
| “At first review, when the window is open, applicants missing income proof may correct the omission.” | Propose a discretionary correction action conditioned on that reason, stage and window. Present the clause for confirmation. |

**Policy scope.** Use one short, clearly labeled fictional practice notice. Support one condition group and a single action with explicit “may” or “must”. A reviewer can inspect which conditions matched. Unsupported exceptions, unclear scope, conflicting clauses or an unconfirmed reading suspend policy advice. Never execute model-generated code.

**Evidence checks.** Require source ID, revision and an exact, locatable quote for every proposed claim. Reject fabricated quotes and ambiguous occurrences. Quote matching proves location. A human checks meaning, including negation, qualifiers and whether the source covers this case. Mark corrections as manual.

**Live versus replay.** Build one working inference path. Make a fresh paraphrase the proof. If unavailable, offer a clearly labeled saved reading of the exact bundled source. New text requires a fresh read or human review. Record model, latency and failures for the rehearsal.

**Document fields.** Local text extraction and explicit label checks power the file path. If time allows after local checks, B can demonstrate Gemini proposing fields on a bundled fictional page after consent. Every proposed value needs an exact line and human confirmation. Never send a picked PDF, its text or a typed student draft to the hosted model. Show the actual method used.

## 8. Three independent questions

The decision engine emits three findings. The two investigative questions drive the headline. The policy hint has its own label and stays outside the count. A human decides what action to take.

| Question | Required facts and behavior |
| --- | --- |
| Q1 · Are the records comparable? | Require different case IDs, the same scheme, cycle, office, policy version, confirmed sole reason and document type, and equivalent review history at the decision time. Require known outcomes. If aligned and actions differ, flag the unexplained difference. |
| Q2 · Does the receipt raise a question? | Require a confirmed missing-file claim and a receipt for the same case and submission version listing that document at or before the proposed decision. If both exist, ask to verify the log. A receipt alone cannot establish validity. |
| Q3 · What does the practice policy allow? | Use the active confirmed clause and facts of 027 only. Show the exact wording and preserve discretion. If conditions fail, state which are unmet. If evidence is incomplete, leave the question open. |

### Handling missing facts

A known material difference excludes a pair. Otherwise a missing, ambiguous, disputed or multi-ground fact requires review. The same action on matching facts yields no outcome difference. A change from comparable to excluded retracts Q1. Keep its previous rationale in the change view only.

**Independent evidence.** Q1 compares the documented grounds. A receipt entry can question the proposed decision without rewriting those grounds. A change to 014 cannot alter 027’s receipt. If a reviewer revises the actual missing-file classification, recompute every finding that uses it.

**Future cohort, outside this release.** Compare 027 against each fictional record. Apply the same gates first. Show all comparable outcomes and exclusion counts, including agreements. Sort deterministically by case ID within each group. Do not pick only the most dramatic pair.

## 9. Evidence and privacy by design

The hackathon build needs one session, a small collection of fictional records and a single model adapter. Reuse the same findings for the graph, mobile list and review draft. See the repository contract for event and ownership conventions.

| Record | Minimum information |
| --- | --- |
| Source | Case, submission, policy or timeline ID, revision, exact text and observable location such as line number or page. |
| Fact | Normalized category, raw value, evidence references, extraction mode, confirmation and uncertainty. Keep each interpretation separate from original text. |
| Decision | Proposed or historical status, action, decision time, reason and active context. Distinguish the proposed action from a final outcome. |
| Finding | Question ID, status, rationale, supporting and blocking evidence, suggested action, actual or simulated scope. |
| Simulation | Original snapshot ID, selected timeline or other change and affected findings. Clear on source replacement or reset. |

**Privacy.** Use only fictional records, practice PDFs and short editable fictional text. If hosted inference is used, show what leaves the device before sending. Limit it to the approved excerpt. Keep credentials server-side. Public replay runs from bundled, version-matched readings and recomputes the reasoning locally. Keep case text out of logs and URLs. With a local model, test the actual laptop before relying on it.

**Recovery.** Increment a source revision on each replacement or retry. Discard obsolete jobs, quotes, pending confirmations and linked drafts. Accept results only for the active session, revision and request. Disable copy while the current draft is invalid. On reset, clear local state, selected files and pending work.

**Student isolation.** Build the draft from allowed facts for 027 alone. Check its content for references to 014. Give the student a practical next step. “My submission receipt lists an income certificate. Please check whether that attachment was available when my application was reviewed.”

## 10. Acceptance cases for reasoning

Use a development pair with the same fictional office, cycle, scheme, policy and first-review history. Each has one confirmed missing-income-proof reason. Case 014 was returned for correction. Case 027 faces permanent rejection. A matching receipt for 027 lists the proof. The confirmed practice clause permits correction. Reset between cases.

| ID | Test and owner | Required observation |
| --- | --- | --- |
| AT01 | A · Start replay signed out with no API key. | Proposed and historical actions are legible. Q1 and Q2 both require attention. Q3 shows discretion separately. |
| AT02 | B · Type a new paraphrase in live mode. | Show the model’s proposed reason with its exact source words. Confirm to compare. |
| AT03 | B · Provide a negated missing claim and an unreadable document note separately. | Neither becomes a confirmed missing claim automatically. Inspect the true reason or abstain. |
| AT04 | B · Invent a quote, repeat a phrase in two contexts or dispute a reading. | Reject unsupported locations. Require disambiguation or review and suspend affected conclusions. |
| AT05 | C · Confirm a practice clause that says “may”. | Advice appears only after confirmation and preserves discretion. Show the source. |
| AT06 | C · Introduce conflicting policy clauses. | Suspend Q3. Keep Q1 and Q2 if their independent facts and common policy version remain established. |
| AT07 | C · Change the policy version or office for 014. | Exclude this pair. Name the reason and leave 027’s receipt intact. |
| AT08 | C · Remove review history or add an unresolved second ground. | Require more information before claiming equivalence. |
| AT09 | C · Give both records the same action. | Suppress the differing-outcomes alert. Maintain any independent attachment question. |
| AT10 | C · Match the earlier receipt to 027. | Link both lines. Ask for verification of availability. Avoid declaring the certificate valid. |

## 11. Acceptance cases for the demo

Repeat through the main controls on the demo laptop. Verify the active evidence, the words in the inspector and the state after undo. Record the build ID and mode with each result.

| ID | Test and owner | Required observation |
| --- | --- | --- |
| AT11 | C · Try another case’s receipt, a different submission, a later timestamp and a receipt without the entry. | Exclude mismatched evidence. An omitted entry leaves no supporting receipt. Never infer absence solely from it. |
| AT12 | A · Select Q1 then Q2 from graph and list. Reset replay. | Highlight only linked excerpts. List and graph agree. Reset restores both initial questions. |
| AT13 | C · Simulate the expired final notice. | Withdraw Q1, retain Q2 and show that the first-review policy condition no longer applies in this simulation. |
| AT14 | A · Undo and inspect actual records. | Original findings and citations return. Simulated values never appear in the actual record. |
| AT15 | C · Change only a display nickname. | Same findings and source references. No invented effect. |
| AT16 | A · Draft during simulation, then return to actual review. | Require return to actual facts. Show the editable 027 request with its evidence and zero details from 014. |
| AT17 | B · Replace a note twice. Complete the oldest job last. | Only the latest reading can populate a finding. Previous citations and drafts disappear immediately. |
| AT18 | B · Disconnect the AI service. | Clearly label failure. Saved readings apply only to exact bundled inputs. Edited text stays unresolved. |
| AT19 | C · Clear the session mid-read. | No old evidence returns. Sample restart uses a fresh session. |
| AT20 | A · Run at 360 px and laptop width with keyboard and reduced motion. | Source text, simulation, undo and draft stay reachable. Compare full strings without clipping. |

### Acceptance cases for Document Check and optional voice

| ID | Test and owner | Required observation |
| --- | --- | --- |
| AT21 | B · Load the fictional draft, mark sheet and an acknowledgement renamed income-certificate.pdf. | D1 and D2 match. D3 asks for an issued certificate. D4 and D5 wait. Inspect the heading. |
| AT22 | A · Change roll 001274 to 1274, blank the father’s name, then restore each. | D2 shows both differences and preserves zeroes. D5 waits, then recalculates without rereading either file. |
| AT23 | C · Replace the acknowledgement with a certificate naming Ananya Patra. Then try a parent-only certificate. | Show both student lines for the mismatch, or request a link for the missing name. No amount comparison or fraud claim. |
| AT24 | C · Use Ananya Das certificates with INR 449999, ₹4,50,000 and ₹4,50,001. | D4 matches. D5 shows below, at, then ₹1 above the practice limit. Show both amount and rule. |
| AT25 | B · Try a scan, a mixed heading, two totals, a monthly value and ₹4,5,000. | Explain the unsupported reading. No guessed names, document types or amounts. |
| AT26 | B · Try encrypted, damaged, renamed image, two pages, exactly 5 MiB and one byte over. | Only supported one-page text PDFs within the inclusive cap proceed. Preserve the other slot. |
| AT27 | C · Cancel a picker, then replace twice and finish the oldest read last. Challenge the final amount and edit the draft. | Cancel changes nothing. Clear stale results immediately. Only the newest source counts. Challenge persists until resolved. |
| AT28 | A · On phone and keyboard, fix a name using a replacement, clear mid-read, then return to 027 offline. | Evidence and focus follow the fix. No local file contents leave the device. No stale audio, document, Q1/Q2 change or peer details. |
| AT29 | B · Optional. Request an approved English explanation, then Hindi if reviewed. Deny access or disconnect. | Preview and speech convey the same verified issue. Only approved generic text leaves the server. Text always works. |
| AT30 | C · Optional. Stop, replace, undo, switch views or reset during synthesis and playback. | Cancel audio and discard late responses. No autoplay, peer data, drafts, simulated claims presented as actual, or key in client. |

## 12. Evidence for the judges

Before the demo, freeze a build and let someone other than the reader developer provide new examples. Keep expected labels separate until after the first run. The following are proposed targets. Publish observed counts, including misses.

| Experiment | Method | Report |
| --- | --- | --- |
| Does AI help? | Use 12 fresh notes. Include four missing-proof paraphrases, four other conditions and four ambiguous cases. Compare a literal search for “missing” with the model before reviewer correction. | Correct labels, misleading missing predictions, abstentions and quotes found, each out of 12. Record the model and the input set. |
| Can it back down? | Use six unseen pairs. Two have unexplained differences, two have different review histories, one has unknown history and one has identical actions. | Count correct Q1 outcomes out of six. Target zero unsupported alerts. Report misses even if zero cases were flagged. |
| Are the findings independent? | Run history change, nickname change and receipt removal, undoing each. | Expected Q1 and Q2 transitions for each. Target all three correct and full restoration. |
| Can a viewer follow it? | Show the opening and reversal to three peers without narration. Ask what changed and what still requires verification. | Count correct explanations. If fewer than two understand, simplify the copy and rehearse again. |

For Document Check, run the receipt, wrong name, matching amount and ₹1 excess in sequence. Report observed transitions out of four and whether the input was a real practice PDF or bundled text. Log optional voice separately.

**Show your work.** Put a tiny “How we tested” link in the review footer. Display the sample size, synthetic nature, model mode and first-run results. Include a difficult example where the model abstained or got it wrong if observed. Avoid claims about scholarship outcomes or statewide accuracy.

**Timing.** Measure five warm runs and one cold start. Aim to open the sample within two seconds on the presentation laptop. Give the reader a visible fallback at eight seconds. Keep simulation local and aim for visible feedback within 200 ms.

## 13. Three people, one demo

Devfolio lists the event end as **12:00 noon IST on 13 December 2026**. Recheck any earlier participant cutoff when planning. Use the earlier time as T. The milestones below are internal targets. [Official schedule](https://hackodisha-6a.devfolio.co/schedule) · [Open prizes](https://hackodisha-6a.devfolio.co/prizes)

| Owner | Work in parallel | First shared proof |
| --- | --- | --- |
| A · Visual experience | Design the actual comparison and reveal first. Build the folder opening, paths, mobile list, draft, document comparison and controls. Direct the film and slide visuals. | Choose a finding, show its evidence and animate withdrawal while another stays visible. |
| B · AI and records | Prepare practice notes, PDFs and both kinds of receipts, then run live extraction with quote verification and a labeled fallback. Capture live inference and run the language tests. | A new paraphrase is recognized or left for review. A fabricated quote is rejected. |
| C · You | Own the shared boundary, Q1–Q3, D1–D5, revisions, simulation and assembly. Verify the replay and repo instructions. | Show two independent findings. Change one fact, retract exactly one and undo. |

**First 15 minutes.** Agree on baseline facts, expected outcomes and the three-way handoff. C shares one minimal example. A works from the same example while B tests real inference.

**First integration, within 90 minutes if possible.** Connect a real note, a confirmed fact, an evidence line and a reversible change through the controls shown in the recording. Track which piece still runs on prepared data.

**T-8h.** Freeze storytelling features and record a backup. **T-6h.** Run blind tests and capture the final build. **T-4h.** Finish editing, export slides and test signed-out replay. **T-1h.** Team admin confirms submission. If a milestone has already passed, compress scope immediately. Protect rehearsal time.

## 14. The 140-second film

**Creative brief.** A reviewer may watch on mute, scrub ahead or open the repo first. The opening 30 seconds must carry the entire argument. Use the same case IDs, state labels and visual transition across the recording, slides and sample.

| Time | Picture | What the viewer learns |
| --- | --- | --- |
| 0:00–0:08 | 014 and 027. One return, one proposed rejection. | Two students face different consequences for the same recorded issue. |
| 0:08–0:30 | Trace two notes and the receipt. Change 027’s history in one continuous take. | One comparison disappears. The receipt is still worth checking. |
| 0:30–0:40 | Show the audit row and historical dates. | A real audit motivates a fictional investigation. |
| 0:40–1:02 | Read and confirm a fresh paraphrase. Try a negative control. | A human checks the model’s words. |
| 1:02–1:12 | Confirm the practice clause. | “May” preserves discretion. |
| 1:12–1:28 | Restore history, remove the receipt entry, undo and change the nickname. | Only the relevant evidence changes the result. |
| 1:28–1:38 | Return to actual 027 and open the private request. | A student can ask one precise question. |
| 1:38–1:54 | Cut to “Before submission · Separate practice draft”. Replace a receipt, spot a name mismatch, then fix it. | Verification can prevent an earlier mistake too. |
| 1:54–2:06 | Show real results and a difficult case. | Viewers see actual limits and test counts. |
| 2:06–2:20 | Open the repo signed out, run replay and end on the two folders. | Viewers can repeat the experiment independently. |

**Run of show.** Use docs/SHOWCASE.md for narration, slide content, capture instructions and the reproduction test. 2:20 is an editorial target. Check the submission form before export.

## 15. Release and scope cuts

### The first impression

Use the two outcomes as the cover. Keep the proposed rejection clearly labeled. Within the first few seconds a viewer should see the student consequence, the practice label and the main action. Keep the source panel and judge control visible together on a laptop.

### What earns a place in the recording

**Evidence.** Check AT01–AT28 and any enabled voice cases AT29–AT30 on the selected build. A false allegation, fabricated quotation, cross-case disclosure or stale finding blocks that path until corrected. Record which cases passed, failed or were skipped.

**Reliability.** Keep a locally runnable build with clearly identified saved readings and a captioned recording. Test after disconnecting the network. The UI must distinguish inference from replay on the first screen where it matters.

**Presentation.** Require a visible before-and-after change, an undo, accessible source lines and a private student draft. If the graph is fragile, use two fixed rows with selectable connections. Preserve direct access to the evidence.

### Cut in this order

Cut voice first, then the optional Gemini document pass and decorative motion. Fall back to bundled practice text if the PDF path fails. Keep the art, paired notes, a recorded AI read, evidence paths and reversible replay. If policy extraction fails, label the practice clause as manually configured and report the missing capability.

### Submission

The team admin checks the participant brief, event timing, attribution, AI disclosures and team membership. Include the repository, working demo, screenshot of the live pair, short video, test results, limitations and original sources. Check public links signed out and verify the submission status. [Devfolio submission guide](https://guide.devfolio.co/docs/guide/participating-in-hackathons/project-submission)

**After the event.** Real institutional use would require partner validation, lawful data access, security and policy review. The hackathon scope ends at a fictional, human-reviewed demonstration.

## 16. Document Check before submission

**Ananya has selected both files. One file is a receipt for requesting a certificate.** Opening the original page answers a question that a filename cannot. Does this file actually contain the proof the application asks for?

This is a separate fictional practice draft. It has no connection to the files in case 027. The common idea is to show the original words, let the person challenge the reading, then update only what depends on those words.

### The student’s path

1. Choose **Check practice files**. Show “Fictional files only”. Start from the sample or type a student name, father’s name and Class XII roll number. The two file slots are **Mark sheet** and **Income certificate**.
2. Choose **Check files**. The sample offers `income-certificate.pdf`. Inspect its heading, “Application Acknowledgement”. The next action is **Replace income file**. The receipt shows a request was made. It contains no proof of the family’s income.
3. Choose the practice certificate naming Ananya Patra. The mark sheet says Ananya Das. Put the two source lines together and say **“The student names differ. Check which file belongs here.”** Keep the amount check waiting.
4. Replace it with the certificate naming Ananya Das. Now show **“Names match. ₹4,50,000 is at the practice limit.”** Offer the ₹4,50,001 variant to prove the boundary. Keep the application editable. Never rewrite a source file.
5. Close with **“Still to check”**. Confirm the actual scheme, deadline, other documents and institution details with the relevant portal. There is no eligibility score or submission action.

### When each check can run

| ID | What counts | If the evidence is insufficient |
| --- | --- | --- |
| D1 · Mark sheet | Recognize the Class XII heading and labeled roll number. | Ask for the correct page or a readable text version. |
| D2 · Draft details | After D1, compare student name, father’s name and roll number to the page. | Group differences, show both values and retain leading zeroes. |
| D3 · Income proof | Distinguish an issued certificate from an acknowledgement by its contents. | Replace a receipt. Ask a human about mixed or missing cues. |
| D4 · Same student | After D1 and D3, compare the explicitly labeled student on each document. | A parent’s name alone cannot establish whose certificate it is. |
| D5 · Practice amount | Only after D2, D3 and D4 match, compare one verified annual gross family amount with the inclusive ₹4,50,000 practice limit. | Show the excess if above. Never choose between conflicting values or convert monthly income. |

**Two receipts, two questions.** Ananya’s acknowledgement shows she requested a certificate. She needs the issued document. Case 027’s submission receipt lists an attachment. A reviewer should check whether the file could be opened. Neither receipt proves that a valid certificate was available.

**Rule boundary.** The amount exercise uses a fictional rule called DC-1. It does not state the current threshold for an Odisha scheme. SL-1 governs the separate correction exercise. A matching name cannot authenticate a document. These checks explain what to verify next.

**Input and recovery.** Support two English, one-page, text-based practice PDFs up to 5 MiB each and equivalent bundled samples. Read locally. Show page, lines and current revision. Let the student challenge a field, replace or remove one file, cancel a picker and clear the session. A new file immediately suspends all dependent conclusions. Preserve independent evidence. Follow the [packet and test boundaries](CONTRACT.md#document-check).

## 17. Optional voice and release boundaries

**Gnani is last.** Add “Listen to this check” only after the silent film, reliable replay and Document Check have passed rehearsal with time to spare. A student can hear a short next step without reading a dense screen. The same text stays visible without audio.

For a mismatch the student hears “The student names on these two documents differ. Please check that you selected the right certificate.” Never read names, amounts or document contents aloud. Use a reviewed message chosen from current findings. Stop immediately when the evidence changes. No free-form generation, background recording or microphone access.

Start with English. Offer Hindi only after a fluent reviewer checks the translation and playback. The [Gnani voice catalog](https://docs.gnani.ai/api/TTS/available-voices) does not list Odia. Confirm account access, usage limits and sponsor conditions before promising a feature or entering a track. Omit the control entirely if unavailable.

**What ships.** Demonstrate the two original review questions and the student’s document fix. If PDF loading fails, a clearly labeled bundled-text check can still demonstrate D1–D5. Mark file intake as incomplete. If the document path itself is unreliable, withdraw that claim and release the verified review path. Record optional voice as skipped when cut. Do not advertise any of these planning targets as completed results.
