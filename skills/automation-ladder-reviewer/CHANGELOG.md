# Changelog: automation-ladder-reviewer

## 1.1.2

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.1.1

2026-11-29. A shorter description. The first step checks the MCP servers this skill needs, rather
than always Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is
in the ground rules only, and the closing checklist keeps the checks specific to this skill.

## 1.1.0

2026-11-28. The rungs now match the five automation classes in
chapter 7 of Google's SRE book, including the difference between automation maintained with a system
and a system that handles a task itself; suggests `sre-skills-setup` when a server it needs isn't
connected.

## 1.0.0

2026-11-28. First version: places a team's operational tasks on the automation ladder from Google's
SRE book, with evidence, and suggests the next rung with the safety it needs.
