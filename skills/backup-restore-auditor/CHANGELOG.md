# Changelog: backup-restore-auditor

## 1.1.1

2026-11-28. After a review of the newest skills: suggests `sre-skills-setup` when a server it needs
isn't connected.

## 1.1.0

2026-11-28. After a second review (Claude Opus): treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; the recovery point is
defined correctly (worst-case data loss, not the retention window), replication is called out as not
a backup, and the opening line credits SRE book chapter 26.

## 1.0.0

2026-11-28. First version: audits each datastore's backups from infrastructure code and backup
metrics, marks recovery points and times as stated, configured or proven, and briefs the first
restore drill for game-day-planner.
