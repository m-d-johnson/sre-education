# Postmortem drafter

Drafts a blameless postmortem from what really happened. It builds the timeline from Datadog and
GitHub, measures the impact in user terms, and drafts contributing factors, what went well,
where you got lucky, and action items for the team to review and own.

It's the hard first hour of a postmortem, done for you, so the team's time goes on
understanding and deciding, not on assembling a timeline. The Postmortems module explains the
practice.

## How to use it

Ask Claude Code, naming the incident. For example:

- "Draft a postmortem for yesterday's quote-api errors, from about 14:00 to 15:10."
- "Here's our incident channel export. Turn it into a postmortem for the pricing outage."
- "Review this postmortem for blameful language and weak action items." (paste or link it)

It tells you what it read, writes the draft, and lists the questions to answer in your
postmortem meeting. Ask it to save the draft to a file, or to use your team's template.

## What it needs

- Claude Code, with the skill installed (see [the skills index](../README.md#install)).
- The **Datadog MCP**, for the monitors that fired, events, metrics and the error budget.
- The **GitHub MCP**, for deploys, merged pull requests and config changes around the incident.
- Optionally, your incident notes or channel export, and your team's postmortem template.
- Optionally, the curriculum's `sre-assignments.json` (through the GitHub MCP or the curriculum
  site's API), to name your domain SRE as someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A Markdown draft (see [`templates/postmortem.md`](templates/postmortem.md)): summary, impact,
timeline with sources, contributing factors, what went well, where you got lucky, action items
(prevent, detect, mitigate), questions for the meeting, and the evidence it used.

Where they help, outputs also have a Mermaid diagram (a timeline of the incident, in the template's
Timeline section), ranked next steps, and the documentation worth
creating or updating. It reads the code and configuration as well as logs and metrics, because
telemetry doesn't show everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- It drafts. The team confirms the facts, decides the actions and owns the postmortem.
- It marks what it inferred, as opposed to what it saw.
- No names, ever, and no customer data.
- It leaves gaps for Acme facts it can't find, such as severity levels or where postmortems are
  published.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
