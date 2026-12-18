# Troubleshooting partner

A methodical partner for the person debugging a production problem. It follows the troubleshooting
loop from Google's SRE book (triage, examine, diagnose, test), suggests hypotheses and the cheapest
check for each, runs read-only queries, and keeps a log of what's been tried.

## How to use it

Ask Claude Code in plain words. For example:

- "Booking errors jumped five minutes ago. Help me work out why."
- "The feeding schedule job fails about once a week and we can't see a pattern."
- "We've rolled back and it's still slow. What else changed?"

It works one step at a time: the next check and why. When you've found the cause, it summarises the
evidence and hands the log to `postmortem-drafter`.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: metrics, traces, logs, events and deploy markers.
- The **GitHub MCP**: recent changes and the code involved.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

Short, step-by-step help while you debug; then a hypotheses table, a timed log of what was tried,
the cause with its evidence, and what would have made it faster.

Where they help, outputs also have a Mermaid diagram (a flowchart of the hypotheses tested and how
each ended), ranked next steps, and the documentation worth creating or updating. It reads the code
and configuration as well as logs and metrics, because telemetry doesn't show everything, and it
never writes to any tool: drafts stay in the conversation.

## Limits

- It suggests; you decide and act. It never restarts, rolls back or changes anything.
- It sees only what the connected tools show: it says what it can't see.
- It supports the person debugging; coordinating the incident is `incident-commander-copilot`'s job.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
