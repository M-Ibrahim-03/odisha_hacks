# PAPERSHIELD — MASTER IMPLEMENTATION PLANNING DIRECTIVE

## 1. Your role

Act as an experienced principal software architect, engineering manager, technical project lead, hackathon strategist, frontend architect, AI engineer and expert in parallel agentic software development.

Create a detailed, technically sound, implementation-ready engineering plan for PaperShield, our HackOdisha 6.0 Open Innovation project. Three human developers will work simultaneously, each using an independent Codex session and ChatGPT Plus account. Design a workflow that multiplies their productivity while preserving architecture, visual consistency, integration and product quality. We intend to compete for the overall prize.

This is a planning-only session. You may write the Markdown planning deliverables below. Keep application scaffolding, dependency installation, feature implementation, deployment, issue and PR publication, commits and pushes outside this session unless explicitly authorized.

## 2. Project context

- Project — PaperShield
- Repository — https://github.com/M-Ibrahim-03/odisha_hacks
- Event — HackOdisha 6.0, Open Innovation
- Team — three developers with basic full-stack skills and experience with AI-assisted coding
- Goal — a polished, functional product with credible impact, engineering substance and a memorable demo
- Constraints — limited development time, straightforward debugging and an architecture all three developers can explain

Sponsor integrations are optional. Add one only when it improves the product. Evaluate voice, blockchain, agent workflows and external AI against concrete requirements.

## 3. Mandatory repository research

Inspect the repository status and current files. Read AGENTS.md, README.md, docs/PaperShield-PRD.md, docs/CONTRACT.md, docs/TEAM.md, docs/DESIGN.md, docs/PROMPTS.md, relevant configuration, and issue and pull request templates.

Visually inspect all eight reference images in docs/design/. Cover the immersive landing page, upload workspace, analysis experience, receipt detection, cross-document comparison, evidence graph, mobile review and final summary. Open the actual images.

Use the PRD as the product baseline and trace its requirement and acceptance IDs. Identify contradictions, missing decisions and engineering risks. For any scope change, record the original requirement, proposed revision, rationale, engineering impact and approval status. Keep a readable list of unresolved product decisions.

## 4. Skills and research

Follow AGENTS.md. Use $grill-me to stress-test architecture, task boundaries and schedule. Plan implementation with $tdd. Use relevant architecture, design and planning skills where appropriate. Use Context7 for library and API questions and Firecrawl for live documentation and technical research. Verify important recommendations with official documentation. Check package compatibility, supported APIs and maturity.

You may delegate independent research to smaller subagents when helpful. Good assignments include PDF processing, animation feasibility, graph rendering, rules architecture, privacy and performance, parallel ownership, and an adversarial review. Have agents report findings to one planner who reconciles the plan and owns the Markdown edits.

## 5. Team allocation

There are exactly three developers. I am **Developer C** and want the hardest engineering responsibility. Distribute implementation hours and support duties so C can focus on the core and avoid becoming the team's bottleneck.

| Developer | Ownership | Independent start |
| --- | --- | --- |
| A · Frontend and product experience | Design tokens, typography, components, landing and folder motion, workspace, picker and drag/drop, showing previews and highlights, analysis states, graph rendering and inspector, findings list, correction flow, summary, mobile, accessibility and visual performance | Build against the shared snapshots and send user intents through the agreed interface. |
| B · Document intelligence | Validate supported files, parse PDFs, extract text and fields, recognize issued certificates and receipts, preserve ambiguities and source coordinates, publish preview data, handle corrupt/encrypted/unsupported documents, cancel jobs and release resources, supply synthetic PDFs and reader tests | Test the reader against practice PDFs and expected evidence. Scope local OCR as an optional extension per the PRD. |
| C · Core systems and integration | Shared contracts, versioned policy, deterministic checks, graph data and dependencies, identity and threshold comparisons, evidence provenance, action ordering and grouping, session and revision state, invalidation and rechecks, races, orchestration, shared fixture expectations, configuration and dependencies, integration, CI and deployment readiness | Exercise the evaluator and session controller with typed fixtures before wiring in B's reader and A's UI. |

C owns the graph's semantics, A owns its interaction and rendering, and B supplies extracted values and document positions. Define exactly where their responsibilities meet. Keep check logic in the core and document classification in the reader.

## 6. Architecture requirements

Evaluate the PRD's React, TypeScript, Vite and local browser processing direction. Decide the framework, runtime and versions, package manager, styling and components, animations, PDF parsing and rendering, graph rendering, state, runtime validation if needed, test tooling, browser support, performance, privacy and deployment.

For each material choice give the selection, rationale, relevant alternatives, constraints, integration cost, owner, priority and official reference. Use the smallest architecture that delivers the required experience. Assess the need for any backend, database, authentication, external AI, vector database or graph database against a concrete feature. Keep local processing as the baseline. Propose any privacy-model change explicitly for approval. Outline how later document intelligence could fit while keeping the MVP small.

## 7. Parallel development and exclusive write ownership

Use contract-first development. Produce an exact proposed folder tree and an ownership matrix. Include purpose, allowed imports, public exports, test ownership, single writer and approval path for shared edits. Include naming conventions for files and modules.

Consider src/app/, src/contracts/, src/core/, src/reader/, src/ui/, src/styles/, src/assets/, fixtures/shared/, fixtures/pdfs/, tests/integration/ and tests/e2e/. Adjust with rationale. Assign the entry point, root composition, styles, shared types and constants, fixture expectations, package manifest, lockfile, build and test configuration, and CI to named owners.

Identify independent work for A and B while C prepares the small foundation PR. Freeze shared examples and interface semantics before the first dependent tasks. Give each developer an exclusive write scope and define a focused change-request flow with an example and compatibility impact. Keep unrelated work moving. Avoid duplicate types, sprawling shared utilities, large global state modules and shared files that require simultaneous editing.

## 8. Shared contracts and interface specifications

Use Markdown TypeScript examples to specify the exact proposed interfaces. Include the minimum representations for:

- Application session, applicant draft, document slot, local file input, revision and processing state.
- Document type, read request, read result, explicit reader failures, cancellation and disposal.
- Extracted fields and values, alternatives and uncertainty, evidence IDs, raw text, page position and optional bounding box.
- Versioned rule definitions, policy sources, check results and states, prerequisites, findings and remedies.
- Review snapshot, graph nodes and edges, user intents, state events and revalidation output.

For each field define meaning, required/optional/null semantics where relevant, IDs, units, coordinate space, normalization and ordering. Keep original values and leading zeros. Specify how failures, cancellations and stale responses are represented.

For UI → controller, controller → reader, and controller → list/graph/review UI, spell out request and response, ownership, side effects, errors and lifecycle. Include one end-to-end worked example that all three developers can use.

## 9. Shared fixtures and independent development

Plan synthetic fixtures for: complete application, absent income certificate, renamed application acknowledgement, student names that conflict, missing roll number zeros, missing father's name, income below ₹4,50,000, exactly ₹4,50,000 and ₹4,50,001, conflicting totals, unreadable file, unsupported file, parent-only certificate, multiple simultaneous issues, a late result from an older revision and a late callback after session clear.

For each specify fictional input, extracted evidence, expected check states and graph edges, corrective action, visible outcome and owner. Name a single source for each fixture. B creates PDFs and checks reader outputs against the contracts. C publishes shared example records and expected findings. A switches between those records and live snapshots through the same interface. Require sample and judge-selected files to take the actual reader path. Derive outcomes from file contents. Keep the PRD's six unseen evaluation packets independent.

## 10. Core intelligence and evidence graph

Give Developer C particular detail. Cover policy sources, indexing and provenance, pure rule evaluation, prerequisites, preservation of exact strings and leading zeros, integer income arithmetic, missing/unsupported/conflicting evidence, uncertainty, challenges, waiting checks, ordering, action deduplication, incremental replacement, invalidation, session reset and obsolete results.

Map C1 mark sheet recognition, C2 draft-to-mark-sheet comparison, C3 income certificate recognition, C4 student-name comparison and C5 income comparison. Use the exact dependencies from the PRD. For draft edits, removal, replacement, challenging a reading, session clear and out-of-order results, identify which current conclusions are immediately withdrawn and when they can be restored. Include pseudocode and examples for the tricky transitions. Evaluate against the latest draft and active session and slot revisions.

Derive graph relationships directly from the evidence and deterministic results. Use a single review snapshot for desktop list, graph, mobile and summary. Keep live values and evidence links inspectable. Explain how a wrong surname and a wrong roll number independently block the income check.

## 11. UI/UX and visual fidelity

Preserve the editorial identity and physical stationery motif: cobalt folder, warm ivory, expressive serif headings, modern sans interface text, restrained shadows and paper texture, visible highlighting and ink connections.

Plan fifteen surfaces and interactions: landing, folder, drop zones, three-field form, previews, analysis status, wrong-document finding, side-by-side evidence, graph, evidence inspector, list, repair action, replacement transition, summary and mobile. Specify reusable components, tokens, type and spacing, icons, responsive behavior, keyboard access, focus, screen reader announcements, reduced motion, loading/empty/error/success states, assets and screenshot comparison.

Use layered assets, straightforward UI rendering and light animation where they meet the visual goal. Evaluate complex 3D as a stretch. Display actual evidence and support new practice files. Gate effects on real app states. Keep the paper readable. Identify which mockup details are decorative and which communicate a status, action or evidence relationship. Protect the core repair flow and an interactive graph with a predictable layout.

## 12. GitHub collaboration strategy

Build on the public repository and docs/TEAM.md. Define short issue branches, branch and commit naming, PR size, reviewer assignment, integration order, shared contract and dependency updates, branch sync, conflict recovery, broken main, incomplete features, feature freeze and release. Include copy-ready commands to start from current main, save local work, sync safely, review and push.

One owner coordinates package.json, the lockfile, shared contracts and root config. Use lightweight CI with actual test, lint, type-check and build commands when established. Specify what should block merge. Follow the participant brief and preserve applicable original development history. Plan how another teammate validates the merged build.

## 13. Codex-specific coordination

The repository is the shared context for three separate sessions. Reuse existing Markdown and assign one authoritative source per decision. Explain how product requirements, design choices, interfaces, the implementation plan and task specifics govern their respective questions. Consider directory-specific AGENTS.md only when useful and account for how Codex loads project instructions.

Reuse or propose focused prompts for starting, inspecting current state, implementing a task, reviewing changes, requesting a contract change, diagnosing integration, updating a branch, reviewing a PR, testing and handing off. Each specifies role, objective, references, allowed and restricted paths, dependencies, acceptance criteria, tests, done criteria and handoff. Use the current base commit and task ID. Ask agents to inspect existing behavior before editing, avoid duplicated interfaces, preserve teammate work and report commands and observations. Gate production behavior on actual extraction and validation. Keep temporary fixtures confined to development/test entry points. Limit context to the relevant docs and excerpts.

## 14. Time and synchronized rounds

Verify the remaining time in Asia/Kolkata against the official schedule and any earlier participant cutoff. Do not assume the full 36 hours remain. Use realistic human-supervised estimates and flag any unverified deadline.

Propose a synchronized schedule covering foundation, a functional vertical slice, reader and checks, graph and correction, responsive polish, adversarial tests, deployment, demo and submission. For each round include start/end, A/B/C work, dependencies, integration time, merge order, expected user-visible state, required passing checks and the first scope cut. Show the critical path. Account for debugging, reviews, breaks, integration, demo recording, deployment, Devfolio and buffer. Give teammates practical parallel work even during foundation.

## 15. Task-level breakdown

Use small reviewable tasks with IDs such as A-01, B-01, C-01 and INT-01. For each give title, owner, reviewer, priority, estimate, difficulty, dependencies, outcome, PRD and acceptance IDs, relevant reference, allowed files and shared edits, inputs/outputs, first failing test, implementation outline, acceptance and manual reproduction, edge cases, intended integration behavior, definition of done and branch name. Use a compact common format. Show merge prerequisites and explicit parallel groups. Avoid giant tasks such as “build frontend”.

## 16. Testing and quality assurance

Map all AT01–AT20 to tasks and test owners. Cover unit, contract, reader, rules, component, integration, end-to-end, browser, mobile, accessibility, visual, performance, privacy, concurrency and resource cleanup checks. Choose the practical test depth for the time available. State which checks run after each change, before review, after merge and before submission. Give exact commands to establish and evidence required for a pass.

Include misleading filenames, wrong document types, identity variants, leading zeros, incorrect income format/units, ambiguous and boundary amounts, image-only and corrupt PDFs, fast replacement, clear during read, late callbacks, simultaneous issues and network loss. Treat an unsupported all-clear or stale evidence as a release blocker. Include a real user-flow check and the six independent packets. Separate expected results from observed results.

## 17. Integration checkpoints

Make the first real vertical slice work before advanced animation: select a searchable PDF through the normal picker, route it to the local reader, evaluate its evidence, show the receipt finding, replace the file, withdraw the old evidence, recompute affected checks and inspect the new evidence. Define the required merged changes, steps, observations, owner for each failure, exit criteria, fallback and integration cadence for this and subsequent checkpoints.

## 18. Priorities and fallback strategy

Reconcile P0 essential, P1 competitive, P2 premium polish and P3 product expansion with the PRD. Rank by user value, difficulty, demonstration value, time, dependencies and reliability. Cover the graph, deterministic checks, browser reader, OCR, arbitrary notices, 3D, additional application types and integrations.

Set fallback decisions for slipping by two, four or eight hours, unfamiliar PDF layouts, complex graph rendering, animation slowdown, deployment failure, service loss, teammate unavailability and assistant usage limits. Protect the truthful replacement and recheck demo under every scope cut. Document any change to an advertised capability.

## 19. Adversarial review

Stress-test hidden task dependencies, circular imports, shared file edits, divergent types, lockfile conflicts, duplicated state or checks, fragile fixture assumptions, unsupported library capabilities, overengineering, the C bottleneck, UI or reader boundary gaps, limited testing, hard-to-build mockups, agent context drift and unrealistic estimates. Identify the ten highest-impact risks with qualitative likelihood, impact, early signal, prevention, recovery and owner. Update the plan based on the review.

## 20. Deliverables

Create docs/IMPLEMENTATION-PLAN.md as the authoritative master plan. Include an executive summary, architecture and data flow diagrams, folder tree, ownership matrix, typed contracts, rule and task dependencies, developer strategies, parallel schedule, backlog, Git workflow, testing and integration, risks, priorities, fallbacks, release gates and immediate actions. Use Mermaid where it helps.

Create three concise briefs at docs/implementation/DEVELOPER-A.md, DEVELOPER-B.md and DEVELOPER-C.md. Include owned and restricted paths, assigned tasks in execution order, relevant docs and shared contracts, dependencies, estimates, checkpoints, test commands, done criteria and a copy-ready first implementation prompt. Reference the master plan for shared details.

Update AGENTS.md, docs/CONTRACT.md, docs/TEAM.md, docs/DESIGN.md or docs/PROMPTS.md only where necessary to keep the planning documents consistent. Keep each decision in one authoritative place.

## 21. Final verification

Verify ownership for every requirement and acceptance case, all five checks, exclusive writers for shared files, independent work for all three developers, compatible contracts, acyclic task prerequisites, measurable outcomes, realistic workload, integration and recovery time, a working-demo fallback, and clear Developer C responsibility for the hardest work. Check links and consistency between proposed commands and tooling. Report unresolved issues truthfully. Deliver planning Markdown only.

## 22. Final response format

Summarize the architecture and stack, each person's responsibilities and workload, synchronized rounds, first integration checkpoint, major risks, core scope and initial cuts. Link the created or updated documents. Identify the exact shared foundation work and end with three separate copy-ready first-session prompts. After review, the team should be able to start in parallel using the same interfaces, examples and acceptance criteria.
