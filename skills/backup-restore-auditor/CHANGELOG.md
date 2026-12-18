# Changelog: backup-restore-auditor

## 1.1.3

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.1.2

2026-11-29. A shorter description. The first step checks the MCP servers this skill needs, rather
than always Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is
in the ground rules only, and the closing checklist keeps the checks specific to this skill. Its own
note on credentials follows the shared rule on secrets.

## 1.1.1

2026-11-28. Suggests `sre-skills-setup` when a server it needs
isn't connected.

## 1.1.0

2026-11-28. Treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; the recovery point is
defined correctly (worst-case data loss, not the retention window), replication is called out as not
a backup, and the opening line credits SRE book chapter 26.

## 1.0.0

2026-11-28. First version: audits each datastore's backups from infrastructure code and backup
metrics, marks recovery points and times as stated, configured or proven, and briefs the first
restore drill for game-day-planner.
