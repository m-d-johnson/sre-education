# Changelog: slo-alert-tester

## 1.2.1

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.2.0

2026-11-29. Names the team's SRE, from the curriculum's `sre-assignments.json`, as someone the team
can ask to review with them: with the `sre-education` MCP server's `find_sre` tool if it's
connected, otherwise the curriculum site's API or `npm run sre`. Says so when the service isn't
listed, and never guesses a name. The SRE is named only under "Who to ask", never in findings or
examples.

A shorter description. The first step checks the MCP servers this skill needs, rather than always
Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is in the
ground rules only, and the closing checklist keeps the checks specific to this skill.

## 1.1.1

2026-11-28. Points to `pulumi-drift-finder` where it fits;
suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.1.0

2026-11-28. Treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; replays coarsely and zooms
in only around incidents, computes in a local script, handles metric-, monitor- and time-slice SLOs,
counts user reports as well as declared incidents, treats firings without an incident as a finding
rather than noise, and draws a chart per incident instead of one for 90 days.

## 1.0.0

2026-11-28. First version: replays 90 days of an SLO's history against its burn-rate alerts as
deployed and as proposed, matches firings to user impact, and specifies changes for the
organisation's generators.
