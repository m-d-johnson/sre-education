# Playbook writer

Writes a playbook for a paging alert, or reviews an existing one. It reads what the alert
measures, how often it fires, what caused it before and what fixed it, and writes short steps for
someone tired and new to the service: check the impact, ask what changed, mitigate safely,
escalate, and record. Then it drafts the alert message change that links the playbook.

The Being on-call module explains what makes a playbook useful at 3 a.m.

## How to use it

Ask Claude Code, naming the monitor. For example:

- "Write a playbook for the 'booking-api error rate high' monitor."
- "Our pricing latency alert has no playbook. Draft one."
- "Review the paddock-gate-api database playbook: is it still right?" (paste or link it)

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: the monitor, its history, the service's dashboards and past incidents.
- The **GitHub MCP**: the service's code, flags, deploy and rollback process, and existing
  runbooks.
- Optionally, the `sre-education` MCP server (or the curriculum site's API), to name your SRE as
  someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A one-screen playbook (see [`templates/playbook.md`](templates/playbook.md)), the alert message
that links to it, and the gaps your team needs to fill. For a review: a scored checklist and
specific edits.

Where they help, outputs also have a Mermaid diagram (a flowchart of the playbook's decision path
(check, decide, mitigate, escalate), as a page linked from the playbook rather than inside it),
ranked next steps, and the documentation worth creating or updating. It reads the code and
configuration as well as logs and metrics, because telemetry doesn't show everything, and it never
writes to any tool: drafts stay in the conversation.

## Limits

- It only uses commands, dashboards and flags it found: anything missing is marked as a gap.
- It drafts: your team checks every step and publishes it where you keep playbooks.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
