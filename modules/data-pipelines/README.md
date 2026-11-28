# Reliability for data pipelines

The `data-pipelines` module of [SRE education](../../README.md), in the **For specific roles** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

SLIs, SLOs and operations for data engineers: freshness, completeness and correctness, and keeping data safe.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [SLIs for data](session-1.md) | 45 minutes | Explain why request-based SLIs don't fit data pipelines<br>Define freshness, completeness, correctness and coverage SLIs<br>Choose SLIs for a pipeline from what its users need<br>Set targets for batch and streaming pipelines |
| 2 | [Running pipelines reliably](session-2.md) | 45 minutes | Alert on data SLOs without noise<br>Handle late, missing and bad data<br>Plan backfills and reprocessing safely<br>Protect data integrity with tested restores |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: SLIs for data

**By the end, people can:**

- Explain why request-based SLIs don't fit data pipelines
- Define freshness, completeness, correctness and coverage SLIs
- Choose SLIs for a pipeline from what its users need
- Set targets for batch and streaming pipelines

**Hook (5 minutes):** The report was wrong for a week

**Part 1 (10 minutes): Who uses your data**

- Your users are downstream: Analysts, models, reports and other pipelines; What they notice: late, missing or wrong data; TODO (maintainers): Acme's main data consumers
- Why errors and latency don't fit: Pipelines don't answer requests; Failures are often silent: the job succeeds, the data is wrong; Measure the output, not the job

**Part 2 (10 minutes): Four data SLIs**

- Freshness and completeness: Freshness: share of data updated within an agreed time; Completeness: share of expected records or partitions present; Illustrative examples, to replace with Acme pipelines
- Correctness and coverage: Correctness: share of data passing validation checks; Coverage: share of sources processed; Sampling and checks: what's cheap enough to run every time

**Part 3 (10 minutes): Targets for pipelines**

- Batch and streaming: Batch: a deadline per run; Streaming: lag, as a percentile; Choosing a window that matches how users consume the data
- Starting small: One pipeline, one or two SLIs; Prototype, then manage it like any other SLO; TODO (maintainers): Acme's data platform: warehouse, orchestrator, and where metrics live

**Try it this week:** Pick one dataset your team produces. Who uses it, and how late can it be before they notice?

**Reference:** [SRE book, ch. 25: Data Processing Pipelines](https://sre.google/sre-book/data-processing-pipelines/); [SRE workbook, ch. 13: Data Processing Pipelines](https://sre.google/workbook/data-processing/)

### Session 2: Running pipelines reliably

**By the end, people can:**

- Alert on data SLOs without noise
- Handle late, missing and bad data
- Plan backfills and reprocessing safely
- Protect data integrity with tested restores

**Hook (5 minutes):** The 2 a.m. backfill

**Part 1 (10 minutes): Alerting on data**

- What to page on: Freshness or completeness burning fast, not every failed attempt; Tickets for slow burns; Jobs that retry and succeed don't need a person
- Cutting the noise: Upstream failures show up at every stage: alert once; Group alerts by the dataset users see; Review alerts regularly, as for services

**Part 2 (10 minutes): When data goes wrong**

- Late, missing and bad data: Detect problems when data arrives; Quarantine bad data instead of publishing it; Tell consumers, and when it will be fixed
- Backfills and reprocessing: Idempotent jobs: safe to run twice; Capacity for reruns, and limits on them; Avoid storms of retries after an outage

**Part 3 (10 minutes): Data integrity**

- What you read is what you wrote: Backups aren't enough: test restores; Defence in depth: soft deletion, backups, replication; Know how long a restore takes
- Practising recovery: Restore drills on a schedule; Measure recovery time against what users need; TODO (maintainers): Acme's backup and restore policy for data

**Try it this week:** When did you last restore your pipeline's data from a backup? Schedule a restore test.

**Reference:** [SRE book, ch. 26: Data Integrity: What You Read Is What You Wrote](https://sre.google/sre-book/data-integrity/); [SRE book, ch. 25: Data Processing Pipelines](https://sre.google/sre-book/data-processing-pipelines/); [SRE workbook, ch. 13: Data Processing Pipelines](https://sre.google/workbook/data-processing/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
