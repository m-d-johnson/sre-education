# Handover brief

Writes a one-screen handover for whoever is starting an on-call shift: what's open, what changed,
what's muted, how the error budgets stand, and what to watch next, from Datadog and GitHub. The
person handing over adds what the data can't know.

## How to use it

Ask Claude Code in plain words. For example:

- "Write the bookings rotation's handover for the shift that ends now."
- "I'm starting on-call for paddock systems. What happened overnight?"
- "What's muted on the payments services, and when do the mutes run out?"

It drafts the brief and lists a few questions for the person handing over. Paste it wherever your
team keeps handovers.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: alerts, incidents, muted monitors, SLOs and deploy events.
- The **GitHub MCP**: merges and deploys during the shift.
- Optionally, your paging tool's MCP, for acknowledgements and the schedule.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A one-screen brief: what's open, what to watch, what changed, what's muted and until when, how the
budgets stand, and questions for the person handing over.

Where they help, outputs also have a Mermaid diagram (a small flowchart from each open thread to its
next check, so the next person sees where to start), ranked next steps, and the documentation worth
creating or updating. It reads the code and configuration as well as logs and metrics, because
telemetry doesn't show everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- It knows only what the data shows: the questions are for the rest.
- Roles, never names.
- It never acknowledges, resolves or unmutes anything.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
