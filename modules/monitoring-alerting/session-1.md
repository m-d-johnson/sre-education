---
theme: sre-education
title: "Monitoring and alerting: What to monitor"
module: "Monitoring and alerting"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# What to monitor

What to measure, and how to page people only when users are hurting.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can explain what monitoring is for; use the four golden signals to monitor a service; tell symptoms from causes, and black-box from white-box monitoring; design a dashboard that answers a question.
-->

---

# What you'll be able to do

<v-clicks>

- Explain what monitoring is for
- Use the four golden signals to monitor a service
- Tell symptoms from causes, and black-box from white-box monitoring
- Design a dashboard that answers a question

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
| Is it broken, or is it just red? | 5 |
| Part 1 · Why we monitor | 10 |
| Part 2 · The four golden signals | 10 |
| Part 3 · Symptoms and causes | 10 |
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

# Is it broken, or is it just red?

<Placeholder label="Placeholder: the hook">

- Show a busy dashboard with many red panels
- Ask: are users affected? How can you tell?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · Why we monitor"
---

# Part 1

## Why we monitor

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Four reasons

<Placeholder>

- Alerting: tell a human something needs fixing now
- Debugging: find out why
- Trends and capacity: plan ahead
- Comparison: before and after a change

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Good monitoring is simple

<Placeholder>

- Every metric should earn its place
- Rules that are easy to understand and predict
- TODO (maintainers): Acme's monitoring stack: Datadog, and what is standard

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · The four golden signals"
---

# Part 2

## The four golden signals

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Latency and traffic

<Placeholder>

- Latency: how long requests take; separate successes from errors
- Traffic: how much demand the system is serving
- Use distributions and percentiles, not averages

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Errors and saturation

<Placeholder>

- Errors: explicit, implicit and policy failures
- Saturation: how full the service is
- Which signal fails first for your service?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Symptoms and causes"
---

# Part 3

## Symptoms and causes

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Symptoms versus causes

<Placeholder>

- Symptom: what users feel. Cause: why it happens
- Alert on symptoms; use causes to debug
- Link back to SLIs: they are symptom measurements

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Black-box and white-box

<Placeholder>

- Black-box: tests from outside, like a user
- White-box: the system's own metrics and logs
- You need both. Note: synthetic tests can't yet run inside Acme's Kubernetes clusters

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Check your service's dashboard. Can you read all four golden signals from it in under a minute?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Explain what monitoring is for
- Use the four golden signals to monitor a service
- Tell symptoms from causes, and black-box from white-box monitoring
- Design a dashboard that answers a question

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="6" slug="monitoring-distributed-systems" title="Monitoring Distributed Systems" />

<SreRef book="workbook" ch="4" slug="monitoring" title="Monitoring" />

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

Session 1 of 2 · What to monitor

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
