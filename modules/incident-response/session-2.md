---
theme: sre-education
title: "Managing incidents: Troubleshooting under pressure"
module: "Managing incidents"
session: "Session 2 of 3"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Troubleshooting under pressure

Running an incident, troubleshooting under pressure, and practising before it is real.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can use a systematic method to troubleshoot; put mitigation before root cause; avoid the common traps when debugging; use telemetry to test hypotheses quickly.
-->

---

# What you'll be able to do

<v-clicks>

- Use a systematic method to troubleshoot
- Put mitigation before root cause
- Avoid the common traps when debugging
- Use telemetry to test hypotheses quickly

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
| The bug that wasn't | 5 |
| Part 1 · A method | 10 |
| Part 2 · Stop the bleeding first | 10 |
| Part 3 · Traps | 10 |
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

# The bug that wasn't

<Placeholder label="Placeholder: the hook">

- A story where the obvious cause was wrong. TODO (maintainers): a real Acme example, if one can be shared

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · A method"
---

# Part 1

## A method

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# From report to cure

<Placeholder>

- Problem report, triage, examine, diagnose, test and treat, cure
- Form a hypothesis, then test it
- Write down what you tried

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Asking the right questions

<Placeholder>

- What changed? Recent deploys and config are the usual suspects
- Where does it break: which component, which dependency?
- What does "working" look like?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · Stop the bleeding first"
---

# Part 2

## Stop the bleeding first

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Mitigate, then fix

<Placeholder>

- Roll back, fail over, shed load, turn off the feature
- Restore service before finding the root cause
- Preserve evidence for later

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Emergency response

<Placeholder>

- Test-induced, change-induced and process-induced emergencies
- Keep calm; ask for help early
- Keep a history of outages to learn from

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Traps"
---

# Part 3

## Traps

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Common pitfalls

<Placeholder>

- Looking at symptoms that aren't relevant
- Correlation is not causation
- Fixating on the first hypothesis

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Using telemetry

<Placeholder>

- Traces, logs and metrics to narrow it down
- Divide and bisect
- TODO (maintainers): Acme's debugging tools: Datadog APM, logs

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Pick a past incident and write down the hypotheses the team tested, in order. What would you do differently?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Use a systematic method to troubleshoot
- Put mitigation before root cause
- Avoid the common traps when debugging
- Use telemetry to test hypotheses quickly

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="12" slug="effective-troubleshooting" title="Effective Troubleshooting" />

<SreRef book="sre-book" ch="13" slug="emergency-response" title="Emergency Response" />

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

Session 2 of 3 · Troubleshooting under pressure

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
