# PaperShield working agreement

Start at the repository root. Each person uses a separate local clone, a fresh task branch and one active writer per set of files. Read [the team workflow](docs/TEAM.md) and [the shared contract](docs/CONTRACT.md). For a new session, first state your task, branch, allowed paths, affected requirements and how you will prove success. Check local changes before editing.

## Which document decides what

- [PRD](docs/PaperShield-PRD.md) §§2, 4–8 and 10–11 define scope, policy, state, requirements and acceptance. Use Markdown as canonical. The PDF is the v1 review copy.
- [Design](docs/DESIGN.md) decides presentation. Open only the relevant reference images. Policy, evidence, accessibility and privacy take precedence over example pixels.
- [Contract](docs/CONTRACT.md) sets the handoff between A, B and C. Once adopted, shared types and example tests must match it. Flag conflicts before changing a boundary.
- The approved implementation plan breaks work into issues. The assigned issue defines today's slice. A prompt for planning, design review or code review authorizes only that mode.

## Implementation discipline

1. Before implementation, use $grill-me to stress-test assumptions, failure paths and dependencies. Use $tdd for every feature. Reproduce the behavior with a failing test, implement the smallest passing change, then refactor. Check skill availability on each machine. If a required skill is missing, tell the owner so it can be set up.
2. Only edit paths assigned to this task. Preserve other work. C coordinates shared contracts, integration, dependencies, lockfiles, build config and CI. Propose boundary changes in the issue with an example, affected owners and compatibility impact. Keep working on independent parts.
3. A owns visual components and styles. B owns local PDF parsing and preview data. C owns checks, state transitions and assembly. Each owner writes tests next to their work. One rules implementation serves list, graph and mobile.
4. Derive results from document contents. Use synthetic data. Keep applicant data on the device and out of logs, URLs, screenshots and commits. Reading errors or uncertain evidence must stay visible. Never infer an award or submission outcome.
5. Reuse the chosen packages and existing components. Keep changes small. Avoid unrelated rewrites, generated filler, invented features and duplicate types. Use Context7 for libraries and APIs, Firecrawl for live research and documentation. Follow the repository's agreed runtime and lockfile.
6. Run relevant tests after each change and the agreed checks before review. This starter has no app test runner yet. The foundation change must document real commands in the README. If Python is used, use Python 3.12+, uv, pytest and Pydantic v2 for models. Run `uv run pytest --last-failed` after each Python change, then run the whole suite before review.
7. Report changed files, tests actually run, remaining risks and any shared decision. Leave GitHub publication and merging to the human owner's instructions. Use $handoff near context limits or session end. Keep personal handoffs outside the repo. Share the relevant branch, commit, test status and next action in the issue or pull request.
