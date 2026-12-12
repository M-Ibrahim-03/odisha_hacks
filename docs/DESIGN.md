# PaperShield visual direction

The physical folder holds the application together. A highlighter identifies the relevant words. A blue line connects the evidence to a finding. Reserve these cues for things a student can inspect.

## Reference screens

| Reference | What to preserve | What to verify |
| --- | --- | --- |
| [01 · Landing](design/01-landing.png) | Large serif headline, cobalt folder, flying papers, a line linking two names. | Both sample and direct check are available without scrolling. The motion sequence is optional. |
| [02 · Workspace](design/02-workspace.png) | Three labeled draft fields and two file slots inside a folder. | Empty slots, keyboard selection, replace, remove, format and size hints. Use the PRD limit of 5 MiB. |
| [03 · Analysis](design/03-analysis.png) | Document excerpts aligned during comparison. | Follow real read states. Skip animation for instant results. Keep lines clear of text. |
| [04 · Receipt](design/04-receipt.png) | Source heading, explanation, source link and replacement action. | Show the actual page and FAQ Q19. This is the first working demo. |
| [05 · Comparison](design/05-comparison.png) | Two original names and a highlight on each difference. | A disagreement triggers review. Provide access to each full page. |
| [06 · Graph](design/06-graph.png) | Inputs on left, checks in the middle, dependent results on right, selected evidence in the inspector. | Select a finding to trace sources. Restore one input and verify the other blocker persists. |
| [07 · Phone](design/07-mobile.png) | Stack source excerpts, preserve their link and put repair within reach. | At 360 px, users can inspect evidence and fix a file without a horizontal pan. |
| [08 · Summary](design/08-summary.png) | Five inspectable checks and remaining official steps. | Show only after five current matches. Use PRD §5 completion copy. |

These are generated concepts with fictional examples. Use them as visual references. Render live values, controls and real PDF excerpts independently. The reference pictures belong in documentation and should stay outside the shipped app bundle.

## Shared visual decisions

| Role | Direction |
| --- | --- |
| Surface and text | Warm porcelain #FAF8F3, white paper, midnight ink #11131F. Keep form fields and document content crisp. |
| Brand and action | Cobalt #1641F5 for folder, selection, primary action and evidence paths. Use a single dominant action for the current issue. |
| Evidence and status | Marker #FFE773 with dark ink. Emerald #087F5B for confirmed checks. Amber with dark text for review. Pair every color with words and an icon. Check actual contrast. |
| Type | Instrument Serif for display headings with one italic emphasis. Geist for controls and readable text. IBM Plex Mono for identifiers where needed. Keep roll numbers legible. |
| Materials | One folder shape, restrained sheet shadows, silver clips used sparingly. Keep texture off text and controls. |
| Rhythm | Use 4, 8, 12, 16, 24, 32 and 48 px spacing. Start with 16 px body text and comfortable 44 px touch targets. |
| Motion | Use short transitions for focus and state changes. Respect reduced motion. Reveal results immediately when ready. |

## Build order and design review

A owns a single set of tokens, components and responsive rules. Start with the working file picker, review, replace and recheck path. Then add the interactive graph from the same findings. If time is tight, keep a still hero, simple evidence connections and a usable list. Defer 3D scroll choreography and manual graph rearrangement.

Compare a real screenshot with the relevant reference at 1280 px and 360 px. Check long filenames, leading zeros, long student names, empty and ambiguous inputs, focus order, zoom and reduced motion. For a missing text position show the verbatim excerpt beside the page. Never draw a highlight on a guessed region.
