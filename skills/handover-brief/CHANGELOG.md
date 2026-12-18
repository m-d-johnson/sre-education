# Changelog: handover-brief

## 1.1.3

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.1.2

2026-11-29. A shorter description. The first step checks the MCP servers this skill needs, rather
than always Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is
in the ground rules only, and the closing checklist keeps the checks specific to this skill.

## 1.1.1

2026-11-28. Suggests `sre-skills-setup` when a server it needs
isn't connected.

## 1.1.0

2026-11-28. Treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; never names who muted a
monitor, and its output covers error budgets.

## 1.0.0

2026-11-28. First version: a one-screen on-call handover from Datadog and GitHub: open items with
next checks, changes during the shift, muted monitors and their expiry, error budgets, and questions
for the person handing over.
