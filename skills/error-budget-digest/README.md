# Error budget digest

A short, regular summary of a team's or department's SLOs: how much error budget each has left, how
fast it's burning, what spent it (matched to deploys and incidents), and what the team's own
policy says at this level. There's an optional version for leaders with the questions worth
asking, never a ranking.

The Service level objectives and Reliability for leaders modules explain how error budgets are
used.

## How to use it

Ask Claude Code, naming the team or department. For example:

- "Error budget digest for the bookings team, last week."
- "Is there enough budget on pricing to ship the database migration on Tuesday?"
- "Monthly reliability summary for the containment department, for the leadership meeting."

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: SLOs, error budget history, burn-rate alerts, incidents and events.
- The **GitHub MCP**: deploys and merged pull requests, to explain what spent the budget.
- Your team's error budget policy, if it's written down: it asks.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A Markdown digest: the headline, a table of SLOs with budget and trend, what spent the budget
(with links), outliers (nearly spent, never moving, broken), and optionally a leaders' version.

Where they help, outputs also have a Mermaid diagram (a bar chart of the
budget spent by cause, each bar named on the axis), ranked next steps, and the documentation worth
creating or updating. It reads the code and configuration as well as logs and metrics, because
telemetry doesn't show everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- It never ranks teams: targets differ for good reasons.
- It reports what your policy says; it doesn't invent consequences.
- Spending it can't match to an event is marked unexplained.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
