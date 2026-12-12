# Developer A · experience and edit

**Your first proof** is two real note lines, one retracting connection and a receipt that stays put. Your human reviewer is C. You review B. Work from the [clock](../IMPLEMENTATION-PLAN.md#2-clock) and the A rows of the [task table](../IMPLEMENTATION-PLAN.md#10-tasks). Start as soon as the plan is shared and authorized. No dependency on a finished engine.

**Order of delivery.** The 014/027 reversal comes first. [Document Check](../CONTRACT.md#document-check) follows in a clean, separate session. Gnani playback is the final optional task only if both experiences, a muted rough cut and a backup are safe at least 75 minutes before freeze. Skip it if late.

## Boundaries

- **Only you write** AU `src/ui/` including component tests, AS `src/styles/`, AA `src/assets/` including licensed fonts and credits, AM `docs/media/`, and off-repo `visual/` and `exports/`. Use only the codes on your current issue. No root, global dependency, fixture, rule, API, README or shared type edits.
- Import [CT and CF](../IMPLEMENTATION-PLAN.md#5-interfaces) through public entries. Export `Experience({snapshot, dispatch})` from `src/ui/index.ts`, including the single stylesheet entry. Local focus, motion, expansion and editor composition only. Render counts, statuses, changed facts, graph references and permitted actions from C. Never classify notes or retain peer data in the student component.
- Inspect [landing](../design/second-look-landing.png), [pair](../design/second-look-pair.png) and [reversal](../design/second-look-reversal.png) with [DESIGN](../DESIGN.md) and the [view specifications](../IMPLEMENTATION-PLAN.md#9-experience). Real DOM labels. Use “Same stated reason”, “Permanent rejection proposed” and “Test another explanation”. No numbered studies.

## Order and handoffs

| Issue | Your output |
| --- | --- |
| A0 → A1 | 11:00 IST sketch the two states using [§6](../IMPLEMENTATION-PLAN.md#6-packet). At +15 check names with C. A0 is issue notes only. After C0, on `codex/a1`, fail a render/intent test, then show n14, n27, r27 L2, a confirmation control, history and Undo against CF. Give C selectable props by 12:10 for the 12:30 join. |
| A2 | Exact selection, per-source mode and consent before sending, unresolved, retry and manual challenge. Give B a reusable quote inspector and verify the actual live path together. |
| A3 | Clickable graph and list, three change controls, older rationale only in the delta, policy outside the count. Compare anchored stills for both directions. |
| A4 | Finish cobalt folders, responsive article and student sheet. Disable drafting under simulation. Check the entire 360 px keyboard route, focus return, reduced motion and no hidden peer content. |
| AD | In the 19:45 document round use AU and AS. From C’s snapshots, render a draft and two practice slots. Show the exact mismatched lines, waiting amount, replacement and clear. First fail the 001274 edit test. Capture the separate 16-second file fix. |
| AV · optional | AU and AS only. Offer preview, Listen and Stop with visible text and keyboard access. Verify interruption with C. Hide unavailable speech. |
| A5 → A6 | During A5 privately obtain and seal 12 unseen labeled notes. Polish the paused frame first. Direct 1080p captures and start a rough cut before stretch work. Take opening, audit, policy, student, file correction and pair cover. Collect C's continuous controls and B's live read. Have a backup before sleep. |
| A7 → A8 → A9 | Give B unlabeled inputs and keep answers sealed through the first run. Test three peers muted, produce main and 60 s cuts and a seven-slide PDF. After approval hand C verified media URLs. Inspect the cover and film on a phone. |

## Checks and done

Run `npm test -- src/ui` after each slice and `npm run check` before review once C0 exists. Lead AT01, AT12, AT14, AT16, AT20, AT22 and AT28. Assist AT29–AT30 if enabled. Use real browser checks at 1280 × 720 and 360 px. Check 1920 × 1080 paused at half size. A viewer should identify the withdrawn question and surviving receipt with audio off. Verify keyboard, copy rejection and exact labels. Follow [capture schedule](../IMPLEMENTATION-PLAN.md#12-showcase), [SHOWCASE](../SHOWCASE.md) and [Git handoff](../IMPLEMENTATION-PLAN.md#13-workflow). Record SHA, mode, test results, frames, gap and next owner.

## Starting prompt

```text
I’m Developer A for PaperShield Second Look. Read AGENTS.md, the v3 PRD, docs/implementation/DEVELOPER-A.md, the A0/A1 rows in docs/IMPLEMENTATION-PLAN.md, DESIGN and SHOWCASE. Inspect all three second-look PNGs. Check branch, SHA and edits. State paths, FR/AT and proof. Start A0 now from §6, sketch the pair and anchored receipt and specify the failing confirm/history/Undo interaction. Use $grill-me before implementation and $tdd for A1 on the approved C0 base. Edit only src/ui/ and src/styles/ for A1. Use C’s snapshots and intents. Show C a clickable pair for the +90 minute join. Report actual checks and blockers. Keep Document Check separate and Gnani last. Leave commits, pushes and publishing to the owner.
```
