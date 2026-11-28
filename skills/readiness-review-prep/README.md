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

## What you get

A Markdown review pack: scores by area with evidence, ranked questions for the review, a
one-hour agenda with who to invite, suggested first actions, and what couldn't be checked.

## Limits

- It prepares the review; the team and its domain SRE hold it.
- It never passes, fails or signs off a service.
- Where it can't check something, it says so rather than guessing.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
