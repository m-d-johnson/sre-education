# Changelog: overload-protection-reviewer

## 1.0.3

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.0.2

2026-11-29. A shorter description. The first step checks the MCP servers this skill needs, rather
than always Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is
in the ground rules only, and the closing checklist keeps the checks specific to this skill.

## 1.0.1

2026-11-28. Suggests `sre-skills-setup` when a server it needs
isn't connected.

## 1.0.0

2026-11-28. First version: reviews a service's defences against overload (limits, shedding, bounded
queues, deadlines, retry budgets, client-side throttling and graceful degradation) from code and
past peaks, and says what twice today's peak would do.
