# Incident commander co-pilot

Takes the clerical load off the incident commander during a live incident: it keeps the state
document and timeline current, drafts status updates (for responders and for stakeholders),
answers "what changed?" from deploys, flags, config and traffic, and prompts for roles, updates
and handover. It coordinates; it never debugs or changes anything.

The Managing incidents module explains the roles.

## How to use it

Start it as soon as an incident is declared, and keep pasting what people report. For example:

- "We have an incident on quote-api, started about 14:05. Help me coordinate."
- "What changed on the pricing service in the last three hours?"
- "Draft the 15:00 update for stakeholders."
- "I'm handing over to the next commander. Write the handover note."

## What it needs

- Claude Code, with the skill installed (see [the skills index](../README.md#install)).
- The **Datadog MCP**: monitors firing, metrics, events, deploy markers and SLO burn.
- The **GitHub MCP**: recent deploys, merged pull requests, config and flag changes.
- Your incident process (severity levels, update cadence, channels), if you have one: it asks.

## What you get

A live incident state document (see [`templates/incident-state.md`](templates/incident-state.md)),
a timeline with sources and confidence, status updates in two versions, "what changed?" lists,
and handover and closing notes. At the end, the timeline is ready for `postmortem-drafter`.

## Limits

- It never runs, changes or rolls back anything: people do, after deciding.
- "What changed?" gives leads to check, not causes.
- It can only be as current as what you tell it and what the data shows.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
