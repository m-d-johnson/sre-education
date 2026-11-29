# SLO review facilitator

Prepares a team's periodic SLO review with its product manager. It finds incidents users felt that
the SLO missed, budget burned that users didn't notice, and parts of the service the SLI doesn't
see, then writes an agenda and the questions worth asking.

## How to use it

Ask Claude Code in plain words. For example:

- "Prepare the quotes team's quarterly SLO review."
- "Customers say claims is slow, but its SLO looks fine. Why?"
- "Our availability budget hasn't moved in six months. Is the target too low?"

It brings the evidence and the questions; the team and the product manager decide. Any change then
goes to Acme's SLI/SLO designer.

## What it needs

- Claude Code, with the skill installed (see [the skills index](../README.md#install)).
- The **Datadog MCP**: SLOs, their history and budget, and incidents.
- The **GitHub MCP**: the SLO definitions and postmortems.
- Optionally, your ticket tracker's MCP, for user reports.
- Optionally, the curriculum's `sre-assignments.json` (through the GitHub MCP or the curriculum
  site's API), to name your domain SRE as someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A review pack: each SLO's performance, the mismatches between budget and user pain, coverage gaps, a
one-hour agenda and the questions to ask.

Where they help, outputs also have a Mermaid diagram (a quadrant chart of
incidents and periods by user pain against budget burned, both scaled from 0 to 1, so the mismatches
sit in the off-diagonal corners), ranked next steps, and the documentation worth creating or
updating. It reads the code and configuration as well as logs and metrics, because telemetry doesn't
show everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- It doesn't redesign SLOs or set targets: that's the review's decision.
- User reports are only as good as where they're collected: it says what it could see.
- It never changes an SLO.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
