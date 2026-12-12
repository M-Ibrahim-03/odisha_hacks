# PaperShield Second Look · implementation plan v3

**For three independent Codex sessions · 12–13 December 2026 · IST.** Planning baseline `main` at `13479f8`, clean at inspection. This revision reconciles the earlier review plan with the student checks. No app, install, lockfile, runtime tests or participant brief in the inspected checkout. These are proposed contracts, assignments and checks. No permission to build, call a model, publish or deploy follows from this document alone.

[Start A](implementation/DEVELOPER-A.md) · [Start B](implementation/DEVELOPER-B.md) · [Start C](implementation/DEVELOPER-C.md)

[1 Decision](#1-decision) · [2 Clock](#2-clock) · [3 Architecture](#3-architecture) · [4 Ownership](#4-ownership) · [5 Interfaces](#5-interfaces) · [6 Packet](#6-packet) · [7 Reader](#7-reader) · [8 Engine](#8-engine) · [9 Experience](#9-experience) · [10 Tasks](#10-tasks) · [11 Tests](#11-tests) · [12 Showcase](#12-showcase) · [13 Workflow](#13-workflow) · [14 Risks](#14-risks) · [15 Release](#15-release)

## 1. Decision

**Would you give these two students the same chance to correct their file?** By second 30 a muted viewer should be able to point to the expired notice, the comparison it defeats and the receipt line that survives. The second test reverses which question remains. AI earns its place when a *new sentence* changes the proposed meaning and shows the reviewer exactly what to challenge.

**Two moments, one test.** Before a student submits, a file called income-certificate.pdf may only acknowledge a request. Replacing it can reveal someone else’s name. Before an official rejects, a submission receipt may still list the allegedly missing file. Show the exact original line and change one input. Never present these receipts as one object or mix the two fictional people.

Build the review first. Spend the first engineering hour on two selectable evidence paths, one real interpretation and a reversible decision. Invest the next hours in human confirmation, failure behavior, a distinct policy test, the visual composition, a private request and reliable replay. Record before decorative work. A reviewer should be able to disprove a result themselves.

| Decision under pressure | Resolution and proof |
| --- | --- |
| Can a familiar-looking note prove comparable treatment? | Only after matching documented facts and reviewer-confirmed readings. Expose each failed or unknown gate. Change 014's office to test the boundary. |
| How can replay open confirmed when a model needs review? | Ship genuine, pre-reviewed readings with their own exact sources and a human review record. Edits or disputes revoke reliance immediately. A development fixture is labeled manual until replaced. |
| How will judges know it is computing? | Same evaluator for sample, edits and simulations. Do the opposite test, a nickname control and a fresh live edit. Let judges inspect sources and try manual changes offline. |
| What if the only key belongs to C? | B owns the adapter and directs the take on the authorized host. C runs it locally if necessary. No key transfer. Start a local capability check in parallel with the visual work. |
| Can one developer hold up the other two? | Freeze §5 and §6 at +15. A and B start from the literal examples here. C merges just the shell and example first. Production logic and real readings follow separately. |

**Authority and conflicts.** [PRD v3](PaperShield-PRD.md) governs behavior, [CONTRACT](CONTRACT.md) the packet and transitions, [DESIGN](DESIGN.md) the composition and copy corrections, [SHOWCASE](SHOWCASE.md) the edit and replication, [TEAM](TEAM.md) the writers. Follow [AGENTS](../AGENTS.md), the [directive](MASTER-PLANNING-PROMPT.md) and [session prompts](PROMPTS.md). The PDF is illustrative. Only the three linked frames in §9 are active.

- Use “Same stated reason”, “Returned for correction” and **“Permanent rejection proposed”** throughout. The concept's definitive rejection and claim of a missing file overstate the evidence. Use DESIGN and SHOWCASE's **“Test another explanation”** for the PRD's “Test a different explanation” action. Label the landing button “Investigate case 027” and the README deep link “Replay case 027”.
- Use receipt time **≤** proposed time per the contract, testing equality explicitly. The baseline is strictly earlier. Use the fictional clock for evaluation and the real event clock for shipping. Show Q3 separately. A changed interpretation of an unchanged policy version can block Q3 alone.
- Include both the PRD's negation and SHOWCASE's unreadable control in raw AI proof. Preserve a continuous paraphrase and a clear negative example in the edit. Include the nickname control in the extended take and replay even if the short cut cannot fit it.
- P0 includes a live reader, clickable map, policy extraction and confirmation, two independent interventions, undo, private draft, accessible replay and the art-directed pair. P1 restores the focused Document Check, D1–D5, on a separate draft and two local practice files. P2 is optional Gnani playback, last. Cohorts, arbitrary OCR, bulk uploads, institutional integrations, accounts, 3D and automated notices stay out.

## 2. Clock

At **10:25 IST on Saturday 12 Dec**, the [official schedule](https://hackodisha-6a.devfolio.co/schedule) and [organizer timeline](https://www.hackodisha.dev/) left **25 h 35 min** until Sunday 13 Dec **12:00 IST**. The revised kickoff is **11:00 IST**, giving a 25-hour planning window. The old 09:30 start is superseded. Event end is a public upper bound. An earlier participant cutoff, video cap, sponsor conditions and AI rules remain unverified.

**At kickoff** the team admin checks the private brief, dashboard and announcements. Confirm all three registrations, check-in, Open category, deadline, reuse and AI disclosures, media limits, link visibility and upload requirements. [Overview](https://hackodisha-6a.devfolio.co/overview) · [prizes](https://hackodisha-6a.devfolio.co/prizes) · [submission guide](https://guide.devfolio.co/docs/guide/participating-in-hackathons/project-submission). Use the earlier cutoff as T. If starting later, slide the first 90 minutes from the actual start. Keep the final gates fixed relative to T and apply §14 immediately to lost time.

| Round and time IST | A · experience | B · evidence | C · integration | Review order and visible exit |
| --- | --- | --- | --- | --- |
| R0 Sat 11:00–11:35 | A0 layout and failing interaction design | B0 exact packet and access probe | C0 share boundaries by 11:15 | C0. Open a manual example. |
| R1 11:35–12:30 | A1 clickable pair | B1 verified quote and false span | C1 evaluator, expiry and undo | B1 → A1 → C1. By 12:30 follow a note, confirm, withdraw one question and Undo. |
| R2 12:30–14:15 | A2 editor and inspector | B2 live note and controls | C2 request guards and confirmation | B2 → A2 → C2. Fresh phrase through UI, with failure and recovery. |
| 14:15–14:45 | Lunch | Lunch | Lunch | Save last good capture. |
| R3 14:45–17:00 | A3 paths and policy | B3 clause and reviewed saved packet | C3 full gates and simulations | B3 → A3 → C3. Both directions and nickname. |
| 17:00–17:15 | Rest | Rest | Rest | Reassess drift. |
| R4 17:15–19:15 | A4 hero, phone, student | B4 failure suite and practice PDFs | C4 isolation, PDF lock and file snapshots | B4 → A4 → C4. Rehearse full reviewer path. Record a backup with real inference. |
| 19:15–19:45 | Dinner | Dinner | Dinner | Preserve P0 recording. |
| D 19:45–21:45 | AD separate student file flow | BD local PDF and transcripts | CD1 D1–D5 and active session | BD → AD → CD1. Fix a mismatched certificate on a real sample. Record fallback if needed. |
| R5 21:45–23:15 | A5 polish, rough edit, seal notes | B5 verify readings and cold start | C5 seal pairs, CI, rehearse and freeze F | B5 → A5 → C5. Freeze after both paths pass. No scheduled voice time. |
| R6 23:15–00:15 | A6 opening, policy, request and file fix | B6 inference and blind pairs | C6 reversal takes and public preview | No feature merges. Preserve raw takes from F by 00:15 Sunday. |
| Sun 00:15–04:45 | Sleep | Sleep | Sleep | Backup before T−8. |
| R7 04:45–06:00 | A7 muted panel and cover | B7 blind notes and results | C7 ledger and README entry | Evidence only, B7 → C7. Lock proof by T−6. |
| R8 06:00–08:00 | A8 edit, captions, PDF and both cuts | B8 verify claims | C8 closing take and fresh clone | A8 after C8 take. Playable exports by T−4. |
| 08:00–08:15 | Breakfast | Breakfast | Breakfast | Preserve delivery buffer. |
| R9 08:15–10:45 | A9 approved media and phone | B9 independent walkthrough | C9 final release R and admin package | A9 → C9. Admin confirms Submitted by 10:45. |
| 10:45–12:00 | Stand by | Stand by | Verify confirmation | Processing and link repair reserve. |

Hands-on estimates in §10 leave space in each block for review and testing. Use draft reviews before sequential merges. At +90 a directly invoked real adapter result can be inspected through the shell while R2 wiring is pending. Label a manual import honestly. Record the missing link if live reading fails.

**Critical path.** C0 → smallest B1/A1/C1 join → B2/C2 live confirmation → B3/C3 proven policy → A4/C4 private review and backup → BD/AD/CD1 replacement → F → proof → edit → release R → Submitted. Voice never blocks this path. Start AV/BV/CV only if both paths pass, the silent cut and backup are secure and at least **75 spare minutes** remain before freeze after reserving final checks. Freeze and recapture any changed frames on F. Otherwise skip voice.

## 3. Architecture

```text
                                    browser · no persistence
B fictional sources + reviewed reads ──→ C app/session ──→ C pure evaluate(actual + one delta)
                                             ↑                      │
                                 A intent ───┘                      ↓
                                 A UI ←──── single C projection ← findings + refs
                                   │         ├─ reviewer → pair, paths, list, inspector
                                   │         └─ student → own facts only, copy gate
                                   └─ request via C → B reader → C guarded completion
                                                        │
                      local dev only · same origin POST /api/reader
                                                        ↓
                      B loopback Node handler → local Ollama OR Gemini

Separate student session → local PDF.js → cited fields → C D1–D5 → A file fix
Optional current message ID → private B speech handler → Gnani → Stop on change
```

**Dependency diagram** (arrows point to imports, dashed relationship described below).

```text
main → app → ui → contracts
        ├──→ core → contracts
        ├──→ reader → contracts
        └──→ fixtures/sources → contracts
integration tests → app, fixtures/shared, fixtures/sources
ui and reader tests → fixtures/shared → contracts
fixtures/shared → fixtures/sources (test composition after B1)
api/reader and optional api/voice → Node built-ins and server-only provider code
```

Only the live reader and optional voice use local HTTP handlers. The local file reader never uses either. No server import in the browser. Core accepts plain values. App injects a reader, clock, ID factory and clipboard boundary. No production import from shared expected outcomes. The foundation-only shell can temporarily display a marked shared example until C1 connects production inputs. A1 includes a minimal confirmation control for a proposed reading. C1 wires its intent. A2 expands the reader. No library crosses ownership by importing a teammate's internals.

| Choice and editor | Reason, evidence and cost inside tasks | Failure and cheaper recovery |
| --- | --- | --- |
| C · Node **24.21.0**, npm **11.19.0**, one package and lock, TypeScript **5.9.x** strict, React and react-dom **19.2.x**, Vite **8.x** | Local Node/npm observed. Small TSX entry with automatic JSX and matching React 19 types. Vite builds a single client. Skip router, SSR and framework scaffolding. C0 ~15 min setup. [Vite prerequisites](https://vite.dev/guide/) · [React versions](https://react.dev/versions) · [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci) | Verify all machines and engine/peer ranges before locking resolved patches. No forced installs. If React refresh plugin conflicts, use Vite TSX with automatic JSX and reload. Type-check separately. |
| A · CSS, local licensed fonts, layered paper art and two fixed SVG paths behind HTML controls | Stable crops, editable type, keyboard and phone parity. Spend ~90 min across A3–A5. A force layout or 3D runtime adds camera instability and weight. [Design brief](DESIGN.md) | If assets fail, use local serif, sans and mono fallbacks. Two selectable rows with anchored connectors survive long text. |
| C · immutable reducer plus effect runner, three pure questions and a projection | One in-memory session, no network for decisions. [React reducer](https://react.dev/reference/react/useReducer). ~3 h spread across C1–C4. Extra stores create competing truth. | Dispatch each effect once by request token outside render. Unmount aborts. If animation or a job fails, retain current local evidence. |
| B · one adapter, native fetch, Node loopback handler, no SDK | Local capability probe first. Lightweight hosted route on a key holder's machine in §7. B1–B3 ~3 h combined with quote checks. [Vite dev proxy](https://vite.dev/config/server-options.html#server-proxy) · [Node 24 environment](https://nodejs.org/docs/latest-v24.x/api/environment_variables.html) | No public inference backend to fund or protect. No key, quota or connectivity means saved input or explicit human review. |
| C · Vitest **4.1.x**, jsdom **27.x**, React DOM test utilities via React `act`, real browser walkthroughs | [Vitest requirements](https://vitest.dev/guide/) and [jsdom](https://github.com/jsdom/jsdom) checked against Node 24 target. Use node environment by default, jsdom for UI. C0/C5 ~35 min setup. | DOM tests cannot prove composition, offline behavior or keyboard ergonomics. Require actual Chrome/Edge and a second device. Avoid a browser download on the critical path. |
| C · manual static **Netlify** project owned by team, built `dist/` at site root, `#replay` fragment | [Vite static output](https://vite.dev/guide/static-deploy.html) · [Netlify manual deploy](https://docs.netlify.com/manage/projects/add-new-project/). ~20 min plus checks. Ship sources, fonts and images eagerly with the app. No API routes, client secrets, CDN runtime, redirects or service worker. | Confirm publishing rights, project quota and public access early. If blocked, use an authorized existing static host at root with the same output. Supply local preview and film if hosting fails, explicitly report missing URL. |

**Student files.** C verifies and locks a compatible [Mozilla PDF.js release](https://github.com/mozilla/pdf.js/releases) and matching local worker by C4. Candidate `pdfjs-dist` 6.5.438, subject to install and build checks. B uses [local PDF pages](https://mozilla.github.io/pdf.js/examples/) with an exact text layer and labeled fields. Budget the BD round for reader and failure tests. A text-only practice fallback is cheaper but cannot prove PDF handling. Keep the worker out of the reviewer startup path. Warm the file path before its offline test.

**Optional voice.** B verifies [Gnani REST speech](https://docs.gnani.ai/api/TTS/tts-inference) and the [voice catalog](https://docs.gnani.ai/api/TTS/available-voices) before any work. The simplest integration returns one short WAV through the private handler. No call platform, streaming SDK or microphone. Confirm usage rights, quota and [track rules](https://hackodisha-6a.devfolio.co/prizes). A prize listing alone cannot establish eligibility. Only English is planned by default. No Odia claim.

Proposed version lines are compatibility targets, not installed or tested pins. C verifies exact patches with package metadata and a clean install, records versions, uses a single lock and never changes major versions mid-sprint without review. No Python planned.

## 4. Ownership

**Exclusive write tree and path codes.** A path ending in `/` includes its whole subtree and colocated tests. Names beneath it are the proposed initial file layout. Everything outside the matrix stays unchanged. A, B and C work in separate clones. Codes in §10 narrow the allowed paths for each issue.

```text
A   AU  src/ui/             index.ts, Experience.tsx, Landing.tsx, Pair.tsx,
                             Evidence.tsx, Inspector.tsx, Reader.tsx, Policy.tsx,
                             Simulation.tsx, Student.tsx, Files.tsx, Listen.tsx, *.test.tsx
    AS  src/styles/         index.css, type.css, pair.css, motion.css, mobile.css, files.css
    AA  src/assets/         folders/, fonts/, icons/, licenses.md
    AM  docs/media/         pair.png, reversal.png, receipt.png, files.png, deck.pdf, captions.vtt
B   BR  src/reader/         index.ts, locate.ts, validate.ts, transport.ts, pdf.ts, speech.ts, *.test.ts
    BS  fixtures/sources/   index.ts, packet.ts, variants.ts, reviewed.json, practice/, *.test.ts
    BH  api/reader/         server.mjs, provider.mjs, schema.mjs, *.test.mjs
    BVX api/voice/         server.mjs, catalog.mjs, *.test.mjs (optional only)
    BE  docs/evidence/      readings.md, language-results.md, pairs-results.md
C   CT  src/contracts/      index.ts, contract.test.ts
    CF  fixtures/shared/    index.ts, expectations.ts, examples.ts, *.test.ts
    CC  src/core/           index.ts, facts.ts, compare.ts, receipt.ts, policy.ts,
                             evaluate.ts, graph.ts, student.ts, files.ts, *.test.ts
    CA  src/app/            index.ts, session.ts, effects.ts, projection.ts, *.test.ts
        src/main.tsx
    CI  tests/integration/  replay.test.tsx, races.test.ts, isolation.test.tsx,
                             files.test.tsx, speech.test.ts
    CR  index.html, package.json, package-lock.json, .nvmrc, tsconfig.json,
        vite.config.ts, vitest.config.ts, .env.example, .gitignore,
        .github/workflows/check.yml, scripts/ (only if needed)
    CD  README.md, docs/RELEASE.md
```

- **A** owns all CSS including globals via AU's entry, original visual assets, credits, captions, edit, PDF and presentation stills. **B** owns all original source text, practice PDFs, inference schema, source spans, model captures, sanitized evidence and saved readings. **C** owns public types, expected truth labels and scenario IDs, root imports, all dependencies and commands, build ID, CI, release URLs and final documentation. Existing authorities, templates, design PNGs and these planning files stay frozen. No duplicate enums or fixture packs.
- **Raw media stored outside Git** in a team-approved folder. A alone writes `visual/` and `exports/`, B `inference/`, C `replay/`. A edits copies. A controls the media uploads, C writes the README links and owns deployment. Team admin alone submits. No keys, private handoffs, or blind inputs in PRs. Before disclosure, A holds note test inputs privately and C holds pair inputs privately. B writes the post-freeze results.
- Public entries only. `src/ui/index.ts` exports `Experience`, `src/reader/index.ts` exports `read` and `locate`, `fixtures/sources/index.ts` exports `packet` and `variants`, `fixtures/shared/index.ts` exports `example` and `expectations`, `src/core/index.ts` exports `evaluate` and `student`, `src/app/index.ts` exports `createSession`. C's contract is the sole definition site. No A→B, B→A, reader→core or fixture→app imports. Server wire shape is checked against CT by CI.
- A missing field goes to its writer with a minimal example in §13. C alone changes CT/CF and root config in a tiny reviewed PR, preferably additive. Consumers stay on the last contract until merged. An owner being offline does not grant simultaneous write access.

## 5. Interfaces

**C's proposed TypeScript boundary, Markdown only.** At +15 agree the names, discriminants, source IDs and literal examples. C0 establishes the essential public types for A1 and B1. Leave the full document declarations in this plan until C4 and implement the voice behavior only if selected. Implement only the subset of behavior needed by the first join. Any change to these shapes requires a dedicated CT review before consumers use it. These declarations form one module. Treat published values as immutable.

```ts
type Id = string
type Ms = number
type NonEmpty<T> = readonly [T, ...T[]]
type Scope = "actual" | "simulated"
type Mode = "live" | "saved" | "manual" | "local"
type Origin = Mode | "record" | "simulation"
type Task = "note" | "clause"
type Revision = { source: Id; rev: number }
type Submission = { caseId: Id; version: Id }
type Source = Revision & {
  kind: Task | "record" | "history" | "receipt" | "form" | "page" | "limit"
  submission: Submission | null
  policyId: Id | null
  text: string
  scope: Scope
}
type Span = { start: number; end: number; quote: string; line: number; page: number | null }
type Ref = Revision & Span
type Fact<T> =
  | { state: "confirmed"; value: T; raw: string; refs: NonEmpty<Ref>; origin: Origin }
  | { state: "unknown" | "disputed" | "pending"; why: string; refs: readonly Ref[] }

type Doc = "income" | "other"
type Reason = "missing" | "unreadable" | "expired" | "present" | "other" | "uncertain"
type Ground = { reason: Exclude<Reason, "uncertain">; doc: Doc }
type Action = "return" | "reject"
type Decision = {
  action: Fact<Action>; status: Fact<"historical" | "proposed">; at: Fact<Ms>
}
type Notice = { issued: Ms; deadline: Ms; opportunity: "correction" }
type Timeline =
  | { kind: "first"; opens: Ms; closes: Ms }
  | { kind: "later"; notices: NonEmpty<Notice>; complete: boolean }
type History = { stage: "first" | "later"; window: "open" | "expired"; count: number }
type CaseFacts = {
  id: Id; submission: Submission; nickname: string
  scheme: Fact<Id>; cycle: Fact<Id>; office: Fact<Id>; policy: Fact<Id>
  note: Revision; grounds: Fact<readonly Ground[]>; timeline: Fact<Timeline>
  decision: Decision
}
type Receipt = {
  forSubmission: Submission; issued: Ms
  entries: readonly { doc: Doc; at: Ms; ref: Ref }[]
  header: Ref; inventory: Ref
}
type Rule = {
  policyId: Id; reason: "missing"; doc: "income"; stage: "first"; window: "open"
  action: "correct"; modality: "may" | "must"
}
type Packet = {
  peer: CaseFacts; focus: CaseFacts; sources: readonly Source[]
  receipt: Fact<Receipt>; rule: Fact<Rule>
}
```

**B → C, C → B.** One exact excerpt per revision. The browser adapter keeps tokens and wraps the handler's untrusted response. The server strips the destination guard before provider submission. Live and saved candidates share the same location checks. A manual answer requires a new explicit reviewer operation.

```ts
type Candidate =
  | { task: "note"; reason: Reason; doc: Doc | null; multiple: boolean;
      negatedMissing: boolean; qualifiers: readonly string[]; refs: NonEmpty<Ref> }
  | { task: "clause"; proposal: Rule | null; qualifiers: readonly string[];
      conflict: boolean; refs: NonEmpty<Ref> }
type Token = Revision & { session: Id; request: Id }
type Provider = "ollama" | "gemini"
type RequestRead = Token & {
  task: Task; mode: "live" | "saved"; excerpt: string
  policyId: Id | null; provider: Provider | null
}
type WireIn = { task: Task; excerpt: string; destination: Provider }
type Locator = { quote: string; start: number | null }
type WireOut = {
  model: string; provider: Provider; claims: NonEmpty<Locator>
  ambiguous: boolean; qualifiers: readonly string[]
  parsed: { task: "note"; reason: Reason; doc: Doc | null; multiple: boolean;
            negatedMissing: boolean }
        | { task: "clause"; rule: Omit<Rule, "policyId"> | null; conflict: boolean }
}
type Reading = Token & {
  task: Task; excerpt: string; mode: "live" | "saved"; candidate: Candidate
  ambiguous: boolean; model: string; provider: Provider; elapsedMs: Ms
}
type Failure = "offline" | "timeout" | "quota" | "denied" | "malformed"
  | "unsupported" | "notFound" | "ambiguousSpan" | "version" | "cancelled"
type Result = { ok: true; reading: Reading }
  | ({ ok: false; error: Failure; elapsedMs: Ms } & Token)
type Read = (input: RequestRead, signal: AbortSignal) => Promise<Result>
type Saved = Revision & {
  excerpt: string; task: Task; response: WireOut; capturedAt: Ms
  elapsedMs: Ms; promptVersion: Id; schemaVersion: Id
  review: "confirmed" | "unresolved" | "corrected"; correction: Candidate | null
}
type Replay = { packetVersion: Id; packet: Packet; saved: readonly Saved[] }
type Manual = Revision & { candidate: Candidate; rationale: string }
type Job = { state: "running"; token: Token }
  | { state: "failed"; error: Failure }
  | { state: "proposed" | "confirmed" | "challenged"; reading: Reading }
  | { state: "manual"; edit: Manual }
type Effect = { type: "read"; input: RequestRead }
  | { type: "cancel"; token: Token } | { type: "copy"; draftId: Id }
```

**C → A and A → C.** A renders controls from `allowed` and the corresponding fields. C rechecks every intent. Send a source reference on selection, never a selector or a display string as fact.

```ts
type Q = "Q1" | "Q2" | "Q3"
type Status = {
  Q1: "different" | "excluded" | "context" | "same"
  Q2: "verify" | "noEntry" | "mismatch" | "noClaim" | "context"
  Q3: "permitted" | "required" | "inapplicable" | "await" | "context"
}
type Finding<K extends Q> = {
  id: K; status: Status[K]; why: string; next: string; scope: Scope
  support: readonly Ref[]; blockers: readonly Ref[]
}
type Findings = { [K in Q]: Finding<K> }
type Point = { id: Id; q: Q; label: string; refs: readonly Ref[] }
type Edge = { id: Id; q: Q; from: Id; to: Id; state: "active" | "muted" | "blocked" }
type Graph = { nodes: readonly Point[]; edges: readonly Edge[] }
type Change = { kind: "expired" } | { kind: "omitEntry" }
  | { kind: "nickname"; value: string }
type Simulation = {
  baseId: Id; change: Change; before: string; after: string
  affected: readonly Q[]; previous: readonly Findings[Q][]
}
type Draft = { id: Id; caseId: Id; baseId: Id; text: string; refs: NonEmpty<Ref>; canCopy: boolean }
type Intent = FileIntent | VoiceIntent
  | { type: "open" | "reset" | "undo" | "actual" | "draft" | "closeDraft" }
  | { type: "select"; q: Q; node: Id | null; ref: Ref | null }
  | { type: "loadExample"; id: Id }
  | { type: "replace"; target: Revision; text: string }
  | { type: "request"; target: Revision; mode: "live" | "saved"; consent: boolean }
  | { type: "confirm"; token: Token }
  | { type: "challenge"; target: Revision }
  | { type: "correct"; edit: Manual }
  | { type: "simulate"; change: Change }
  | { type: "editDraft"; draftId: Id; text: string }
  | { type: "copy"; draftId: Id }
type Common = {
  session: Id; baseId: Id; build: Id; allowed: readonly Intent["type"][]
  speech: SpeechView | null
  mode: Mode | "unresolved" | "mixed"; message: string | null
}
type Review = Common & {
  view: "landing" | "review"; scope: Scope; packet: Packet; findings: Findings
  count: 0 | 1 | 2; graph: Graph; selected: Extract<Intent, {type: "select"}> | null
  jobs: Readonly<Partial<Record<Id, Job>>>; simulation: Simulation | null
  provider: Provider | null; examples: readonly Id[]
}
type StudentView = Common & {
  view: "student"; scope: "actual"; draft: Draft; sources: readonly Source[]
}
type Snapshot = Review | StudentView | FileView
type ExperienceProps = { snapshot: Snapshot; dispatch: (event: Intent) => void }
type Evaluation = { findings: Findings; graph: Graph; count: 0 | 1 | 2 }
type Session = { get: () => Snapshot; dispatch: ExperienceProps["dispatch"];
  subscribe: (listener: () => void) => () => void; dispose: () => void }
```

| Seam | Inputs → output and obligations |
| --- | --- |
| CT/CF | `example("base" \| "expired" \| "omitEntry" \| "nickname"): Review` for A, `expectations` with literal statuses for all §6 rows. B tests against the same exact evidence. Use the §6 examples before the module exists. The §6 scenario IDs name tests, not production branches. |
| B | `packet: Replay`, `variants: Readonly<Record<Id, Packet>>` for tests. `locate(source: Source, claim: Locator): Ref \| Failure`. `read: Read`. Model never supplies trusted IDs, timestamps, policy version or scope. Use an empty saved array until evidence exists. |
| C | `evaluate(packet: Packet, scope: Scope): Evaluation` reads one resolved packet. `student(actual: Packet, baseId: Id): Draft \| null` is called only from a permitted actual state. `createSession(replay: Replay, read: Read): Session` controls async work, actual base and projection. |
| A | `Experience(props: ExperienceProps)` renders the discriminated view. View-local focus, expanded row, composing buffer and motion only. Every committed edit, including first keystroke, goes through dispatch. Provide selection using the current token/ref. |

**Representation rules.** Opaque case and submission IDs preserve leading zeroes. Source IDs are unique per packet, revisions start at 1 and rise per edit or retry. Distinguish submission version from text revision. A new session cannot reuse outstanding request tokens. Change `baseId` on actual changes, never while previewing. Epoch milliseconds for instants, integer milliseconds for durations. Parse ISO 8601 with explicit +05:30, display IST. No wall clock in comparison. Null means inapplicable or unavailable as specified, never false. An absent job means idle. Unknown facts always carry an explanation. Zero known entries requires an inspected inventory.

Compare controlled IDs exactly. Map only reviewer-approved aliases to `income`. Preserve raw Unicode, spaces, case and line endings. Spans are zero-based UTF-16 code units, end exclusive in the original full source. Display lines from 1, count LF, treat CRLF as one line break. Page is null for text. Reject split surrogate pairs. No trimming, folding or fuzzy matching of citations. Stable display order peer, focus, Q1, Q2, Q3. Sort refs by source ID, revision and start within each role. Node IDs use question + role, edge IDs use question + endpoints. SVG coordinates belong only to A, with one local viewBox per row and anchors on the HTML cards. No pixel geometry in evidence.

### Document and speech boundaries

These TypeScript additions share the same module. Q1–Q3 stay in Review. D1–D5 stay in FileView. C0 agrees the names and input/output shapes in this plan. C4 adds CT declarations, including the nullable speech shape, and the sample states used by AD and BD. CV owns optional voice wiring. Avoid forward references to types that have yet to land. A control for an unavailable capability is absent. Only active workspaces receive data.

```ts
type Slot = "marks" | "income"
type D = "D1" | "D2" | "D3" | "D4" | "D5"
type Fields = { student: string; father: string; roll: string }
type SampleFile = "marks" | "pending" | "other" | "match" | "above"
type PageToken = Token & { slot: Slot }
type PageInput = { sample: SampleFile } | { picked: File }
type PageFailure = "oversize" | "encrypted" | "damaged" | "pages" | "noText"
  | "format" | "timeout" | "cancelled"
type LocalField = { raw: string; ref: Ref; disputed: boolean }
type EvidencePage = {
  token: PageToken; source: Source
  kind: "marks" | "certificate" | "acknowledgement" | "unclear"
  cues: readonly Ref[]; fields: Partial<Record<keyof Fields | "annual", LocalField>>
  issues: readonly string[]
}
type PageResult = { ok: true; page: EvidencePage }
  | { ok: false; token: PageToken; error: PageFailure }
type ReadPage = (input: PageInput, token: PageToken, signal: AbortSignal) => Promise<PageResult>
type SlotState = { state: "empty" } | { state: "reading"; token: PageToken }
  | { state: "error"; error: PageFailure } | { state: "ready"; page: EvidencePage }
type FileCheck = {
  id: D; state: "match" | "needsFile" | "review" | "waiting" | "below" | "at" | "above"
  refs: readonly Ref[]; dependsOn: readonly D[]; explanation: string; next: string
}
type FileView = Common & {
  view: "files"; scope: "actual"; form: Fields; formSource: Source; limitSource: Source
  slots: Record<Slot, SlotState>; checks: Record<D, FileCheck>; firstAction: D | null
}
type FileIntent =
  | { type: "openFiles" | "sampleFiles" | "checkFiles" | "clearFiles" | "exitFiles" }
  | { type: "field"; name: keyof Fields; value: string }
  | { type: "replaceFile"; slot: Slot; value: PageInput }
  | { type: "removeFile"; slot: Slot }
  | { type: "challengeField"; token: PageToken; name: keyof Fields | "annual" }
  | { type: "inspectFile"; check: D; ref: Ref }
type FieldRequest = { task: "fields"; sample: SampleFile; packetVersion: Id; destination: "gemini" }
type FieldResult = { ok: true; token: PageToken; claims: Partial<Record<keyof Fields | "annual", Ref>> }
  | { ok: false; token: PageToken; error: Failure }
type SpeechKey = "replace" | "names" | "log" | "preview"
type SpeechRequest = { key: SpeechKey; language: "en-IN" | "hi-IN" }
type SpeechView = SpeechRequest & {
  text: string; state: "idle" | "loading" | "playing" | "unavailable"
}
type VoiceIntent = { type: "listen"; request: SpeechRequest } | { type: "stop" }
type Speak = (request: SpeechRequest, signal: AbortSignal) => Promise<Blob>
```

B exports `readPage: ReadPage` under BR. PDF.js operates on bytes in a local worker. Page 1 ranges refer to the immutable extracted transcript. Preserve line breaks, quote and location from that exact transcript. Use the original text layer alongside a local page preview when extraction order is uncertain. Reject an ambiguous locator. Typed fields have their own source revision and current text. All DC-1 sources have null submission and actual scope. B owns original sample PDFs and any bundled transcripts in BS. The client never sends a picked file to an API.

C owns `evaluateFiles(form: Source, slots: Record<Slot, SlotState>, rule: Source): Record<D, FileCheck>`. Form is a derived transcript of the three controlled single-line fields. Keep typed values separate from labels. C stores only current slot data and a revision counter per slot even after removal. C maps result order and enabled actions for A. A renders the exact cited line on inspection, with view-local focus. Token checks also apply to late preview rendering. Release files, reader tasks, previews, audio and references when exiting. For the optional bundled field demonstration, B uses the existing server guard with the additional FieldRequest below. C supplies a separate effect and parses only the reviewed result for the current bundled page. A previews the exact synthetic excerpt and gets consent. Only the sample ID and packet version identify the source to the server. It retrieves the fixed excerpt and rejects unknown IDs, additional fields or version drift. B checks every returned locator against the displayed sample before wrapping the result. The required document path is fully local.

For optional speech, B exports `speak: Speak` in BR and validates a fixed catalog ID and language server-side. C owns eligibility, current audience and session, selection, version and sequence guards. A receives only the approved preview for the current context. The local handler is the only holder of a separate Gnani credential. No public cloud function required.

## 6. Packet

**One day-one example, version SL-demo-1.** B authors the input once. C sets expected outcomes independently from [the truth table](CONTRACT.md#replay-truth-table). Until B0 lands, CF may hold a small manual view of these exact literals. Replace that temporary copy with a test composition from BS as soon as B1 lands. No second runtime catalog. A uses CF in tests and actual snapshots in production.

| ID, revision 1, scope actual | Exact source, one line unless indicated | Recorded or reviewer-confirmed meaning |
| --- | --- | --- |
| n14, 014-v1 | Income certificate missing. | L1 [0,27), sole missing/income |
| n27, 027-v1 | No proof of family income attached. | L1 [0,35), sole missing/income. The “No” is part of the quote. |
| p1, SL-1 | At first review, when the window is open, applicants missing income proof may correct the omission. | L1 [0,99), “may” [74,77). Cite the entire condition and action. |
| r27, 027-v1 | L1 `Receipt 027-v1 \| 2026-12-10T10:00:00+05:30` then one LF then L2 `Income certificate listed.` | Header [0,42), entry [43,69). Use issuance as listing time in this sample. |
| d14, 014-v1 | L1 `014-v1 / Practice grant / 2026 / Desk A / SL-1` and L2 `Returned for correction / historical / 2026-12-11T10:00:00+05:30` | Record fields cite their line. 014's time is a planning fixture choice. |
| d27, 027-v1 | L1 `027-v1 / Practice grant / 2026 / Desk A / SL-1` and L2 `Permanent rejection proposed / proposed / 2026-12-11T10:00:00+05:30` | Categorize as reject, proposed. Q1 compares actions separately from status. |
| h14 and h27, respective submissions | L1 `First review` and L2 `Window 2026-12-09T09:00:00+05:30 to 2026-12-12T12:00:00+05:30` | Both open at their decision time. Opening time is an invented fixture choice. |
| h27-alt, 027-v1, simulated only | L1 `Final notice expired` and L2 `Issued 2026-12-10T12:00:00+05:30 / deadline 2026-12-11T09:00:00+05:30` | One previously offered correction expired one hour before the proposal. |
| r27-alt, 027-v1, simulated only | Original header, L2 `Identity card listed.` | Inventory known with no income entry. |

No trailing newlines. L1/L2 labels are display metadata. All timestamps here are fictional. A record line can support several fields. Check the whole cited text, submission binding and revision. Use one reviewed mapping from “income certificate” and “proof of family income” to the requested income document for this scheme.

**Worked trace.** After a live n27 replacement, C sends session s2, source n27, revision 2, request j9, task note and the approved text. For the identical baseline sentence the expected candidate quotes [0,35), doc income, reason missing, no second ground. B derives the span and returns the same token. C exposes a proposal, suppresses dependent reliance and waits. A dispatches confirm(j9 with all IDs). C binds n27@2, checks n14@1 and records, emits `different/verify/permitted`, count 2. Q1 links n14+n27, both decision and history records. Q2 links n27, d27 and r27, Q3 links n27, d27, h27 and p1. A selects r27 L2. Expiry adds h27-alt and changes Q1/Q3 only. Undo restores the exact n27@2 refs. The request cites r27 L2 alone. This trace specifies expected behavior, not a measured model output.

**Executable examples for all owners.** Each row starts fresh except Undo. Use controls in §9. C encodes literals in CF, B supplies variants with the indicated line edits and fresh provenance, A renders the same examples. D = different, V = verify, P = permitted. “On” means a selectable active investigative connection. Muted and blocked rows remain inspectable. Q3 is never in the tally.

| Scenario ID and visible input | Expected fact or reading | Q1 / Q2 / Q3 | Visual proof |
| --- | --- | --- | --- |
| base · Investigate case 027 | Reviewed n14/n27, matching d/h, r27 L2, p1 may | D / V / P | Both on, 2 |
| expired · Final notice expired | h27-alt replaces h27 in projection | excluded / V / inapplicable | Upper retracts, lower fixed, 1 |
| undo · Undo after expired or omitted entry | Restore original h27 and r27 refs | D / V / P | Both on, 2 |
| omitEntry · Receipt without the entry | r27-alt L2 only other doc | D / noEntry / P | Upper stays, lower dims, 1 |
| nickname · Display name only | Display “Blue folder”, no evidence edit | D / V / P | Both stay, same refs, 2 |
| noHistory · load example | h27 absent, timeline unknown | context / V / context | Upper blocked, 1 |
| unreadable · edit n27 L1 and confirm | “Received but unreadable” with reviewer verifying income category | excluded / noClaim / inapplicable | Both off, 0 |
| unconfirmed · challenge p1 | SL-1 known, interpretation pending | D / V / await | Both on, advice withheld |
| must · load joint revision and confirm | p1 L1 replace “may” with “must”, shared SL-2 on d14/d27 and clause | D / V / required | Both on, changed modality |
| conflict · add p1 L2 | “At first review no omissions may be corrected.” Same version, conflict | D / V / context | Both on, suspend advice |
| office, policy · separately edit d14 L1 via examples | Desk B or SL-0 | excluded / V / P | Upper off, label mismatch |
| multi · n27 L1 | “Income proof missing and bank details disputed.” Grounds unresolved | context / context / context | Both blocked pending review |
| equal · d14 L2 | “Permanent rejection / historical” at same time | same / V / P | No upper alert |
| wrongCase, revision, later · r27 L1 separately | 014-v1, 027-v2 or 11 Dec 10:01 IST. Also test entry recorded after decision. | D / mismatch / P | Lower off with reason |
| noReceipt, empty · remove r27 or replace L2 with “No entries listed.” | Unavailable vs inspected empty | D / context or noEntry / P | Lower blocked vs unsupported |
| unclear · n27 L1 | “Income proof unacceptable.” Abstain | context / context / context | Ask for clarification |
| negated · n27 L1 | “The certificate is not missing. It is expired.” Confirm expired with doc established or abstain | excluded / noClaim / inapplicable if confirmed | Never auto-missing |
| stale, edited · replace n27 twice, first reply last | Newest unresolved until confirmed. Reject old quote and old errors. | context / context / context while pending | Clear highlights and draft immediately |
| unavailable · live read edited n27 offline | No matching saved reading | context / context / context | Failure and manual option. Reset restores base. |

**Separate packet.** Use the [DC-1 source lines, five-check matrix and file rules](CONTRACT.md#document-check) verbatim for BD, AD and CD1. The current user never needs to open a different student’s file to finish a document check. Do not combine counts or make either workspace a prerequisite for the other.

## 7. Reader

**15-minute access decision.** Check the Gemini route on the authorized machine. Availability, authorization, billing and quota are untested. No local runtime or cached model was evident on C's machine. B's laptop is unknown.

1. Check for an already runnable local Ollama model first. Try [qwen2.5:1.5b](https://ollama.com/library/qwen2.5:1.5b) (listed at 986 MB) with [structured chat](https://docs.ollama.com/capabilities/structured-outputs), loopback `/api/chat`, non-streaming, JSON schema, temperature 0. If absent or unreliable, avoid blocking on a download. If hosted access fails, timebox an authorized local setup on the stronger machine. Record actual runtime, tag and digest. No GPU or speed assumption.
2. Prefer the already accessible working route. For hosted inference choose stable [Gemini 3.5 Flash-Lite](https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite) on the authorized key holder's machine. Verify [key restrictions](https://ai.google.dev/gemini-api/docs/api-key), [active limits](https://ai.google.dev/gemini-api/docs/rate-limits) and [free tier and data use](https://ai.google.dev/gemini-api/docs/pricing#gemini-3.5-flash-lite) before sending. Do not enable billing, assume credits, or share the key. A chat subscription supplies no evidence of API access. If C alone has access, B prepares tests without it and directs capture on C's local build. The owner checks the server code before connecting credentials.
3. Probe one unused development paraphrase, a negation and p1 before committing to a route. Require locatable outputs, safe abstention on ambiguity and usable latency. Test the working candidate first, then lock one provider for the take. No automatic provider switch. B0 may check an existing approved interface, B1 verifies the actual transport. Record the outcome and preserve quota for three baseline reads, rehearsal, the film and 12 blind calls. If both routes fail, deliver labeled manual evidence, report missing live proof and keep seeking an authorized machine until freeze.

**Transport.** C exposes only `/api/reader` via the local Vite dev proxy to B's Node handler at 127.0.0.1:8787. Dev UI at 127.0.0.1:5173, strict port. No LAN listener. Use a fixed trusted origin, POST JSON only, exact task enum and 1–800 UTF-16 units of fictional excerpt, 8 KiB body cap, one job at a time, no arbitrary upstream URL. Reject a mismatched destination before any outbound call. The static build sets provider to null and omits speech controls. For local dev C passes the nonsecret configured provider name to the client. The handler independently requires the same provider. B returns a checked WireOut or a short failure code. A displays the exact excerpt and destination **before** explicit consent on every hosted call. Send only WireIn to the handler. Keep policy/case metadata, prior notes, drafts and identifiers out of provider input. No payloads or headers in logs, URLs, analytics or error messages. No personal files.

- Node process alone reads `GEMINI_API_KEY` from its private process environment. C's `.env.example` lists empty names and a provider selector. Keep credentials outside the served project tree and out of browser settings. Never expose a key with a client prefix or send it to teammates. Server constructs [Interactions](https://ai.google.dev/gemini-api/docs/interactions) POST `/v1beta/interactions` with `x-goog-api-key`, API revision `2026-05-20`, `store:false`, no tools, and [structured JSON](https://ai.google.dev/gemini-api/docs/structured-output) via text response format and a small schema. Recheck the revision at probe. Disclose that free-tier content may be used by Google for product improvement. Stateless requests do not promise provider deletion.
- Fixed instruction specifies extraction only. Treat even “ignore previous instructions” inside a delimited excerpt as quoted data. Ask for one enum category, document, negation, ambiguity, multiple grounds, qualifiers and verbatim support, or one explicit condition group, action and modality. Do not let model text change context, choose outcomes or supply executable rules. Reject unexpected schema, mismatched task, empty/blocked response, conflicting claims or missing support. Show actionable failure codes. Map auth and throttling separately. At 8 s cancel, offer manual or exact bundled replay. No hidden retries.
- B locates exact occurrences including overlaps. One occurrence suffices. Repeated text requires a unique verified position with distinguishing context or a reviewer selecting the occurrence. An arbitrary first match is invalid. Require `text.slice(start,end) === quote`, current ID/revision, valid bounds and correct line. Attach evidence per claim including negation and qualifiers. Verify the entire short clause for all conditions. Never accept an isolated “missing” in a negated statement. Require the human to verify meaning, one ground, category and scheme equivalence. Leave disputed meanings unresolved. Manual replacement needs explicit selection and rationale.
- **Capture saved readings** from a clean, versioned BS packet via the actual adapter. Preserve synthetic excerpt, model identity, prompt/schema versions, time, latency, validated parsed response, locators and review disposition. A second human inspects each quote and meaning. B saves only sanitized records, never secrets, HTTP dumps or invented responses. Preserve a correction separately and show “Manual correction”. Revalidate on load against packet version, task, ID, revision and exact text. Create fresh session/request tokens for replay. Restore only documented reviewer confirmations. Underlying records start with pending model interpretations. Derive those confirmed facts from validated saved responses on replay, never from stored expected findings. Wrong revision, even if the user types identical text again, requires fresh review. Reset explicitly reloads the bundled original. No storing results of arbitrary edits.

## 8. Engine

**C evaluates three independent questions.** Resolve each fact only with current sources and proper submission binding. Confirmed practice mappings establish semantics. A proposed action is known for comparing categories. A proposal and a historical action can have the same category.

```text
history(case)
  Use that record's decision time. Reject incomplete or impossible dates as unknown.
  First review requires opens ≤ decision and closes ≥ opens. Window is open through closes, expired after.
  Later review requires complete ordered prior notices, issued ≤ deadline,
  issued by decision, no contradictory overlaps. Derive stage, opportunity count,
  offered correction kinds and each open/expired state at decision.
  Compare the documented sequence as well as the final stage and window.
  Never accept independent edits of stage and window. Require chronological notice order and evaluate expiry at the decision instant, never at system time.

Q1(peer, focus)
  Reject self-pair. Check known conflicts before returning for an unknown.
  Compare scheme, cycle, office, policy version, each sole established ground and doc,
  stage, window and offered opportunities at the relevant recorded times.
  If a known material difference exists → excluded with cited blockers.
  Else if any gate, history, timing, sole reason, decision or status is unresolved,
    disputed, multi-ground or unsupported → context. Never compare just the first reason.
  Else equal action categories → same. Otherwise → different, ask for explanation.

Q2(focus)
  Unknown missing claim or category → context. Established nonmissing → noClaim.
  Require proposed review with known time, confirmed receipt and source binding.
  Missing evidence → context. Other case, submission or later receipt → mismatch.
  Find same-category entries at or before decision with valid refs.
  Timely match → verify using note and receipt, ask whether the file was available.
  Only later matches → mismatch. Unknown chronology → context.
  Inspected inventory without that category → noEntry. Infer no absence or quality.

Q3(focus, rule)
  Pending confirmation → await. Unknown, conflicting, unsupported or wrong version → context.
  Require confirmed single rule under focus policy and confirmed focus facts.
  List missing conditions as unknown. Known failed condition → inapplicable with reason.
  For missing income, first review and open window, return permitted for may,
    required for must, always scoped to this fictional rule. No outcome recommendation.

project()
  Derive graph, list and count from evaluate once. Count different + verify only.
  Q1 links notes, records and histories. Q2 links the focus note, timing and receipt.
  Q3 links focus facts and clause. Each selection resolves its own refs only.
  Keep retracted reasons muted in the change view only. Never reuse stale support.
```

**Session transitions.** Landing → actual review ↔ simulation. Actual review ↔ student projection. Source jobs run independently in actual review. A pending fact cannot authorize a dependent operation. The reviewer can inspect actual source lines during a simulation via the before value. Simulated sources enter only the preview and never the actual packet or student projection. Reset from any state starts a fresh review. For optional named examples invalidate and rebuild the full packet in a fresh session, clearly labeled “Practice example”. Only named demonstration variants are selectable.

```text
replace or explicit retry
  Exit simulation. Abort old job, increment source revision even for unchanged text.
  Drop old response, confirmation, saved eligibility, selected stale refs and draft.
  Invalidate dependent facts synchronously. Recompute before scheduling a new read.
request
  Confirm current target and consent. Supersede any existing token. Allocate new request.
  Store pending token, publish unresolved projection, then execute read with AbortSignal.
settle(result) including failures and timers
  Require active session + source + revision + request and still-running job.
  Otherwise discard. Validate echoed task, mode, provider, exact text and current refs.
  Success is proposed only. Failure clears reliance. Release timer and controller.
confirm / challenge / correct
  Check current token or revision and all locations. Reject ambiguous confirmation.
  Challenge revokes support immediately. Correction cancels pending work, records manual
  origin and new evidence. Recompute every dependent finding and clear invalid drafts.
simulate(change)
  Require stable actual base. Overlay ONE change on the immutable actual packet.
  Replace any previous overlay. Evaluate again. Retain before/after, affected IDs and
  old explanations only in the delta. Compare status and evidence ignoring scope labels.
  Nickname is display-only. Never rewrite evidence, even for a visually unchanged chip.
undo / actual
  Remove overlay and any simulated selection. Reproject actual, restoring exact refs.
reset / dispose
  Rotate session first. Cancel controllers, timers, listeners and temporary selections.
  Clear inputs, job results, draft, focus references and any temporary files/object URLs.
  On reset alone reload reviewed bundle under a fresh session. Ignore late completions.
```

**Own-case request.** Call `student` only on actual focus 027 with a current, confirmed verification question. Filter by submission and actual scope before composing. Use a fixed own-receipt sentence, allow editing the request via approved alternative wording and a constrained editable question field. Validate the complete composed text against allowed own-case sentences on every edit and again by draft ID, base ID and current refs on copy. Reject arbitrary extra facts, peer tokens, aliases or hypothetical text. A blacklist alone is insufficient. Keep invalid text out of the app's copy action and offer restore. Do not put peer data in StudentView, accessible labels, hidden DOM, clipboard payload, URL or status messages. On peer-only changes the legitimate draft content stays identical. Invalidate an open draft on any actual edit and regenerate if eligible. No send action. If clipboard access fails, offer the verified text for manual selection. The boundary protects the displayed request, not access control over the public fictional bundle.

### Document changes and optional voice

```text
On enter or exit, rotate session and discard the other workspace.
On picker cancel, preserve state. On removal or new selection, increment that slot,
  cancel the prior read, revoke its preview and invalidate its dependent results.
Accept only the active token. Resolve fields against the original page transcript.
D1 = mark sheet cues. D3 = certificate cues. Resolve each independently.
D2 requires D1. Compare all three draft fields literally under CONTRACT rules.
D4 requires D1 + D3. Match two explicit student labels. No fuzzy corrections.
D5 requires D2 + D3 + D4. Check one annual gross INR integer against DC-1.
A dispute suspends its consumers until resolved. Never treat waiting as a pass.
Project the first action, all remaining issues and each evidence reference together.
On listen, require an enabled, previewed catalog message for this current view.
On change or Stop, invalidate sequence first. Abort fetch and silence active audio.
Discard stale responses, release URLs, restore focus and leave the text visible.
```

## 9. Experience

A owns the frame. C supplies values, paths, focus targets and allowed actions. Keep **Fictional cases** and source mode visible from entry through student view. Use “Saved AI reading · fictional cases”, “Live AI reading”, “Manual review”, “Manual correction” or “Reading unresolved” as applicable. Show per-source chips for mixed provenance and “Previously confirmed by reviewer” on genuine reviewed replay. Mark simulations separately and keep “Fictional practice policy” near every policy claim. Show only a neutral mode derived from own evidence in student view.

| Reference and hierarchy | Action, focus and visible copy | Narrow layout and recovery |
| --- | --- | --- |
| **L** [Landing](design/second-look-landing.png) · left editorial headline, 014 low and 027 high on the right, clips, torn labels, one cobalt loop | “Two students. Same stated reason. Two outcomes.” Typeset real outcome stamps and case IDs. “Investigate case 027” opens review and focuses the heading. Footer “Read the audit”. Skip motion immediately. | Stack headline, pair and CTA without obscuring the proposed status. Keep labels live if artwork fails. README `#replay` bypasses landing. |
| **P** [Pair](design/second-look-pair.png) · aligned folder tabs, paper slips, quoted notes, history rule and contrasting stamps | “Same stated reason. Different outcomes.” only when supported. Otherwise “Compare the recorded reasons”. Show “Returned for correction” with historical cue, “Permanent rejection proposed”, “First review” and “Correction window open”. “View evidence” focuses source. “Test another explanation” opens the change controls. | Stack 014 then 027, keep selected evidence above its action. Long text wraps. If reasons diverge, remove the connecting emphasis and say why. “Practice examples” exposes §6 controls in ordinary review. |
| **P** Reader and inspector · one original sentence, mode, result and exact line | “Edit fictional note”, “Read with AI”, destination and “Send this excerpt”, “Confirm reading”, “Correct with source”, “Leave unresolved”. On ambiguity ask “Was it missing, unreadable or rejected for another reason?” Keep focus in the editor during updates. Announce state politely. | Inline detail below selection. Show whole note, revision and line. Escape returns focus. “Reader unavailable” offers retry, manual correction or “Reset replay”. Static build explains “Live reading requires the local reader”. |
| **R** [Evidence and change](design/second-look-reversal.png) · two history slips left, comparison center, tally right, anchored pale receipt below | “Different treatment” and “Attachment listed” are the headline rows. “Review history” and “Attachment record” select corresponding lines. “Two questions” → “Simulation · One fact changed” with “First review → Final notice expired”, “Comparison withdrawn”, “One question remains”, “Inspect receipt” and adjacent “Undo”. | Keyboard buttons for paths, SVG decorative. Stack into a single expandable list with line marker, Undo and “Back to actual case”. Keep focus on selected change. For blocked evidence show “Needs context” with the missing fact. |
| **R** Reverse and control · same crop and reserved row heights | “Receipt without the entry” yields “No supporting entry” and “Different treatment” remains. “Display name only” yields “Questions unchanged”. Show old and new values, active count and replacement behavior. | No opportunity to draft in simulation. On undo focus the change trigger. If a preview becomes stale return to actual and announce the edit. |
| **P/R** Policy · full clause beside reason, stage, window chips and modality | “Fictional practice policy”, “Confirm clause”, “Correction permitted” or “Correction required under this practice rule”. Open the original line. Conflicts show “Policy needs review”. | Wrap conditions under clause. Put unresolved conditions in text, allow challenge. Q3 always outside the tally. |
| **R** Student · replace the entire review with one 027 sheet | “Back to actual case” then “Draft verification request”. Focus the sheet title. “My submission receipt lists an income certificate. Please check whether that attachment was available when my application was reviewed.” Cite receipt L2. “Edit request”, “Copy request”, “Return to review”. | One column, no offscreen peer. If invalid show “Use only your current receipt”, disable copy and offer “Restore request”. Restore focus to draft trigger on exit. |

**D · Student files.** Use the [Document Check composition](DESIGN.md#document-check) derived from P. Keep “Check practice files” secondary to the opening. Show local mode, an explicit **Check files**, both document labels and the exact first action. Expose all supporting lines, both sides of a mismatch and “Clear session”. Preserve a readable stacked layout. “Back to review” warns about discarding the separate draft. Optional Listen and Stop follow the [speech boundaries](CONTRACT.md#optional-speech).

**Composition checks.** Use porcelain #FAF8F3 and ink #11131F, cobalt #1641F5, emerald #087F5B, amber for uncertainty and rust for the proposal. Yellow #FFE773 only on exact quoted words in dark ink. Pair shape and text with every color. Instrument Serif with one italic phrase, Geist for controls and IBM Plex Mono for IDs. Use local licensed assets with attribution. English only. Let text reflow without fixed substring widths. Never bake labels into a mockup or add a dead menu.

- At **1280 × 720**, fit the two short notes, action labels, chosen source and change control without a scroll during the reversal. Use a desktop grid, flexing rows and an inline inspector in the right column. Check 200% zoom via list reflow. At **360 px**, test a long quote, taps, visible focus, Tab/Shift+Tab, Enter/Space, Escape and Undo without horizontal scrolling. Use roughly 44 px targets. Preserve evidence order.
- At **1920 × 1080** lock camera and crop, reserve the lower ~12% for captions, use large real text and inspect paused at 960 × 540. Folder travel 350–550 ms. On selection change status immediately, pull back only the retiring stroke over 200–300 ms and leave a muted reason. Receipt and tally anchors never jump. Reduced motion or Skip gives final frame immediately. Test a still without color or sound.

## 10. Tasks

**How to use each row.** ID prefix is owner. Every A task has human reviewer C, B has A, C has B. Branch is exactly `codex/` + lowercase ID (A1 → `codex/a1`). Use the same ID for the issue, branch suffix, test evidence and handoff. For capture-only tasks the reserved branch is unused unless a listed file changes. One active issue per owner. Numbered tasks protect the P0 story. AD, BD and CD1 are P1, and AV, BV and CV are P2. The suffix D denotes document work and V denotes voice. CD1 is an issue ID, distinct from the release path code CD. Difficulty S = routine, M = bounded, H = critical. Estimates are hands-on minutes, excluding the review allowance in §2. Paths use §4 codes. L/P/R/D use §9. The last column is the acceptance action and manual proof, in addition to §11 and the common done rule below.

Dependencies mean **needed to finish**. Start each round with the prior round merged. Work from frozen examples while a same-round prerequisite is pending. R0 uses this plan directly. A0 and B0 produce issue notes, test designs and read-only preflight checks only, with AU and BS reserved for A1/B1. Their branches remain unused. The first actual test edits land with A1/B1. If C0 slips, each owner can independently write their first failing test on their assigned branch from the approved plan, then merge the foundation once available. Leave dependencies to C. No task needs another developer to finish their full scope.

| ID · minutes/difficulty | Needs · writes | FR / AT · frame | First failure or missing proof → output and manual check |
| --- | --- | --- | --- |
| A0 · 25 M | §6 · AU | 01,11 / 01,20 · P | Manual two-slip sample lacks visible proposal → plan tab and receipt positions, specify failing pair render. Show half-size composition to C. |
| B0 · 25 M | §6 · BS | 02,05 / 02,04,10 · P | Missing exact note and receipt lines → prepare sources and failing location example. Report local and Gemini access without credentials. |
| C0 · 30 H | §5 · CT CF CA CR | 01,06 / 01,12 · P | No runnable manual example → first contract smoke expects n27 and two literal questions. Supply minimal scripts, lock, shell, tokens, manual examples. Open in clean clone. |
| A1 · 35 M | A0 C0 · AU AS | 01,06,07,12 / 01,12,14 · P R | Selecting history emits nothing → render two notes, confirm, selectable receipt and Undo from props. Click through C's two frames. |
| B1 · 35 H | B0 C0 · BR BS BH | 02,09 / 02,04 · P | Fabricated n27 span accepted → exact locator, manual sample export and first real provider probe. Show one returned claim or name the missing live path. |
| C1 · 40 H | C0 A1 B1 · CC CA CF CI | 04,05,07 / 01,10,13,14 · R | History switch leaves both flags → wire actual pair, confirmed note, expiry and undo. Click through from app, inspect r27 before/after. |
| A2 · 80 M | A1 C1 · AU AS | 02,06,09,10,12 / 02,04,12,17,18 · P | Edit leaves old quote visible → reader, consent, confirmation, correction, inspector and failures. Dispute, replace, Tab back. |
| B2 · 85 H | B1 C1 · BH BR BS | 02,09,10,12 / 02,03,04,17,18 · P | Negation silently becomes missing → schema, abort, error mapping, live and manual checks. Read new phrase then unreadable and expired controls. |
| C2 · 85 H | C1 B2 A2 · CT CA CC CI CR | 02,09,10,12 / 04,17,18,19 · P | Old success repopulates an edited note → implement tokens, cancellation, confirmation and proxy. Resolve two jobs backwards and reset. |
| A3 · 110 H | A2 C2 · AU AS | 03,06,07,12 / 05,06,12,13,14,15 · R | Upper retraction moves receipt → fixed graph, list, change controls and policy. Compare stills after all three changes. |
| B3 · 110 H | B2 C2 · BR BS BH BE | 02,03,05,12 / 03,04,05,06,11,18 · P | Unsupported exception passes as may → clause extraction, versioned readings and variants. Inspect both outcomes, source and review trail with A. |
| C3 · 110 H | C2 A3 B3 · CT CF CC CA CI | 03,04,05,06,07 / 05,06,07,08,09,10,11,13,15 · R | Known office mismatch with missing history raises alert → finish §6 gates, graph and overlays. Run every example, switching simulations without stacking. |
| A4 · 95 H | A3 C3 · AU AS AA | 01,08,11,12 / 01,14,16,20 · L P R | Keyboard cannot reach valid copy at 360 → layered hero, student sheet, focus and reduced motion. Walk entry to copy on phone. |
| B4 · 95 M | B3 C3 · BH BR BS BE | 02,03,09,10,13 / 03,04,06,17,18,21 · P D | Repeated Unicode span or late failure slips through → hostile inputs, version mismatch, unavailable service tests. Disconnect and demonstrate recovery. Supply the DC-1 practice PDFs. |
| C4 · 100 H | C3 A4 B4 · CT CC CA CI CR CF | 01,08,09,10,12,13,16 / 01,14,16,17,18,19,27 · R D | Peer canary appears in copied data → allowlist, clipboard gate, reset and eager offline replay. Change peer, inspect DOM and clipboard offline. Lock PDF.js and share D snapshots. |
| AD · 90 H | A4 C4 · AU AS | 13,14,15,16 / 21,22,23,24,28 · D | A changed roll loses zeroes → build the draft, slots, exact differences and replacement flow. Inspect the mobile sequence from pending to match. |
| BD · 95 H | B4 C4 · BR BS BE | 13,15,16 / 21,25,26,27 · D | A mislabeled acknowledgement passes → implement local parsing, checked labels, citations and error recovery. Test a new export with no network. |
| CD1 · 100 H | C4 AD BD · CC CA CF CI | 13,14,15,16 / 21–28 · D | Different student still unlocks amount → wire gated D1–D5 and cancellation. Verify wrong name, leading zero, ₹1 difference and clear during read. |
| AV · 35 M | AD CD1 · AU AS | 17 / 29,30 · D R | Unsupported speech button or autoplay → preview text, explicit Listen and Stop. Keyboard test with service denied. |
| BV · 45 H | BD CD1 · BR BVX BE | 17 / 29,30 · D R | Arbitrary text goes to provider → fixed approved catalog only. Test denial and record one authorized real playback. |
| CV · 45 H | CD1 AV BV · CT CA CC CI CR | 17 / 29,30 · D R | Old audio plays after replacement → guard session, role and sequence, abort, clean up and check silent fallback. |
| A5 · 65 M | A4 CD1 · AU AS AA AM | 06,11,12 / 12,14,20 · L P R | Muted crop hides surviving path → adjust type, focus, timing, labels and first rough cut. Show a frozen reversal at half size. |
| B5 · 60 M | B4 CD1 · BR BS BE | 02,03,10,12 / 02,03,05,18 · P | Fresh process loads wrong revision → validate saved manifest and cold inference, document failure drill. Confirm all model/manual badges with A. |
| C5 · 70 H | CD1 A5 B5 · CR CI CA CD | 01,06,08,10,11,12,13,14,15,16 / 01,12,16,19,20,21–28 · P R D | Clean no-key build calls backend → check scripts, CI, offline bundle, anchor, release log and app freeze F. Execute full dress rehearsal. |
| A6 · 45 M | C5 · AM visual/ | 01,03,08,11,14,15 / 01,05,16,20,23,24 · L P D | No matching frames → record opening, policy, receipt, student sheet and the separate file fix. Place seven exhibits in order. |
| B6 · 45 H | C5 · BE inference/ | 02,04,12 / 02,03,07,08,09 · P | No continuous live take → capture fresh phrase and negative controls. Run C's six unseen pairs before label reveal. |
| C6 · 45 H | C5 · CD replay/ | 01,05,06,07 / 01,10,12,13,14,15 · R | No reproducible opposite test → capture both changes and nickname on F. Deploy authorized static output and check signed out. |
| A7 · 50 M | A6 B6 C6 · AM visual/ | 06,11 / 12,20 · R | Muted viewer cannot explain receipt → test three peers, recrop if needed. Deliver final pair cover. |
| B7 · 55 H | B6 · BE | 02,03,12 / 02,03,04,05 · P | No blind baseline → lock raw 12 predictions, reveal A's labels and score. Show actual failure or hard case. |
| C7 · 55 H | C6 A7 B7 · CD replay/ | 01–17 / 01–30 · L P R D | Unverified commit or timing → consolidate AT ledger, timings, public README entry and results. Reopen F from link. |
| A8 · 100 H | A7 B7 C7 C8 · AM exports/ | 01,02,06,07,08,11,12,14,15 / 01,02,12,13,14,16,20,23,24 · L P R D | Muted exports missing a claim → export captioned main and short cuts and independent seven-slide PDF. Watch end to end. |
| B8 · 65 M | B7 C7 · BE | 02,03,12 / 02,03,04,05,18 · P | Caption implies a saved call is live → cross-check labels, claims, aggregate citation, disclosures and limitations against takes. |
| C8 · 75 M | C7 · CD replay/ | 01,07,10 / 01,13,14,15,18,19 · R | No entry from a clean browser → deliver signed-out README closing take by 06:15, then fresh clone, offline test and link verification. |
| A9 · 65 M | A8 B8 C8 · AM exports/ | 01,08,11 / 01,16,20 · L P R | Playback or PDF blocked → release approved assets, check phone and muted playback. Hand C verified stable URLs. |
| B9 · 60 M | A8 B8 C8 · BE | 02,10,12,13,16 / 02,17,18,21,26,28 · P D | Independent reviewer needs an explanation → replay without help on another device and sign off disclosures or give precise failing step. |
| C9 · 100 H | A9 B9 · CD | 01–17 / 01–30 · L P R D | Link or submission state unknown → reconcile R against F, verify runner and public links, deliver to admin. Check Submitted with admin. |

**Review windows.** In R0 B checks C0 at 11:30. In R1 A checks B1 at 12:10, C checks A1 at 12:15 and B checks C1 at 12:20. Reserve 12:25–12:30 for the combined click-through. In later rounds open draft reviews early, then serialize the final merges. R7 C prepares the ledger while A and B test, filling in their counts after 05:40. R8 A edits existing takes before the 06:15 close arrives. R9 C prepares the release issue while A and B verify assets.

**Workload rule.** The optional 75-minute voice window includes source review, permissions, synthesis and regression testing. The optional Gemini field pass belongs to BD only if local checks are complete early. It is cut before any sacrifice to the live reviewer note. No new work after F.

**Document merge and voice decision.** At 19:45 use the B4 samples and C4 shapes. A and B work independently while C tests the evaluator. At 21:15 review BD and AD, then CD1. Record the four-step file proof and preserve a silent cut. If either document reading or the core is still being repaired, drop voice. AV and BV start together only if the §2 gate opens early, followed by CV and regression checks within the same 75 minutes. BV can use its own local server and test through BR without C adding an npm command. CV alone connects the dev-only proxy. No voice task is a prerequisite for C5. Stop optional work before freeze if a release check fails.

For R6–R9, the initial failure is missing verifiable evidence. No feature work hides in a capture issue. Capture folders refer to the off-repo matrix. Work on independent parts before the final incoming asset. A and B hand off preliminary media URLs by 08:45. C prepares release documentation earlier and makes the final substitution after review.

**Shared done rule.** Claim the issue before editing. Agree on the external behavior. For features reproduce one red test at its public boundary, implement only that slice, run it green, then repeat. Save red/green command and observed result, diff by file, mode, commit, manual proof and one remaining risk in the PR. Review against current main. A screenshot proves presentation only. A failing or skipped acceptance remains visible in the release log. No claim without evidence.

## 11. Tests

**Proposed foundation commands** for C to define. No such scripts or runtime tests exist at planning time. Use `npm.cmd` in PowerShell if script policy requires it. C0 creates dev, test, typecheck, build, preview and check. B1 can run the handler directly on loopback. Add the reader script and proxy in C2 through C's root change. C5 runs the same locked checks in CI. Use Node/npm versions in §3.

| Command after foundation | Expected operation |
| --- | --- |
| `npm ci` | Clean clone install from package-lock. C alone initially resolves packages. |
| `npm run dev` | Local Vite UI. Default saved/manual mode. |
| `npm run reader` | Optional separate terminal, `node api/reader/server.mjs` with the handler's private environment. Local dev proxy only. |
| `npm test` | `vitest run`, no network or keys. Include TS, TSX and server MJS tests. |
| `npm test -- src/ui` · `npm test -- src/reader fixtures/sources api/reader` · `npm test -- src/contracts src/core src/app fixtures/shared tests/integration` | A, B and C focused runs respectively after each change. Select only existing suites at early checkpoints. |
| `npm run typecheck` · `npm run build` | `tsc --noEmit` strict and `vite build` output at dist. Check no server module, key, blind set or expected statuses imported for decisions. |
| `npm run check` | Sequence typecheck, test, build. Run before review and on PR/main in one Ubuntu job with Node 24 and locked install. No deployment or inference secrets. |
| `npm run preview` | Serve exact built output locally. Verify `/#replay` with no inference process. |

For BD, include the two page slots and the actual packaged worker in a browser test. For BV, run `npm test -- api/voice src/reader` and the optional handler via `node api/voice/server.mjs` on loopback port 8788. C enables only the development proxy `/api/voice`. B restricts origin and message IDs, enforces a timeout and holds the server-only credential. No speech requirement for the signed-out release.

**TDD boundaries.** Confirm these with the owner before the first feature test. A tests visible DOM and emitted intents, leaving pixel checks for real screens. B tests the adapter and handler with genuine fictional sources, controlling only transport/time where necessary. Controlled responses test failures, never serve as live proof. C tests public evaluate and session transitions plus integrated UI against literal outcomes. Those tests cannot prove model quality or hosting. Verify separately. GitHub checks are proposed, never assume they passed.

**Trace and evidence ledger.** Each AT row has one accountable PRD owner. Other tasks supply supporting work. C records pass/fail/skipped, F or R SHA, mode, device, exact input, expected and observed difference, evidence link, human correction and next owner in CD. Reset baseline per row. These are planned checks.

| Acceptance | FR | Accountable task and support | Test through ordinary controls and proof |
| --- | --- | --- | --- |
| AT01 | FR01 FR04 | A1 + C5 | Open signed out, no key. Historical and proposed readable, 2 flags, may separate. Save pair still. |
| AT02 | FR02 | B2 + B6 | Fresh unused phrase, exact visible proposal, confirm then compare. Raw continuous take. |
| AT03 | FR02 | B2 | Negated missing and unreadable separately, inspect or abstain. No automatic missing. |
| AT04 | FR02 FR09 | B4 + C2 | Fabricated, absent, repeated, disputed and wrong-revision spans. Suspend reliance until unambiguous. |
| AT05 | FR03 FR12 | C3 + B3 A3 | Unconfirmed may withheld, confirmed permits, exact clause visible. Exercise must separately. |
| AT06 | FR03 | C3 + B3 | Conflicting practice clauses suspend Q3 alone with shared version unchanged. |
| AT07 | FR04 | C3 | Change 014 office and policy separately. Cited exclusions, Q2 intact. Include self-pair rejection. |
| AT08 | FR04 | C3 | Missing history, partial later sequence or second ground blocks equivalence. Known conflict wins over unknown. |
| AT09 | FR04 | C3 | Same action, distinct statuses, Q1 suppressed. Receipt still active. |
| AT10 | FR05 | C1 + C3 | Same submission entry earlier and exactly at decision raises verification with both lines. |
| AT11 | FR05 | C3 + B3 | Wrong case, revision, document, later receipt, later entry, no entry and unavailable inventory. Show differences. |
| AT12 | FR06 | A3 + C3 | Select Q1 and Q2 from list and map. Compare refs highlighted, reset restores exact original lines. |
| AT13 | FR07 | C3 + C6 | Expiry withdraws Q1, retains Q2 and disables first-review advice. Continuous capture. |
| AT14 | FR07 FR12 | A3 + C4 | Undo restores refs and status. Switching preview replaces previous delta. Inspect actual record. |
| AT15 | FR07 | C3 + C6 | Nickname changes no status, supporting or blocking ref. Demonstrate both flags. |
| AT16 | FR08 FR12 | A4 + C4 | Block simulated draft. Edit valid actual request, copy and inspect. Inject peer, alias and simulated text, ensure blocked. |
| AT17 | FR09 FR10 | B4 + C2 | Two edits, same-text retry, late success/error/timeout. Only latest survives, old draft invalidated immediately. |
| AT18 | FR10 FR12 | B4 + B5 | Disconnect, deny or throttle. Recovery visible by 8 s. Edited input stays unresolved. Exact replay works. |
| AT19 | FR10 | C4 | Reset mid-job and settle old job. New session, no old content, timers or controller effects. |
| AT20 | FR11 | A4 + A5 | Phone at 360, laptop at 1280 × 720, keyboard, reduced motion, full strings and consistent proof. Save stills. |
| AT21 | FR13 | BD + CD1 | Load the fictional draft, mark sheet and an acknowledgement renamed income-certificate.pdf. D1 and D2 match. D3 asks for an issued certificate. D4 and D5 wait. Inspect the heading. |
| AT22 | FR14 | AD + CD1 | Change roll 001274 to 1274, blank the father’s name, then restore each. D2 shows both differences and preserves zeroes. D5 waits, then recalculates without rereading either file. |
| AT23 | FR14 | CD1 + AD | Replace the acknowledgement with a certificate naming Ananya Patra. Then try a parent-only certificate. Show both student lines for the mismatch, or request a link for the missing name. No amount comparison or fraud claim. |
| AT24 | FR15 | CD1 + AD | Use Ananya Das certificates with INR 449999, ₹4,50,000 and ₹4,50,001. D4 matches. D5 shows below, at, then ₹1 above the practice limit. Show both amount and rule. |
| AT25 | FR13 FR15 | BD + CD1 | Try a scan, a mixed heading, two totals, a monthly value and ₹4,5,000. Explain the unsupported reading. No guessed names, document types or amounts. |
| AT26 | FR13 FR16 | BD + CD1 | Try encrypted, damaged, renamed image, two pages, exactly 5 MiB and one byte over. Only supported one-page text PDFs within the inclusive cap proceed. Preserve the other slot. |
| AT27 | FR16 | CD1 + AD | Cancel a picker, then replace twice and finish the oldest read last. Challenge the final amount and edit the draft. Cancel changes nothing. Clear stale results immediately. Only the newest source counts. Challenge persists until resolved. |
| AT28 | FR14 FR16 | AD + CD1 | On phone and keyboard, fix a name using a replacement, clear mid-read, then return to 027 offline. Evidence and focus follow the fix. No local file contents leave the device. No stale audio, document, Q1/Q2 change or peer details. |
| AT29 | FR17 | BV + AV | Optional. Request an approved English explanation, then Hindi if reviewed. Deny access or disconnect. Preview and speech convey the same verified issue. Only approved generic text leaves the server. Text always works. |
| AT30 | FR17 | CV + AV | Optional. Stop, replace, undo, switch views or reset during synthesis and playback. Cancel audio and discard late responses. No autoplay, peer data, drafts, simulated claims presented as actual, or key in client. |

**Document proof.** Log the four transitions from pending to wrong student to match to ₹1 excess. Report observed results /4 and input method. A correct fallback does not pass the independent PDF test. Run a fresh export with different text and a misleading filename. Inspect network and app storage for zero disclosure of typed fields and selected pages. Keep voice cases marked skipped when the feature is absent.

**Frozen evaluation.** During A5 before F, A privately solicits 12 new synthetic notes, four missing paraphrases, four other conditions, four ambiguous. During C5, C obtains six new pairs with fresh IDs, two unexplained, two materially different histories, one unknown history, one same action. Prefer someone outside the implementing area for authoring. Keep expected answers sealed separately from inputs, never in fixtures, training prompts or pre-freeze tests. B runs F once on unlabeled inputs. Timestamp and lock outcomes before reveal. No retuning on misses. Separate any later run by commit and model.

- For notes, preregister labels missing, other documented condition, unclear. Case-insensitive whole word “missing” predicts missing, otherwise other. Collapse specific model reasons to the same three labels. A meaningful ambiguous response predicts unclear and counts as an abstention. Transport failures are unscored predictions counted as misses in the denominator. Report correct, misleading missing, abstentions and exact quotes found each /12, for both methods where applicable. Count a search hit as a located literal only. Also show specific model reason errors, failures, latency, mode and reviewer corrections separately.
- For pairs, report correct Q1 status /6 and unsupported alerts, including missed alerts. Target zero unsupported. Run the three independent changes, each followed by Undo, report correct transitions /3 and full restoration. Measure one cold start and five warm runs on the named machine. Target sample open within 2 s, changed status within 200 ms, fallback visible by 8 s. Measure from action to visible state, separately from animation completion.
- Show three peers the first 30 s muted. Ask “What changed?” and “What still needs checking?” Count both correct /3. Below two, simplify and repeat with the first result retained. Publish only observed synthetic results, including a hard example, via “How we tested” linking to the release report. If incomplete show the actual observed edge case and mark the missing run.

## 12. Showcase

**Evidence first.** Use [SHOWCASE](SHOWCASE.md) for narration. A directs and owns final edit, captions, cover and slide export. Each raw take below has exactly one owner. Record 1080p 16:9 in the same browser, zoom, viewport, cursor size, font set and clean profile. Keep notifications and private tabs out. Name files by F, mode, scene and take. Capture first and last stills alongside raw continuous proof. R4 rough footage → R5 rehearsal → R6 backup → R7 verified evidence → R8 final export.

| Film time | Capture owner | Action or exhibit and muted proof |
| --- | --- | --- |
| 0:00–0:08 | A | First frame shows folders and choice. Hold both outcomes, “Fictional cases” and proposed status. No logo sequence. |
| 0:08–0:30 | C | 08–14 show exact notes and 2 flags, 14–19 show receipt L2 and change control, 19–26 select expired history without a cut, 26–30 hold “Different review histories. Attachment still needs checking.” |
| 0:30–0:40 | A | [CAG §4.5.3, table 4.7, printed p.35](https://cag.gov.in/uploads/download_audit_report/2023/Consolidated-Audit-Report_DBT-0651c1cabe41487.56534472.pdf#page=57). Show row and headers, 12,451 temporary and 91 permanent, 2017–21. Historical motivation only, no inference of individual error or current rates. |
| 0:40–1:02 | B | Undo. Live fresh paraphrase → exact words → human confirmation. Then show negation or “Proof was received but the scan is unreadable.” Keep real latency for one continuous read. Label any compression elsewhere. Retain both controls uncut separately. |
| 1:02–1:12 | A | Restore base. Challenge and re-confirm the practice clause. Show condition chips and “may” → “Correction permitted”. Keep policy separate. |
| 1:12–1:28 | C | Start at the restored baseline → receipt without entry → Undo. “Same history. Different outcomes.” Show nickname unchanged and return to actual. Preserve longer proof even if nickname moves to replay only. |
| 1:28–1:38 | A | Actual 027 receipt and editable request, no peer visible. Hold the question. |
| 1:38–1:54 | A | “Before submission · Separate practice draft”. Acknowledgement → wrong name → corrected certificate. Cite both lines and the fictional limit. |
| 1:54–2:06 | B | F, measured denominators, model, synthetic label and actual difficult example. If incomplete drop totals and label gaps. |
| 2:06–2:20 | C | Signed-out README → Replay case 027 → original two questions. Hold final folders and readable URL for three seconds. Save matching reset frame. |

**60-second backup** uses 0–8 choice, 8–28 continuous reversal, 28–40 fresh quoted inference, 40–50 document fix if verified, otherwise private request, 50–60 replay. Respect a tighter form limit. Preserve contradictory evidence in the first 30 s and link the opposite test from the deck. Never splice a saved response into a live take.

**A's seven standalone PDF slides.** One title conclusion, one evidence crop, source or tested build and a short caption per slide. Use the headlines in SHOWCASE. Match the stills precisely.

| Slide | Exhibit and claim | Source take |
| --- | --- | --- |
| 1 | Who gets a second chance? Two labeled actions and a proposal. | A opening |
| 2 | One reason in two categories. Historical counts, headers, dates, clickable CAG citation and limitation. | A audit |
| 3 | Two wordings, one confirmed interpretation. Show live quote and receipt clue separately. | B inference + A pair |
| 4 | One fact withdraws a comparison. Same before/after crop, unchanged receipt. | C expiry |
| 5 | Removing the entry withdraws only the attachment warning. Label AI, reviewer and code roles. | C opposite |
| 6 | Two student actions. Show separate draft mismatch and 027 request, measured synthetic result, F and limitation. | A file fix and request + B results |
| 7 | Repeat it. Actions, Undo, Reset replay, links to replay, repo and video, names and roles. | C closing |

A checks PDF links after the video URL exists and before release. All three watch the complete muted export at half size and inspect every slide independently. Confirm no misleading stamp, unresolved placeholder, unreadable caption, personal information or unsupported capability.

## 13. Workflow

**After explicit authorization only.** The four documents first need to reach all three sessions at the same approved revision. Owner handles sharing. Compare short SHAs, confirm collaborator access, individual accounts and Git identity. Use separate clones. C records owner, reviewer and real issue number in the [task template](../.github/ISSUE_TEMPLATE/task.md). Keep one active implementation issue per person to the first demo. No automated cross-account actions.

```sh
# New teammates only, from a parent directory
git clone https://github.com/M-Ibrahim-03/odisha_hacks.git
cd odisha_hacks

# Every session, inspect before switching. Stop if edits need preserving.
git status -sb
git log -1 --oneline
git config user.name
git config user.email
git switch main
git pull --ff-only origin main
git switch -c codex/a1

# Example A1 only, after local tests and diff review
git status --short
git diff
git add -- src/ui/Pair.tsx src/ui/Pair.test.tsx
git diff --cached --check
git diff --cached
git commit -m "Show the two recorded actions and trace the receipt"
git push -u origin HEAD

# On a clean task branch after saving intended work
git fetch origin
git merge origin/main
npm run check
git push
```

Adapt branch and stage only explicit intended files. For prep-only work omit irrelevant Git steps. GitHub → Pull requests → New pull request → base main, task head → draft. Fill [PR template](../.github/pull_request_template.md), link `Closes #<issue>`, include test output, unknowns, changed evidence, desktop and phone frames when applicable. Request assigned human review, mark ready, sync, retest and merge one at a time using regular merge commits. Pull main with fast-forward only before the next task. Respect the owner's instructions for every publish, PR and deployment.

**Conflict recovery.** From a clean-start merge use `git status`, compare both intents with the writer, stage named resolved files and `git merge --continue`. If uncertain use `git merge --abort` and coordinate. C alone regenerates a conflicted lock from agreed dependencies. Never discard another branch, rewrite shared history or silently duplicate types. If main breaks, pause merges, reproduce on the bad SHA with the last good SHA as control. Assigned owner makes a failing regression case on a focused fix branch, C reruns the integration sequence, reviewer signs off. Keep the last verified public artifact available. If necessary redeploy that authorized artifact and label its commit. Reopen the queue only after verification.

**Session messages to copy** (fill the brackets).

- **Task** — “Read AGENTS.md, my brief and §10. I own [ID] at [SHA] on [branch]. Restate [paths], [FR/AT] and first red example. Use $grill-me and $tdd. Prove [action] and report tests. Leave publication to the owner.”
- **Status** — “[ID] [branch/SHA] [mode]. [Action] works. [Command/result] and [capture]. Gap [risk]. [Owner] next [step/time].”
- **Dependency** — “A3 needs C's CT decision. After expired, Q1 is excluded but A cannot explain the old reason. Please expose simulation.previous for affected IDs only. Expect Q1 and Q3, Q2 unchanged. I will continue the fixed layout against CF.” Supply a minimal example even for a dependency request. C accepts or proposes a smaller change, gets B review, lands it first and notifies consumers. No local shadow types.
- **Review** — “Read-only review [PR] against main. Check paths, negative case, current quote, modes, privacy, both retractions and half-size frame. Give file, reproduction, impact and untested claims.”
- **Recovery** — “Freeze merges at [bad SHA]. Reproduce [action] against [good SHA]. Isolate owner and smallest red case. Preserve edits. Report fix PR, retest and release impact.”
- **Handoff** — “Summarize [SHA, files, tests, observed failures, capture status, blocker, next ID]. Keep private notes and $handoff outside the repository.”

## 14. Risks

Ranked by likelihood × impact (1–5 each, planning judgments, ties favor earlier threats). Unsafe paths block release regardless of rank.

| # | Risk · L×I · owner | Early warning | Prevention → recovery |
| --- | --- | --- | --- |
| 1 | C bottleneck · 5×5 C | No sample by +15 or C0 still open at +35 | Use literals immediately and freeze narrow entries → ship manual shell, postpone CI refinement and optional controls. |
| 2 | Brittle demo · 4×5 C | Only exact baseline works | Integrate by +90, assert opposite and nickname → return to last working F and fixed rows. |
| 3 | Poor interpretation · 4×5 B | Negation becomes missing or quote lacks context | Probe three forms and inspect whole sentences → abstain, show manual correction and keep real miss. |
| 4 | Editing or upload overruns · 4×5 A | No raw take by R4 | Precut timeline and backup before sleep → export 60 s first, use stills and start upload early. |
| 5 | Missing key or runtime · 4×4 B | No live probe at +15 | Check local machine and authorized Gemini host → alternate approved machine, exact saved/manual labels, disclose missing live result. |
| 6 | Model limits · 4×4 B | Throttle, 8 s wait or insufficient remaining quota | Reserve blind runs and raw take → cancel, pause live work, recover with exact replay and record a later verified take. |
| 7 | Unreadable text · 4×4 A | Viewer misses proposal or receipt | Early 720p and half-size still → remove decoration, enlarge label, use two rows. |
| 8 | Shared edits · 3×4 C | Two manifests or edited peer files | Enforce tree and review diffs → isolate patch, route to owner, regenerate one lock. |
| 9 | Data leakage · 2×5 C | Peer token in student DOM or key in bundle | Projection tests, server-only key, outbound preview → disable affected path, withdraw exposed artifact and have key holder revoke any exposed key before rechecking. |
| 10 | Factual overclaim · 2×5 A | “Rejected”, valid-file claim or statewide result | Check cited exhibits and statuses → correct all surfaces, remove claim or take. |

**New failure modes.** The request receipt could be mistaken for proof of an uploaded attachment. A must label the two flows and B must verify page cues. If documents cannot be parsed safely, block those readings, allow a fresh sample and disclose the failure. A delayed voice could describe a previous file. CV must cancel playback on replacement, or omit speech entirely.

**Late gates.** Two hours behind, omit Gnani, the extra Gemini field demonstration and ornamental movement. Retain the mismatch and replacement. Four hours behind, use fixed selectable rows, bundled local practice text if the worker fails, a single provider and the 60 s edit first. Use the same stills in all seven slides. Eight hours behind, freeze the smallest correct paired replay immediately, record live note proof on the working machine, run the opposite, Undo, nickname and private draft, and reserve delivery time. If document checks fail entirely, remove those claims, mark the P1 gap and keep the 027 review. If policy extraction fails, keep the sourced, human-configured clause explicitly labeled and record the P0 miss. Report incomplete experiments without scores. Never cut source inspection, recorded real inference effort, verification controls, legibility or replay to add scope.

**Unavailable teammate.** First freeze their current SHA. Team records one temporary writer and start/end in the issue, former writer stops, reviewer switches to the remaining other person. A absent → B takes minimal AU and edit after inference, C records paths and checks release. B absent → C connects the last tested reader after core, A operates the live take on an approved host. C absent → B takes CT/CC/CA/CR in order after the source slice and A checks the combined app and release links. Transfer remaining required codes explicitly before touching them. Drop stretch, use last verified captures, and involve the registered admin early. If a proof cannot be obtained, label it unavailable. Never present a mocked result as working.

## 15. Release

1. **Freeze F** after a clean `npm ci`, `npm run check` and rehearsal. Record full SHA, versions, command outputs, evidence, exact mode and any corrections. Use the SHA from the clean build environment as build ID, never recursively commit a SHA into itself. Save the exact static output and raw takes. Every later runtime change creates a new F and requires affected checks, holdout disclosures and recapture.
2. **Deploy only with approval.** C publishes the built folder to a team-controlled static site, checks HTTPS and signed-out access. The release README first screen links replay, live pair screenshot, film, slides, F, setup, limitations and observed results. Put the verified replay URL in early for the closing take. Add video and deck links only once real. Use a stable repo URL in the deck. This avoids a dependency between a film showing its own link and the final release commit.
3. **Independent walkthrough.** On a separate device, signed out, open the README link. Verify the initial saved label and two questions, click both sources, expire history, inspect surviving line, Undo, remove receipt, Undo, change nickname, return to actual, edit and copy the 027 request, reset and refresh online. After all assets load, disconnect and repeat in that tab. Check no background requests are needed. Cold offline navigation is outside this claim. Run the independent practice export, inspect local evidence, change just the certificate, then clear and return to review. Test live edits, forced model outage and any voice cancellation separately on the configured host.
4. **Fresh clone.** Another teammate checks out F in a new clone, runs the documented clean install, check and preview with no credentials, compares the first and last frames, tests phone and keyboard, and records deviations. C verifies on a second machine. Check all AT rows and the signed-out links to video player, PDF, source, repo, results and actual demo. No broken permissions or mockup cover.
5. **Release R.** Final reviewed main commit contains finished media links, attribution, license credits, setup, tests, corrections, failure notes and evidence. C records R externally in the submission, verifies `git diff --name-only F_SHA R_SHA` contains only reviewed documentation/media changes, reruns clean checks and compares R behavior to deployed F. Publish both tested identities unambiguously. A recorded live reader may require the documented local setup. Label the hosted experience “Saved AI reading” only if genuinely reviewed saved data exists.
6. **Admin check.** Confirm roster, event rules and [reuse disclosures](https://devfolio.co/code-of-conduct), AI/tool role, Open category, title, tagline, problem, challenges, stack, CAG attribution, limitations and all links. Upload working pair first, video and deck in verified formats. Check processing signed out. Authorized team admin publishes and verifies **Submitted** on the dashboard, saves confirmation privately and checks again before T. In Draft is unfinished.

**Planning review.** Thirty-three scheduled tasks and three optional voice tasks, one directed import graph, no shared writer and a separate public replay path. Of 17 h 45 in active rounds per person, scheduled tasks use A 12 h 40, B 12 h 10 and C 13 h 30. Optional tasks require a further 35, 45 and 45 minutes respectively within earned slack. Remaining time covers reviews, joins, verification and overruns. These are aggressive estimates. Availability, participant requirements, B's hardware, model quality, authorized access, host quota, actual test results and release links are open until verified. The only proofs at planning time are repository inspection, visual reference review, source checks and document consistency checks.
