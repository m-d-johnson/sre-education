# Release risk advisor

A second pair of eyes on a pull request or release. It spots changes that are hard to undo
(migrations, data rewrites), config and flag changes, risky upgrades and a missing gradual
rollout. It suggests a safer shape, the metric that should trigger a rollback, and what the
service's error budget allows right now.

It advises; it never approves or blocks. The Releasing safely module explains the practice.

## How to use it

Ask Claude Code, naming the pull request. For example:

- "How risky is this pull request? <link>"
- "We're dropping a column in the policies table in this PR. How do we release it safely?"
- "Plan the rollout for next week's release of the quote service: these three PRs."

It answers shortest first: a one-line verdict, then the details. It only comments on the pull
request if you ask it to.

## What it needs

- Claude Code, with the skill installed (see [the skills index](../README.md#install)).
- The **GitHub MCP**: the diff, CI and deploy configuration.
- The **Datadog MCP**: the service's SLOs, error budget and recent deploys.

## What you get

A short Markdown review: overall risk with the reason, each risk with what would reduce it, a
rollback signal, the error budget now, and a rollout plan for riskier changes.

## Limits

- Advice only: the team decides.
- It reads the change and the data; it can't know everything about your system, so it says why
  it thinks something is risky.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
