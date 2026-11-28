---
theme: sre-education
title: "Capacity planning: Planning for demand"
module: "Capacity planning"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Planning for demand

Forecasting demand, provisioning for it, and designing systems with real numbers.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can forecast organic and inorganic demand; provision with headroom for failures and peaks; use load tests to check capacity; plan capacity for launches and campaigns.
-->

---

# What you'll be able to do

<v-clicks>

- Forecast organic and inorganic demand
- Provision with headroom for failures and peaks
- Use load tests to check capacity
- Plan capacity for launches and campaigns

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
| Black Friday, insurance edition | 5 |
| Part 1 · Forecasting | 10 |
| Part 2 · Provisioning | 10 |
| Part 3 · Testing capacity | 10 |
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

# Black Friday, insurance edition

<Placeholder label="Placeholder: the hook">

- Ask: when are our peaks, and how do we know we'll cope? TODO (maintainers): Acme's seasonal and campaign peaks

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · Forecasting"
---

# Part 1

## Forecasting

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Two kinds of demand

<Placeholder>

- Organic: natural growth
- Inorganic: launches, campaigns, partners, comparison sites
- Forecast both, with a long enough horizon

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Where the numbers come from

<Placeholder>

- Traffic history and business plans
- Ask product and marketing about events
- Review forecasts against reality

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · Provisioning"
---

# Part 2

## Provisioning

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Headroom

<Placeholder>

- Plan for peak load, plus failures: N+2 as a rule of thumb
- Autoscaling helps, within limits
- Dependencies need capacity too

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Cost

<Placeholder>

- Spare capacity costs money
- Balance cost against risk, using the SLO
- TODO (maintainers): Acme's cloud cost and capacity owners

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Testing capacity"
---

# Part 3

## Testing capacity

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Load testing

<Placeholder>

- Test to the breaking point, not only to the forecast
- Test in a production-like environment
- Repeat after big changes

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Launches

<Placeholder>

- Capacity is part of the launch checklist
- Gradual rollouts protect capacity
- Link to the Releasing safely module

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Find your service's busiest hour last month. How close to its limit was it?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Forecast organic and inorganic demand
- Provision with headroom for failures and peaks
- Use load tests to check capacity
- Plan capacity for launches and campaigns

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="1" slug="introduction" title="Introduction" />

<SreRef book="workbook" ch="11" slug="managing-load" title="Managing Load" />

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

Session 1 of 2 · Planning for demand

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
