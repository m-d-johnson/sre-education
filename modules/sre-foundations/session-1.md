---
theme: sre-education
title: "What SRE is: SRE in a nutshell"
module: "What SRE is"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# SRE in a nutshell

What site reliability engineering is, where it came from, and how it works at Acme.

<!--
Session goal: by the end, people can explain what SRE is and the problem it solves, name its core tenets, say how it relates to DevOps, and know who to ask for help at Acme.

This is the first session of the curriculum. Many people in the room will have heard "SRE" as a job title. The point of today is that it's a set of practices any team can use.

Session 2, "Embracing risk", follows on from this one.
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
Read the four objectives out. Come back to them in "Check yourself" at the end.

Say up front: there's a small exercise at the end, to try on your own team's work this week.
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Who keeps production running? | 5 |
| Part 1 · Where SRE came from | 10 |
| Part 2 · The core tenets | 10 |
| Part 3 · SRE and DevOps, and SRE at Acme | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Say the last line out loud: Acme isn't Google, so its numbers and details will differ, but the principles are the same. It answers "that's fine for Google, but we're not Google" before anyone has to ask it.

Don't read the table. Say: three parts, ten minutes each, and plenty of time for questions.

Then point at "How we'll work with you": we want to keep teams shipping fast and remove friction, every default comes with its reasoning, and if one doesn't work for a team we want to hear it.
-->

---

# Who keeps production running?

<Activity minutes="3" kind="predict" title="Answer first">In your organisation, who is responsible for keeping production reliable? Shout out an answer.</Activity>

<div class="grid grid-cols-[1fr_auto_1fr] gap-6 mt-4 items-stretch">

<Card v-click title="Developers" icon="i-carbon-flash" tone="accent">

Paid to **ship features**. Every change is progress.

</Card>

<div v-click class="flex flex-col items-center justify-center text-muted"><span class="i-carbon-firewall-classic text-4xl" /><span class="eyebrow mt-1 text-muted">the wall</span></div>

<Card v-click title="Operations" icon="i-carbon-security" tone="primary">

Paid to **keep it stable**. Every change is a risk.

</Card>

</div>

<div v-click class="mt-5 text-xl text-center">
Same service, <b>opposite incentives</b>. Who wins?
</div>

<!--
Start with the activity: ask the room who is responsible for production reliability here. Take two or three answers before clicking anything.

Then click through the classic split. Developers are rewarded for change; operations are rewarded for stability. Put a wall between them and each side starts protecting itself: launch reviews, change freezes, "throw it over the wall".

Ask: who wins? The honest answer is usually "whoever shouts loudest, until the next outage". SRE is one answer to this conflict, and the rest of the session explains how.
-->

---
layout: section
part: "Part 1 · Where SRE came from"
---

# Part 1

## Where SRE came from

<!--
About 10 minutes for this part: how Google started SRE, and the one rule that makes it work.
-->

---

# Operations as a software problem

<div class="grid grid-cols-2 gap-8 mt-4">

<Card title="The traditional way" icon="i-carbon-user-multiple" tone="muted">

- Hire system administrators to run what developers build
- More traffic and more services mean **more people**
- Operations work grows with the service

</Card>

<Card v-click title="Google's answer, from 2003" icon="i-carbon-settings">

- Ask **software engineers** to run production
- They write software to do the operations work
- The service can grow **faster than the team**

</Card>

</div>

<div v-click class="mt-4 text-lg text-center">
SRE treats running a service as an <b>engineering problem</b>, not a staffing problem.
</div>

<Activity v-click minutes="2" kind="pairs" class="mt-4">In your team, does operational work grow as the service grows? Name one example.</Activity>

<!--
Activity (2 minutes, pairs): listen for examples like "every new partner means a manual setup step" or "more traffic, more pages". Those are exactly the work SRE tries to engineer away. Take one or two answers.

The traditional model is easy to understand and easy to hire for. Its problem is that the cost grows with the service: twice the traffic, twice the manual work, twice the people. And it builds the wall from the opening slide.

Google started SRE in 2003, when Ben Treynor Sloss was asked to run a production team and staffed it with software engineers. Their instinct was to automate anything they had to do twice.

The key idea: if operations work grows in step with the service, you've designed the work badly. Engineers should be making the service easier to run, not just running it.
-->

---

# The 50% rule

<div class="flex h-14 rounded-lg overflow-hidden font-bold mt-6 text-[var(--sre-on-primary)]">
  <div class="flex items-center justify-center bg-[var(--sre-primary)]" style="width:50%">Engineering: at least 50%</div>
  <div class="flex items-center justify-center bg-[var(--sre-accent)]" style="width:50%">Operations: at most 50%</div>
</div>

<div class="grid grid-cols-2 gap-8 mt-8">
<div v-click>

### What counts as operations
- Tickets and manual requests
- On-call and incident response
- Repetitive manual tasks: **toil**

</div>
<div v-click>

### When it goes over
- The extra operational work goes back to the **development team**
- Developers join the on-call rotation
- The team fixes the causes, then takes the work back

</div>
</div>

<Callout v-click kind="key">The cap keeps time free to make the service better, not just keep it running.</Callout>

<!--
This is the practice that makes SRE work. SREs spend at most about half their time on operational work. The rest goes on engineering: automation, reliability fixes, better tooling.

When operational work goes over the cap, it doesn't get absorbed silently. It flows back to the development team: tickets and bugs go to them, developers join on-call. That gives everyone a reason to fix the underlying problems.

You don't need an SRE job title to use this. Any team can measure how much of its time goes on operational work, and act when it's too much. The Toil and automation module covers how.
-->

---
layout: section
part: "Part 2 · The core tenets"
---

# Part 2

## The core tenets

<!--
About 10 minutes: the handful of practices that SRE teams are responsible for. Each one has its own module later in the curriculum.
-->

---

# Reliability is a feature, with a budget

<div class="grid grid-cols-3 gap-4 mt-6">

<Card v-click title="SLOs" icon="i-carbon-target">

A **target** for how reliable a service needs to be, measured the way users feel it.

</Card>

<Card v-click title="Error budget" icon="i-carbon-wallet" tone="accent">

The **failure we can afford** below 100%. Spend it on releases and experiments.

</Card>

<Card v-click title="Change velocity" icon="i-carbon-rocket">

Ship as fast as you like, **as long as** the SLO is met.

</Card>

</div>

<div v-click class="mt-8 text-lg text-center">
100% is the wrong target. Session 2, <b>Embracing risk</b>, explains why.
</div>

<!--
One of SRE's tenets is pursuing maximum change velocity without breaking the service's SLO. That's the answer to the opening slide's conflict: instead of developers and operations arguing, they agree a target in advance.

The SLO says how reliable is reliable enough. The error budget is the gap between that and 100%. While there's budget left, ship. When it's gone, slow down and fix reliability.

Don't go deep here: session 2 covers risk and error budgets, and the Service level objectives module covers SLOs properly.
-->

---

# Measure, respond, change safely

<div class="text-sm">

| Tenet | What it means |
|---|---|
| <span v-click="1">**Monitoring**</span> | <span v-click="1">Software watches the service. Humans only see alerts that need action now</span> |
| <span v-click="2">**Emergency response**</span> | <span v-click="2">Restore service fast. Practised playbooks cut repair time roughly threefold</span> |
| <span v-click="3">**Change management**</span> | <span v-click="3">About 70% of outages come from changes: roll out gradually, detect fast, roll back safely</span> |
| <span v-click="4">**Capacity planning**</span> | <span v-click="4">Forecast demand, provision ahead of it, and test that it holds</span> |
| <span v-click="5">**Efficiency**</span> | <span v-click="5">Use resources well: capacity costs money</span> |

</div>

<Activity v-click="6" minutes="2" kind="solo" class="mt-4">Which of these five does your team do least well today? Each has its own module.</Activity>

<!--
The rest of the tenets, from chapter 1 of the SRE book. Click through one at a time.

Activity (2 minutes, solo): people pick one. Ask for a show of hands per tenet. It tells you which modules the room wants next, and helps people see the curriculum as a menu, not a course to sit through.

Two numbers worth saying out loud, both from Google's experience:
- Writing down playbooks ahead of time gives roughly a threefold improvement in time to repair.
- Roughly 70% of outages come from changes to a live system. That's why gradual rollouts and fast rollback matter so much.

Point out the pattern: measure what users experience, respond quickly when it goes wrong, and make change safe. The Monitoring and alerting, Managing incidents, Releasing safely and Capacity planning modules each take one of these further.
-->

---
layout: section
part: "Part 3 · SRE and DevOps, and SRE at Acme"
---

# Part 3

## SRE and DevOps, and SRE at Acme

<!--
About 10 minutes: how SRE relates to the DevOps ideas most people already know, and how it works here.
-->

---

# SRE implements DevOps

<div class="text-sm">

| DevOps says… | SRE does it by… |
|---|---|
| <span v-click="1">Break down the silos</span> | <span v-click="1">**Shared ownership:** developers and SREs run the service together</span> |
| <span v-click="2">Accidents are normal</span> | <span v-click="2">**Blameless postmortems,** and error budgets that expect some failure</span> |
| <span v-click="3">Change should be gradual</span> | <span v-click="3">**Small releases,** canaries and fast rollback</span> |
| <span v-click="4">Tooling and culture go together</span> | <span v-click="4">**The same tools** for everyone, whatever their job title</span> |
| <span v-click="5">Measurement is crucial</span> | <span v-click="5">**SLOs,** and decisions made on data</span> |

</div>

<Callout v-click="6" kind="note">DevOps is a set of principles; SRE is one concrete way to practise them. You don't need an "SRE" job title to use SRE practices.</Callout>

<Activity v-click="7" minutes="2" kind="room" class="mt-3">Which row does your team already do? Which is missing?</Activity>

<!--
Activity (2 minutes, whole room): most teams already do several rows. Point that out: SRE builds on what they do, it isn't a new regime.

People often ask whether SRE and DevOps are competitors. Google's SRE workbook answers with a programmer's joke: SRE is a class that implements the DevOps interface. DevOps describes what good looks like; SRE is a specific, opinionated way to get there.

Click through the five DevOps ideas and SRE's practice for each.

The callout is the main point for this audience: these are practices, not a job title. Any team at Acme can use them, and this curriculum is about how.
-->

---

# How SRE works at Acme

<div class="grid grid-cols-2 gap-4 mt-2">

<Card v-click title="Your team owns its service" icon="i-carbon-group">

Reliability is part of the job of the team that builds the service, not a separate team's.

</Card>

<Card v-click title="Your department's SRE helps" icon="i-carbon-user-favorite" tone="accent">

Each department has an SRE for advice, reviews and a second opinion on SLOs.

</Card>

<Card v-click title="The tools do the legwork" icon="i-carbon-machine-learning-model">

The Acme AI skill, the Datadog MCP and the Backstage SLO generator. Everything ends up in Pulumi.

</Card>

<Card v-click title="The policies set shared defaults" icon="i-carbon-rule" tone="muted">

The SLO policy on the Acme wiki sets Acme's shared guidance on SLOs and error budgets.

</Card>

</div>

<Placeholder v-click label="To add: how to reach your department's SRE">

- TODO (maintainers): the list of departments and their SREs, and the channel to ask in

</Placeholder>

<!--
This is the Acme part. The message: SRE here isn't a team you hand your service to. Your team owns its service; your department's SRE helps; the tools do the heavy lifting; the policies set shared defaults, each with its reasoning.

Name the department SREs in the room if you can.

The tools are the same ones the Service level objectives module uses: the Acme AI skill (which uses the Datadog MCP and writes Pulumi in Acme's format), and the Backstage SLO generator. Whatever is generated, it ends up managed in Pulumi.

TODO (maintainers): replace the placeholder with how to find your department's SRE, and check that the description of the engagement model matches how Acme works.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Reliability is engineering work: fund it like features, not with headcount |
| **Engineering managers** | Watch how much of your team's week goes on operational work, and protect the rest |
| **Software engineers** | Your team owns its service: SRE practices are tools you can use, not a separate job |
| **Data engineers** | The same ideas apply to pipelines: measure what your data's users feel |
| **SREs and platform engineers** | You're the bridge: help teams adopt the practices, starting where it hurts most |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">List the operational work your team did last week: tickets, pages, manual tasks. How much of the week was it, and which of it could a computer have done?</Callout>

<div class="mt-6 text-muted">
Keep the list: session 2 and the Toil and automation module use it.
</div>

<QrCode deck="sre-foundations/session-1" />

<!--
The exercise should take under an hour. A rough list is fine: the point is to see how much time goes on operational work, and to compare it with the 50% rule.

If someone asks "what counts as operational work?", the answer is anything from the "What counts as operations" list on the 50% rule slide.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What problem was SRE invented to solve?" icon="i-carbon-help"><div v-click class="text-muted">Operations work that grows with the service, and developers and operations pulling in opposite directions.</div></Card>
<Card title="2. What does the 50% rule protect?" icon="i-carbon-help"><div v-click class="text-muted">Time for engineering: at least half the time goes on making the service better, not just running it.</div></Card>
<Card title="3. Do you need an SRE job title to do SRE?" icon="i-carbon-help"><div v-click class="text-muted">No. It's a set of practices. At Acme, your team owns its service and your department's SRE helps.</div></Card>
</div>

<!--
Ask each question, wait for answers from the room, then reveal. Recalling an answer fixes it far better than hearing it again.

Then point at the next session: "Next time: how reliable should a service be? Hint: not 100%." A week later, send the three questions again.
-->

---

# Further reading

<SreRef book="sre-book" ch="1" slug="introduction" title="Introduction" />

<SreRef book="workbook" ch="1" slug="how-sre-relates" title="How SRE Relates to DevOps" />

<div class="mt-6">

- **SLO policy on the Acme wiki:** Acme's shared guidance on SLOs and error budgets
- **Next session:** Embracing risk

</div>

<Placeholder label="To add: Acme links">

- TODO (maintainers): links to the department's SRE list and the SLO policy

</Placeholder>

<!--
An appendix: don't present it. Share it in the follow-up email.

Chapter 1 of the SRE book is short and readable, and covers everything in this session. The workbook's chapter 1 is the source of the DevOps comparison.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · SRE in a nutshell

<!--
Seven minutes of questions. Common ones:

- "Is SRE just ops with a new name?" No: the 50% rule and error budgets change what the team works on and how decisions are made.
- "Do we need SREs to do SRE?" The practices work in any team. Your department's SRE is the person who knows how Acme's production really behaves: they make it much easier, and their work is what keeps the platform every team ships on running.
- "How is this different from platform engineering?" Platform teams build shared tools; SRE is about running services reliably. They overlap, and many tools serve both.

If you don't know an answer, say so and follow up.
-->
