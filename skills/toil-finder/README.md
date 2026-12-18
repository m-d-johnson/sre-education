# Toil finder

Finds your team's toil: the manual, repetitive work that grows with the service. It looks for
repeated manual pull requests, recurring requests, scripts run by hand, and alerts fixed the same
way every time. Then it builds a toil log ranked by hours and growth, and suggests the next step
for each item: stop it, self-serve it, engineer it out, or automate it.

The Toil and automation module explains the practice; this gives its "log your toil" task a
head start.

## How to use it

Ask Claude Code, naming the team. For example:

- "Find the bookings team's toil from the last 90 days."
- "We keep restarting the pricing workers. What other repeated manual work does the team do?"
- "Build a toil log for the platform team, so we can plan next quarter's automation."

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **GitHub MCP**: pull requests, issues and scripts in the team's repositories.
- The **Datadog MCP**: alerts, how they were resolved, and events showing manual actions.
- Optionally, your request queue or channel, if it has an MCP connected.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A Markdown toil log: estimated toil per week, each item with its frequency, time, growth,
evidence and suggested next step, and how the estimates were made.

Where they help, outputs also have a Mermaid diagram (a quadrant chart of
the toil items by hours a week and growth, both scaled from 0 to 1 against the largest item), ranked
next steps, and the documentation worth creating or updating. It reads the code and configuration as
well as logs and metrics, because telemetry doesn't show everything, and it never writes to any
tool: drafts stay in the conversation.

## Limits

- Time per task is an estimate: correct it, or keep a one-week log.
- It finds toil that leaves traces in GitHub and Datadog; some (chat requests, meetings) won't.
- It's about work, never about who does it.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
