# Changelog: on-call-health-digest

## 1.3.4

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.3.3

2026-11-29. Says "department" rather than "domain" for a group of teams, as the curriculum now does.

A shorter description. The first step checks the MCP servers this skill needs, rather than always
Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is in the
ground rules only, and the closing checklist keeps the checks specific to this skill.

## 1.3.2

2026-11-28. Points to `production-meeting-prep` where it fits;
suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.3.1

2026-11-28. Suggests `interrupt-load-analyser`, new skills, where they fit.

## 1.3.0

2026-11-28. Treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; small rotations are
reported by month or service, never by week when a shift is a week.

## 1.2.1

2026-11-28. Suggests `handover-brief` where it fits.

## 1.2.0

2026-11-28. Read-only now covers every connected tool, and no secrets are quoted; a
reachability check comes first and data is sampled from the top down; the documentation check comes
before the write-up; diagrams, next steps and documentation notes are included where they help, not
always; no per-shift figures for rotations under four people, a bar chart instead of a pie, and the
detail of noisy monitors is left to page-hygiene-reviewer.

## 1.1.0

2026-11-28. Reads the code and configuration as well as logs and metrics; makes every suggestion a
ranked, actionable next step; uses the other MCP servers and skills you have connected; draws a
Mermaid diagram (a pie chart of the period's pages, by monitor or by cause); and offers to create or
update the documentation it finds missing or out of date.

## 1.0.0

2026-11-28. First version: load per shift with the trend, concentration in the top monitors,
repeat causes, Google's reference levels, and the fixes that would help most.
