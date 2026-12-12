// Public review contracts from implementation plan §5. Treat snapshots as immutable.
// C4 adds the separate file view and speech types. Draft fields: student, father,
// roll (all strings). Page-only amount: annual. File slots: marks and income.
export type Id = string
export type Ms = number
export type NonEmpty<T> = readonly [T, ...T[]]
export type Scope = "actual" | "simulated"
export type Mode = "live" | "saved" | "manual" | "local"
export type Origin = Mode | "record" | "simulation"
export type Task = "note" | "clause"
export type Revision = { source: Id; rev: number }
export type Submission = { caseId: Id; version: Id }
export type Source = Revision & {
  kind: Task | "record" | "history" | "receipt" | "form" | "page" | "limit"
  submission: Submission | null
  policyId: Id | null
  text: string
  scope: Scope
}
// UTF-16 [start, end) in the unmodified text. Lines start at 1.
export type Span = { start: number; end: number; quote: string; line: number; page: number | null }
export type Ref = Revision & Span
export type Fact<T> =
  | { state: "confirmed"; value: T; raw: string; refs: NonEmpty<Ref>; origin: Origin }
  | { state: "unknown" | "disputed" | "pending"; why: string; refs: readonly Ref[] }

export type Doc = "income" | "other"
export type Reason = "missing" | "unreadable" | "expired" | "present" | "other" | "uncertain"
export type Ground = { reason: Exclude<Reason, "uncertain">; doc: Doc }
export type Action = "return" | "reject"
export type Decision = {
  action: Fact<Action>; status: Fact<"historical" | "proposed">; at: Fact<Ms>
}
export type Notice = { issued: Ms; deadline: Ms; opportunity: "correction" }
export type Timeline =
  | { kind: "first"; opens: Ms; closes: Ms }
  | { kind: "later"; notices: NonEmpty<Notice>; complete: boolean }
export type History = { stage: "first" | "later"; window: "open" | "expired"; count: number }
export type CaseFacts = {
  id: Id; submission: Submission; nickname: string
  scheme: Fact<Id>; cycle: Fact<Id>; office: Fact<Id>; policy: Fact<Id>
  note: Revision; grounds: Fact<readonly Ground[]>; timeline: Fact<Timeline>
  decision: Decision
}
export type Receipt = {
  forSubmission: Submission; issued: Ms
  entries: readonly { doc: Doc; at: Ms; ref: Ref }[]
  header: Ref; inventory: Ref
}
export type Rule = {
  policyId: Id; reason: "missing"; doc: "income"; stage: "first"; window: "open"
  action: "correct"; modality: "may" | "must"
}
export type Packet = {
  peer: CaseFacts; focus: CaseFacts; sources: readonly Source[]
  receipt: Fact<Receipt>; rule: Fact<Rule>
}

// Reader boundary. A token belongs to exactly one source revision and request.
export type Candidate =
  | { task: "note"; reason: Reason; doc: Doc | null; multiple: boolean;
      negatedMissing: boolean; qualifiers: readonly string[]; refs: NonEmpty<Ref> }
  | { task: "clause"; proposal: Rule | null; qualifiers: readonly string[];
      conflict: boolean; refs: NonEmpty<Ref> }
export type Token = Revision & { session: Id; request: Id }
export type Provider = "ollama" | "gemini"
export type RequestRead = Token & {
  task: Task; mode: "live" | "saved"; excerpt: string
  policyId: Id | null; provider: Provider | null
}
export type WireIn = { task: Task; excerpt: string; destination: Provider }
export type Locator = { quote: string; start: number | null }
export type WireOut = {
  model: string; provider: Provider; claims: NonEmpty<Locator>
  ambiguous: boolean; qualifiers: readonly string[]
  parsed: { task: "note"; reason: Reason; doc: Doc | null; multiple: boolean;
            negatedMissing: boolean }
        | { task: "clause"; rule: Omit<Rule, "policyId"> | null; conflict: boolean }
}
export type Reading = Token & {
  task: Task; excerpt: string; mode: "live" | "saved"; candidate: Candidate
  ambiguous: boolean; model: string; provider: Provider; elapsedMs: Ms
}
export type Failure = "offline" | "timeout" | "quota" | "denied" | "malformed"
  | "unsupported" | "notFound" | "ambiguousSpan" | "version" | "cancelled"
export type Result = { ok: true; reading: Reading }
  | ({ ok: false; error: Failure; elapsedMs: Ms } & Token)
export type Read = (input: RequestRead, signal: AbortSignal) => Promise<Result>
export type Saved = Revision & {
  excerpt: string; task: Task; response: WireOut; capturedAt: Ms
  elapsedMs: Ms; promptVersion: Id; schemaVersion: Id
  review: "confirmed" | "unresolved" | "corrected"; correction: Candidate | null
}
export type Replay = { packetVersion: Id; packet: Packet; saved: readonly Saved[] }
export type Manual = Revision & { candidate: Candidate; rationale: string }
export type Job = { state: "running"; token: Token }
  | { state: "failed"; error: Failure }
  | { state: "proposed" | "confirmed" | "challenged"; reading: Reading }
  | { state: "manual"; edit: Manual }
export type Effect = { type: "read"; input: RequestRead }
  | { type: "cancel"; token: Token } | { type: "copy"; draftId: Id }

// Experience boundary. Only Q1 and Q2 contribute to the question count.
export type Q = "Q1" | "Q2" | "Q3"
export type Status = {
  Q1: "different" | "excluded" | "context" | "same"
  Q2: "verify" | "noEntry" | "mismatch" | "noClaim" | "context"
  Q3: "permitted" | "required" | "inapplicable" | "await" | "context"
}
export type Finding<K extends Q> = {
  id: K; status: Status[K]; why: string; next: string; scope: Scope
  support: readonly Ref[]; blockers: readonly Ref[]
}
export type Findings = { [K in Q]: Finding<K> }
export type Point = { id: Id; q: Q; label: string; refs: readonly Ref[] }
export type Edge = { id: Id; q: Q; from: Id; to: Id; state: "active" | "muted" | "blocked" }
export type Graph = { nodes: readonly Point[]; edges: readonly Edge[] }
export type Change = { kind: "expired" } | { kind: "omitEntry" }
  | { kind: "nickname"; value: string }
export type Simulation = {
  baseId: Id; change: Change; before: string; after: string
  affected: readonly Q[]; previous: readonly Findings[Q][]
}
export type Draft = { id: Id; caseId: Id; baseId: Id; text: string; refs: NonEmpty<Ref>; canCopy: boolean }
export type Intent =
  | FileIntent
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
export type Common = {
  session: Id; baseId: Id; build: Id; allowed: readonly Intent["type"][]
  speech: SpeechView | null
  mode: Mode | "unresolved" | "mixed"; message: string | null
}
export type Review = Common & {
  view: "landing" | "review"; scope: Scope; packet: Packet; findings: Findings
  count: 0 | 1 | 2; graph: Graph; selected: Extract<Intent, {type: "select"}> | null
  jobs: Readonly<Partial<Record<Id, Job>>>; simulation: Simulation | null
  provider: Provider | null; examples: readonly Id[]
}
export type StudentView = Common & {
  view: "student"; scope: "actual"; draft: Draft; sources: readonly Source[]
}
export type Snapshot = Review | StudentView | FileView
export type ExperienceProps = { snapshot: Snapshot; dispatch: (event: Intent) => void }
export type Evaluation = { findings: Findings; graph: Graph; count: 0 | 1 | 2 }
export type Session = { get: () => Snapshot; dispatch: ExperienceProps["dispatch"];
  subscribe: (listener: () => void) => () => void; dispose: () => void }

// Document Check and optional speech use a separate workspace.
export type Slot = "marks" | "income"
export type D = "D1" | "D2" | "D3" | "D4" | "D5"
export type Fields = { student: string; father: string; roll: string }
export type SampleFile = "marks" | "pending" | "other" | "match" | "above"
export type PageToken = Token & { slot: Slot }
export type PageInput = { sample: SampleFile } | { picked: File }
export type PageFailure = "oversize" | "encrypted" | "damaged" | "pages" | "noText"
  | "format" | "timeout" | "cancelled"
export type LocalField = { raw: string; ref: Ref; disputed: boolean }
export type EvidencePage = {
  token: PageToken; source: Source
  kind: "marks" | "certificate" | "acknowledgement" | "unclear"
  cues: readonly Ref[]; fields: Partial<Record<keyof Fields | "annual", LocalField>>
  issues: readonly string[]
}
export type PageResult = { ok: true; page: EvidencePage }
  | { ok: false; token: PageToken; error: PageFailure }
export type ReadPage = (input: PageInput, token: PageToken, signal: AbortSignal) => Promise<PageResult>
export type SlotState = { state: "empty" } | { state: "reading"; token: PageToken }
  | { state: "error"; error: PageFailure } | { state: "ready"; page: EvidencePage }
export type FileCheck = {
  id: D; state: "match" | "needsFile" | "review" | "waiting" | "below" | "at" | "above"
  refs: readonly Ref[]; dependsOn: readonly D[]; explanation: string; next: string
}
export type FileView = Common & {
  view: "files"; scope: "actual"; form: Fields; formSource: Source; limitSource: Source
  slots: Record<Slot, SlotState>; checks: Record<D, FileCheck>; firstAction: D | null
}
export type FileIntent =
  | { type: "openFiles" | "sampleFiles" | "checkFiles" | "clearFiles" | "exitFiles" }
  | { type: "field"; name: keyof Fields; value: string }
  | { type: "replaceFile"; slot: Slot; value: PageInput }
  | { type: "removeFile"; slot: Slot }
  | { type: "challengeField"; token: PageToken; name: keyof Fields | "annual" }
  | { type: "inspectFile"; check: D; ref: Ref }
export type FieldRequest = { task: "fields"; sample: SampleFile; packetVersion: Id; destination: "gemini" }
export type FieldResult = { ok: true; token: PageToken; claims: Partial<Record<keyof Fields | "annual", Ref>> }
  | { ok: false; token: PageToken; error: Failure }
export type SpeechKey = "replace" | "names" | "log" | "preview"
export type SpeechRequest = { key: SpeechKey; language: "en-IN" | "hi-IN" }
export type SpeechView = SpeechRequest & {
  text: string; state: "idle" | "loading" | "playing" | "unavailable"
}
export type VoiceIntent = { type: "listen"; request: SpeechRequest } | { type: "stop" }
export type Speak = (request: SpeechRequest, signal: AbortSignal) => Promise<Blob>
