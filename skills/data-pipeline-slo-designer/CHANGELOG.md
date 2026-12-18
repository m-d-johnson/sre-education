# Changelog: data-pipeline-slo-designer

## 1.4.1

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.4.0

2026-11-29. Names the team's SRE, from the curriculum's `sre-assignments.json`, as someone the team
can ask to review with them: with the `sre-education` MCP server's `find_sre` tool if it's
connected, otherwise the curriculum site's API or `npm run sre`. Says so when the service isn't
listed, and never guesses a name. The SRE is named only under "Who to ask", never in findings or
examples. Describes Ámbar's SLI/SLO designer only as far as is confirmed.

A shorter description. The first step checks the MCP servers this skill needs, rather than always
Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is in the
ground rules only, and the closing checklist keeps the checks specific to this skill. One rule for
Pulumi and the generators instead of two.

## 1.3.3

2026-11-28. Starts from the user journeys that depend on the data, and suggests
`critical-user-journey-mapper` for user-facing ones.

## 1.3.2

2026-11-28. Suggests `sre-skills-setup` when a server it needs
isn't connected.

## 1.3.1

2026-11-28. Suggests `scheduled-job-reviewer`, new skills, where they fit.

## 1.3.0

2026-11-28. Treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; no longer describes Ámbar's
SLI/SLO designer beyond what's known; hands a specification to the Ámbar AI skill or the Backstage
SLO generator first (whether they support data SLOs is still to be confirmed), with Pulumi only as
the fallback; alert tiers match the curriculum (page at 14.4× and 6×, ticket on gradual burn).

## 1.2.0

2026-11-28. Read-only now covers every connected tool, and no secrets are quoted; a
reachability check comes first and data is sampled from the top down; the documentation check comes
before the write-up; diagrams, next steps and documentation notes are included where they help, not
always; specifications go to the Ámbar AI skill or the Backstage SLO generator first.

## 1.1.0

2026-11-28. Reads the code and configuration as well as logs and metrics; makes every suggestion a
ranked, actionable next step; uses the other MCP servers and skills you have connected; draws a
Mermaid diagram (a flowchart of the pipeline from its sources to its consumers, marking where each
SLI is measured); and offers to create or update the documentation it finds missing or out of date.

## 1.0.0

2026-11-28. First version: freshness, completeness, correctness and coverage SLIs from users'
needs, targets from history, burn-rate alerts, missing metrics, and draft Pulumi.
