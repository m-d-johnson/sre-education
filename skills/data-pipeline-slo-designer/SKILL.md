---
name: data-pipeline-slo-designer
description: Designs SLIs and SLOs for a data pipeline or dataset - freshness, completeness, correctness and coverage rather than request errors and latency - from what the data's users need and the pipeline's real history in the Datadog MCP and code in the GitHub MCP, then drafts the SLOs and burn-rate alerts as Pulumi for review, and the metrics to emit if they're missing. Use when a data team asks for SLOs for a pipeline, a batch job or a dataset, or how to know its data is late, missing or wrong. Read-only; complements Acme's SLI/SLO designer, which focuses on request-driven services.
version: 1.1.0
---

# Data pipeline SLO designer

Pipelines don't answer requests, and their failures are often silent: the job succeeds and the
data is late, missing or wrong. So the SLIs are different: freshness, completeness, correctness
and coverage. This skill designs them from what the data's users need, measured on the output,
not the job.

It complements Acme's SLI/SLO designer, which focuses on request-driven services.

## When to use it

- A data team wants SLOs for a pipeline, batch job, stream or dataset.
- Someone asks how they'd know a dataset is late, incomplete or wrong.
- After Reliability for data pipelines, session 1, as its "Try it this week".

Not for: request-driven services (use Acme's SLI/SLO designer), or backfill planning.

## What it needs

- **Required:** the pipeline or dataset, and who uses its output (a report, a model, a product,
  another pipeline). If the user doesn't know, start by finding out: it's the most important
  input.
- **Helpful:** when users need the data (for example "by 07:00 for the morning report"), and
  what hurts them more, stale data or wrong data.
- **MCP servers:** Datadog (pipeline and job metrics, any data-quality or freshness metrics,
  monitors, past incidents) and GitHub (the pipeline code, its schedule, its validation checks,
  and how monitors and SLOs are defined in Pulumi).
- **Acme's data platform:** the orchestrator, the warehouse and where pipeline metrics live.
  Ask; don't assume.
- **Other tools:** check which other MCP servers and skills are connected, and use them where they
  add evidence or save the team work: a paging tool, a ticket tracker, chat, a documentation wiki,
  or the other skills in this collection. Say which you used. If one you'd need isn't connected, say
  what it would add.

## Ground rules

- **Measure the output, not the job.** Job success is useful for debugging, not as an SLI.
- **Start small:** one dataset, one or two SLIs, usually freshness and completeness.
- **Read-only.** Draft Pulumi for the SLOs and alerts, for the team to review, prototype and
  merge: the expected default, for review, history and easy recreation. Code is illustrative
  until reviewed.
- **Valid events are what you expected.** Count against what should have arrived, so missing
  input shows up as bad, not as nothing.
- **Show the evidence** and the assumptions; mark examples as illustrative.
- **Don't invent Acme facts** about the data platform: ask, or leave a gap.
- **Telemetry isn't the whole story.** Logs and metrics show what happened, not why, or what the
  system would do next time. Read the code and configuration too, through the GitHub MCP: the
  pipeline's job definitions, schedules and retries, and the data checks it already runs: a missing
  metric often has a check in the code that could emit it. Say where the code and the data disagree.
- **Make suggestions actionable.** Wherever you suggest something, make it a next step someone can
  take: what to change, where (the file, monitor or document), who by role, roughly how big, and why
  it's worth it. Rank them. They're suggestions for the team to decide on.
- **Draw it in Mermaid.** Diagrams help people see a system quickly. Use Mermaid, which renders in
  GitHub and most wikis: about 12 nodes at most, plain-word labels, never colour alone to carry
  meaning, and one sentence describing each diagram for anyone who can't see it.

## Steps

1. **Find the users and what they notice:** late, missing or wrong data, and when they read it.
2. **Choose the SLIs** (one or two to start):
   - **Freshness:** share of time (or of runs) the output is newer than the agreed age.
   - **Completeness:** share of expected records, partitions or sources present.
   - **Correctness:** share of output passing validation (keys present, values in range).
   - **Coverage:** share of input sources processed.
3. **Define good and valid** in plain English for each, then find the data to measure them:
   existing metrics in Datadog, or what the pipeline would need to emit (for example, a
   "last successful write" timestamp per dataset, and a count of expected versus written
   partitions).
4. **Measure today** over 30 to 90 days, where data exists: how often was it late, incomplete or
   invalid, and did users notice?
5. **Set targets:** for batch, a deadline per run ("99% of daily runs land by 07:00"); for
   streams, lag as a percentile ("99% of events available within 5 minutes"). Start slightly
   below what's achieved today, and match how users read the data.
6. **Draft the alerts:** fast burn pages (users will notice today), slow burn tickets, and
   nothing for jobs that retried and succeeded on time.
7. **Draft the Pulumi** for the SLOs and alerts, in the team's existing style, and the code or
   configuration to emit any missing metrics.
8. **Check the documentation:** the dataset's documentation: its owners, its consumers, its
   freshness promise and its schema. If something is missing, out of date or contradicts what you
   found, say so, and ask whether the team would like you to draft or update it, as a draft for them
   to review.

## Output

A Markdown design:

1. Summary: the dataset, its users, the SLIs chosen and why.
2. For each SLI: good and valid in plain English, the measurement, today's performance, and the
   target with its reason.
3. Missing metrics, and what to emit.
4. Alerts: what pages, what tickets, and why.
5. Draft Pulumi (illustrative) for the SLOs and alerts.
6. Open questions for the data's users and the team.
7. Further reading: SRE book chapter 25; workbook chapter 13; Reliability for data pipelines,
   sessions 1 and 2.

Every output also has:

- **A Mermaid diagram:** a flowchart of the pipeline from its sources to its consumers, marking
  where each SLI is measured, with a one-sentence description.
- **Next steps,** ranked: what, where, who by role, and why. Advice, not orders.
- **Documentation** to create or update, with an offer to draft it.

## Before you hand it over

- [ ] The SLIs measure the output users rely on, not job status.
- [ ] Valid events count what was expected, so missing data counts as bad.
- [ ] Targets match when and how users read the data, with reasons.
- [ ] Pulumi drafts are labelled illustrative; nothing was created in Datadog.
- [ ] Unknown data-platform facts are asked or marked as gaps.
- [ ] Every suggestion is a ranked next step: what, where, who by role, and why.
- [ ] The code and configuration were read as well as the telemetry, and any disagreement is noted.
- [ ] Other connected MCP servers and skills were used where they helped, and named.
- [ ] There's a Mermaid diagram, with a one-sentence description.
- [ ] Missing or out-of-date documentation is named, with an offer to draft it.
