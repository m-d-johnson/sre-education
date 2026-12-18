# Changelog: scheduled-job-reviewer

## 1.1.2

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.1.1

2026-11-29. A shorter description. The first step checks the MCP servers this skill needs, rather
than always Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is
in the ground rules only, and the closing checklist keeps the checks specific to this skill.

## 1.1.0

2026-11-28. Reads scheduled workflows' runs from GitHub, marks
jobs that report nowhere as unknown rather than never run, and keeps the main table to the riskiest
25; suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.0.0

2026-11-28. First version: reviews scheduled and batch jobs for overlap, repeated side effects,
missed runs, crowded start times, time-zone surprises, no alert on absence and no owner, from their
definitions and run history.
