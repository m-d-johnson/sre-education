# Incident pattern analyst

What keeps causing our outages? This skill tags many incidents the same way (trigger, detection,
service, contributing factors) and counts the patterns: what repeats, how incidents are found,
which kinds of change cause them, where error budget went, and which postmortem actions are
still open. Then it recommends the few improvements that would help most.

The Postmortems module explains why patterns beat single fixes.

## How to use it

Ask Claude Code, naming the scope and period. For example:

- "Analyse the claims domain's incidents from last quarter. What keeps happening?"
- "Which postmortem actions from this year are still open, and did any incident repeat because
  of one?"
- "Where should the platform team's reliability work go next quarter, based on incidents?"

## What it needs

- Claude Code, with the skill installed (see [the skills index](../README.md#install)).
- The **Datadog MCP**: incidents, events, deploy markers and error budget history.
- The **GitHub MCP**: postmortems kept in repositories, and the issues for their actions. It asks
  where your postmortems are if it can't find them.

## What you get

A Markdown report: the patterns with counts, detection and mitigation trends, where error budget
went, the state of postmortem actions, ranked recommendations with evidence, and every
incident's tags in an appendix so you can correct them.

## Limits

- Its tags are only as good as the postmortems: inferred tags are marked.
- Small samples get careful claims.
- Blameless: never about people.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
