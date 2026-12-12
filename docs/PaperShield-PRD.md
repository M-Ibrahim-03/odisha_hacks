# PaperShield

**Product requirements document** for the HackOdisha 6.0 Open Innovation entry. Version 1.0, 12 December 2026. Proposed scope for three developers.

> Help a student catch the wrong attachment, see the proof and check the replacement before submitting a scholarship application.

### The moment to build first

Ananya has attached both files. One is called `income-certificate.pdf`. Inside, the heading says “Application Acknowledgement”. Her receipt proves that she asked for a certificate. The family income amount is still unknown.

PaperShield puts that heading beside the scholarship requirement and offers one action, **Replace income file**. The replacement unlocks two checks. Does the certificate refer to the same student? If so, how does the annual amount compare with the published limit?

**The design bet** is that a student who can inspect the evidence and try the fix immediately will make a better decision than someone reading a checklist alone. The team will test that claim with fictional documents.

### Reading guide

| Sections | Team decision |
| --- | --- |
| 1-2 | Who needs this, what the official sources say and where the prototype draws the line. |
| 3-5 | What appears on screen, how to recover and what qualifies as a finished interaction. |
| 6-9 | Five checks, document recognition, the evidence graph and local processing. |
| 10-12 | Twenty acceptance cases, six unseen packets and a student usability test. |
| 13-15 | Work split, time limits, judge-led demo, release criteria and future scope. |

**Build decision.** Start with one fresh scholarship application, a three-field draft and two single-page PDFs. Protect the live replacement loop if time runs short.

## 1. The student’s decision

The student has already found a scholarship. Their next decision is whether the files in front of them support the details they intend to submit. PaperShield helps them find the first thing to fix and see what that fix changes.

**Product vision.** A person brings a notice and a folder of documents. PaperShield connects each requirement to the evidence that supports it, flags contradictions and shows which actions would resolve them. The hackathon version starts with a reviewed scholarship notice so the team can prove the comparison and repair experience end to end.

### Why this moment matters

The Ministry of Education explains that after final submission, edits depend on the verifying authority marking the application defective. It also distinguishes a correctable defect from rejection. That makes a pre-submission check worth testing. The frequency of receipt mix-ups is an open research question. [Ministry FAQ, questions 20-21](https://scholarships.gov.in/public/schemeGuidelines/FAQ_DOHE_CSSS.pdf#page=6) and [question 32](https://scholarships.gov.in/public/schemeGuidelines/FAQ_DOHE_CSSS.pdf#page=7)

| Person | Job to do | Evidence that the experience works |
| --- | --- | --- |
| First-time applicant | Find a problem in an apparently complete set of files. | Names the wrong document and chooses the right replacement without coaching. |
| Student with a discrepancy | Work out which two values disagree and where each came from. | Locates both values, corrects a draft typo or seeks clarification. |
| Peer helping a classmate | Explain why a result changed and what still needs checking. | Can cite the source and describe one check outside the demo. |

### What earns a place in the first release

ScholarSense AI already describes OCR, cross-validation, missing files, name mismatches, a readiness score and an action plan. PaperShield’s competitive case rests on an interaction a judge can independently challenge. Change the actual file and watch the proof, outstanding work and next action change together. [ScholarSense AI project description](https://github.com/Shalinihr1402/ScholarSense-AI-)

**Primary success measure.** Time to a correct next action, with mistakes recorded separately. A quick wrong answer counts as a failure. “Everything is safe to submit” is a dangerous misunderstanding even after all five checks pass.

## 2. Policy scope and sources

Use the Ministry of Education’s PM-USP Central Sector Scheme of Scholarship for College and University Students (CSSS). The demo covers a fresh application under a fixed, named reference set. Use the following sources as of 12 December 2026.

| Source | What it supports | Product consequence |
| --- | --- | --- |
| [S1. Scheme guidelines, section 4(v), p. 2](https://scholarships.gov.in/public/schemeGuidelines/CSSS_GUIDLINES_07022024_updated.pdf#page=2) | Gross parental or family income up to ₹4.5 lakh per year. Fresh applicants need an income certificate. | Compare a readable annual gross amount with ₹4,50,000 inclusively. Retain the source wording beside the comparison. |
| [S2. FAQ, Q19, p. 6](https://scholarships.gov.in/public/schemeGuidelines/FAQ_DOHE_CSSS.pdf#page=6) | Fresh applications list a Class XII mark sheet and family income certificate. Category and disability documents can also apply. | Provide two file slots. Always show a reminder about conditional documents. Direct renewal applicants to the FAQ. |
| [S3. FAQ, Q15, p. 4](https://scholarships.gov.in/public/schemeGuidelines/FAQ_DOHE_CSSS.pdf#page=4) | The student’s name, father’s name and roll number should match the roll card or mark sheet exactly. | Compare these three draft fields to the mark sheet. Show discrepancies for review and preserve leading zeroes. |
| [S4. FAQ, Q1, p. 1](https://scholarships.gov.in/public/schemeGuidelines/FAQ_DOHE_CSSS.pdf#page=1) | Additional conditions include board percentile, course type and other financial support. | Show scope limits. A raw mark percentage cannot establish the board percentile. |
| [S5. FAQ Q17-18](https://scholarships.gov.in/public/schemeGuidelines/FAQ_DOHE_CSSS.pdf#page=5) | Institutions can have similar names. The FAQ advises checking the AISHE code and course duration. | Put both items in the final manual checklist. Leave institution lookup to the official portal. |

### Version warning shown in the product

“Practice check for fresh applications. Uses the 2025-26 FAQ and scheme guidelines applicable from 2022-23. Check current instructions on the National Scholarship Portal.” The [NSP scheme list](https://scholarships.gov.in/All-Scholarships) is headed 2026-27 and links the earlier FAQ. Retain both dates. Keep live deadlines outside the rule set.

**Product heuristics.** Label receipt recognition, layout support, file limits and cross-document name matching as PaperShield choices. Bind each official rule to a dated source. If a newer notice conflicts, pause that check for review until the rules owner verifies it and reruns its tests.

## 3. What the student sees

Use a single workspace. On a laptop, put the selected page on the left and the finding, source and action on the right. On a phone, lead with the action and place its evidence directly beneath it. Keep the relevant sentence visible without opening a chat or another screen.

### Example review screen after the first check

| Your income file, page 1 | Family income certificate |
| --- | --- |
| **Application Acknowledgement** | **Replace this file** |
| Service requested: Family Income Certificate | This looks like a receipt for requesting the certificate. Choose the issued certificate that shows annual family income. |
| Request status: Pending | **Why this matters** · FAQ Q19 lists a family income certificate for fresh applications. |
| View full page | **Replace income file** |

**Status line.** “One file to replace. Two checks are waiting for it.” Mark sheet and draft details each show “Matches”. A single missing prerequisite produces one action even if several checks depend on it.

### Three outcomes from the same button

| Judge’s replacement | What changes immediately after reading it |
| --- | --- |
| Same student, ₹4,50,000 | “Certificate found. Names match. ₹4,50,000 is at the published limit.” Show the five check results and remaining portal steps. |
| Different student, ₹3,20,000 | “The student names differ.” Show both pages. Keep the amount comparison waiting until the relationship is clear. |
| Same student, ₹4,50,001 | “The amount is ₹1 above the published limit.” Show the annual amount and guideline side by side. Offer to review the source. |

**Visual direction.** Use a quiet paper background, dark ink and one primary action. Pair status text with an icon. Highlight the exact words that led to the finding. Preserve the selected row and scroll position after a repair. A short “What changed” line carries the transition, including when motion is reduced.

## 4. Starting a check

Requirements FR01-FR12 define the minimum viable product (P0). Each row describes a behavior a teammate can verify through the normal interface. Acceptance cases AT01-AT20 appear in sections 10 and 11.

| ID | Interaction | Required behavior and acceptance condition |
| --- | --- | --- |
| FR01 | Choose a starting point | Show the scheme, fresh application scope, source years and “Use fictional files only”. Offer **Try a sample** and **Check practice files**. Both use the same reader and rules. AT01, AT19. |
| FR02 | Enter the draft | Ask only for student name, father’s name and Class XII roll number. Use text inputs. An empty field gets an inline prompt and blocks the dependent comparison. Entering a zero first preserves it. AT06, AT07. |
| FR03 | Attach files | Provide labeled slots for the mark sheet and income certificate. Allow keyboard selection, replacement and removal. Show filename, page count when known and reading state for each. AT02, AT04, AT12. |
| FR04 | Read the page | Inspect actual file contents. Support English, single-page, text-based PDFs up to 5 MiB per file. Use local rendering and extracted text. Give an actionable reason when the reader cannot use a file. AT03, AT11, AT12. |
| FR05 | Run checks | **Check files** evaluates the draft and both slots, including empty ones. Start as soon as requested. Show pending rows while parsing. A readable slot can produce results even when its partner fails. AT02, AT03, AT13. |
| FR06 | Choose the first action | Show every independent issue once. Focus the highest-priority action and keep the other issues reachable. Waiting rows link to their prerequisite. AT03, AT05, AT14. |

### Empty and partial states

Before the first check, give an example file and a brief format hint under each slot. With two empty slots, offer the mark sheet first and list the income certificate second. Preserve any entered text after an input error. Use “Choose a searchable, single-page PDF” for unsupported scans.

## 5. Inspecting and fixing a finding

Every result must answer three questions. What did PaperShield read? Which source or comparison led to the finding? What can the student do next?

| ID | Interaction | Required behavior and acceptance condition |
| --- | --- | --- |
| FR07 | Inspect proof | Select a finding to see the relevant page, exact extracted line and source label. For a missing file, show the empty slot and requirement. For a mismatch, show both originals. AT03, AT05, AT08. |
| FR08 | Replace one file | Open the picker from the finding. Cancel keeps the current result. Selecting a file immediately withdraws affected results and starts reading that revision. Keep the other page available. AT13, AT15, AT16. |
| FR09 | Correct the draft | Let the student edit a draft field after checking. Re-evaluate on field commit without reading PDFs again. Show which typed value changed. Never rewrite an uploaded document. AT06, AT07. |
| FR10 | Question the reading | **This looks wrong** puts the selected evidence under review and suspends dependent conclusions. Show the page and offer replacement. Manual dismissal cannot create a passing result. AT17. |
| FR11 | Review remaining work | Show a concise change summary and each unresolved action. Keep a visible “Still check on NSP” section with conditional documents, other eligibility criteria and institution verification. AT01, AT10, AT20. |
| FR12 | Clear or restart | **Clear session** removes draft, document content, excerpts, outcomes and previews. A fresh sample starts a new session. Old reader callbacks cannot restore prior data. AT18, AT19. |

### Completion copy

“All five practice checks match. Before submitting, check any category or disability documents that apply to you, the other eligibility conditions, your institution’s AISHE code and your course duration on NSP.” Keep a link to the [official portal](https://scholarships.gov.in/All-Scholarships). PaperShield has no submit action, award forecast or percentage score.

### When a file swap cannot resolve the issue

If the certificate is pending, say “You can return when the certificate is issued. Check the current deadline on NSP.” If a certificate names only a parent, say “We could not link this document to you. Ask your institute which proof they accept.” An above-limit result offers the source and a way to check the reading. Never suggest changing a genuine amount.

## 6. Five checks and their dependencies

Calculate each row from the active evidence. Evaluate C1 and C3 independently. Follow the dependencies below for the other rows. C4 is an advisory comparison and must carry the label “PaperShield check”.

| ID | Evidence needed | Decision and recovery |
| --- | --- | --- |
| C1 | Mark sheet slot, S2 | Recognize a Class XII mark sheet. An empty slot needs a file. An identifiable different document needs replacement. An ambiguous page needs review. |
| C2 | C1 matches, draft, S3 | Compare all three fields against the page. All three must match exactly under section 7. Group differences in one review action. Prompt for missing draft fields or a clearer page as appropriate. |
| C3 | Income slot, S1 and S2 | Recognize the issued certificate type. A clear request receipt gets a replacement action. A document of uncertain type goes to review. The title alone cannot establish authenticity. |
| C4 | C1 and C3 match | Compare only explicitly labeled student names on both documents. If either is missing or the strings differ, ask the student to check the link. A parent-only certificate stays under review. |
| C5 | C2, C3 and C4 match, S1 | Compare one unambiguous annual gross family amount in INR to 450000. At or below the limit matches. Above it, show the excess and ask the student to check the rule. Unclear amount or period needs review. |

### Display order and outcome logic

**State vocabulary.** Reading means work is running. Needs file covers missing or clearly wrong attachments. Review covers uncertainty, discrepancies or a source challenge. Above limit is a separate factual comparison. Waiting names the unresolved prerequisite. Matches applies only to the named check.

**Order.** Show needs-file actions, then reviews, then an above-limit comparison. Break ties by check number. Show waiting and matching rows below. A pending prerequisite keeps descendants waiting. Group actions that share one remedy. Only five current matches unlock the completion copy.

## 7. How the reader interprets a page

Support a small, published set of English layouts. Give the judge a blank practice template with these labels so they can create a new PDF. A filename, a sample ID or a known file fingerprint must never determine a result.

### Document type rules

| Evidence on the page | Reader decision |
| --- | --- |
| Heading “Class XII Mark Sheet” or “Class 12 Mark Sheet” plus a labeled roll number | Mark sheet candidate. Read student name, father’s name and roll number from separate labeled lines. |
| Heading “Family Income Certificate” or “Income Certificate” plus an issuance statement such as “This is to certify” | Income certificate candidate. Read the labeled student and annual gross amount separately. Missing fields affect C4 or C5. |
| Heading “Application Acknowledgement” or “Application Receipt” plus requested service or a pending request status | Receipt. A service line that mentions a certificate cannot turn the receipt into an issued document. |
| Both receipt and issuance evidence, multiple document headings, or insufficient cues | Ambiguous. Show the conflicting lines if available and request human review. |

### Field rules

**Labels and names.** Accept “Student Name”, “Father’s Name” and “Roll Number” or “Roll No.” with each value on the same line as its label. Normalize heading and label case, apostrophes and excess spacing. For values, trim outer whitespace and normalize Unicode to NFC. Preserve internal spaces, order, punctuation and case. Keep roll numbers as strings. Missing or conflicting values require review.

**Amounts.** Accept a single whole-rupee value marked ₹ or INR on a line labeled “Gross annual family income” or “Annual gross family income”. Allow plain digits and valid Indian or international comma groups. Validate before removing commas. Use integer arithmetic. Show both the printed amount and formatted comparison.

**Abstain when uncertain.** Two different candidate amounts, negative or fractional values, a monthly amount, a fee, a blank value, garbled digits or an unsupported language require review. Never annualize, infer zero or choose the lowest amount. These limits define the demo reader’s coverage.

## 8. Evidence graph and replacement behavior

Every finding must point back to the current evidence. Implement the graph as small records joined by IDs in memory. A student explores it by selecting “Why?” on a result. The default view should show the relevant lines and the action.

| Record | Minimum fields and invariants |
| --- | --- |
| Session | Random session ID, ruleset version, three draft strings and draft revision. A restart creates a new ID. |
| Document | Slot, increasing revision, display name, read state, page count and temporary preview. Each slot owns at most one current file. |
| Evidence | ID, slot and revision or draft field, raw line, interpreted value, page number and optional text coordinates. Preserve original characters for inspection. |
| Rule | Stable check ID, prerequisites, input fields, comparison, source ID and section or “PaperShield check”. Version the policy separately from the reader. |
| Finding | Check ID, state, reason, evidence IDs, blocking check IDs, action and action target. A missing item can cite the empty slot. A match must cite evidence. |

### Which results to withdraw

**Draft edit** affects C2 and C5. **Mark sheet replacement** affects C1, C2, C4 and C5. **Income replacement** affects C3, C4 and C5. Removal uses the same dependency paths. A challenge marks every check using the disputed evidence for review and pauses its dependents until replacement.

On selection, release the old preview, drop its evidence and withdraw affected findings immediately. Read only the changed file. Accept a result only when both the session and slot revision still match. Recompute the five rows against the latest draft and publish the new set together. Keep only previous status labels for the change summary.

> Example after replacing the receipt with a matching certificate for ₹4,50,001. C3 moves from Needs file to Matches. C4 moves from Waiting to Matches. C5 moves from Waiting to Above limit. The student sees “Certificate found. Names match. Income is ₹1 above the limit.”

## 9. Architecture, privacy and performance

Build a static browser app in React and TypeScript with Vite. Bundle the PDF.js reader, its worker, the sample PDFs and the versioned rule data with the app. The user can run a practice check after those assets load, even if the venue connection drops. External source links require connectivity.

### Processing path

| Component | Responsibility and failure behavior |
| --- | --- |
| File picker | Check the size before reading. Reject a non-PDF, encrypted, damaged or multi-page file with a reason and replacement action. Treat a failed replacement as the current file error. |
| Local reader | Render page 1 and extract text items. Group by line and reading order, keeping the source coordinates. Ambiguous field boundaries or an empty text layer trigger review. |
| Rule evaluator | Run the five pure checks over typed evidence and the pinned policy. Return structured reasons and actions. Treat PDF text strictly as data. |
| Review view | Display a local page preview and the cited original text. If precise highlighting is unreliable, show the page with its verbatim excerpt. A rendering failure requires review. |

**Privacy boundary.** Use synthetic files only. Keep content in memory. Exclude document bytes, filenames, draft fields and extracted values from network requests, URLs, browser storage, analytics and logs. On clear, release object URLs, terminate pending jobs, empty file inputs and discard state. Verify with the network and storage inspectors on the deployed build.

**Service targets.** On the demo laptop, aim for both sample files to settle in three seconds and a draft edit in 200 ms. Stop a read after eight seconds, show which file timed out and offer retry or replacement. The other slot stays usable. A retry gets a new revision so an expired read cannot overwrite it.

**Deployment check.** Open the hosted app in a clean browser, load the sample and disconnect the network. Replace both files and edit a field. The preview, rule text, comparison and next action must work locally. Retest in a second browser and record which versions passed.

**Access.** Test at 360 and 1280 CSS pixels, with keyboard alone and at 200% zoom. Provide visible focus, labeled controls, text equivalents for highlights and one polite announcement per result change. [PDF.js rendering guide](https://mozilla.github.io/pdf.js/examples/) · [Mozilla text extraction example](https://github.com/mozilla/pdf.js/blob/master/examples/node/getinfo.mjs)

## 10. Acceptance cases for the five checks

Start with fictional student Ananya Das, father Ramesh Das, roll `001274`, a matching Class XII mark sheet and an issued family certificate for ₹3,20,000. Use the labels in section 7. Each case changes only the stated inputs. Start fresh between cases.

| ID | Setup and action | Expected result |
| --- | --- | --- |
| AT01 | Check the complete baseline packet. | Five matches. Show the remaining portal tasks and both policy dates. No claim of eligibility. |
| AT02 | Check with both files absent. | C1 and C3 need files, the other three wait. Offer the mark sheet first. Two actions are visible. |
| AT03 | Name a pending receipt `income-certificate.pdf`. Include the requested service name. | C3 needs a file. Show the receipt heading and Q19. C4 and C5 wait. One replacement action. |
| AT04 | After a clean run, remove the mark sheet. | C1 needs a file. C2, C4 and C5 wait. C3 still matches. Remove the old preview and completion message. |
| AT05 | The income certificate names Ananya Patra. | C4 shows both names for review. C5 waits even though the amount is readable. Never allege fraud. |
| AT06 | Type `1274`, then restore `001274` in the draft. | C2 shows both strings. C5 waits, then recalculates on commit. The two files are read once each. |
| AT07 | Leave father’s name blank. Enter Ramesh D., then Ramesh Das. | Prompt for the missing field, show the differing originals, then clear the discrepancy. No automatic name substitution. |
| AT08 | Test `INR 449999`, `₹4,50,000` and `INR 450,000` in separate certificates. | C5 matches in all three runs. The last two show equality. Cite the printed line and S1. |
| AT09 | Supply two conflicting annual totals. Repeat with only a monthly amount or malformed `₹4,5,000`. | C5 requests review in every variant. Show available evidence and explain what prevented comparison. |
| AT10 | Replace the file with an issued certificate for ₹4,50,001. | C5 shows Above limit and a ₹1 difference. Keep the source and remaining tasks visible. |

## 11. Acceptance cases for failure and recovery

Use the same baseline. Run each variant through the ordinary controls. For timing cases, force the earlier read to finish last in the test harness. Verify the displayed evidence as well as the status text.

| ID | Setup and action | Expected result |
| --- | --- | --- |
| AT11 | Choose an income scan with no text layer. Repeat with an unclear heading and a page with receipt and issuance cues. | C3 requires review. Explain the specific reading limitation. C4 and C5 wait. No invented excerpt. |
| AT12 | Try a renamed image, damaged, encrypted, two-page and over-5-MiB PDF. Try exactly 5 MiB with valid content. | Give a specific reason and allow replacement for each error. The exact limit is permitted. Retain the draft. |
| AT13 | Replace a passing certificate with an unreadable PDF. Repeat with a stalled read. | Immediately withdraw the old amount and match. Show review or a timeout by eight seconds. C1 and C2 stay usable. |
| AT14 | Combine an incorrect draft roll number and a receipt. | Lead with C3 replacement, retain C2 review. Both are actionable. C4 and C5 explain their dependencies. |
| AT15 | Open the replacement picker, then cancel. | Keep the current evidence, findings and revision. Restore focus to the initiating button. |
| AT16 | Select two replacements quickly. First has a matching name, second a different student. | Only the second file can settle C4. A late first result cannot restore the old name or amount. |
| AT17 | Challenge the extracted amount. Edit the draft, then replace the certificate. | C5 stays under review after the edit. A new readable file reruns the check. A challenge cannot be dismissed into a match. |
| AT18 | Clear the session during reading. Reload and inspect network and storage. | Empty workspace. No old values reappear. No document or draft data left in app storage or transmitted. |
| AT19 | Open the sample, restart, then supply independently exported files with misleading filenames. | Both paths use the same reader. Evidence follows the file contents. Old sample details disappear. |
| AT20 | Complete a clean run on a phone and by keyboard. Open the source link. | Remaining tasks, dates, conditional document reminder and correct source are accessible. The sample stays labeled. |

## 12. How to measure whether it helps

These are proposed targets. Record test results only after running the deployed build. Keep test packets fictional, watermarked “PRACTICE” and free of official seals or real identifiers.

### Six packets the reader developer has never seen

The interface developer creates six independent exports after the reader contract is fixed. Change names, filenames, spacing and label order within supported layouts. Write down the expected rows before the run. Freeze the build, then have a teammate check each packet once.

| Packet | Deliberate variation | Expected decision |
| --- | --- | --- |
| A | Clean, plain INR digits, new roll number | Five matches. |
| B | Clean, reordered labels, exactly ₹4,50,000 | Five matches and equality explained. |
| C | Receipt named like an issued certificate | Replace the income file. |
| D | Parent named, student link absent | Review the relationship. C5 waits. |
| E | Same student, ₹4,50,001 | Above limit by ₹1. |
| F | Roll number differs only by a leading zero | Review the draft. C5 waits. |

**Report the counts.** Target all six correct decisions, zero false all-clear results among C-F, both clean packets recognized and zero unsupported evidence citations. Report how many checks returned Review unexpectedly. Keep the first run and any retest separate. Record the median and slowest elapsed time across ten sample runs with the device and browser named.

### Student test against a checklist

If five volunteers are available, give each two comparable fictional packets with different mistakes. Alternate which method comes first and rotate which packet uses PaperShield. Give each student the same rules and access to the PDFs for both tasks. Start timing when the packet opens. Stop when the student states the correct action and points to the evidence, or at 90 seconds.

Aim for four of five students to find the right action within 45 seconds with PaperShield. Record errors, both methods’ times and whether students understand what remains unchecked. Share raw counts as a small pilot. If the study cannot run, mark student impact as untested.

## 13. Delivery plan for three developers

Devfolio lists a 36-hour event from midnight at the start of 12 December to **noon IST on Sunday, 13 December 2026**. T means that published end time. Use any earlier participant submission cutoff as T if the organizer specifies one. These are team targets inside the available window. [HackOdisha 6.0 schedule](https://hackodisha-6a.devfolio.co/schedule)

| Owner | Deliver first | Own through release |
| --- | --- | --- |
| A · Interface | Draft, labeled file slots, selectable findings and evidence view. | Keyboard and phone layout, six unseen packets, usability notes and presentation. |
| B · Document reader | Parse fictional mark sheet and receipt PDFs locally, with page preview and raw lines. | Layout variants, error paths, replacement races, privacy inspection and sample files. |
| C · Rules and integration | Versioned policy, five check functions, action ordering and a working deployment. | State wiring, acceptance log, integration checks, repository and submission. |

### Work backwards from the deadline

**First 45 minutes.** Agree on the five result states plus Reading, the evidence record and one complete sample. Write a failing receipt test and an income-boundary test before implementing the first slice. Use one shared record format across the three workstreams.

**T-22h, 14:00 Saturday.** Read the practice receipt through the deployed app. Replace it with a matching certificate and see the updated evidence. Resolve integration problems here.

**T-14h, 22:00 Saturday.** Finish all five checks, clear, challenge and stale-read handling. Run AT01-AT20. Keep a written failure list. Stagger breaks so one rested teammate owns the final check.

**T-6h, 06:00 Sunday.** Freeze feature work. Run the six unseen packets, the volunteer comparison if practical and the device checks. Fix incorrect conclusions first.

**T-4h, 08:00 Sunday.** Record a clean walkthrough, finish the submission and test every public link from a signed-out browser. **T-1h, 11:00 Sunday.** Publish and verify the submitted state. Reserve the final hour for recovery.

## 14. The 90-second judge demonstration

Open with the application already in view. Keep the sample label, two filenames and actual page preview visible. Use large, readable text. Let a judge choose a replacement from three fictional files whose contents the team can open independently.

| Time | On screen | Presenter’s line |
| --- | --- | --- |
| 0-12 s | Ananya’s draft and two attached files | “Ananya has a mark sheet and a file named income certificate. Both slots look complete. Would you submit?” |
| 12-27 s | Run checks. Select the highlighted heading. | “She has a receipt for requesting the certificate. Here’s the line we read, and here’s what the scholarship asks for.” |
| 27-45 s | Ask the judge to choose a replacement. Open it with the file picker. | “Pick one. We’ll read the page on this laptop and show which checks change.” |
| 45-62 s | Show the matching, different-name or ₹1-over branch. | “Watch what changes when we can connect the certificate to the student.” Use the exact result on screen. |
| 62-78 s | If the judge chose a problem file, switch to the at-limit certificate. Otherwise remove and restore a leading zero in the draft. | “At exactly ₹4,50,000 the amount matches.” Or “The leading zero matters. Here are both originals.” |
| 78-90 s | Show the remaining NSP tasks and the measured test record. | “We checked five things. The student still has these official steps. Here is how the app performed on files the reader developer had never seen.” |

### Handling a hard question

**“Is it hardcoded?”** Offer the blank template. Let the judge change the printed amount, export a new supported PDF and give it any name. Open the cited line alongside the resulting comparison. Label the fixed rule set and supported layouts explicitly.

**“Will this catch every rejection?”** Explain which checks ran, how the reader handles uncertainty and why the verifying authority still decides. If the live site fails, open the local build. Label a recorded walkthrough as a recording.

## 15. Release decision and future scope

### What must be true before the team calls the demo complete

**Correctness.** Every P0 case passes on the release build. The six independent packets meet the decision targets in section 12. The displayed evidence belongs to the current document. A stale amount, unsupported all-clear or invented citation blocks release until fixed. If a check cannot be made reliable, mark it unavailable, suppress completion and disclose the reduced scope.

**Experience.** A judge can replace the file, see a different outcome and locate the supporting text without coaching. Both files work through the real picker. The privacy inspection finds zero document transmissions. Keep a local copy, example files and a captioned recording ready.

**Submission.** The team admin checks the participant brief for deadlines and fields, confirms all teammates are listed and publishes. Use the receipt beside the requirement as the first screenshot. Include the problem, live URL, repository, demo, test counts, supported inputs, limitations, sources, credits and required tool disclosures. Verify “Submitted” and open the public entry in another browser. [Devfolio submission guide](https://guide.devfolio.co/docs/guide/participating-in-hackathons/project-submission) · [Code of conduct](https://devfolio.co/code-of-conduct)

### Where to cut and where to invest next

**When time is short.** Cut animations, precise highlight boxes and optional study sessions first. Keep the page preview, quoted lines, replacement loop and uncertain outcomes. Use system fonts and one screen. Prioritize the overall Open Innovation entry. Add a sponsor service only if it improves a measured student task and meets published track conditions.

**P1, next experiment.** Test local OCR against image-only practice files. Compare exact field accuracy, false matches and latency with the text reader. Require confirmation of uncertain digits and a visible source region. Validate parent-only certificate layouts with students and scholarship staff before broadening C4.

**P2, user-supplied notices.** Extract candidate requirements with source pages. A reviewer confirms who each rule applies to, document alternatives, effective dates and thresholds. Mark unsupported clauses for manual review. Test a second scheme and a revised notice against the same packet. Defer real applicant data until privacy, storage and policy updates have accountable owners.

**Example acceptance test for P2.** A fictional notice permits either a residence certificate or a recent utility bill. A revision removes the bill option. With the same bill attached, show the exact changed clause, reopen only the affected requirement and request the certificate. If the date of effect is ambiguous, show both clauses for review. Keep the remaining findings tied to their respective sources.
