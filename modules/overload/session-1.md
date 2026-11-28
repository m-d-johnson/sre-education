---
theme: sre-education
title: "Handling overload: Graceful degradation"
module: "Handling overload"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Graceful degradation

Degrading gracefully under too much load, and stopping one failure from becoming many.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can recognise what overload looks like; shed load and degrade gracefully; retry safely, with backoff and budgets; use timeouts and deadlines properly.
-->

---

# What you'll be able to do

<v-clicks>

- Recognise what overload looks like
- Shed load and degrade gracefully
- Retry safely, with backoff and budgets
- Use timeouts and deadlines properly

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
| The quote rush | 5 |
| Part 1 · What overload looks like | 10 |
| Part 2 · Shedding and degrading | 10 |
| Part 3 · Retries done right | 10 |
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

# The quote rush

<Placeholder label="Placeholder: the hook">

- Ask: what happens to your service when traffic triples in five minutes? TODO (maintainers): an Acme traffic peak example

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · What overload looks like"
---

# Part 1

## What overload looks like

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Signs of overload

<Placeholder>

- Latency climbs, then errors follow
- Queues grow; memory and threads run out
- Measure capacity in useful work, not requests per second

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Planning for it

<Placeholder>

- Know your limits from load tests
- Per-customer limits and quotas
- Prefer rejecting some requests to failing all of them

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · Shedding and degrading"
---

# Part 2

## Shedding and degrading

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Load shedding

<Placeholder>

- Reject early, cheaply, with a clear error
- Prioritise important requests
- Client-side throttling

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Graceful degradation

<Placeholder>

- Serve a cheaper or partial answer
- Turn off non-essential features under load
- Test that the degraded mode works

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Retries done right"
---

# Part 3

## Retries done right

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Retries

<Placeholder>

- Exponential backoff with jitter
- Retry budgets limit the extra load
- Retry at one layer only

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Deadlines

<Placeholder>

- Set timeouts on every call
- Pass deadlines down the call chain
- Don't work on requests whose caller has given up

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Check one outbound call in your service: does it have a timeout, a retry limit and backoff?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Recognise what overload looks like
- Shed load and degrade gracefully
- Retry safely, with backoff and budgets
- Use timeouts and deadlines properly

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="21" slug="handling-overload" title="Handling Overload" />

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

Session 1 of 2 · Graceful degradation

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
