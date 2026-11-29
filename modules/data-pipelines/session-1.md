---
theme: sre-education
title: "Reliability for data pipelines: SLIs for data"
module: "Reliability for data pipelines"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# SLIs for data

What reliability means for a pipeline: freshness, completeness, correctness and coverage.

<!--
Session goal: by the end, data engineers can explain why request-based SLIs don't fit pipelines, define the four data SLIs, choose SLIs from what their data's users need, and set targets for batch and streaming pipelines.

This session is for data engineers, and anyone who runs a pipeline. It stands alone: the SLIs and SLOs module helps but isn't needed.
-->

---

# What you'll be able to do

<v-clicks>

- Explain why request-based SLIs don't fit data pipelines
- Define freshness, completeness, correctness and coverage SLIs
- Choose SLIs for a pipeline from what its users need
- Set targets for batch and streaming pipelines

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Every job is green | 5 |
| Part 1 · Who uses your data | 10 |
| Part 2 · Four data SLIs | 10 |
| Part 3 · Targets for pipelines | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": data teams choose their own SLIs and targets. Department SREs can review them with you, if you ask.
-->

---

# Every job is green

<Activity minutes="3" kind="predict" title="Guess first">An upstream feed silently stops sending one region's data. Every job still succeeds. How long until someone notices the daily report is wrong?</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-center">
<Card tone="muted"><div class="text-xl font-bold">An hour</div></Card>
<Card tone="muted"><div class="text-xl font-bold">A day</div></Card>
<Card tone="muted"><div class="text-xl font-bold">A week</div></Card>
<Card tone="muted"><div class="text-xl font-bold">When finance asks</div></Card>
</div>

<div v-click class="mt-5 text-center text-lg">Usually when someone downstream asks. <b>A successful job isn't the same as good data.</b></div>

<!--
Take a show of hands. The scenario is made up, and most data engineers have lived a version of it. Ask: "how would you know your pipeline's output is wrong?"

The point: the job's status says the code ran. It doesn't say the data is fresh, complete or right. That's what this session measures.
-->

---
layout: section
part: "Part 1 · Who uses your data"
---

# Part 1

## Who uses your data

<!--
About 10 minutes: your users are downstream, and they notice different things from a service's users.
-->

---

# Your users are downstream

<div class="grid grid-cols-4 gap-3 mt-2 text-sm">
<Card v-click title="Analysts" icon="i-carbon-chart-line">Dashboards and reports.</Card>
<Card v-click title="Models" icon="i-carbon-machine-learning-model">Pricing, fraud, forecasts.</Card>
<Card v-click title="Products" icon="i-carbon-application">Features built on your data.</Card>
<Card v-click title="Other pipelines" icon="i-carbon-flow">Your output is their input.</Card>
</div>

<div v-click class="mt-5 text-center">What they notice: data that's <b>late</b>, <b>missing</b> or <b>wrong</b>.</div>

<Placeholder v-click label="To add: Acme's main data consumers">

- TODO (maintainers): Acme's main data consumers

</Placeholder>

<!--
A service's users are the people sending requests. A pipeline's users are the people and systems reading its output, often hours later. They don't see your job; they see the table.

Ask the room for one real consumer of their data. If they don't know who reads it, that's the first thing to find out.

TODO (maintainers): Acme's main data consumers.
-->

---

# Why errors and latency don't fit

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Pipelines don't answer requests:** there's no request to succeed or fail
- **Failures are often silent:** the job succeeds, the data is wrong
- **Retries hide problems:** a job that failed twice then worked looks fine

</v-clicks>

</div>
<div v-click>

<Callout kind="key">Measure the output, not the job.</Callout>

<Activity minutes="2" kind="pairs" class="mt-4">What does your team monitor today: the jobs, or the data they produce?</Activity>

</div>
</div>

<!--
Workbook chapter 13 makes this point: pipeline SLOs should describe the data that users receive, not the health of the machinery.

Most teams monitor job status: succeeded, failed, retried. That's useful for debugging, but it's not what users experience. In the activity, most pairs find they monitor jobs, not data.
-->

---
layout: section
part: "Part 2 · Four data SLIs"
---

# Part 2

## Four data SLIs

<!--
About 10 minutes: the four SLIs that describe what data users notice.
-->

---

# Freshness and completeness

<div class="grid grid-cols-2 gap-6 mt-2">
<Card v-click title="Freshness" icon="i-carbon-time">

How recently the data was updated.

<div class="text-sm text-muted mt-2">Share of hours when the table is less than 2 hours old.</div>

</Card>
<Card v-click title="Completeness" icon="i-carbon-data-base">

Whether everything expected arrived.

<div class="text-sm text-muted mt-2">Share of daily partitions with every expected source present.</div>

</Card>
</div>

<div v-click class="mt-4 text-center text-sm text-subtle">Examples are illustrative, to replace with Acme pipelines.</div>

<!--
Freshness answers "is it late?" and completeness answers "is anything missing?". They're the two users notice most, and the cheapest to measure: a timestamp, and a count against what you expected.

Both examples are illustrative. The opening scenario, a region's data silently missing, is a completeness problem.

TODO (maintainers): replace with examples from Acme's own pipelines.
-->

---

# Correctness and coverage

<div class="grid grid-cols-2 gap-6 mt-2">
<Card v-click title="Correctness" icon="i-carbon-checkmark-outline">

Whether the data is right.

<div class="text-sm text-muted mt-2">Share of rows passing validation: no nulls in keys, values in range.</div>

</Card>
<Card v-click title="Coverage" icon="i-carbon-flow">

Whether every source was processed.

<div class="text-sm text-muted mt-2">Share of input files processed, not skipped.</div>

</Card>
</div>

<Activity v-click minutes="3" kind="pairs">Sort: "the quotes table is 6 hours old", "a third of rows have no postcode", "one partner's file was skipped".</Activity>

<!--
Correctness is the hardest to measure fully. Check what's cheap enough to run every time (schema, nulls, ranges), and sample the rest.

Coverage and completeness overlap: coverage is about inputs processed, completeness about output present. Use whichever is easier to measure for the pipeline.

Answers to the sort: freshness, correctness, coverage. The examples are illustrative.
-->

---
layout: section
part: "Part 3 · Targets for pipelines"
---

# Part 3

## Targets for pipelines

<!--
About 10 minutes: batch and streaming targets, and how to start small.
-->

---

# Batch and streaming

<div class="grid grid-cols-2 gap-6 mt-2">
<Card v-click title="Batch" icon="i-carbon-calendar">

A deadline per run.

<div class="text-sm text-muted mt-2">"99% of daily runs land by 07:00."</div>

</Card>
<Card v-click title="Streaming" icon="i-carbon-data-share">

Lag, as a percentile.

<div class="text-sm text-muted mt-2">"99% of events available within 5 minutes."</div>

</Card>
</div>

<Callout v-click kind="tip" class="mt-4">Match the target to how users read the data. A report read at 09:00 doesn't need data at 03:00.</Callout>

<!--
Batch pipelines get a deadline: the time users need the data by. Streaming pipelines get a lag target, as a percentile, like latency for a service. Both examples are illustrative.

The tip matters: a target tighter than anyone needs wastes effort, and makes every alert noisier.
-->

---

# Starting small

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **One pipeline,** the one users complain about
- **One or two SLIs:** usually freshness and completeness
- **Prototype, then manage it** like any other SLO

</v-clicks>

<Placeholder v-click label="To add: Acme's data platform">

- TODO (maintainers): warehouse, orchestrator, and where pipeline metrics live

</Placeholder>

</div>
<div v-click>

<Activity minutes="2" kind="solo">Pick one dataset your team produces. Write its freshness target, as a sentence.</Activity>

</div>
</div>

<!--
Start where users already feel pain. Freshness and completeness are cheap to measure; correctness can come later.

"Manage it like any other SLO" means the Acme default: prototype in Datadog if you like, then manage the SLO and its alerts with Pulumi, for review, history and easy recreation. The Acme AI skill or the Backstage SLO generator can draft it; check whether they cover data pipelines.

TODO (maintainers): Acme's data platform (warehouse, orchestrator, where pipeline metrics live), and whether the AI skill and SLO generator support data SLOs.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Data reliability is measurable: ask how late or wrong data can be before it hurts |
| **Engineering managers** | Agree freshness targets with the teams that use your data |
| **Software engineers** | If your service feeds a pipeline, its SLO matters to data teams too |
| **Data engineers** | Measure the output, not the job: start with freshness and completeness |
| **SREs and platform engineers** | Help data teams set up data SLOs with the same tools as services |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Pick one dataset your team produces. Find out who uses it, and ask them how late it can be before they notice.</Callout>

<QrCode deck="data-pipelines/session-1" />

<!--
One conversation with one consumer. Their answer is the first SLO target. It's also often the first time the consumer and producer have talked about it.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Why isn't job success a good SLI?" icon="i-carbon-help"><div v-click class="text-muted">A job can succeed and still produce late, missing or wrong data. Measure the output.</div></Card>
<Card title="2. Name the four data SLIs." icon="i-carbon-help"><div v-click class="text-muted">Freshness, completeness, correctness and coverage.</div></Card>
<Card title="3. How do batch and streaming targets differ?" icon="i-carbon-help"><div v-click class="text-muted">Batch: a deadline per run. Streaming: lag, as a percentile.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book" ch="25" slug="data-processing-pipelines" title="Data Processing Pipelines" />

<SreRef book="workbook" ch="13" slug="data-processing" title="Data Processing Pipelines" />

<!--
An appendix: share it in the follow-up email. Workbook chapter 13 has worked examples of pipeline SLOs.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · SLIs for data

<!--
Likely questions:

- "Our data is used by dozens of teams." Start with the one that complains most, or the one that matters most to the business.
- "Correctness is too expensive to check fully." Check what's cheap every run, and sample the rest.
- "Do we need a separate SLO per table?" No. Start with the datasets users actually read.
-->
