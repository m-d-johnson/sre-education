# Critical user journey mapper

Finds a product's critical user journeys (buy a ticket, book a tour, find the live map) from the
code and from what users do, ranks them, maps each through the services it touches, and proposes one
SLI per journey, with where to measure it and how it performs today. The aim is an SLI for every
critical user journey.

## How to use it

Ask Claude Code in plain words. For example:

- "What are the critical user journeys in the bookings product, and which have an SLI?"
- "Map the guest app's journeys and propose an SLI for each."
- "Visitors say changing a booking is painful, but no SLO covers it. What's the journey?"

It lists the journeys it found, ranked with the evidence, and proposes an SLI for each; the product
manager confirms the order, and the team picks where to start.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **GitHub MCP**: front-end and API routes, gateway configuration and analytics events.
- The **Datadog MCP**: RUM sessions, traces and request logs, and existing SLOs.
- Optionally, the `sre-education` MCP server (or the curriculum site's API), to name your SRE as
  someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A ranked catalogue of critical user journeys with the evidence, each mapped to its services, with a
proposed SLI, today's performance and existing coverage, and a specification for the SLO tools.

Where they help, outputs also have a Mermaid diagram (a flowchart of each top journey through its
services), ranked next steps, and the documentation worth creating or updating. It reads the code
and configuration as well as logs and metrics, because telemetry doesn't show everything, and it
never writes to any tool: drafts stay in the conversation.

## Limits

- Without RUM it relies on request logs and traces, which see less of the journey: it says so.
- The ranking is a proposal: the product manager confirms what matters most.
- It never follows an individual user, and it proposes SLIs rather than setting SLOs.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
