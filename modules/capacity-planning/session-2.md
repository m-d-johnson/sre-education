---
theme: sre-education
title: "Capacity planning: Designing for scale"
module: "Capacity planning"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Designing for scale

Forecasting demand, provisioning for it, and designing systems with real numbers.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can explain non-abstract large system design (NALSD); estimate resources with back-of-the-envelope numbers; iterate a design from basic to scalable; use estimates to compare designs.
-->

---

# What you'll be able to do

<v-clicks>

- Explain non-abstract large system design (NALSD)
- Estimate resources with back-of-the-envelope numbers
- Iterate a design from basic to scalable
- Use estimates to compare designs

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
| Napkin maths | 5 |
| Part 1 · The method | 10 |
| Part 2 · A worked example | 10 |
| Part 3 · Exercise | 10 |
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

# Napkin maths

<Placeholder label="Placeholder: the hook">

- Ask: how many servers would you need for a million quotes a day? Get three guesses

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · The method"
---

# Part 1

## The method

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Non-abstract design

<Placeholder>

- Design with real numbers, not boxes and arrows
- Is it possible? Can it be done better?
- Is it feasible within budget? Is it resilient?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Useful numbers

<Placeholder>

- Latency of common operations
- Throughput of disks, networks and databases
- Keep the numbers rough but explicit

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · A worked example"
---

# Part 2

## A worked example

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Start simple

<Placeholder>

- One machine: what are its limits?
- Where does it break first?
- TODO (maintainers): pick an Acme-like example

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Scale it

<Placeholder>

- Shard, replicate, cache
- Recalculate after each change
- Check against SLOs and cost

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Exercise"
---

# Part 3

## Exercise

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Your turn

<Placeholder>

- Small groups design one system with real numbers
- 15 minutes, then compare
- Facilitator notes: TODO

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Debrief

<Placeholder>

- Which assumptions mattered most?
- Where did the designs differ?
- How would you test the estimates?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Write down the three numbers that limit your service's capacity, and how you know them.</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Explain non-abstract large system design (NALSD)
- Estimate resources with back-of-the-envelope numbers
- Iterate a design from basic to scalable
- Use estimates to compare designs

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="workbook" ch="12" slug="non-abstract-design" title="Introducing Non-Abstract Large System Design" />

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

Session 2 of 2 · Designing for scale

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
