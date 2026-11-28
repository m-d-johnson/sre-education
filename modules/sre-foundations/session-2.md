---
theme: sre-education
title: "What SRE is: Embracing risk"
module: "What SRE is"
session: "Session 2 of 2 \u00b7 Embracing risk"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Embracing risk

What site reliability engineering is, where it came from, and why "100% reliable" is the wrong goal.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can explain why 100% reliability is the wrong target; measure availability by time and by requests; decide how much risk a service can tolerate; explain how an error budget aligns developers and SREs.
-->

---

# What you'll be able to do

<v-clicks>

- Explain why 100% reliability is the wrong target
- Measure availability by time and by requests
- Decide how much risk a service can tolerate
- Explain how an error budget aligns developers and SREs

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
| How reliable should a service be? | 5 |
| Part 1 · The cost of reliability | 10 |
| Part 2 · Risk tolerance | 10 |
| Part 3 · Error budgets | 10 |
| Recap, and try it this week | 3 |
| Questions | 7 |

</div>

<!--
PLACEHOLDER: speaker notes to be written.

The 45-minute session template: a 5-minute hook, three 10-minute parts, a 3-minute recap and 7 minutes of questions.
-->

---

# How reliable should a service be?

<Placeholder label="Placeholder: the hook">

- Ask: should our quote service be 99%, 99.9% or 99.99% available?
- Reveal what each extra nine allows per month (availability table)

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 \u00b7 The cost of reliability"
---

# Part 1

## The cost of reliability

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Each nine costs more

<Placeholder>

- Redundant capacity, slower change, more process
- Opportunity cost: features not built
- Users can't tell the difference beyond a point: their own network is less reliable

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Measuring risk

<Placeholder>

- Time-based availability: uptime ÷ (uptime + downtime)
- Request-based availability: successful requests ÷ total requests
- Why request-based suits services spread over many machines

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 \u00b7 Risk tolerance"
---

# Part 2

## Risk tolerance

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Consumer-facing services

<Placeholder>

- What level of availability do users need?
- Does the type of failure matter: total outage versus slowness?
- What does it cost: revenue, trust, support calls?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Infrastructure services

<Placeholder>

- Different clients need different things: low latency versus high throughput
- Offer different classes of service rather than one target
- TODO (maintainers): an Acme example of an internal service with several clients

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 \u00b7 Error budgets"
---

# Part 3

## Error budgets

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Forming an error budget

<Placeholder>

- Agree a target, measure it, compare: the budget is what's left
- Releases continue while there's budget left
- When the budget is spent, the focus moves to reliability

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Why it works

<Placeholder>

- A shared, objective rule instead of an argument
- Development teams self-regulate their risk
- Next: the Service level objectives module turns this into practice

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Pick one of your services. Which failure would users notice first: errors, slowness, or stale data?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Explain why 100% reliability is the wrong target
- Measure availability by time and by requests
- Decide how much risk a service can tolerate
- Explain how an error budget aligns developers and SREs

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="3" slug="embracing-risk" title="Embracing Risk" />

<SreRef book="sre-book" ch="A" slug="availability-table" title="Availability Table" />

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

Session 2 of 2 · Embracing risk

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
