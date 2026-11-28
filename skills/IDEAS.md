# Skill ideas

Proposed skills, not yet written, from matching every chapter of Google's SRE book to the
skills: these are the chapters only partly covered. Ranked by how much they'd help a team.

| Rank | Skill | SRE book | Stage | Size | What it would do |
| --- | --- | --- | --- | --- | --- |
| 1 | `scheduled-job-reviewer` | 24, Distributed periodic scheduling with cron | Ongoing | Medium | Check cron and batch jobs for overlapping runs, idempotency, missed runs, alerting and ownership |
| 2 | `reliability-test-gap-finder` | 17, Testing for reliability | Before | Medium | Check a service's tests against its known failure modes: timeouts, retries, dependency failure, bad configuration, rollback |
| 3 | `simplicity-finder` | 9, Simplicity | Ongoing | Medium | Find dead feature flags, unused endpoints and configuration, duplicate code paths and unowned scripts |
| 4 | `interrupt-load-analyser` | 29, Dealing with interrupts | Ongoing | Medium | Tickets and requests by type, who handles them by role, and whether a single interrupt rotation would help (needs a ticket tracker) |
| 5 | `error-budget-policy-drafter` | Workbook, appendix B | Ongoing | Small | Help a team and its product manager draft their own error budget policy, from the SLO policy on the Acme wiki |
| 6 | `automation-ladder-reviewer` | 7, The evolution of automation | Ongoing | Small | Place a team's operational tasks on the scale from manual to autonomous (largely covered by `toil-finder` today) |

Chapters 18 (software engineering in SRE), 23 (distributed consensus), 30 (embedding an SRE), 32
(the engagement model) and 33 (lessons from other industries) are organisational or too
specialised for a skill.

## Proposing one

Add a section here with:

- **For:** who it helps, and the problem it solves.
- **Stage:** Before, On call, After, Practice or Ongoing.
- **Reads:** which MCP servers and data (Datadog, GitHub, and any others).
- **Steps** and **output**, including the Mermaid diagram that fits it.
- **Limits:** what it can't see, and what it must never do.
- **Size:** small, medium or large.

Check it doesn't duplicate an existing skill or the organisation's own tools. Every skill keeps
the promises in the [index](README.md#what-every-skill-promises).

## Building one

Create `skills/<name>/` with `SKILL.md`, `README.md` and `CHANGELOG.md` (copy the shape of an
existing skill), add it to the index with `scripts/add-skill-to-index.mjs`, add a row to "Which
skill do I need?", run `npm run check`, and delete its section here.
