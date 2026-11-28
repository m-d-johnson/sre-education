---
theme: sre-education
title: "What SRE is: SRE in a nutshell"
module: "What SRE is"
session: "Session 1 of 2 \u00b7 SRE in a nutshell"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# SRE in a nutshell

What site reliability engineering is, where it came from, and why "100% reliable" is the wrong goal.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can explain what SRE is, and the problem it was invented to solve; name the core tenets of SRE and how they fit together; explain how SRE relates to DevOps; know how SRE works at Acme, and who to ask for help.
-->

---

# What you'll be able to do

<v-clicks>

- Explain what SRE is, and the problem it was invented to solve
- Name the core tenets of SRE and how they fit together
- Explain how SRE relates to DevOps
- Know how SRE works at Acme, and who to ask for help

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
| Who keeps production running? | 5 |
| Part 1 · Where SRE came from | 10 |
| Part 2 · The core tenets | 10 |
| Part 3 · SRE and DevOps, and SRE at Acme | 10 |
| Recap, and try it this week | 3 |
| Questions | 7 |

</div>

<!--
PLACEHOLDER: speaker notes to be written.

The 45-minute session template: a 5-minute hook, three 10-minute parts, a 3-minute recap and 7 minutes of questions.
-->

---

# Who keeps production running?

<Placeholder label="Placeholder: the hook">

- Ask the room: who is responsible for production reliability here?
- Contrast "throw it over the wall to ops" with shared ownership

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 \u00b7 Where SRE came from"
---

# Part 1

## Where SRE came from

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Operations as a software problem

<Placeholder>

- Google started SRE by asking software engineers to run production
- Treat operational work as something to engineer away, not to staff up for
- Why ops work tends to grow linearly with the service, unless engineered down

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# The 50% rule

<Placeholder>

- SREs cap operational work at about half their time
- The rest goes on engineering that makes the service more reliable or cheaper to run
- What happens when the cap is breached: work goes back to the development team

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 \u00b7 The core tenets"
---

# Part 2

## The core tenets

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Reliability is a feature, with a budget

<Placeholder>

- SLOs define "reliable enough"
- Error budgets balance shipping speed against reliability
- Embracing risk: 100% is the wrong target (session 2)

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Measure, respond, learn

<Placeholder>

- Monitoring that pages on symptoms users feel
- Emergency response and incident management
- Blameless postmortems, change management and capacity planning

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 \u00b7 SRE and DevOps, and SRE at Acme"
---

# Part 3

## SRE and DevOps, and SRE at Acme

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# SRE implements DevOps

<Placeholder>

- DevOps is a set of principles; SRE is one concrete way to practise them
- Shared ownership, gradual change, measurement, automation
- You don't need an "SRE" job title to use SRE practices

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# How SRE works at Acme

<Placeholder>

- TODO (maintainers): the domain SRE model, and who each team's SRE is
- TODO (maintainers): Acme's SRE policies on the Acme wiki
- Where this curriculum fits: the modules that follow

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">List the operational work your team did last week. Which of it could a computer have done?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Explain what SRE is, and the problem it was invented to solve
- Name the core tenets of SRE and how they fit together
- Explain how SRE relates to DevOps
- Know how SRE works at Acme, and who to ask for help

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="1" slug="introduction" title="Introduction" />

<SreRef book="workbook" ch="1" slug="how-sre-relates" title="How SRE Relates to DevOps" />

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

Session 1 of 2 · SRE in a nutshell

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
