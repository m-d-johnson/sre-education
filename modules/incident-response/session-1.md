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

When to declare an incident, who does what, and how to keep everyone informed.

<!--
Session goal: by the end, people can decide when something is an incident and declare it, name the incident roles and what each does, keep an incident state document and communicate clearly, and hand over command and close an incident.

Sessions 2 (troubleshooting) and 3 (practising) follow. This session is on every engineer's path; the other two are for the on-call add-on.
-->

---

# What you'll be able to do

<v-clicks>

- Decide when something is an incident, and declare it
- Name the incident roles, and what each one does
- Keep an incident state document, and communicate clearly
- Hand over command, and close an incident

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Everyone's debugging, nobody's in charge | 5 |
| Part 1 · Declaring an incident | 10 |
| Part 2 · Incident roles | 10 |
| Part 3 · Communicating | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": the incident process in this session is a default with reasons. Teams adapt it to their size.
-->

---

# Everyone's debugging, nobody's in charge

<Activity minutes="3" kind="predict" title="Predict: what went wrong, besides the bug?">14:05, checkout errors. Five engineers jump in. Two restart pods, one rolls back a deploy, one changes a config. Nobody tells customer care. It's fixed at 14:40.</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card v-click title="Freelancing" icon="i-carbon-shuffle" tone="danger">Four changes at once: which one fixed it, and which made it worse?</Card>
<Card v-click title="Nobody in charge" icon="i-carbon-user-multiple" tone="danger">No one holding the big picture or deciding.</Card>
<Card v-click title="Nobody told" icon="i-carbon-chat" tone="danger">Customer care found out from customers.</Card>
</div>

<!--
Read the scenario, then ask the room what went wrong apart from the original bug. Take answers before revealing the three cards. The scenario is made up, and common.

These are the three classic problems of an unmanaged incident, from chapter 14 of the SRE book.
-->

---
layout: section
part: "Part 1 · Declaring an incident"
---

# Part 1

## Declaring an incident

<!--
About 10 minutes: when something becomes an incident, and why to declare early.
-->

---

# When to declare

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Customers can see it" icon="i-carbon-user-multiple">The outage or slowdown is visible to users.</Card>
<Card v-click title="A second team is needed" icon="i-carbon-group">You need help from people outside your team.</Card>
<Card v-click title="Not solved in an hour" icon="i-carbon-time">Still unsolved after an hour of focused work.</Card>
</div>

<Callout v-click kind="key">Declare early. It's cheap to stand an incident down, and expensive to start managing one too late.</Callout>

<Placeholder v-click label="To add: how Acme declares incidents">

- TODO (maintainers): Acme's incident severity levels (names and criteria), and how to declare one

</Placeholder>

<!--
These three criteria come from chapter 14 of the SRE book: if any is true, declare. Teams can use their own, but they should be this simple.

The callout matters most. People hesitate to declare because it feels like an overreaction. It isn't: standing down costs minutes; managing an incident late costs much more.

TODO (maintainers): Acme's severity levels and how to declare.
-->

---

# The cost of unmanaged incidents

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Tunnel vision" icon="i-carbon-view">Everyone fixes the technical problem; nobody manages the incident.</Card>
<Card v-click title="Poor communication" icon="i-carbon-chat">Stakeholders guess, customers wait, people duplicate work.</Card>
<Card v-click title="Freelancing" icon="i-carbon-shuffle">Uncoordinated changes make it worse and hide what worked.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Think of a recent incident. Which of the three happened? What would have prevented it?</Activity>

<!--
The same three problems from the hook, named. Chapter 14 of the SRE book describes an incident where all three happened.

In the activity, keep it about the incident, not the people. Take one or two examples.
-->

---
layout: section
part: "Part 2 · Incident roles"
---

# Part 2

## Incident roles

<!--
About 10 minutes: the roles that stop those three problems.
-->

---

# The incident commander

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Holds the big picture,** and decides
- **Assigns work,** and keeps track of who's doing what
- **Doesn't debug.** Their hands stay off the keyboard
- **Is whoever declared,** until they hand over

</v-clicks>

</div>
<div v-click>

<Callout kind="key" title="Why not debug?">The moment the commander starts debugging, nobody is managing the incident: tunnel vision is back.</Callout>

</div>
</div>

<!--
The incident commander is the single role that matters most. Everything else is delegated from them.

"Doesn't debug" is the counter-intuitive one, especially for senior engineers who'd rather fix it. The callout explains why.
-->

---

# The other roles

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Operations lead" icon="i-carbon-tool-kit">The only person, with their team, changing the system.</Card>
<Card v-click title="Communications lead" icon="i-carbon-chat">Updates stakeholders on a schedule, so nobody has to ask.</Card>
<Card v-click title="Planning" icon="i-carbon-calendar">Tracks follow-ups, handovers and long-running needs.</Card>
</div>

<Activity v-click minutes="2" kind="predict">In a small, 20-minute incident, who holds these four roles?</Activity>

<div v-click class="mt-3 text-center">Often one or two people. What matters is that <b>someone</b> holds each.</div>

<!--
These roles are from chapter 14 of the SRE book. The operations lead stops freelancing: only their team changes things. The communications lead stops the "any update?" messages. Planning matters in long incidents: shift changes, follow-ups, even food.

For the prediction, most people expect four people. In small incidents, one person can be commander and communications lead, for example. The point is that each job is someone's.
-->

---
layout: section
part: "Part 3 · Communicating"
---

# Part 3

## Communicating

<!--
About 10 minutes: the incident document, handover and closing.
-->

---

# The incident state document

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **One live document** everyone reads, instead of asking
- **Summary, impact and status** at the top
- **Who's doing what,** and the next update time
- **A timeline,** which becomes the postmortem's

</v-clicks>

</div>
<div v-click>

<Card title="Example (illustrative)" icon="i-carbon-document" tone="muted">

**Status:** mitigated, monitoring
**Impact:** 5% of quotes failing, 14:05–14:40
**Commander:** Sam · **Ops:** Priya
**Next update:** 15:00

</Card>

</div>
</div>

<!--
The SRE book's appendix C has a full example of an incident state document. The key property: anyone can read the top and know the current state without interrupting the responders.

The example is illustrative; names are made up.
-->

---

# Handover and closing

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Hand over explicitly:** "You're now incident commander"
- **Close** when the impact is over, not when the cause is fixed
- **Then** write the postmortem

</v-clicks>

<Placeholder v-click label="To add: Acme's incident tooling">

- TODO (maintainers): Acme's incident channel, tooling and document template

</Placeholder>

</div>
<div v-click>

<Activity minutes="3" kind="pairs" title="Practise a handover">Hand over to your neighbour in under 30 seconds: the status, who's doing what, and the next update. Then swap.</Activity>

</div>
</div>

<!--
An explicit handover prevents the worst moment in an incident: two people both thinking the other is in charge.

Close the incident when users are no longer affected; the root-cause work continues as follow-ups and the postmortem (the Postmortems module).

The activity feels awkward the first time, which is the point: practise it before it's real.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | During an incident, support the commander: read the updates, don't take over |
| **Engineering managers** | Thank people who declare early, even when it turns out to be small |
| **Software engineers** | Declare early, take a role, and keep the incident document current |
| **Data engineers** | Bad or late data is an incident too: declare it, and tell consumers |
| **SREs and platform engineers** | Offer to coach incident roles, and practise them before they're needed |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Find your team's last incident. Was there an incident commander? Was it written down? Agree who would be commander if it happened again tomorrow.</Callout>

<QrCode deck="incident-response/session-1" />

<!--
A quick look back, and one decision: a name. That's the smallest step that changes the next incident.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Give the three signs that something should be declared an incident." icon="i-carbon-help"><div v-click class="text-muted">Customers can see it; a second team is needed; it's unsolved after an hour.</div></Card>
<Card title="2. What does the incident commander not do?" icon="i-carbon-help"><div v-click class="text-muted">Debug or change the system. They hold the big picture and decide.</div></Card>
<Card title="3. What's freelancing, and why does it hurt?" icon="i-carbon-help"><div v-click class="text-muted">Uncoordinated changes by several people. It can make things worse, and hides what worked.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="sre-book" ch="14" slug="managing-incidents" title="Managing Incidents" />

<SreRef book="sre-book" ch="C" slug="incident-document" title="Example Incident State Document" />

<SreRef book="workbook" ch="9" slug="incident-response" title="Incident Response" />

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 1 of 3 · Running an incident

<!--
Likely questions:

- "Isn't this overkill for small incidents?" One person can hold several roles. The roles are jobs, not headcount.
- "What if the most senior person wants to debug?" Let them, and make someone else commander.
- "Who decides severity?" The incident commander, using Acme's levels (fill in from the placeholder).
-->
