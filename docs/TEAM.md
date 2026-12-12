# Three people, one working build

Use this as a proposed team agreement. Decide who takes A, B and C once. Anyone may review. Assign one owner to each issue and one human reviewer from a different area. Keep one active coding task per person until the first demo works.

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

## Decide the boundaries at kickoff

| Person | Proposed exclusive write area | First proof | Reviewer |
| --- | --- | --- | --- |
| A · Interface | `src/ui/`, `src/styles/`, `src/assets/` and colocated tests | Selecting the receipt finding opens its source. Replace emits the right intent. | C |
| B · Reader | `src/reader/`, `fixtures/pdfs/` and colocated tests | The same filename with different PDF contents yields different evidence. | A |
| C · Rules and integration | `src/core/`, `src/contracts/`, `src/app/`, `src/main.tsx`, `fixtures/shared/`, integration tests, dependency files and root config | One snapshot produces the correct results at the threshold and ₹1 above. | B |

These paths are proposed for the foundation PR. Update them once if the planning session chooses different paths. A owns the top-level visual component. C owns importing and connecting it to the real app. B returns preview information. A displays it. C supplies cancellation and revision control. Each person owns their documentation edits only when assigned.

## First working session

- **First 15 minutes together.** Read the [contract](CONTRACT.md). Walk through a receipt, a wrong surname and a late read. Confirm the data shape, owners, test commands to establish and the first integration time.
- **One foundation PR.** C creates the agreed app shell, runtime version, package manager, lockfile, test runner, shared types, minimal entry points and example data. A reviews the references and writes UI acceptance notes. B prepares fictional PDFs and expected readings. Review quickly, merge, then everyone starts from the same main commit. Keep this PR small.
- **First parallel round.** A builds the visible receipt and replacement flow against the shared example. B implements the matching PDF reader slice. C implements its checks and wiring. Each owner adds their test first. Use temporary adapters only at the agreed boundary. The assembled sample and uploaded files must use the same reader.
- **Meet after 60–90 minutes.** Run the ordinary file picker against B’s PDF, see A’s evidence view, then replace it and watch C’s dependent results update. Log the first broken connection as one issue. Fix it before adding more screens. Repeat this meeting at each integration point.

## Repeat for each issue

Create a [task](https://github.com/M-Ibrahim-03/odisha_hacks/issues/new/choose). Name the outcome, owner, reviewer, allowed paths, test and prerequisites. Claim it before starting. Use the issue and PR as your shared status. A chat message can point to the issue when a teammate is blocked.

Example branch for issue 12. Replace the number and name with your own. Start from a clean working tree. Save unfinished work on its task branch first.

```sh
git status -sb
git switch main
git pull --ff-only origin main
git switch -c a/12-receipt-view
```

Run the [coding prompt](PROMPTS.md#coding-session) with that issue. Inspect the changes. Run the tests and stage only the intended files. Example for A after the UI folder exists.

```sh
git status --short
git diff
git add -- src/ui
git diff --cached
git commit -m "Show the source and replacement action for a receipt"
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

At a release checkpoint have a second teammate use a fresh clone, the documented locked install and the real acceptance flow. Verify signed-out access to judging links. Read the participant brief for final submission requirements. Reserve time to publish and confirm the submission.
