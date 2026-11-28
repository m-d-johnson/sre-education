---
theme: sre-education
title: "Managing incidents: Running an incident"
module: "Managing incidents"
session: "Session 1 of 3"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Running an incident

Running an incident, troubleshooting under pressure, and practising before it is real.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can decide when something is an incident, and declare it; name the incident roles and what each one does; keep an incident state document and communicate clearly; hand over command, and close an incident.
-->

---

# What you'll be able to do

<v-clicks>

- Decide when something is an incident, and declare it
- Name the incident roles and what each one does
- Keep an incident state document and communicate clearly
- Hand over command, and close an incident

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
| Everyone is debugging, nobody is in charge | 5 |
| Part 1 · Declaring an incident | 10 |
| Part 2 · Incident roles | 10 |
| Part 3 · Communicating | 10 |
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

# Everyone is debugging, nobody is in charge

<Placeholder label="Placeholder: the hook">

- Play out a short scenario where five people fix things at once, and nobody tells customer care

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · Declaring an incident"
---

# Part 1

## Declaring an incident

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# What makes it an incident

<Placeholder>

- Customer impact, a second team needed, or not fixed within an hour
- Declare early: it's cheap to stand down
- TODO (maintainers): Acme's incident severity levels and how to declare

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# The cost of unmanaged incidents

<Placeholder>

- Freelancing: people change things without telling anyone
- Poor communication with stakeholders
- Too much focus on the technical problem

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · Incident roles"
---

# Part 2

## Incident roles

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Incident commander

<Placeholder>

- Holds the big picture and assigns work
- Doesn't debug
- Default role: whoever declares the incident, until they hand over

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Operations, communication and planning

<Placeholder>

- Operations lead: the only person changing the system
- Communications lead: updates stakeholders on a schedule
- Planning: tracks follow-ups, handovers and long-running needs

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Communicating"
---

# Part 3

## Communicating

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# The incident state document

<Placeholder>

- A live document: summary, status, actions, who is doing what
- One place everyone reads instead of asking
- See the example in the SRE book's appendix

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Handover and closing

<Placeholder>

- Hand over command explicitly: "you are now incident commander"
- Close when the impact is over, then write the postmortem
- TODO (maintainers): Acme's incident channel and tooling

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Find your team's last incident. Who was incident commander? Was it written down?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Decide when something is an incident, and declare it
- Name the incident roles and what each one does
- Keep an incident state document and communicate clearly
- Hand over command, and close an incident

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="14" slug="managing-incidents" title="Managing Incidents" />

<SreRef book="sre-book" ch="C" slug="incident-document" title="Example Incident State Document" />

<SreRef book="workbook" ch="9" slug="incident-response" title="Incident Response" />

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

Session 1 of 3 · Running an incident

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
