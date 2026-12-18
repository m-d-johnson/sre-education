# Production meeting prep

Prepares a team's weekly production meeting, following the agenda Google's SRE book describes:
upcoming changes, SLOs and error budgets, incidents and postmortems, pages and other alerts, and
last week's actions. It gives each item its number, its trend and one question, timed to fit the
meeting.

## How to use it

Ask Claude Code in plain words. For example:

- "Prepare the bookings team's production meeting for this week."
- "We want to start a weekly ops review for paddock systems. Draft the first agenda."
- "Thirty-minute production meeting for the pricing services, please."

It writes a one-page agenda; the detail behind each item comes from the other skills, which it
names.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: SLOs, alerts and pages, and incidents.
- The **GitHub MCP**: changes merged and planned, and postmortems and their actions.
- Optionally, the `sre-education` MCP server (or the curriculum site's API), to name your SRE as
  someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A one-page agenda with timings, the number and trend for each item, the questions worth discussing,
decisions needed, and actions carried over.

Where they help, outputs also have a Mermaid diagram (a bar chart of pages per week over the last
eight weeks), ranked next steps, and the documentation worth creating or updating. It reads the code
and configuration as well as logs and metrics, because telemetry doesn't show everything, and it
never writes to any tool: drafts stay in the conversation.

## Limits

- It prepares the meeting; the team decides in it.
- It reports by service and rotation, never by person.
- Planned changes are only as visible as the team's milestones, branches and pull requests.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
