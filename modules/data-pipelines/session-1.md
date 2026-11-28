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

SLIs, SLOs and operations for data engineers: freshness, completeness and correctness, and keeping data safe.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can explain why request-based SLIs don't fit data pipelines; define freshness, completeness, correctness and coverage SLIs; choose SLIs for a pipeline from what its users need; set targets for batch and streaming pipelines.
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
PLACEHOLDER: speaker notes to be written.

Read the objectives out. Come back to them in the recap.
-->

---

# The next 45 minutes

<div class="text-sm">

| | Minutes |
|---|---|
| The report was wrong for a week | 5 |
| Part 1 · Who uses your data | 10 |
| Part 2 · Four data SLIs | 10 |
| Part 3 · Targets for pipelines | 10 |
| Recap, and try it this week | 3 |
| Questions | 7 |

</div>

<OurCommitments compact />

<!--
PLACEHOLDER: speaker notes to be written.

The 45-minute session template: a 5-minute hook, three 10-minute parts, a 3-minute recap and 7 minutes of questions.

Then point at "How we'll work with you": we want to keep teams shipping fast and remove friction, every default comes with its reasoning, and if one doesn't work for a team we want to hear it.
-->

---

# The report was wrong for a week

<Placeholder label="Placeholder: the hook">

- A dashboard quietly showed stale data, and nobody was paged
- Ask: how would you know your pipeline's output is wrong?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · Who uses your data"
---

# Part 1

## Who uses your data

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Your users are downstream

<Placeholder>

- Analysts, models, reports and other pipelines
- What they notice: late, missing or wrong data
- TODO (maintainers): Acme's main data consumers

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Why errors and latency don't fit

<Placeholder>

- Pipelines don't answer requests
- Failures are often silent: the job succeeds, the data is wrong
- Measure the output, not the job

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · Four data SLIs"
---

# Part 2

## Four data SLIs

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Freshness and completeness

<Placeholder>

- Freshness: share of data updated within an agreed time
- Completeness: share of expected records or partitions present
- Illustrative examples, to replace with Acme pipelines

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Correctness and coverage

<Placeholder>

- Correctness: share of data passing validation checks
- Coverage: share of sources processed
- Sampling and checks: what's cheap enough to run every time

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Targets for pipelines"
---

# Part 3

## Targets for pipelines

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Batch and streaming

<Placeholder>

- Batch: a deadline per run
- Streaming: lag, as a percentile
- Choosing a window that matches how users consume the data

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Starting small

<Placeholder>

- One pipeline, one or two SLIs
- Prototype, then manage it like any other SLO
- TODO (maintainers): Acme's data platform: warehouse, orchestrator, and where metrics live

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Pick one dataset your team produces. Who uses it, and how late can it be before they notice?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Explain why request-based SLIs don't fit data pipelines
- Define freshness, completeness, correctness and coverage SLIs
- Choose SLIs for a pipeline from what its users need
- Set targets for batch and streaming pipelines

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="25" slug="data-processing-pipelines" title="Data Processing Pipelines" />

<SreRef book="workbook" ch="13" slug="data-processing" title="Data Processing Pipelines" />

<Placeholder label="Placeholder: Acme links">

- TODO (maintainers): Acme's policies, runbooks and tools for this topic

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · SLIs for data

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
