# Changelog: scheduled-job-reviewer

## 1.1.0

2026-11-28. After a review of the newest skills: reads scheduled workflows' runs from GitHub, marks
jobs that report nowhere as unknown rather than never run, and keeps the main table to the riskiest
25; suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.0.0

2026-11-28. First version: reviews scheduled and batch jobs for overlap, repeated side effects,
missed runs, crowded start times, time-zone surprises, no alert on absence and no owner, from their
definitions and run history.
