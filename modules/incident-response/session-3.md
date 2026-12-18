---
theme: sre-education
title: "Managing incidents: Practising for incidents"
module: "Managing incidents"
session: "Session 3 of 3"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Practising for incidents

Why teams should rehearse incidents, and how: role-play, tabletop exercises and recovery tests.

<!--
Session goal: by the end, people can explain why teams should practise incident response, run a wheel of misfortune, plan a disaster recovery test, and turn what an exercise finds into improvements.

This session is part of the on-call add-on path.
-->

---

# What you'll be able to do

<v-clicks>

- Explain why teams should practise incident response
- Run a wheel of misfortune
- Plan a disaster recovery test
- Turn what an exercise finds into improvements

</v-clicks>

<!--
Retrieval warm-up from session 2: "what comes before finding the root cause?" (Mitigation: restore service, keep the evidence.)
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Fire drills | 5 |
| Part 1 · Why practise | 10 |
| Part 2 · Wheel of misfortune | 10 |
| Part 3 · Testing for real | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you" briefly. Practice sessions are offered, not imposed: department SREs can help run the first one.
-->

---

# Fire drills

<Activity minutes="3" kind="room" title="Show of hands">Who has practised responding to an incident, before handling a real one?</Activity>

<div class="grid grid-cols-2 gap-4 mt-4">
<Card v-click title="Nobody learns a fire extinguisher during a fire" icon="i-carbon-fire" tone="muted">Yet most of us learn incident response during incidents.</Card>
<Card v-click title="What practice changes" icon="i-carbon-idea">Roles feel familiar, tools are found in advance, and playbook gaps show up early.</Card>
</div>

<!--
Take the show of hands. If few have practised, say that's what this session is for. Then click through the two cards.

Draw the comparison: we'd never expect someone to learn a fire extinguisher during a fire, yet that's how most engineers learn incident response.
-->

---
layout: section
part: "Part 1 · Why practise"
---

# Part 1

## Why practise

<!--
About 10 minutes: why rehearsal works, and the kinds of practice.
-->

---

# Practice builds calm

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Incidents are rare" icon="i-carbon-calendar">For any one person, too rare to build skill on.</Card>
<Card v-click title="Stress narrows thinking" icon="i-carbon-warning-alt">Under pressure, people fall back on what they've practised.</Card>
<Card v-click title="Gaps show up safely" icon="i-carbon-search">A missing playbook step costs nothing in a drill.</Card>
</div>

<Callout v-click kind="key">Practice turns an incident from something new into something familiar.</Callout>

<!--
Spend longest on the middle card: under stress, attention narrows and people rely on habits. If the habits are rehearsed, they're good ones.

The third card is what the team gets out of it: drills find broken links, missing permissions and out-of-date playbooks before a real incident does.
-->

---

# Kinds of practice

<div class="text-sm">

| Practice | What happens | Effort | Realism |
|---|---|---|---|
| <span v-click="1">**Tabletop**</span> | <span v-click="1">Talk through a scenario: "what would you do?"</span> | <span v-click="1">Low</span> | <span v-click="1">Low</span> |
| <span v-click="2">**Wheel of misfortune**</span> | <span v-click="2">Replay a real incident, one person responding</span> | <span v-click="2">Medium</span> | <span v-click="2">Medium</span> |
| <span v-click="3">**Game day**</span> | <span v-click="3">Inject a real, controlled failure</span> | <span v-click="3">High</span> | <span v-click="3">High</span> |
| <span v-click="4">**Recovery test**</span> | <span v-click="4">Restore from backup, or lose a region</span> | <span v-click="4">High</span> | <span v-click="4">Highest</span> |

</div>

<Activity v-click="5" minutes="2" kind="pairs">Which would suit your team as a first step? Why?</Activity>

<!--
A ladder from cheap to realistic. We suggest starting at the top: a tabletop is the cheapest, with little preparation. A wheel of misfortune (Part 2) adds realism for moderate effort.

In the activity, if pairs pick a tabletop or a wheel, agree: either is a good first step.
-->

---
layout: section
part: "Part 2 · Wheel of misfortune"
---

# Part 2

## Wheel of misfortune

<!--
About 10 minutes: how it works, and a quick tabletop now.
-->

---

# How it works

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click eyebrow="Before" title="Prepare" icon="i-carbon-document">Pick a real incident with a good postmortem. Gather the graphs, logs and timeline.</Card>
<Card v-click eyebrow="During" title="Play" icon="i-carbon-game-console">A volunteer responds out loud. The facilitator reveals data when asked.</Card>
<Card v-click eyebrow="After" title="Debrief" icon="i-carbon-chat">What went well? What would we change in playbooks and tools?</Card>
</div>

<Callout v-click kind="tip">The volunteer isn't being tested. The playbooks and tools are.</Callout>

<!--
The wheel of misfortune is from chapter 28 of the SRE book. The facilitator plays the system: they answer questions like "what does the error graph show?" with the real data from the past incident.

Say the callout every time. If it feels like an exam, nobody volunteers twice.
-->

---

# A tabletop, now

<Activity minutes="4" kind="room" title="Whole room: you're on call">

It's 15:20. You get a page: **5% of booking requests are failing, starting 4 minutes ago.**

What are the first three things you do, in order?

</Activity>

<div v-click class="mt-4">
<div class="eyebrow mb-2">A good order</div>
<div class="grid grid-cols-3 gap-3 text-sm">
<Card title="1. Check the impact" />
<Card title="2. Ask what changed" />
<Card title="3. Mitigate, or declare" />
</div>
</div>

<!--
Run a four-minute tabletop with the whole room. Take answers, and write the first steps people suggest. The scenario is made up.

Then reveal one good order: confirm the impact (is it real, how big, is it growing?), ask what changed (the most common cause), then mitigate if there's an obvious move (roll back), or declare an incident if not. There's no single right answer. Having an order in mind before a real page is what helps.
-->

---
layout: section
part: "Part 3 · Testing for real"
---

# Part 3

## Testing for real

<!--
About 10 minutes: game days and recovery tests, safely, and what to do with what they find.
-->

---

# Recovery tests, safely

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Plan and announce" icon="i-carbon-calendar">Everyone who could be affected knows when and what.</Card>
<Card v-click title="Limit the blast radius" icon="i-carbon-security">Start small: one instance, one zone, a test environment.</Card>
<Card v-click title="Have a stop button" icon="i-carbon-stop-outline">And agree in advance when to press it.</Card>
<Card v-click title="Test the recovery" icon="i-carbon-renew">Not just the failure: can you actually restore?</Card>
</div>

<Placeholder v-click label="To add: Ámbar's rules">

- TODO (maintainers): Ámbar's rules for testing in production, and who to involve

</Placeholder>

<!--
These come from chapter 17 of the SRE book on testing for reliability, and Google's disaster recovery testing. The fourth card matters most: many teams discover during a real outage that their backups don't restore.

TODO (maintainers): Ámbar's rules for testing in production.
-->

---

# After the exercise

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Write it up" icon="i-carbon-document">Like a short postmortem: what we learned.</Card>
<Card v-click title="Fix what it found" icon="i-carbon-tool-kit">Playbooks, tools, permissions, alerts.</Card>
<Card v-click title="Book the next one" icon="i-carbon-calendar">Regular practice beats one big exercise.</Card>
</div>

<Activity v-click minutes="2" kind="solo">Write down one failure you'd like your team to rehearse.</Activity>

<!--
An exercise without follow-up is a missed opportunity. The third card reflects the spacing effect: short, regular practice builds lasting skill better than an occasional big event.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Make time for drills: practice is cheaper than learning in a real outage |
| **Engineering managers** | Book a tabletop or a wheel of misfortune once a quarter |
| **Software engineers** | Volunteer for a drill: it tests the playbooks, not you |
| **Data engineers** | Rehearse a restore and a backfill before you need them |
| **SREs and platform engineers** | Run the first drills with teams, and help fix what they find |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Book a 30-minute wheel of misfortune or tabletop with your team in the next two weeks, using the failure you just wrote down.</Callout>

<QrCode deck="incident-response/session-3" />

<!--
The task is to get a date in the calendar. Department SREs can help facilitate the first one: offer it.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Why practise incidents, if real ones are rare?" icon="i-carbon-help"><div v-click class="text-muted">Because they're rare: practice makes them familiar, and under stress people fall back on what they've practised.</div></Card>
<Card title="2. In a wheel of misfortune, what's being tested?" icon="i-carbon-help"><div v-click class="text-muted">The playbooks and tools, not the volunteer.</div></Card>
<Card title="3. What's the most important thing a recovery test checks?" icon="i-carbon-help"><div v-click class="text-muted">That you can actually recover, not just that things fail.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="sre-book" ch="28" slug="accelerating-sre-on-call" title="Accelerating SREs to On-Call and Beyond" />

<SreRef book="sre-book" ch="17" slug="testing-reliability" title="Testing for Reliability" />

<SreRef book="workbook" ch="9" slug="incident-response" title="Incident Response" />

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 3 of 3 · Practising for incidents

<!--
Likely questions:

- "We don't have time for drills." A 20-minute tabletop takes no preparation. Start there.
- "Isn't testing in production dangerous?" Done carelessly, yes. Start small, announce it, and have a stop button.
- "Who runs the first one?" A department's SRE can help facilitate it.
-->
