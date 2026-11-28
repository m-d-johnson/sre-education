---
theme: sre-education
title: "Production readiness: What production-ready means"
module: "Production readiness"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# What production-ready means

What "ready for production" means, and how to review a service against it.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can explain the purpose of a production readiness review (PRR); name the areas a review covers; use best practices for production services; know how SREs engage with teams at Acme.
-->

---

# What you'll be able to do

<v-clicks>

- Explain the purpose of a production readiness review (PRR)
- Name the areas a review covers
- Use best practices for production services
- Know how SREs engage with teams at Acme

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
| Would you be on-call for it? | 5 |
| Part 1 · Why review readiness | 10 |
| Part 2 · What a review covers | 10 |
| Part 3 · Best practices | 10 |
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

# Would you be on-call for it?

<Placeholder label="Placeholder: the hook">

- Ask: would you happily carry the pager for the last service your team launched? Why or why not?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · Why review readiness"
---

# Part 1

## Why review readiness

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# The purpose

<Placeholder>

- Find risks before users do
- Agree what "supported" means
- Spread good practice between teams

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# How SREs engage

<Placeholder>

- From advice, through reviews, to shared ownership
- Engage early: design, not the week before launch
- TODO (maintainers): Acme's SRE engagement model

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · What a review covers"
---

# Part 2

## What a review covers

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Design and dependencies

<Placeholder>

- Architecture and failure modes
- Dependencies and their SLOs
- Capacity and scaling

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Operations

<Placeholder>

- SLOs, monitoring and alerting
- On-call, playbooks and incident response
- Release, rollback and configuration

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Best practices"
---

# Part 3

## Best practices

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# A checklist

<Placeholder>

- Walk through the SRE book's best practices for production services
- Fail sanely; progressive rollouts; define SLOs
- Minimise dependencies; plan capacity

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Acme's checklist

<Placeholder>

- TODO (maintainers): Acme's production readiness checklist, if there is one
- Links to the other modules in this curriculum
- Who signs it off

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Score one of your services against the checklist areas. Which area is weakest?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Explain the purpose of a production readiness review (PRR)
- Name the areas a review covers
- Use best practices for production services
- Know how SREs engage with teams at Acme

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="32" slug="evolving-sre-engagement-model" title="The Evolving SRE Engagement Model" />

<SreRef book="sre-book" ch="B" slug="service-best-practices" title="A Collection of Best Practices for Production Services" />

<SreRef book="workbook" ch="18" slug="engagement-model" title="SRE Engagement Model" />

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

Session 1 of 2 · What production-ready means

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
