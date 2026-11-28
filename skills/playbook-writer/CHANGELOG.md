# Changelog: playbook-writer

## 1.2.0

2026-11-28. After a review: read-only now covers every connected tool, and no secrets are quoted; a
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
