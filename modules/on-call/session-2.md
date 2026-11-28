---
theme: sre-education
title: "Being on-call: Interrupts, playbooks and handovers"
module: "Being on-call"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Interrupts, playbooks and handovers

On-call that is sustainable, safe and fair, and how to handle the interrupts that come with it.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can classify the interrupts on-call engineers face; protect focus time while staying responsive; write a playbook entry that helps at 3 a.m.; hand over a shift without losing context.
-->

---

# What you'll be able to do

<v-clicks>

- Classify the interrupts on-call engineers face
- Protect focus time while staying responsive
- Write a playbook entry that helps at 3 a.m.
- Hand over a shift without losing context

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
| Death by a thousand pings | 5 |
| Part 1 · Kinds of interrupt | 10 |
| Part 2 · Managing them | 10 |
| Part 3 · Playbooks and handovers | 10 |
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

# Death by a thousand pings

<Placeholder label="Placeholder: the hook">

- Ask: how many times were you interrupted yesterday?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · Kinds of interrupt"
---

# Part 1

## Kinds of interrupt

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Pages, tickets and ongoing work

<Placeholder>

- Pages: urgent, need a response in minutes
- Tickets: requests with a deadline in days
- Ongoing operational responsibilities: rollouts, flag flips

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# The cost of interrupts

<Placeholder>

- Context switching destroys focus
- Flow state for project work versus responsiveness
- Measure interrupts like any other load

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · Managing them"
---

# Part 2

## Managing them

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# One person takes the interrupts

<Placeholder>

- A rotating "interrupt handler" protects the rest of the team
- Clear the queue, don't start big projects
- Hand over what's unfinished

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Reducing them

<Placeholder>

- Fix the root cause of repeated tickets
- Self-service for common requests
- TODO (maintainers): Acme's ticketing and request channels

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Playbooks and handovers"
---

# Part 3

## Playbooks and handovers

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Playbooks that help

<Placeholder>

- Written for someone tired and unfamiliar
- Steps, not essays: what to check, what to do, who to call
- Linked from the alert itself

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Good handovers

<Placeholder>

- What happened, what's ongoing, what to watch
- A written handover note
- Training new people: shadowing and reverse shadowing

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Pick your noisiest alert. Does it link to a playbook? Would a new team member know what to do?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Classify the interrupts on-call engineers face
- Protect focus time while staying responsive
- Write a playbook entry that helps at 3 a.m.
- Hand over a shift without losing context

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="29" slug="dealing-with-interrupts" title="Dealing with Interrupts" />

<SreRef book="sre-book" ch="28" slug="accelerating-sre-on-call" title="Accelerating SREs to On-Call and Beyond" />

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

Session 2 of 2 · Interrupts, playbooks and handovers

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
