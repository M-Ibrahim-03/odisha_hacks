# Developer B · AI and evidence

**Your first proof** is a real new phrase with locatable words and a fabricated quote that fails. Your reviewer is A. You review C, including C0 promptly. Start with the [packet](../IMPLEMENTATION-PLAN.md#6-packet) and [reader specification](../IMPLEMENTATION-PLAN.md#7-reader) while C builds the shell.

**Order of delivery.** The 014/027 reversal comes first. [Document Check](../CONTRACT.md#document-check) follows in a clean, separate session. Gnani playback is the final optional task only if both experiences, a muted rough cut and a backup are safe at least 75 minutes before freeze. Skip it if late.

## Boundaries

- **Only you write** BR `src/reader/`, BS `fixtures/sources/`, BH `api/reader/`, optional BVX `api/voice/`, their colocated tests, BE `docs/evidence/` and off-repo `inference/`. Scope by the [B task rows](../IMPLEMENTATION-PLAN.md#10-tasks). C owns the root, `.env.example`, scripts, proxy, dependencies, shared types, expected transitions and integration tests. Never commit a secret.
- Export `packet: Replay` and `variants` from BS, `read: Read` and `locate` from BR. Consume [§5](../IMPLEMENTATION-PLAN.md#5-interfaces). Echo session, source, revision and request. B checks claims and exact spans. C owns active-token checks, confirmation, rules, cancellation initiation and invalidation. A owns display. No import of UI or core.
- Local model check first. Gemini availability depends on the authorized host and quota. If needed, prepare the adapter and direct the live take on the key holder's machine. Never ask for their key. Use only approved fictional excerpts. Review free-tier terms, data disclosure, latency and quota. No inference requirement for the public replay.

## Order and handoffs

| Issue | Your output |
| --- | --- |
| B0 → B1 | At 11:00 IST outline the exact packet, disambiguation test and access probe in the issue. Check available runtime and authorized route by +15. After C0, use `codex/b1`, first fail an invented n27 quote, supply BS and a verified candidate or honest access failure by 12:10. Give C source and token examples for the 12:30 join. |
| B2 | Single loopback handler and provider, typed failures, cancellation and exact phrase selection. Prove fresh paraphrase, negation, received-but-unreadable and ambiguity. Coordinate live confirmation and consent with A and C. |
| B3 | Parse the practice clause with explicit conditions and modality. Suspend conflicts. Supply named variants and capture real versioned readings, independently checked by A. Keep manual edits separate. No fixture output invented to fill gaps. |
| B4 | Supply the five DC-1 practice PDFs, with a renamed acknowledgement, before the document round. Exercise stale results, bad locators, repeated text, unavailable service, version mismatch and timeout. |
| BD | At 19:45 work in BR, BS and BE. Fail a renamed-receipt test, implement local PDF text checks, exact page lines and actionable failures. Keep picked files off the network. Prove a fresh export. Gemini may propose fields only from a separately approved bundled excerpt. |
| BV · optional | In BR, BVX and BE, reject arbitrary text. Only synthesize approved messages with a server-held Gnani credential. Show a real playback or omit the claim. |
| B5 | Reopen cold, verify every label. Preserve quota. Send A a real rehearsal clip early. |
| B6 → B7 | On frozen F record one uninterrupted new live read and the controls. Run C's six unseen pairs then A's 12 unseen notes before viewing answers. Lock first responses, compare literal “missing”, retain misses and report measured outcomes. |
| B8 → B9 | Check labels, test counts, credits and captions against actual captures. Repeat signed-out on another device, including network disconnection. Give C exact limitations and evidence links. |

## Checks and done

Run `npm test -- src/reader fixtures/sources api/reader` on changes and `npm run check` before review after foundation. With permission run `npm run reader` separately from `npm run dev` once wired. Lead AT02–AT04, AT17–AT18, AT21 and AT25–AT26. Lead AT29 only if voice is enabled and run `npm test -- api/voice src/reader`. Exercise UTF-16 including surrogate pairs, CRLF, empty and fabricated quotes, repeated phrases, task mismatch, hostile instructions, denial, throttling, timeout and older job last. Coordinate race verification with C. Record actual model, prompt version, timings, corrections and failures. Follow [tests](../IMPLEMENTATION-PLAN.md#11-tests), [film](../SHOWCASE.md), [clock](../IMPLEMENTATION-PLAN.md#2-clock) and [workflow](../IMPLEMENTATION-PLAN.md#13-workflow).

## Starting prompt

```text
I’m Developer B for PaperShield Second Look. Read AGENTS.md, the v3 PRD, docs/implementation/DEVELOPER-B.md, docs/CONTRACT.md and docs/IMPLEMENTATION-PLAN.md §§5–7 and B0/B1. Check branch, SHA and edits. State paths, FR/AT and proof. Start B0 now with the exact packet, false-quote test design and local model availability check. Verify the Gemini route on the authorized host without transferring credentials. Use $grill-me before implementation and $tdd for B1 on the approved C0 base. Edit only src/reader/, fixtures/sources/ and api/reader/ for B1. Give C a verified candidate and a rejected invented quote, or clearly identify missing live proof. Keep Document Check separate and Gnani last. Leave commits, pushes and publishing to the owner.
```
