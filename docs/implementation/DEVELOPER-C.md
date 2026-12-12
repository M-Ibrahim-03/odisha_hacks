# Developer C · engineering and release

**Your first proof** is a single snapshot with two independent questions. Expiry retracts Q1, the receipt still needs checking and Undo restores every original citation. You own the hardest engineering and the assembly. B reviews you. You review A. Keep the foundation small enough to unblock both.

**Order of delivery.** The 014/027 reversal comes first. [Document Check](../CONTRACT.md#document-check) follows in a clean, separate session. Gnani playback is the final optional task only if both experiences, a muted rough cut and a backup are safe at least 75 minutes before freeze. Skip it if late.

## Boundaries

- Sole editor of CT `src/contracts/`, CF `fixtures/shared/`, CC `src/core/`, CA `src/app/` and `src/main.tsx`, CI `tests/integration/`, CR root package, lock, build config, scripts, environment example and CI, CD `README.md` and `docs/RELEASE.md`, and off-repo `replay/`. Use the exact [write tree](../IMPLEMENTATION-PLAN.md#4-ownership) and [task rows](../IMPLEMENTATION-PLAN.md#10-tasks).
- Freeze [§5](../IMPLEMENTATION-PLAN.md#5-interfaces). A takes `ExperienceProps` and dispatches intents. B takes a tokenized request and AbortSignal, returns evidence or failure and supplies BS. You own the evaluator, graph semantics, eligibility, immutable baseline, effect cleanup, one-change preview, student projection, wiring and validation. Never edit their code to fix a boundary problem.
- Keep your Gemini key on your machine. If needed, run B's reviewed local handler there with approval and let B direct and retain the sanitized take. No credentials in browser, chat, issue, Git, film or release. Confirm the admin checks private submission rules immediately.

## Order and handoffs

| Issue | Your output |
| --- | --- |
| C0 | 11:00 IST agree [packet](../IMPLEMENTATION-PLAN.md#6-packet), clock and handoffs. At 11:15 share CT names and manual example with A and B. Agree file field names now and defer their declarations to C4. First red check resolves n27 and expects two questions in the shell. Minimal locked tooling, public types, examples and entry only. Get B review and target merge 11:35. |
| C1 | Implement Q1/Q2 through real inputs and reversible expiry. Join B1 and A1 by 12:30. Demonstrate real note, confirmation, source line, one withdrawal and exact restoration. State which parts still use prepared readings. |
| C2 | Wire B's handler with the local proxy and A's controls. Guard tokens, revision bump, consent, confirmation, challenge, invalidation, timeout and cancellation. Force old jobs to settle last. |
| C3 | Finish [engine](../IMPLEMENTATION-PLAN.md#8-engine) and all §6 expectations. Include timing, opportunities, self-pair, known conflicts, no entry vs unknown, may vs must, graph identity, opposite change and nickname. |
| C4 | Build the allowlisted actual 027 projection, recheck copy and reset. Verify the same result with the AI process off and the loaded app disconnected. Add CT file and nullable speech types, lock the local PDF reader and give A the D1–D5 example states before 19:45. |
| CD1 | In CC, CA, CF and CI, first fail a case where the wrong student unlocks the amount. Connect BD and AD, guard revisions, test equality and ₹1 excess, clear and return to a clean 027. Verify both paths at 21:45. |
| CV · optional | CT, CA, CC, CI and CR. Gate speech by current user, message and revision. Stop on replacement or exit. Reject late playback and test the no-service path. |
| C5 → C6 | During C5 privately prepare six blind pairs and seal labels. Establish clean CI, run AT ledger, freeze F and preserve static output. Capture both paths, nickname, Undo and reset. Give B the pairs and withhold labels through the first run. Deploy only when authorized. |
| C7 → C8 → C9 | Consolidate timings and evidence. Give A the signed-out closing take by 06:15. Test a fresh clone and second device. Verify approved URLs, release commit R and app equivalence. Deliver to team admin for Submitted confirmation by 10:45 IST. |

## Checks and done

Define [scripts and tests](../IMPLEMENTATION-PLAN.md#11-tests) once. Use `npm test -- src/contracts src/core src/app fixtures/shared tests/integration` after changes as suites exist. Lead AT05–AT11, AT13, AT15, AT19, AT23, AT24 and AT27. Integrate AT01–AT28 and lead AT30 if enabled. Before release run `npm ci`, `npm run check`, `npm run preview` on a clean clone. Record exact results, skipped rows, mode, build and limitations. Follow [clock](../IMPLEMENTATION-PLAN.md#2-clock), [workflow](../IMPLEMENTATION-PLAN.md#13-workflow) and [release](../IMPLEMENTATION-PLAN.md#15-release). Preserve the shoot before extra features.

## Starting prompt

```text
I’m Developer C for PaperShield Second Look. Read AGENTS.md, the v3 PRD, docs/implementation/DEVELOPER-C.md, docs/CONTRACT.md and docs/IMPLEMENTATION-PLAN.md §§2–6 and C0/C1. Check branch, SHA and edits. State paths, FR/AT and proof. Start C0 only on a clean approved base. Use $grill-me, then $tdd at the public boundary. Freeze the §6 example and CT names by +15 minutes. Limit C0 to CT, CF, CA and CR. Prepare the smallest locked shell, scripts, types and marked manual snapshots for B review by +35. Give A and B the handoff and report actual checks. Target the +90 minute join next. Keep Document Check separate and Gnani last. Leave commits, pushes and publishing to the owner.
```
