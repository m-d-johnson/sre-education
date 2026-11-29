# Data pipeline SLO designer

SLOs for data: freshness, completeness, correctness and coverage, measured on the output users
rely on rather than on whether the job succeeded. It starts from who uses the data and when, sets
targets from the pipeline's real history, drafts burn-rate alerts that ignore retries that worked,
and writes the SLOs and alerts as a specification for the Acme AI skill or the Backstage SLO
generator (illustrative Pulumi only if they can't do data SLOs yet), plus any metrics the pipeline
needs to emit.

It complements Acme's SLI/SLO designer, which focuses on request-driven services. The
Reliability for data pipelines module explains the practice.

## How to use it

Ask Claude Code, naming the pipeline or dataset. For example:

- "Design SLOs for the nightly renewal pricing pipeline."
- "The finance report reads the payments dataset at 07:00. How would we know it's late or
  incomplete?"
- "Our partner-feed stream: what SLI and target should we start with?"

## What it needs

- Claude Code, with the skill installed (see [the skills index](../README.md#install)).
- The **Datadog MCP**: pipeline metrics, any freshness or quality metrics, monitors, incidents.
- The **GitHub MCP**: the pipeline code, schedule, validation checks, and your Pulumi.
- From you: who uses the data, and when. It asks about your data platform if it can't tell.
- Optionally, the curriculum's `sre-assignments.json` (through the GitHub MCP or the curriculum
  site's API), to name your domain SRE as someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A Markdown design: SLIs with good and valid events in plain English, today's performance,
targets with reasons, missing metrics to emit, alerts, and the specification for the generators.

Where they help, outputs also have a Mermaid diagram (a flowchart of the pipeline from its sources
to its consumers, marking where each SLI is measured), ranked next steps, and the documentation
worth creating or updating. It reads the code and configuration as well as logs and metrics, because
telemetry doesn't show everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- It drafts; the team reviews, prototypes and merges.
- Where the pipeline doesn't emit the metrics, it says what to add before an SLO can work.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
