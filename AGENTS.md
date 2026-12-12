# PaperShield Second Look

Three developers are preparing a visually distinctive, self-guided HackOdisha submission. Open the repository root. Check branch, commit and local edits. State the task, allowed paths, affected IDs and proof before editing.

## Authority and reading order

1. [PRD v3](docs/PaperShield-PRD.md) governs the product, Q1–Q3, D1–D5, FR01–FR17, AT01–AT30 and limits. Markdown is canonical. The PDF is the illustrated review edition.
2. [Contract](docs/CONTRACT.md) governs records, inference, replay, provenance, effects and cleanup. [Design](docs/DESIGN.md) governs visual treatment. Only the three Second Look references define the visual direction for both workflows. Follow the documented wording corrections.
3. [Showcase](docs/SHOWCASE.md) governs the recording, independent slide story, replication and proof. A viewer should understand the reversal with the sound off. Work backwards from that moment.
4. [Team](docs/TEAM.md) governs ownership. [Master prompt](docs/MASTER-PLANNING-PROMPT.md) governs future replanning. Use the [implementation plan](docs/IMPLEMENTATION-PLAN.md), developer brief and assigned issue for approved implementation scope. Resolve conflicts explicitly.

## Working rules

- Planning and design sessions produce only the requested project documents and references. Before implementation use $grill-me. For features use $tdd. Start with a failing example at the relevant boundary. Run tests after changes. Document actual test and build commands when the foundation exists. Use Context7 for libraries/APIs, Firecrawl for live sources and $handoff near context limits or session end.
- A owns presentation and visual components. B owns AI extraction, source evidence and optional inference endpoint. C owns the hardest engineering work, contracts, comparison rules, simulations, shared state, integration and dependencies. Ask for boundary changes with a minimal example. Keep all independent work moving. Each developer owns tests in their area.
- Deliver the reviewer reversal first, then the student’s separate Document Check. Gnani playback is last and optional. Follow the [document contract](docs/CONTRACT.md#document-check). Keep selected practice PDFs and typed fields local. Never mix a certificate request acknowledgement with a submission receipt or treat a practice limit as government policy.
- A single snapshot per active workspace powers both evidence paths, list, graph, mobile and draft. Human confirmation precedes reliance on model readings. Quotes must resolve to current sources. Distinguish live, saved and manual readings and simulated history. Recompute on actual input. Keep a working signed-out replay with no credentials.
- Use fictional data only. Keep keys server-side. Restrict student drafts to actual own-case evidence. The output is a verification question or a specific file correction. A human retains the decision.
- Focus the hackathon budget on the two evidence changes and a focused document fix, reliable replay and a real inference recording. Leave production administration, broad ingestion and elaborate infrastructure for later. Keep claims aligned with what the submitted commit does.
- Use small task branches, review the diff, record tests actually run and outstanding risks. Respect the owner's publishing instructions. Keep machine-specific handoffs outside the repository. If Python is used follow Python 3.12+, uv, pytest and Pydantic v2 for models. Run `uv run pytest --last-failed` after Python changes and the full suite before review.
