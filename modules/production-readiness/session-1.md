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

Why teams review readiness, what a review covers, and the practices that make a service ready.

<!--
Session goal: by the end, people can explain the purpose of a production readiness review (PRR), name the areas a review covers, use best practices for production services, and know how SREs work with teams at Ámbar.

This session is for software engineers, engineering managers and SREs.
-->

---

# What you'll be able to do

<v-clicks>

- Explain the purpose of a production readiness review
- Name the areas a review covers
- Use best practices for production services
- Know how SREs work with teams at Ámbar

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Would you carry the pager? | 5 |
| Part 1 · Why review readiness | 10 |
| Part 2 · What a review covers | 10 |
| Part 3 · Best practices | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": readiness reviews are something teams ask for, not a gate. Department SREs can review a service with you, if you ask.
-->

---

# Would you carry the pager?

<Activity minutes="3" kind="predict" title="Vote">Would you happily be on call, tonight, for the last service your team launched?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-center">
<Card tone="muted"><div class="text-xl font-bold">Yes, happily</div></Card>
<Card tone="muted"><div class="text-xl font-bold">With some worries</div></Card>
<Card tone="muted"><div class="text-xl font-bold">Please, no</div></Card>
</div>

<div v-click class="mt-5 text-center text-lg">Your worries are the start of a readiness checklist.</div>

<!--
Take a vote, then invite two or three volunteers from the middle or right-hand group to say what worries them. Write the worries down: they'll usually map onto the review areas in Part 2. Come back to the list then.
-->

---
layout: section
part: "Part 1 · Why review readiness"
---

# Part 1

## Why review readiness

<!--
About 10 minutes: the purpose of a review, and how SREs engage.
-->

---

# The purpose

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Find risks early" icon="i-carbon-search">Before users find them, when they're cheap to fix.</Card>
<Card v-click title="Agree what &quot;ready&quot; means" icon="i-carbon-partnership">Monitoring, on-call, rollback: who has what.</Card>
<Card v-click title="Spread good practice" icon="i-carbon-share">Lessons from one team reach the next.</Card>
</div>

<Callout v-click kind="key">A review is a conversation between people who want the service to work, not an exam.</Callout>

<Activity v-click minutes="2" kind="pairs" class="mt-3">Think of a problem your service hit in production. When could someone first have spotted the risk?</Activity>

<!--
Chapter 32 of the SRE book describes the production readiness review at Google: SREs and the development team go through the service together before SREs take on responsibility for it.

At Ámbar, teams own their services, so the review is for the team's own benefit. It's offered, not imposed.

Activity (2 minutes, pairs): most answers are "at design time" or "before launch". That's the case for engaging early, on the next slide. Keep it about systems, not people.
-->

---

# How SREs engage

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **At Ámbar, teams own their services.** Department SREs advise and, when asked, review
- **Early is cheaper:** at design time, well before launch
- **Their time is limited and valuable,** and the method is new here for everyone

</v-clicks>

</div>
<div v-click>

<Placeholder label="To add: Ámbar's SRE engagement model">

- TODO (maintainers): how department SREs engage with teams, from advice to reviews, and who the department SREs are

</Placeholder>

</div>
</div>

<!--
Google's chapter 32 describes three ways SREs engage: a simple review before taking a service on, early engagement during design, and shared frameworks that make services ready by default. The third scales best: the paved road.

At Ámbar, the confirmed facts are: teams own their services; each department has an SRE who advises and reviews when asked. Be candid about what's new: the SRE methodology is new at Ámbar, and teams and SREs are adopting it together. Department SREs know how Ámbar's production really behaves; their time is limited and valuable, so ask early rather than the week before launch.

TODO (maintainers): Ámbar's SRE engagement model, and the department SREs' names.
-->

---
layout: section
part: "Part 2 · What a review covers"
---

# Part 2

## What a review covers

<!--
About 10 minutes: the areas of a review.
-->

---

# Design and dependencies

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Architecture" icon="i-carbon-flow">How it fails. Single points of failure.</Card>
<Card v-click title="Dependencies" icon="i-carbon-data-share">What it calls, and what happens when they're slow.</Card>
<Card v-click title="Capacity" icon="i-carbon-growth">Expected load, limits, and headroom.</Card>
</div>

<Activity v-click minutes="2" kind="room">Back to your worries from the vote. Which belong here?</Activity>

<!--
These three areas are about whether the service can work: its structure, what it depends on, and how much load it can take. The Handling overload and Capacity planning modules go deeper.

Map the room's worries from the opening vote onto the cards.
-->

---

# Operations

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="SLOs and alerts" icon="i-carbon-chart-line">Do we know when users are hurting?</Card>
<Card v-click title="On-call and playbooks" icon="i-carbon-notification">Who responds, and do they know what to do?</Card>
<Card v-click title="Release and rollback" icon="i-carbon-deploy">Can we ship safely, and undo quickly?</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Which of these six areas would worry you most for your own service?</Activity>

<!--
These three are about whether the team can run the service. Each has its own module: SLIs and SLOs, Monitoring and alerting, Being on-call, Releasing safely.

In the activity, pairs pick one of all six areas. It's usually SLOs and alerts, or playbooks.
-->

---
layout: section
part: "Part 3 · Best practices"
---

# Part 3

## Best practices

<!--
About 10 minutes: Google's best practices, and Ámbar's checklist.
-->

---

# A checklist from Google

<div class="grid grid-cols-3 gap-3 mt-2 text-sm">
<Card v-click title="Fail sanely" icon="i-carbon-security">Bad input or config keeps the last good state.</Card>
<Card v-click title="Roll out progressively" icon="i-carbon-deploy">Canaries, then more.</Card>
<Card v-click title="Define SLOs" icon="i-carbon-chart-line">From what users need.</Card>
<Card v-click title="Alert on what matters" icon="i-carbon-notification">Page when users are affected.</Card>
<Card v-click title="Plan capacity" icon="i-carbon-growth">With headroom, and load tests.</Card>
<Card v-click title="Write postmortems" icon="i-carbon-document">Blameless, with actions.</Card>
</div>

<!--
A selection from appendix B of the SRE book, "A Collection of Best Practices for Production Services". Each card links to a module in this curriculum, so a review can point teams to the right session.
-->

---

# Ámbar's checklist

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<Placeholder v-click label="To add: Ámbar's readiness checklist">

- TODO (maintainers): Ámbar's production readiness checklist, if there is one, and who signs it off

</Placeholder>

</div>
<div v-click>

<Activity minutes="3" kind="solo">Score one of your services from 1 to 5 on each of the six areas from Part 2. Which is weakest?</Activity>

</div>
</div>

<!--
If Ámbar has no checklist yet, the six areas from Part 2 are a reasonable start, and the SRE book's appendix B is a fuller one.

TODO (maintainers): Ámbar's production readiness checklist, if there is one, and who signs it off.

The self-score is the start of this week's task.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Readiness reviews are an offer that saves time later: encourage teams to ask |
| **Engineering managers** | Score your services on the six areas, and fix the weakest first |
| **Software engineers** | Ask "would I be happy on call for this?" before launch |
| **Data engineers** | Readiness applies to pipelines too: monitoring, backfills and restores |
| **SREs and platform engineers** | Review when asked, as a conversation, and share common findings |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Score one of your services against the six areas. Share the weakest one with your team, and pick one thing to improve.</Callout>

<QrCode deck="production-readiness/session-1" />

<!--
The scoring takes about fifteen minutes, then a short conversation with the team to pick the improvement. Session 2 runs a full review.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What is a readiness review for?" icon="i-carbon-help"><div v-click class="text-muted">Finding risks before users do, agreeing what "ready" means, and spreading good practice.</div></Card>
<Card title="2. Name four areas a review covers." icon="i-carbon-help"><div v-click class="text-muted">Architecture, dependencies, capacity, SLOs and alerts, on-call and playbooks, release and rollback.</div></Card>
<Card title="3. When is the best time to involve an SRE?" icon="i-carbon-help"><div v-click class="text-muted">Early, at design time: changes are cheaper then.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book" ch="32" slug="evolving-sre-engagement-model" title="The Evolving SRE Engagement Model" />

<SreRef book="sre-book" ch="B" slug="service-best-practices" title="A Collection of Best Practices for Production Services" />

<SreRef book="workbook" ch="18" slug="engagement-model" title="SRE Engagement Model" />

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · What production-ready means

<!--
Likely questions:

- "Is a review required before launch?" At Ámbar, teams decide. A review is an offer, and it usually saves time later.
- "Who does the review?" The team, with its department's SRE if it asks.
- "Our service is already in production. Too late?" No: review it now. Most risks are still worth finding.
-->
