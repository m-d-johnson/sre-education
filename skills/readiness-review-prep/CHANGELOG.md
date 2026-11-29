# Changelog: readiness-review-prep

## 1.5.0

2026-11-29. Names the team's SRE, from the curriculum's `sre-assignments.json`, as someone
the team can ask to review with them: through the GitHub MCP, the curriculum site's API or
`npm run sre`. Says so when the service isn't listed, and never guesses a name.

## 1.4.0

2026-11-28. Asks whether each critical user journey through the service has an SLI, and suggests
`critical-user-journey-mapper`.

## 1.3.1

2026-11-28. After a review of the newest skills: points to `reliability-test-gap-finder` where it
fits; suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.3.0

2026-11-28. After a second review (Claude Opus): treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; suggests
backup-restore-auditor for restores.

## 1.2.0

2026-11-28. After a review: read-only now covers every connected tool, and no secrets are quoted; a
reachability check comes first and data is sampled from the top down; the documentation check comes
before the write-up; diagrams, next steps and documentation notes are included where they help, not
always; names where dependency-cascade-mapper and capacity-campaign-planner go deeper.

## 1.1.0

2026-11-28. Reads the code and configuration as well as logs and metrics; makes every suggestion a
ranked, actionable next step; uses the other MCP servers and skills you have connected; draws a
Mermaid diagram (an architecture flowchart of the service, its dependencies and its users, with the
gaps found named in the labels); and offers to create or update the documentation it finds missing
or out of date.

## 1.0.0

2026-11-28. First version: checks the six readiness areas from Datadog and GitHub, scores them
with evidence, and writes ranked "what happens when…?" questions and a one-hour agenda.
