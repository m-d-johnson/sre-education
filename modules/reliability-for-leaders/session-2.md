---
theme: sre-education
title: "Reliability for leaders: What we ask of teams, and why"
module: "Reliability for leaders"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# What we ask of teams, and why

Incidents, on-call, releases and launches: what the platform and SRE teams suggest, the reasons, and how leaders help.

<!--
Audience: VPs, directors and senior leaders. Session 1 covered SLOs and error budgets. This session covers the rest of what teams will hear from the platform and SRE teams: how to handle incidents, learn from them, keep on-call sustainable, and release and launch safely.

Leaders don't need the details. They need the reason for each ask, what it costs their teams, and what they can do to help, so they can back the asks they agree with and question the ones they don't.

Session goal: by the end, people can explain why teams are asked to declare incidents early and write blameless postmortems, recognise unsustainable on-call, explain why small, reversible releases are safer, and know what they can do to support each practice.

It stands alone: session 1 helps, but isn't needed.
-->

---

# What you'll be able to do

<v-clicks>

- Explain why we ask teams to declare incidents early, and learn from them without blame
- Recognise when on-call is unsustainable, and what to do about it
- Explain why small, reversible releases are safer than big, careful ones
- Know how to support each practice without mandating it

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Where outages come from | 5 |
| Part 1 · When things go wrong | 10 |
| Part 2 · Who carries the pager | 10 |
| Part 3 · Changing safely | 10 |
| Try it this week, and check yourself | 3 |
| Questions | 7 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": every ask in this session comes with its reason. Teams decide how they work; if an ask doesn't fit a team, we want to hear it, and leaders are often the first to hear.
-->

---

# Where outages come from

<Activity minutes="3" kind="predict" title="Guess first">In Google's experience, what share of outages are triggered by a change to a live system: a deploy or a config change?</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-center">
<Card tone="muted"><div class="text-2xl font-bold">10%</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">30%</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">50%</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">70%</div></Card>
</div>

<div v-click class="mt-5 text-center text-lg">About <b>70%</b>. So most of what we ask is about two things: <b>changing safely</b>, and <b>recovering fast</b> when a change goes wrong.</div>

<!--
Take a show of hands. If most guess lower, say so as you reveal it. The figure is from chapter 1 of the SRE book: Google found roughly 70% of outages come from changes to a live system. It's Google's number, not Ámbar's. It's worth checking whether Ámbar's incidents show the same pattern.

This frames the session: incidents and on-call are about recovering fast; releases and launches are about changing safely. Every ask that follows serves one of the two.
-->

---
layout: section
part: "Part 1 · When things go wrong"
---

# Part 1

## When things go wrong

<!--
About 10 minutes: why we ask teams to declare incidents early and use clear roles, and why postmortems are blameless.
-->

---

# Incidents: declare early, roles clear

<div class="text-sm">

| We suggest… | Because… | You help by… |
|---|---|---|
| <span v-click="1">**Declaring early,** even if it's a false alarm</span> | <span v-click="1">Late declaration is the most common way a small problem becomes a big one</span> | <span v-click="1">Thanking people who declare, never asking "was that really needed?"</span> |
| <span v-click="2">**One incident commander,** who coordinates and doesn't debug</span> | <span v-click="2">Without one, people fix things in parallel and get in each other's way</span> | <span v-click="2">Not taking over: ask the commander what they need</span> |
| <span v-click="3">**Regular updates** to one place</span> | <span v-click="3">So the responders aren't interrupted by questions</span> | <span v-click="3">Reading the updates instead of messaging the responders</span> |

</div>

<Placeholder v-click="4" label="To add: Ámbar's incident process">

- TODO (maintainers): Ámbar's severity levels, how to declare, and the incident channel

</Placeholder>

<!--
These come from chapter 14 of the SRE book, "Managing Incidents". The third column is for leaders: in an incident, the most helpful thing a senior person can do is support the process and leave the debugging to the responders.

A common anti-pattern: a senior leader joins the incident channel and asks for updates every few minutes. It's well meant, and it slows the response. Read the updates; ask the commander what they need.

TODO (maintainers): Ámbar's severity levels, how to declare an incident, and the channel.
-->

---

# Learning without blame

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **A postmortem** after significant incidents: what happened, why, and what we'll change
- **Blameless:** it asks why the system allowed the mistake, not who made it
- **Actions get done:** owned, dated, and in the normal backlog

</v-clicks>

</div>
<div v-click>

<Callout kind="key">If people are punished for mistakes, they stop reporting them, and the organisation stops learning.</Callout>

<Activity minutes="2" kind="pairs" class="mt-3">After your area's last big incident, what did leaders say first? What did that teach people?</Activity>

</div>
</div>

<!--
From chapter 15 of the SRE book. Research on psychological safety (Edmondson) backs the callout: teams where it's safe to admit mistakes report more of them, and learn more.

Leaders set this more than anyone. The first question a leader asks after an incident teaches the team what matters. "Who did this?" teaches people to hide mistakes. "What will we change?" teaches them to report them.

The activity is reflective. Keep it about what was said, and don't name anyone. The Postmortems module covers writing them.
-->

---
layout: section
part: "Part 2 · Who carries the pager"
---

# Part 2

## Who carries the pager

<!--
About 10 minutes: why we ask for sustainable on-call, and what leaders can watch for.
-->

---

# Sustainable on-call

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Not too often" icon="i-carbon-calendar">Google caps on-call at a quarter of an engineer's time.</Card>
<Card v-click title="Not too much per shift" icon="i-carbon-notification">Google's SREs aim for at most 2 incidents a shift: each takes about 6 hours, follow-up included.</Card>
<Card v-click title="Not alone" icon="i-carbon-user-multiple">A secondary, playbooks, and escalation that's welcome.</Card>
</div>

<Callout v-click kind="note">These are Google's numbers, not Ámbar policy. On-call load can be measured, and it's worth measuring.</Callout>

<Placeholder v-click label="To add: Ámbar's on-call policy">

- TODO (maintainers): Ámbar's on-call policy: response times, compensation and rest

</Placeholder>

<!--
From chapter 11 of the SRE book. The reason behind every number: tired, overloaded people make worse decisions, and they leave. Sustainable on-call is a reliability practice and a retention practice.

Don't present Google's numbers as targets. Many teams are smaller. The question for leaders is whether anyone is measuring the load.

TODO (maintainers): Ámbar's on-call policy.
-->

---

# Signs of overload

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

### What to watch

<v-clicks>

- **Pages per shift** rising
- **Repeat pages** for the same cause
- **Project work slipping** because of operational work
- **People dreading** their shift

</v-clicks>

</div>
<div v-click>

### What helps

- **Time to fix** the noisiest alerts and repeat causes
- **Treating repeat pages as bugs,** prioritised like any other
- **Asking** "how was on-call this week?" in team reviews

<Activity minutes="2" kind="solo" class="mt-3">Which team in your area has the heaviest on-call? How do you know?</Activity>

</div>
</div>

<!--
Most on-call overload comes from a few noisy alerts and a few repeat causes. Fixing them is cheap compared with burnout and attrition, but it needs time that only leaders can protect.

In the activity, "I don't know" is a useful answer: it's the first thing to find out. Pages per shift is one number from the paging tool.
-->

---
layout: section
part: "Part 3 · Changing safely"
---

# Part 3

## Changing safely

<!--
About 10 minutes: why we ask for small, reversible releases and ready launches, then all the asks on one slide.
-->

---

# Small, reversible changes

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Small and frequent:** each change is easier to test, understand and undo
- **Gradual:** a few users first (a canary), then everyone
- **Fast rollback:** rolling back is routine, not a failure
- **Ready before launch:** capacity, monitoring and a rollback plan

</v-clicks>

</div>
<div v-click>

<Callout kind="key">Speed and stability go together. Teams that deploy more often also break less, and recover faster.</Callout>

<Callout kind="tip" class="mt-3">Tell engineering about campaigns and launches early: demand nobody forecast is a common cause of outages.</Callout>

</div>
</div>

<Activity v-click minutes="2" kind="pairs" class="mt-3">Your area's biggest launch or campaign this quarter: does engineering know about it yet?</Activity>

<!--
The key callout is from the DORA research (Forsgren, Humble and Kim, "Accelerate"): high-performing teams deploy more often and have lower change failure rates. Slowing releases down, or adding approval gates, usually makes things worse: changes get bigger and riskier.

The tip is the leader's own ask: marketing campaigns, partner launches and new markets are "inorganic demand", which isn't in the traffic history. Engineering can only plan for it if someone tells them.

The Releasing safely, Capacity planning and Production readiness modules cover the details.

Activity (2 minutes, pairs): if the answer is "not sure", that's the action: tell them this week.
-->

---

# All the asks, on one page

<div class="text-sm">

| We suggest… | Why | Your part |
|---|---|---|
| SLOs and error budgets | Reliability as a number, agreed before anything breaks | Ask "how would we know if it got worse?" |
| Declare incidents early | Small problems stay small | Thank people who declare |
| Blameless postmortems | People report what they can't be punished for | Ask "what will we change?", not "who?" |
| Sustainable on-call | Tired people make worse calls, and leave | Protect time to fix noisy alerts |
| Small, reversible releases | Most outages start with a change | Don't add gates; ask for the rollback plan |
| Launch readiness | Risks are cheapest to fix before launch | Tell engineering about campaigns early |
| A cap on toil | Manual work grows with the service | Fund the automation that removes it |

</div>

<!--
The whole curriculum on one slide, from a leader's point of view. Each row has its own module: point people to them.

Don't read it out. Ask the room: "which row would make the biggest difference in your area?" Take two answers, then move on. This slide is worth sharing in the follow-up email.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Pick one row from "All the asks". In your next team review, ask its question, and listen to the answer.</Callout>

<QrCode deck="reliability-for-leaders/session-2" />

<!--
Ask it in one meeting. The answers tell the leader where their teams are, and asking shows the teams that the leader wants to know.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What's the most helpful thing a leader can do during an incident?" icon="i-carbon-help"><div v-click class="text-muted">Support the process: read the updates, and ask the commander what they need. Don't take over.</div></Card>
<Card title="2. Why are postmortems blameless?" icon="i-carbon-help"><div v-click class="text-muted">If people are punished for mistakes, they stop reporting them, and nobody learns.</div></Card>
<Card title="3. Why not slow releases down to make them safer?" icon="i-carbon-help"><div v-click class="text-muted">Bigger, rarer changes are riskier. Small, reversible ones break less and recover faster.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="sre-book" ch="14" slug="managing-incidents" title="Managing Incidents" />

<SreRef book="sre-book" ch="15" slug="postmortem-culture" title="Postmortem Culture: Learning from Failure" />

<SreRef book="sre-book" ch="11" slug="being-on-call" title="Being On-Call" />

<SreRef book="sre-book" ch="8" slug="release-engineering" title="Release Engineering" />

<!--
An appendix: share it in the follow-up email, with the "All the asks" slide. "Accelerate" by Forsgren, Humble and Kim is the book behind the DORA research.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · What we ask of teams, and why

<!--
Likely questions:

- "Isn't declaring every small issue noisy?" Standing down is cheap. A missed escalation isn't.
- "How do we hold people accountable without blame?" Teams own the actions and follow them through. Blameless is about the investigation, not about whether things get fixed.
- "Shouldn't risky changes need approval?" Make them smaller and reversible instead. If a change can't be reversed, a second pair of eyes helps; a gate on every change slows everyone.
- "Who decides our on-call policy?" TODO (maintainers): Ámbar's on-call policy owners.
-->
