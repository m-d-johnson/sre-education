# Changelog: pulumi-drift-finder

## 1.1.2

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.1.1

2026-11-29. A shorter description. The first step checks the MCP servers this skill needs, rather
than always Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is
in the ground rules only, and the closing checklist keeps the checks specific to this skill.

## 1.1.0

2026-11-28. Adds a "managed elsewhere or unknown" state,
suggests deleting a prototype only once its owner confirms, and treats a modified time as a hint
when the audit trail can't be read; suggests `sre-skills-setup` when a server it needs isn't
connected.

## 1.0.0

2026-11-28. First version: compares live Datadog monitors and SLOs with the Pulumi that defines
them, and classifies each as managed, drifted, prototype or missing. The scope narrows by team,
service, Pulumi resource type (include or exclude), Datadog kind, tag and name, in words or a
saved scope file.
