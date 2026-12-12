# PaperShield

Catch a wrong attachment in a scholarship application, see the exact evidence and check the replacement. A practice tool for fresh PM-USP scholarship applications, designed for HackOdisha 6.0.

**Stage — design and planning.** The images are concept mockups. All examples use fictional student records. Implementation and app testing are pending.

![Proposed evidence graph connecting the draft and two documents to checks](docs/design/06-graph.png)

## Start here

| If you're here to… | Open |
| --- | --- |
| Understand the five checks and their limitations | [PRD](docs/PaperShield-PRD.md) · [PDF](docs/PaperShield-PRD.pdf) |
| Join the team or ship a change | [Team workflow and Git commands](docs/TEAM.md) |
| Run the separate implementation planning session | [Planning prompt](docs/PROMPTS.md#planning-session) |
| Turn the mockups into a consistent interface | [Design direction and eight references](docs/DESIGN.md) |
| Connect the interface, reader and rules | [Shared contract](docs/CONTRACT.md) |
| Start a coding task | [Codex instructions](AGENTS.md) · [Task and review prompts](docs/PROMPTS.md) |

## First shared demo

Give the app an acknowledgement receipt called `income-certificate.pdf`. It should explain the mismatch using the document heading and the source requirement. Replace it with an issued practice certificate and check how the findings change. For a matching student, compare ₹4,50,000 and ₹4,50,001. Keep the remaining official checks visible.

The policy reference set and its dates are in PRD §2. The scholarship authority determines eligibility. Use fictional documents only.
