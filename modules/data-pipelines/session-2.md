---
theme: sre-education
title: "Reliability for data pipelines: Running pipelines reliably"
module: "Reliability for data pipelines"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Running pipelines reliably

SLIs, SLOs and operations for data engineers: freshness, completeness and correctness, and keeping data safe.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can alert on data SLOs without noise; handle late, missing and bad data; plan backfills and reprocessing safely; protect data integrity with tested restores.
-->

---

# What you'll be able to do

<v-clicks>

- Alert on data SLOs without noise
- Handle late, missing and bad data
- Plan backfills and reprocessing safely
- Protect data integrity with tested restores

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
| The 2 a.m. backfill | 5 |
| Part 1 · Alerting on data | 10 |
| Part 2 · When data goes wrong | 10 |
| Part 3 · Data integrity | 10 |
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

# The 2 a.m. backfill

<Placeholder label="Placeholder: the hook">

- A rerun overloads the warehouse and breaks three other pipelines
- Ask: who has had a backfill go wrong?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · Alerting on data"
---

# Part 1

## Alerting on data

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# What to page on

<Placeholder>

- Freshness or completeness burning fast, not every failed attempt
- Tickets for slow burns
- Jobs that retry and succeed don't need a person

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Cutting the noise

<Placeholder>

- Upstream failures show up at every stage: alert once
- Group alerts by the dataset users see
- Review alerts regularly, as for services

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · When data goes wrong"
---

# Part 2

## When data goes wrong

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Late, missing and bad data

<Placeholder>

- Detect problems when data arrives
- Quarantine bad data instead of publishing it
- Tell consumers, and when it will be fixed

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Backfills and reprocessing

<Placeholder>

- Idempotent jobs: safe to run twice
- Capacity for reruns, and limits on them
- Avoid storms of retries after an outage

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Data integrity"
---

# Part 3

## Data integrity

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# What you read is what you wrote

<Placeholder>

- Backups aren't enough: test restores
- Defence in depth: soft deletion, backups, replication
- Know how long a restore takes

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Practising recovery

<Placeholder>

- Restore drills on a schedule
- Measure recovery time against what users need
- TODO (maintainers): Acme's backup and restore policy for data

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">When did you last restore your pipeline's data from a backup? Schedule a restore test.</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Alert on data SLOs without noise
- Handle late, missing and bad data
- Plan backfills and reprocessing safely
- Protect data integrity with tested restores

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="26" slug="data-integrity" title="Data Integrity: What You Read Is What You Wrote" />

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

Session 2 of 2 · Running pipelines reliably

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
