# Three people, one working build

Developer C owns engineering and integration. Assign A and B once. Follow the [current schedule](IMPLEMENTATION-PLAN.md#2-clock) and [task inventory](IMPLEMENTATION-PLAN.md#10-tasks). Anyone may review. Assign one owner to each issue and one human reviewer from a different area. Keep one active coding task per person until the first demo works.

## Join once

1. The owner opens the [repository settings](https://github.com/M-Ibrahim-03/odisha_hacks/settings/access) and invites the other two GitHub usernames under Settings → Collaborators → Add people. Each accepts with their own account. Anyone can read a public repo. Collaborator access lets teammates push feature branches. [GitHub invitations](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/inviting-collaborators-to-a-personal-repository)
2. The owner already has the repository. Each friend runs the following from the **parent folder** where they want their copy, or uses the GitHub Desktop clone dialog.

```sh
git clone https://github.com/M-Ibrahim-03/odisha_hacks.git
cd odisha_hacks
git status -sb
git log -1 --oneline
```

3. Each teammate opens their own local `odisha_hacks` folder in Codex and signs in separately. Compare the short commit IDs. Use a fresh session after changes to agent instructions. Ask the session to name the loaded instructions, task, allowed paths, tests and missing skills. Verify that each machine can use the required workflow skills. [Codex instruction discovery](https://developers.openai.com/codex/guides/agents-md/)
4. Check your Git author and email before publishing a commit. Use your own GitHub no-reply address if desired. Keep every public commit and PR free of credentials, local machine paths and personal records.
5. The owner can protect `main` with one approving review, disable force pushes and require checks after real checks exist. Check any event requirements before selecting merge options. [GitHub branch protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)

## Work in parallel

| Owner | Exclusive paths and colocated tests | First proof | Reviewer |
| --- | --- | --- | --- |
| A · Experience | `src/ui/`, `src/styles/`, `src/assets/`, document and optional playback controls, presentation captures and slide visuals | 014 and 027 open side by side. Selecting a timeline withdraws one connection and preserves the other. | C |
| B · AI | `src/reader/`, `fixtures/sources/`, `docs/evidence/`, local PDF reader, model adapter and private handlers under `api/reader/` and optional `api/voice/` | Fresh paraphrase with exact quotation, plus an explicit unsupported case. Record the real AI take. | A |
| C · You | `src/core/`, `src/contracts/`, `src/app/`, `src/main.tsx`, `fixtures/shared/`, integration tests, D1–D5 rules, build, root config, README and release log | Q1/Q2 recalculate independently. Undo restores actual state. Verify the signed-out walkthrough. | B |

### Kickoff

- First 15 minutes together. Read [the contract](CONTRACT.md) and [film brief](SHOWCASE.md). Freeze the sample, the exact Q1/Q2 transitions and the initial type names. C owns the hardest decision and orchestration work. Each developer owns their own tests.
- Foundation PR. C supplies a small shell, commands, shared types and example snapshots. A prepares the opening and reversal compositions. B prepares fictional source lines, expected readings and one live inference check. One editor handles dependency files.
- First parallel round. A renders the pair from C’s snapshot. B returns one quote-backed reading. C evaluates the pair, receipt and timing independently. Merge the smallest useful slices, then wire the same controls into the public replay.
- Within 90 minutes if possible, attempt the sequence in the film's first 30 seconds on the assembled build. Fix the first broken connection. Each later checkpoint ends with a short screen capture and a record of its commit and mode.
- Before final capture, A owns edit and captions, B owns the AI proof and test labels, C owns deployment checks, repository entry and reconciliation of PRD claims. Team admin confirms submission. Work back from PRD §13.

## Parallel handoffs after the first demo

| Phase | A · [brief](implementation/DEVELOPER-A.md) | B · [brief](implementation/DEVELOPER-B.md) | C · [brief](implementation/DEVELOPER-C.md) |
| --- | --- | --- | --- |
| R0–R4 | Evidence controls, student request, phone | Quote-backed inference, saved readings, prepare fictional PDF samples | Freeze both public shapes in C0, then Q1–Q3, stale job guards and replay. Lock the PDF dependency before the document round. |
| Document round | AD displays D1–D5, both source lines and a working replacement | BD parses local files, handles unsupported pages and tests actual contents | CD1 owns comparisons, revisions, correction and the combined proof. Keep it independent of 014/027. |
| Last optional work | AV offers accessible Listen and Stop | BV synthesizes only approved messages on the server | CV gates playback by current audience and revision. Skip the whole group without the time and safety checks in the plan. |
| Final proof | Capture file correction and private request, direct edit and deck | Capture live interpretation, report blind results and any tested voice | Capture reversals and signed-out replay, verify the release commit and hand links to the admin |

Avoid edits to another owner’s paths. C alone installs dependencies and owns the lock. Give C a failing example and continue from shared literals if an import is missing. Separate clones, separate accounts, no shared secrets. Keep the application draft in Document Check and the editable 027 verification request in separate sessions.

## Repeat for each issue

Create a [task](https://github.com/M-Ibrahim-03/odisha_hacks/issues/new/choose). Name the outcome, owner, reviewer, allowed paths, test and prerequisites. Claim it before starting. Use the issue and PR as your shared status. A chat message can point to the issue when a teammate is blocked.

Example branch for task A1. Use the lowercase ID of your assigned task. Start from a clean working tree. Save unfinished work on its task branch first.

```sh
git status -sb
git switch main
git pull --ff-only origin main
git switch -c codex/a1
```

Run the [coding prompt](PROMPTS.md#coding-session) with that issue. Inspect the changes. Run the tests and stage only the intended files. Example for A after the UI folder exists.

```sh
git status --short
git diff
git add -- src/ui/Pair.tsx src/ui/Pair.test.tsx
git diff --cached
git commit -m "Trace a listed attachment to the receipt"
git push -u origin HEAD
```

Open GitHub → Pull requests → New pull request. Choose base `main` and your task branch. Fill the template, link the issue with `Closes #12` and request the reviewer. A PR proposes a change. A merge incorporates it into main. [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)

## Keep changes working together

When main advances, first commit intended changes on your feature branch and check that your working tree is clean. While on that feature branch, run:

```sh
git fetch origin
git merge origin/main
```

If Git stops for a conflict, run `git status`. Read both versions with the other owner. Keep the intended behavior from both. Stage only the resolved files and finish with `git merge --continue`. If unsure, use `git merge --abort` from that clean-start merge and resolve together. Never let an agent discard a teammate’s changes to make a test pass. C regenerates any conflicted lockfile from the agreed dependencies.

After syncing, rerun the affected checks and push the updated branch. Reviewers check the actual diff, the acceptance example and any changes to shared types. Take turns merging so each PR is tested against current main. Use a regular merge commit to retain the original development commits. After merging, switch to main and pull before the next branch. For a broken main, pause merges and fix the regression in a focused PR.

## Handoff and final check

Post a short update in the issue or PR at every handoff. Include the branch and commit, what works, which tests ran, one open risk and who acts next. Keep private prompts and local handoffs on your machine.

At a release checkpoint have a second teammate use a fresh clone, the documented locked install and the signed-out replay in SHOWCASE.md. Verify signed-out access to judging links. Read the participant brief for final submission requirements. Reserve time to publish and confirm the submission.
