# SLO alert tester

Tests a service's SLO burn-rate alerts against its real history. It replays the last 90 days of the
SLI against the alerts as deployed, and against any thresholds you're considering, to show which
incidents they would have caught, how quickly, which they'd have missed, and which pages would have
needed no action.

## How to use it

Ask Claude Code in plain words. For example:

- "Would quote-api's burn-rate alerts have caught last quarter's incidents?"
- "We missed Tuesday's latency incident. Would a 6-hour window have caught it?"
- "Compare our current burn-rate thresholds with 14.4 and 6 over the last 90 days."

It shows the alerts as deployed, then a timeline of incidents against alert firings, then what to
change. Nothing changes in Datadog.

## What it needs

- Claude Code, with the skill installed (see [the skills index](../README.md#install)).
- The **Datadog MCP**: the SLO, its metrics, the burn-rate monitors and their history, and
  incidents.
- The **GitHub MCP**: the SLO and monitors as written in Pulumi.
- Optionally, the curriculum's `sre-assignments.json` (through the GitHub MCP or the curriculum
  site's API), to name your domain SRE as someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A report with incidents caught, missed and caught late, pages that needed no action, a comparison
with any proposed thresholds, and recommendations written as a specification for the Acme AI skill
or the Backstage SLO generator.

Where they help, outputs also have a Mermaid diagram (a Gantt chart of the period,
with incidents and alert firings as separate rows, so the gaps and delays show), ranked next steps,
and the documentation worth creating or updating. It reads the code and configuration as well as
logs and metrics, because telemetry doesn't show everything, and it never writes to any tool: drafts
stay in the conversation.

## Limits

- A replay is only as good as the metric's resolution: it says how fine the data was.
- It can't replay monitors that have been deleted, or SLIs whose metrics have expired.
- It never creates, fires or changes an alert.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
