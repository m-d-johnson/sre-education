# Interrupt load analyser

Measures the interrupts a team handles (tickets, requests, questions and pages) by type and week,
shows how they're spread without naming anyone, and suggests the changes Google's SRE book
recommends, with the time each would give back: one person on interrupts at a time, self-service for
common requests, and better documentation.

## How to use it

Ask Claude Code in plain words. For example:

- "How interrupted is the platform team, and what would help most?"
- "Should the data team set up an interrupt rotation?"
- "What are the commonest requests the bookings team gets?"

It counts and classifies the interrupts, then estimates what an interrupt rotation, self-service and
documentation would each give back.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- A **ticket tracker's MCP**: tickets and requests (without one, it counts only pages and GitHub
  issues).
- The **Datadog MCP**: pages and alerts.
- The **GitHub MCP**: issues from other teams, and request templates.
- Optionally, a chat tool's MCP, for requests in a channel.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

Interrupts by type and week, how they're spread (for larger teams, without names), the commonest
requests and what could replace them, and recommendations with the time each would give back.

Where they help, outputs also have a Mermaid diagram (a bar chart of interrupts per week, with the
types in a table), ranked next steps, and the documentation worth creating or updating. It reads the
code and configuration as well as logs and metrics, because telemetry doesn't show everything, and
it never writes to any tool: drafts stay in the conversation.

## Limits

- Without a ticket tracker, it sees only pages and GitHub issues, and says so.
- Time per interrupt is only as good as what the tools record; estimates are marked.
- It never names who handled what.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
