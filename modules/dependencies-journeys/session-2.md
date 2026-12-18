---
theme: sre-education
title: "Dependencies and journey SLOs: SLOs for critical user journeys"
module: "Dependencies and journey SLOs"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# SLOs for critical user journeys

Measuring what users came to do, when it crosses several services and teams.

<!--
Session goal: by the end, people can explain why a journey needs its own SLI on top of each service's, define a journey SLI, choose where to measure it, and agree with the other teams on the journey how to own it.

Who it's for: the same room as session 1. It assumes teams have, or are working on, SLOs for their own services: the SLO module's starting point. A journey SLO builds on those; it doesn't replace them.
-->

---

# What you'll be able to do

<v-clicks>

- Explain why a journey needs its own SLI, on top of each service's
- Define a journey SLI: its steps, success, and which attempts count
- Choose where to measure a journey, and know what each way misses
- Agree with the other teams on a journey how to own its SLO

</v-clicks>

<!--
Retrieval warm-up from session 1: "Five critical dependencies at 99.9% each: what's your ceiling?" (About 99.5%.) A journey is the same arithmetic, seen from the user's side.
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Every service is green | 5 |
| Part 1 · From services to journeys | 10 |
| Part 2 · Defining a journey SLI | 10 |
| Part 3 · Owning it together | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you" briefly, then move on.
-->

---

# Every service is green

<Activity minutes="3" kind="predict" title="Predict">Booking a tour passes through four services. This month, each one met its 99.9% SLO. Did the "book a tour" journey meet 99.9%?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="Yes" icon="i-carbon-checkmark-outline" tone="muted" />
<Card title="No, it's lower" icon="i-carbon-arrow-down" tone="muted" />
<Card title="We can't tell" icon="i-carbon-help" tone="muted" />
</div>
<div class="text-xs text-subtle text-right mt-1">Illustrative services</div>

<div v-click class="mt-4 text-center text-lg">We can't tell. Nobody measured the journey.</div>

<!--
Take a show of hands for each.

"No, it's lower" is a reasonable answer from session 1: if failures land on different requests, four steps at 99.9% could give about 99.6%. But it could also be higher (failures on the same requests) or much lower: each service measures only its own requests, and some failures happen between them, where no service's SLO looks.

So the honest answer is that nobody knows. That's what this session fixes.
-->

---
layout: section
part: "Part 1 · From services to journeys"
---

# Part 1

## From services to journeys

<!--
About 10 minutes: what a critical user journey is, and what services' SLOs miss.
-->

---

# A journey is what the user came to do

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Book a tour,** buy a ticket, find the live map, renew a season pass
- It starts and ends where the **user** sees it
- It crosses **several services,** often several teams
- Some steps are **pipelines,** not requests

</v-clicks>

</div>
<div v-click>

<Callout kind="key" title="At Ámbar">The aim is an SLI for each critical user journey. Start with one microservice's SLO, then build up to the journey.</Callout>

</div>
</div>

<!--
Critical user journeys (CUJs) are the things users come to do. Booking a tour is the example the SLO module uses. The others on the slide are illustrative: TODO (maintainers): Ámbar's agreed list of critical user journeys, if there is one.

The callout is Ámbar's approach, from the SLO module: first SLOs cover one service's own requests; journey SLIs come next, built on them. This session is "next".

Pipelines: a feeding show in the guest app may depend on a nightly feeding plan job (illustrative), and a season pass renewal on a batch run that prices it. Data engineers' steps are part of the journey even when no user request touches them directly.

The workbook's chapter 2, "Implementing SLOs", has a section on modelling user journeys: SLOs should centre on what the customer experiences.

The critical-user-journey-mapper AI skill can find a product's journeys from its code and behaviour, and map each through its services.
-->

---

# What services' SLOs miss

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="The gaps between services" icon="i-carbon-flow">A load balancer, a queue, a CDN, the browser. No service's SLO covers them.</Card>
<Card v-click title="Steps that succeed but don't help" icon="i-carbon-warning-alt">A 200 response with no price in it. Each service is green; the user has nothing.</Card>
<Card v-click title="Users who give up" icon="i-carbon-user-multiple">A slow step makes them leave. The next service never sees the request.</Card>
<Card v-click title="Steps nobody owns" icon="i-carbon-help">A third party or a shared component with no SLO of its own.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Pick one journey your service is part of. Which step comes just before yours, and just after?</Activity>

<!--
Each card is a way that every service can be green while the journey fails.

The workbook's chapter 3 has the Home Depot case study: every service published SLOs, and the team still wanted an end-user latency SLO, because what users saw included things no service measured, such as third-party tags, internet latency and the CDN.

Run the activity in pairs for 2 minutes. Listen for pairs who don't know what comes after their service: that's common, and it's the reason journeys need someone looking across them. Ask one pair to share.
-->

---
layout: section
part: "Part 2 · Defining a journey SLI"
---

# Part 2

## Defining a journey SLI

<!--
About 10 minutes: the decisions that make a journey SLI, and where to measure it.
-->

---

# Three decisions, one example

<div class="text-sm">

| Decision | "Book a tour" (illustrative) |
|---|---|
| **Where it starts and ends** | <span v-click>The customer submits their details; a price is on the screen</span> |
| **What success means** | <span v-click>A price shown within 10 seconds, with no error</span> |
| **Which attempts count** | <span v-click>Submissions with complete details. Not bots, not tests</span> |

</div>

<Callout v-click kind="tip">Not every journey needs the same target. Buying a ticket can matter more than browsing the gift shop.</Callout>

<!--
The example is illustrative: the 10 seconds is not an Ámbar figure. TODO (maintainers): a real journey SLI, once a team has defined one.

Start and end: from the user's point of view, not a service's. Success: what the user needs, in their words, then turned into something measurable. Which attempts count: the valid events, as in the SLO module's "good divided by valid".

The tip is from the workbook's chapter 2, "Grading interaction importance": put requests into buckets and give each its own target. Its example is different targets for different customers; here it's different journeys. Decide which matter most with the product manager.

Data engineers: for a season pass renewal journey, success might be "the renewal price is ready before the reminder is sent". That's a freshness SLI on the pipeline's output, judged from the customer's side.
-->

---

# Where to measure it

<div class="text-sm">

| Way to measure | Sees | Misses |
|---|---|---|
| **Real user events** from the browser or app | What every real user got | Users who never got the page to load |
| **Synthetic probes** that run the journey | The whole path, all the time | Real users' variety; only samples |
| **Combine the steps'** SLIs | Which step failed | The gaps between steps |

</div>

<Activity minutes="3" kind="pairs">For "book a tour", which would you start with, and what would it miss?</Activity>

<!--
Real user events: what the user's browser or app reports, measured at the edge or in the client. Closest to what users experienced, but a user whose page never loaded sends nothing.

Synthetic probes: a script that books a tour every minute. Evernote's case study in the workbook's chapter 3 used probes from outside its cloud provider, and counted a failure only when a second probe in another place confirmed it. At Ámbar, synthetic tests can't run from inside the Kubernetes clusters yet; the SREs are working on it. Don't promise a date. TODO (maintainers): whether synthetic probes from outside the clusters are an option for journeys today.

Combining steps: multiply the steps' success rates, as in session 1. Cheap, because the steps' SLIs exist already, and good for finding which step broke. But it misses the gaps from part 1.

Many teams use two: one that sees the user's view, and the steps' SLIs to find the cause.

Run the activity in pairs for 3 minutes. There's no single right answer. Listen for pairs who name what their choice misses: that's the skill.
-->

---
layout: section
part: "Part 3 · Owning it together"
---

# Part 3

## Owning it together

<!--
About 10 minutes: who owns a journey's SLO, and what happens when it's missed.
-->

---

# Who owns a journey?

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Each team owns its steps' SLOs,** as today
- **Someone looks across the journey:** often the team nearest the user
- **Steps' targets come from the journey's,** with the extra nine from session 1
- **The teams agree it together,** with their product managers

</v-clicks>

</div>
<div v-click>

<Placeholder label="To add: how Ámbar's teams agree ownership of a journey that crosses several teams" />

</div>
</div>

<!--
The workbook's chapter 2 says the team that runs a component owns its SLO, and that a component's reliability should be at least as high as the user action that depends on it. That's the extra nine again.

Someone looking across: it doesn't need a new team. Often it's the team that owns the front end, or the product the journey belongs to. Their job is to watch the journey SLI and start the conversation when it slips, not to direct the other teams.

Teams at Ámbar are autonomous, so a journey SLO is an agreement between teams, not something set over them. The department's SRE can help facilitate the first conversation, if the teams ask.

TODO (maintainers): how Ámbar's teams agree ownership of a cross-team journey, and whether product management has a view.
-->

---

# When the journey misses

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Find the step:** the steps' SLIs show where the budget went
- **Find the gap:** if every step was green, look between them
- **Act where it helps:** a fallback, a timeout, an SLO for an unowned step

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="room" title="Decide">The booking journey missed its SLO. Every service on it met its own. Where do you look first?</Activity>

</div>
</div>

<!--
Ask the room and collect answers for 3 minutes.

Good answers: the load balancer or CDN in front of the first service; a third party with no SLI of its own; a step returning success with an empty result; a timeout in the browser that's shorter than the slowest service's. Each is a gap from part 1.

If nobody says it: the journey SLI did its job. Without it, nobody would know users were failing, because every service's dashboard was green.

The fix often becomes a new SLI on the step that was missing one, and an agreement with the team that owns it. Each team's error budget policy still applies to its own service.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Ask about journeys, not services: "Can customers book a tour?" |
| **Engineering managers** | Agree with the other teams on a journey who watches it |
| **Software engineers** | Know the step before and after yours, and what success means for the user |
| **Data engineers** | Find the journeys your pipelines feed, and when their output is needed by |
| **SREs and platform engineers** | Help teams map journeys and facilitate the first cross-team agreement |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Pick one journey your service is part of. Write down where it starts and ends, what success means for the user, and which step is yours.</Callout>

<QrCode deck="dependencies-journeys/session-2" />

<!--
Half a page is enough. The critical-user-journey-mapper AI skill can draft the journey's map from the code for the team to check; the team owns the result. Share it with the teams before and after your step.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Every service on a journey met its SLO. Did the journey?" icon="i-carbon-help"><div v-click class="text-muted">You can't tell without measuring it. Some failures happen between services.</div></Card>
<Card title="2. What three decisions define a journey SLI?" icon="i-carbon-help"><div v-click class="text-muted">Where it starts and ends, what success means for the user, and which attempts count.</div></Card>
<Card title="3. What does combining the steps' SLIs miss?" icon="i-carbon-help"><div v-click class="text-muted">The gaps between the steps: load balancers, queues, the browser, unowned steps.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="workbook" ch="2" slug="implementing-slos" title="Implementing SLOs" />

<SreRef book="workbook" ch="3" slug="slo-engineering-case-studies" title="SLO Engineering Case Studies" />

<SreRef book="sre-book" ch="22" slug="addressing-cascading-failures" title="Addressing Cascading Failures" />

[The Calculus of Service Availability](https://queue.acm.org/detail.cfm?id=3096459): Treynor, Dahlin, Rau and Beyer, ACM Queue, 2017

<!--
An appendix: share it in the follow-up email.

The workbook's chapter 2 covers modelling user journeys and grading interaction importance. Chapter 3's case studies (Evernote and Home Depot) show customer-centred SLOs and published SLOs between services. SRE book chapter 22 is how a slow step in a journey spreads to the others: the Handling overload module covers it.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · SLOs for critical user journeys

<!--
Likely questions:

- "Should we page on the journey SLO?" Usually not at first. Watch it for a few weeks, as with a new service SLO, then decide with the teams. Paging is the Monitoring and alerting module's subject.
- "Do we still need service SLOs if we have the journey's?" Yes. The journey tells you users are failing; the services' SLOs tell you where.
- "Our journey includes a third party." Measure your calls to it, as in session 1, and treat it as a step with its own SLI.
-->
