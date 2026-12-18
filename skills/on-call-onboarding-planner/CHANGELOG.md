# Changelog: on-call-onboarding-planner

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

2026-11-28. Says plainly that the plan may name the person
joining, and no one else, and is never an assessment; suggests `sre-skills-setup` when a server it
needs isn't connected.

## 1.0.0

2026-11-28. First version: plans an on-call ramp-up (learn, shadow, practise, reverse shadow, on
call with a secondary) with a reading list ranked by what really pages the rotation, an access
checklist and documentation gaps.
