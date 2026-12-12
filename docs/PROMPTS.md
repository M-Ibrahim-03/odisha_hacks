# Prompts for separate Codex sessions

Open this repository as the project. Give each session the latest task text and commit. Prompts refer to files inside this repository so a teammate can start without prior chat history.

## Planning session

Copy this prompt into one new session. Share the output through one reviewed branch.

> Plan the implementation of PaperShield for three full-stack developers using separate Codex accounts. Work in planning mode only. Read AGENTS.md, README.md, docs/PaperShield-PRD.md, docs/TEAM.md, docs/CONTRACT.md and docs/DESIGN.md. Inspect the eight referenced images, especially the landing, receipt, graph and mobile states. Use $grill-me to identify decisions that could break the integration. Call out disagreements among documents. Respect the participant brief if supplied. Check the actual time remaining before proposing a schedule.
>
> Produce a single docs/IMPLEMENTATION-PLAN.md. If the file already exists, review it first. Include a tiny foundation PR, the exact shared types and event semantics in prose or examples, folder ownership, package and runtime decisions, real commands to establish, and a dependency-ordered backlog. Give A, B and C one parallel task at a time per round. For every task include a title, owner, reviewer, paths, dependencies, estimate, first failing test, relevant FR/C/AT identifiers, definition of done and merge order. Identify every shared file and its single editor. Include a way for each teammate to work against the same fictional examples before integration.
>
> Describe the first working demo using a real PDF receipt through the normal picker, a replacement and a recalculated finding. Include failure paths for stale results, name discrepancies, unsupported files and incorrect amounts. Schedule early integration, feedback, a feature freeze and a demo fallback. Preserve the graph as the signature interaction while keeping the repair loop usable on its own. Defer expensive animation first. Mark uncertain estimates and scope cuts. End with three copy-ready first task briefs. Only edit the plan. Leave code, dependencies, issues, publishing and deployment for later authorization.

## Design session

> Review docs/DESIGN.md and the eight mockups, then check PRD §§3–9 and docs/CONTRACT.md. Produce a proposed design implementation brief for A with component boundaries, assets to prepare, visual tokens, responsive states, accessibility, reduced motion, empty/error/loading states and a screenshot review rubric. Cover how real evidence replaces illustrated text. Identify the smallest version of the graph that is still useful. Use the existing contract. Surface any missing data explicitly. Return the brief in chat for review. Design only.

## Coding session

Replace the bracketed values. Paste the issue text if the session cannot access GitHub.

> I am [A/B/C] on [branch] at [base commit]. My task is [issue and full acceptance criteria]. My allowed write paths are [paths]. Read AGENTS.md and the relevant plan, contract, PRD and reference sections. Confirm the branch, local changes, scope and first failing test. Apply $grill-me and $tdd. Implement only this issue. Reuse the shared types and examples. If blocked by a shared file, describe the smallest required change with a concrete example and continue independent work. Test after edits. Inspect your diff and report files changed, commands with outcomes, acceptance evidence, unresolved risks and suggested PR text. Leave commit, push and merge to me.

## Review session

> Review [branch or PR] against current origin/main and [issue criteria]. Read the contract and affected PRD requirements. Work read-only. Look for incorrect results, stale evidence, conflicting ownership, duplicated rules, privacy leaks, visual regressions, broken imports, missing tests and unnecessary changes. For each actionable finding give severity, file and line, a reproduction and the smallest correction. Separate observed failures from unverified risks. If there are no blocking findings, state what remains untested.

## Integration session

> On the latest combined build, reproduce the receipt → replacement flow via the normal UI. Try the same filename with different contents, two mismatches, rapid swaps and a session clear. Verify the mobile list and desktop graph agree. Report actual observed outcomes against PRD AT01–AT20, record the commit and identify the owner of each failure. Do not invent passing results. Keep this session diagnostic unless I assign a fix.
