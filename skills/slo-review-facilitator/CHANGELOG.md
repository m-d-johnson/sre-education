# Changelog: slo-review-facilitator

## 1.3.1

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.3.0

2026-11-29. Names the team's SRE, from the curriculum's `sre-assignments.json`, as someone the team
can ask to review with them: with the `sre-education` MCP server's `find_sre` tool if it's
connected, otherwise the curriculum site's API or `npm run sre`. Says so when the service isn't
listed, and never guesses a name. The SRE is named only under "Who to ask", never in findings or
examples.

A shorter description. The first step checks the MCP servers this skill needs, rather than always
Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is in the
ground rules only, and the closing checklist keeps the checks specific to this skill.

## 1.2.1

2026-11-28. Looks for valid events that hide failures: 429, 408 or 499 excluded as if they were the
caller's mistake, or 401, 403 and 404 excluded with nothing watching for a jump.

## 1.2.0

2026-11-28. Checks that every critical user journey has an SLI, the aim being one per journey, and
suggests `critical-user-journey-mapper`.

## 1.1.1

2026-11-28. Points to `error-budget-policy-drafter` where it
fits; suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.1.0

2026-11-28. Treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; points to slo-alert-tester,
cites Practising SRE session 2, and its chart uses counts rather than a made-up pain score.

## 1.0.0

2026-11-28. First version: prepares a periodic SLO review from 90 days of SLI data, incidents and
user reports: mismatches between budget and user pain, coverage gaps, an agenda and questions.
