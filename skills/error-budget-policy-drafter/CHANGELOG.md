# Changelog: error-budget-policy-drafter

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

## 1.1.0

2026-11-28. Quotes Google's example policy accurately (security
fixes always go ahead, the quarterly rule for a class of outage, escalation), and leaves what always
goes ahead to the team; suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.0.0

2026-11-28. First version: helps a team and its product manager draft their own error budget policy
from their SLO history, with choices, trade-offs and Google's example as one option, and a template
for the agreed policy.
