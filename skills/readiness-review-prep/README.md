# Readiness review prep

Prepares a production readiness review. It checks a service's six readiness areas against real
data (architecture, dependencies, capacity, SLOs and alerts, on-call and playbooks, release and
rollback), scores each with evidence, and turns the gaps into "what happens when…?" questions,
ranked by risk to users, with an agenda for the hour.

It's an aid to the review conversation, never a sign-off. The Production readiness module
explains the practice.

## How to use it

Ask Claude Code, naming the service. For example:

- "Prepare a readiness review for the new documents service before launch."
- "Is claims-api ready for production? Score it on the six areas."
- "We're taking over the pricing service from another team. What should we ask in the handover?"

## What it needs

- Claude Code, with the skill installed (see [the skills index](../README.md#install)).
- The **Datadog MCP**: service map, APM, monitors, SLOs, dashboards and capacity metrics.
- The **GitHub MCP**: CI and deploy configuration, infrastructure code, playbooks and README.
- Optionally, Acme's readiness checklist, if there is one.
- Optionally, the curriculum's `sre-assignments.json` (through the GitHub MCP or the curriculum
  site's API), to name your domain SRE as someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A Markdown review pack: scores by area with evidence, ranked questions for the review, a
one-hour agenda with who to invite, suggested first actions, and what couldn't be checked.

Where they help, outputs also have a Mermaid diagram (an architecture flowchart of the service, its
dependencies and its users, with the gaps found named in the labels), ranked next steps, and the
documentation worth creating or updating. It reads the code and configuration as well as logs and
metrics, because telemetry doesn't show everything, and it never writes to any tool: drafts stay in
the conversation.

## Limits

- It prepares the review; the team and its domain SRE hold it.
- It never passes, fails or signs off a service.
- Where it can't check something, it says so rather than guessing.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
