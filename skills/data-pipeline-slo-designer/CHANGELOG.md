# Changelog: data-pipeline-slo-designer

## 1.4.0

2026-11-29. Names the domain SRE, from the curriculum's `sre-assignments.json`, as someone
the team can ask to review with them: through the GitHub MCP, the curriculum site's API or
`npm run sre`. Says so when the service isn't listed, and never guesses a name.

## 1.3.3

2026-11-28. Starts from the user journeys that depend on the data, and suggests
`critical-user-journey-mapper` for user-facing ones.

## 1.3.2

2026-11-28. After a review of the newest skills: suggests `sre-skills-setup` when a server it needs
isn't connected.

## 1.3.1

2026-11-28. Suggests `scheduled-job-reviewer`, new skills, where they fit.

## 1.3.0

2026-11-28. After a second review (Claude Opus): treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; no longer describes Acme's
SLI/SLO designer beyond what's known; hands a specification to the Acme AI skill or the Backstage
SLO generator first (whether they support data SLOs is still to be confirmed), with Pulumi only as
the fallback; alert tiers match the curriculum (page at 14.4× and 6×, ticket on gradual burn).

## 1.2.0

2026-11-28. After a review: read-only now covers every connected tool, and no secrets are quoted; a
reachability check comes first and data is sampled from the top down; the documentation check comes
before the write-up; diagrams, next steps and documentation notes are included where they help, not
always; specifications go to the Acme AI skill or the Backstage SLO generator first.

## 1.1.0

2026-11-28. Reads the code and configuration as well as logs and metrics; makes every suggestion a
ranked, actionable next step; uses the other MCP servers and skills you have connected; draws a
Mermaid diagram (a flowchart of the pipeline from its sources to its consumers, marking where each
SLI is measured); and offers to create or update the documentation it finds missing or out of date.

## 1.0.0

2026-11-28. First version: freshness, completeness, correctness and coverage SLIs from users'
needs, targets from history, burn-rate alerts, missing metrics, and draft Pulumi.
