# Incident commander co-pilot

Takes the clerical load off the incident commander during a live incident: it keeps the state
document and timeline current, drafts status updates (for responders and for stakeholders),
answers "what changed?" from deploys, flags, config and traffic, and prompts for roles, updates
and handover. It coordinates; it never debugs or changes anything.

The Managing incidents module explains the roles.

## How to use it

Start it as soon as an incident is declared, and keep pasting what people report. For example:

- "We have an incident on booking-api, started about 14:05. Help me coordinate."
- "What changed on the pricing service in the last three hours?"
- "Draft the 15:00 update for stakeholders."
- "I'm handing over to the next commander. Write the handover note."

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: monitors firing, metrics, events, deploy markers and SLO burn.
- The **GitHub MCP**: recent deploys, merged pull requests, config and flag changes.
- Your incident process (severity levels, update cadence, channels), if you have one: it asks.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A live incident state document (see [`templates/incident-state.md`](templates/incident-state.md)),
a timeline with sources and confidence, status updates in two versions, "what changed?" lists,
and handover and closing notes. At the end, the timeline is ready for `postmortem-drafter`.

Where they help, outputs also have a Mermaid diagram (a timeline of the incident, at handover or at
the end, not while it's live), ranked next steps, and the
documentation worth creating or updating. It reads the code and configuration as well as logs and
metrics, because telemetry doesn't show everything, and it never writes to any tool: drafts stay in
the conversation.

## Limits

- It never runs, changes or rolls back anything: people do, after deciding.
- "What changed?" gives leads to check, not causes.
- It can only be as current as what you tell it and what the data shows.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
