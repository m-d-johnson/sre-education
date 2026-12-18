# Changelog: simplicity-finder

## 1.1.2

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.1.1

2026-11-29. A shorter description. The first step checks the MCP servers this skill needs, rather
than always Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is
in the ground rules only, and the closing checklist keeps the checks specific to this skill.

## 1.1.0

2026-11-28. Counts zero traffic as evidence only where APM is
shown to see the service and its routes, and marks flag states read only from code "check first";
suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.0.0

2026-11-28. First version: finds stale flags, unused endpoints and configuration, duplicate paths,
unowned scripts and unused dependencies, with evidence, and ranks what to remove.
