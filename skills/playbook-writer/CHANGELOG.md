# Changelog: playbook-writer

## 1.4.1

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.4.0

2026-11-29. Names the team's SRE, from the curriculum's `sre-assignments.json`, as someone the team
can ask to review with them: with the `sre-education` MCP server's `find_sre` tool if it's
connected, otherwise the curriculum site's API or `npm run sre`. Says so when the service isn't
listed, and never guesses a name. The SRE is named only under "Who to ask", never in findings or
examples. Cites SRE book chapter 1 for the playbooks figure.

A shorter description. The first step checks the MCP servers this skill needs, rather than always
Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is in the
ground rules only, and the closing checklist keeps the checks specific to this skill. Its own rule
on secrets is folded into the shared one.

## 1.3.1

2026-11-28. Points to `on-call-onboarding-planner` where it
fits; suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.3.0

2026-11-28. Treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them.

## 1.2.0

2026-11-28. Read-only now covers every connected tool, and no secrets are quoted; a
reachability check comes first and data is sampled from the top down; the documentation check comes
before the write-up; diagrams, next steps and documentation notes are included where they help, not
always; adds further reading.

## 1.1.0

2026-11-28. Reads the code and configuration as well as logs and metrics; makes every suggestion a
ranked, actionable next step; uses the other MCP servers and skills you have connected; draws a
Mermaid diagram (a flowchart of the playbook's decision path: check, decide, mitigate, escalate);
and offers to create or update the documentation it finds missing or out of date.

## 1.0.0

2026-11-28. First version: drafts a one-screen playbook from the monitor, history and code, with
safe-first steps, undo for each mitigation and escalation by role; reviews existing playbooks.
