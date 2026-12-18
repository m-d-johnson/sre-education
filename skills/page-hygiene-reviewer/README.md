# Page hygiene reviewer

Finds the noise in a team's pages: alerts that needed no action, alerts on causes (CPU, memory)
rather than what users feel, duplicates, flapping, and pages with no playbook. It ranks them by
pain, night pages first, and specifies the fixes, including burn-rate alerts, for the Ámbar AI skill
or the Backstage SLO generator to write.

It complements Ámbar's Observability audit, which uses production data and metrics; this skill
checks the pages people receive. The Monitoring and alerting and Being on-call modules explain why it
matters.

## How to use it

Ask Claude Code, naming the team or services. For example:

- "Review the bookings team's pages from the last 30 days. What's the noise?"
- "Which of paddock-gate-api's monitors could be replaced by burn-rate alerts on its SLO?"
- "Our night pages doubled this quarter. Find out which monitors cause them."

It shows the top offenders with the evidence, then drafts fixes for the worst five. Nothing
changes in Datadog: the drafts are for your team to review and merge.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: monitors, alert history, SLOs and events.
- Optionally, your paging tool's MCP, for acknowledgements and resolution times.
- Optionally, the repository where your monitors live in Pulumi, so any fallback drafts match its style.
- Optionally, the `sre-education` MCP server (or the curriculum site's API), to name your SRE as
  someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A Markdown report: a summary with the estimated reduction in pages, ranked findings with
evidence, a table of every paging monitor, and the changes specified for the Ámbar AI skill or the
Backstage SLO generator, and playbook outlines.

Where they help, outputs also have a Mermaid diagram (a bar chart of pages
a month from the five noisiest monitors, each named on the axis), ranked next steps, and the
documentation worth creating or updating. It reads the code and configuration as well as logs and
metrics, because telemetry doesn't show everything, and it never writes to any tool: drafts stay in
the conversation.

## Limits

- It never mutes, deletes or changes a monitor.
- "Needed no action" is an estimate from the data: your team confirms it.
- It reports on monitors, never on people.
- Without paging-tool data, it works from alert history, and says so.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
