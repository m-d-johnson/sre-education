---
theme: sre-education
title: "Handling overload: Cascading failures"
module: "Handling overload"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Cascading failures

Degrading gracefully under too much load, and stopping one failure from becoming many.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can explain how one failure spreads to others; identify the common causes of cascading failure; design to prevent cascades; respond when a cascade starts.
-->

---

# What you'll be able to do

<v-clicks>

- Explain how one failure spreads to others
- Identify the common causes of cascading failure
- Design to prevent cascades
- Respond when a cascade starts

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
| Dominoes | 5 |
| Part 1 · How cascades start | 10 |
| Part 2 · Preventing cascades | 10 |
| Part 3 · Responding | 10 |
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

# Dominoes

<Placeholder label="Placeholder: the hook">

- Show a dependency graph. Ask: if this one service slows down, what breaks next?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · How cascades start"
---

# Part 1

## How cascades start

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Positive feedback

<Placeholder>

- Overload causes failures, failures shift load, more overload
- Resource exhaustion: CPU, memory, threads, file descriptors
- Slow is often worse than down

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Common triggers

<Placeholder>

- A bad deploy or config change
- A dependency slowing down
- Traffic spikes, and recovery storms after an outage

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · Preventing cascades"
---

# Part 2

## Preventing cascades

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Design defences

<Placeholder>

- Load shedding, limits and circuit breakers
- Timeouts and deadlines everywhere
- Bulkheads: isolate resources

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Testing

<Placeholder>

- Load test to the breaking point
- Know how the service fails
- Test the recovery, not only the failure

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Responding"
---

# Part 3

## Responding

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Immediate steps

<Placeholder>

- Add capacity, if it helps
- Stop health checks killing healthy servers
- Drop traffic, then let it back in gradually

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Recovering from overload

<Placeholder>

- Recognise overload in a team or a system
- Restore service, then reduce the load for good
- TODO (maintainers): an Acme incident that cascaded, if one can be shared

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Draw your service's dependencies. For each one, what happens to you if it becomes slow?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Explain how one failure spreads to others
- Identify the common causes of cascading failure
- Design to prevent cascades
- Respond when a cascade starts

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="22" slug="addressing-cascading-failures" title="Addressing Cascading Failures" />

<SreRef book="workbook" ch="17" slug="overload" title="Identifying and Recovering from Overload" />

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

Session 2 of 2 · Cascading failures

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
