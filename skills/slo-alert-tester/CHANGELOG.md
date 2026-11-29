# Changelog: slo-alert-tester

## 1.2.0

2026-11-29. Names the team's SRE, from the curriculum's `sre-assignments.json`, as someone
the team can ask to review with them: through the GitHub MCP, the curriculum site's API or
`npm run sre`. Says so when the service isn't listed, and never guesses a name.

## 1.1.1

2026-11-28. After a review of the newest skills: points to `pulumi-drift-finder` where it fits;
suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.1.0

2026-11-28. After a second review (Claude Opus): treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; replays coarsely and zooms
in only around incidents, computes in a local script, handles metric-, monitor- and time-slice SLOs,
counts user reports as well as declared incidents, treats firings without an incident as a finding
rather than noise, and draws a chart per incident instead of one for 90 days.

## 1.0.0

2026-11-28. First version: replays 90 days of an SLO's history against its burn-rate alerts as
deployed and as proposed, matches firings to user impact, and specifies changes for the
organisation's generators.
