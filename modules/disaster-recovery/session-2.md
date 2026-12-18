---
theme: sre-education
title: "Disaster recovery and resilience testing: Testing resilience"
module: "Disaster recovery and resilience testing"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Testing resilience

Choosing a test, injecting failure safely, and exercises that test people and plans as well as systems.

<!--
Session goal: by the end, people can choose the right kind of resilience test, plan a failure test safely, run a disaster recovery exercise that tests people and plans as well as systems, and say what DORA's testing programme asks for.

Who it's for: software engineers and tech leads who own a service (the Service owner add-on), data engineers, and SREs and platform engineers. Managing incidents (session 3) introduces game days; this session goes further.
-->

---

# What you'll be able to do

<v-clicks>

- Choose the right kind of resilience test for what you need to learn
- Plan a failure test safely: hypothesis, blast radius, stop criteria
- Run a disaster recovery exercise that tests people and plans, not just systems
- Say what DORA's testing programme asks for, and how this practice provides it

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Does failover work? | 5 |
| Part 1 · A ladder of tests | 10 |
| Part 2 · Injecting failure | 10 |
| Part 3 · Disaster recovery exercises | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": department SREs can help plan a first failure test, if asked.
-->

---

# Does failover work?

<Activity minutes="3" kind="predict" title="Predict">Your database has a standby in another zone, and failover is switched on. Nobody has ever used it. The primary's zone goes down. What happens?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="It fails over, and nobody notices" icon="i-carbon-checkmark-outline" tone="muted" />
<Card title="It fails over, but the service doesn't reconnect" icon="i-carbon-connection-signal-off" tone="muted" />
<Card title="We'd find out on the day" icon="i-carbon-help" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">A failover nobody has tried is a hypothesis. This session is about testing it before the day.</div>

<!--
Start with recall: ask the room for the difference between the recovery point and the recovery time, from session 1. Take one answer, then move on.

Take a vote. The second option is one way failover goes wrong: the database switches, but the application holds connections to the old address, caches the old DNS answer, or has no retry on reconnect. Nobody knows which until it's tried.
-->

---
layout: section
part: "Part 1 · A ladder of tests"
---

# Part 1

## A ladder of tests

<!--
About 10 minutes: the kinds of test, and what DORA asks of testing.
-->

---

# From talking to breaking

<div class="text-sm">

| Kind of test | What it touches | What it finds |
|---|---|---|
| **Audit** | Nothing: you look | Backups that don't run, alerts that go nowhere |
| **Tabletop** | Nothing: you talk it through | Gaps in plans, roles and playbooks |
| **Failure test, not in production** | A test environment | How the software fails and recovers |
| **Failure test in production** | A small part of production | What only real traffic and real dependencies show |
| **Disaster recovery exercise** | Many teams, at once | Whether people, plans and systems work together |

</div>

<Callout v-click kind="tip">Climb one rung at a time. Each step down the table is more realistic and riskier.</Callout>

<!--
The kinds come from chapter 16 of Building Secure and Reliable Systems ("Disaster Planning"): auditing automated systems, non-intrusive tabletops, and testing response in production environments, from single systems up to system-wide tests.

Managing incidents (session 3) covers tabletops and the wheel of misfortune. This session is about the rungs below them.

Start where the team is. A team that has never done a tabletop gains more from one than from breaking production. A team that has run several tabletops will learn more from a real failure test.
-->

---

# What DORA asks of testing

<div class="grid grid-cols-3 gap-4 mt-2 text-sm">
<Card v-click title="A testing programme" icon="i-carbon-list-checked" eyebrow="Article 24">Risk-based, run by testers independent of the work, with every finding prioritised and fixed.</Card>
<Card v-click title="Every year" icon="i-carbon-calendar" eyebrow="Article 24">Tests on all systems that support critical or important functions, at least yearly.</Card>
<Card v-click title="Kinds of test" icon="i-carbon-flow" eyebrow="Article 25">Among others: scenario-based, performance and end-to-end tests.</Card>
</div>

<div v-click>

<Activity minutes="3" kind="pairs">Which rungs of the ladder does your team already climb? Which one would give you the most confidence next?</Activity>

</div>

<!--
The cards paraphrase Regulation (EU) 2022/2554. Article 24(1) asks entities other than microenterprises for a sound and comprehensive digital operational resilience testing programme. 24(3): risk-based. 24(4): tests by independent parties, internal or external. 24(5): procedures to prioritise, classify and remedy every issue the tests reveal. 24(6): appropriate tests on all ICT systems and applications supporting critical or important functions at least yearly. Article 25(1) lists the kinds of test, including scenario-based tests, performance testing and end-to-end testing, alongside security tests such as vulnerability scans and penetration tests.

Article 26 adds threat-led penetration testing at least every three years, for the entities their supervisors identify. That is security testing, out of scope here.

How to say it: a team's game days and restore drills, written up, are the kind of evidence this programme needs. "Independent" doesn't have to mean another company: internal testers count if they're independent of the work and conflicts of interest are avoided (Article 24(4)).

In the activity, listen for teams that already test and don't write it up: that's the cheapest gap to close.

DORA applies to financial firms in the EU. Where it doesn't apply, the cards still describe a sound testing programme.

TODO (maintainers): whether any regulation or contract asks Ámbar for a testing programme, who runs it, and how a team's own tests feed into it.
-->

---
layout: section
part: "Part 2 · Injecting failure"
---

# Part 2

## Injecting failure

<!--
About 10 minutes: a failure test, planned, and what to inject.
-->

---

# A failure test, planned

<div class="text-sm">

| Step | Example: the booking service (illustrative) |
|---|---|
| **Steady state** | Quote success and latency SLIs, as they are now |
| **Hypothesis** | If the price cache is down, bookings still succeed from the database, slower |
| **Blast radius** | One instance in a test environment; later, a small share of production traffic |
| **Stop criteria** | Booking errors rise, or the SLO's burn-rate alert fires: stop at once |
| **The off switch** | One command that removes the fault, tried before the test starts |
| **Who to tell** | The team, its department SRE, and anyone who depends on the service |

</div>

<!--
A worked example. The service and the cache are illustrative.

The shape follows chapter 8 of Building Secure and Reliable Systems: start with something small (a little latency), then step towards a full outage, and have a reliable way to cancel the fault quickly and safely. Chapter 17 of the SRE book makes the same case for testing: passing tests don't prove reliability, but a failing test proves its absence, and it's cheaper to find out now.

Point at the hypothesis: it's a sentence anyone can disagree with before the test. If the result surprises the team, the test was worth running.

The game-day-planner AI skill writes this plan from the service's architecture. It never injects a failure: people run the test.

TODO (maintainers): Ámbar's tools for injecting faults, if any, and the default for testing in production: who to involve and how to announce it.
-->

---

# What to inject

<div class="grid grid-cols-3 gap-4 mt-2 text-sm">
<Card v-click title="Lose something" icon="i-carbon-close-outline">An instance, a zone, a dependency.</Card>
<Card v-click title="Slow something" icon="i-carbon-time">Add latency to a call. Slow often hurts more than down.</Card>
<Card v-click title="Break something" icon="i-carbon-warning-alt">Errors from a dependency, an expired certificate, a full disk.</Card>
</div>

<div v-click>

<Activity minutes="3" kind="pairs">Write a hypothesis for one failure of your service: "If X fails, we expect Y, and users see Z."</Activity>

</div>

<!--
"Lose something" is the easiest to set up, so it makes a good first test. Slow dependencies are where cascades start (Handling overload, session 2). Expired certificates and credentials cause outages, and they're easy to rehearse.

In the activity, push pairs for the "users see" part. A hypothesis that says only "the service stays up" can't be wrong, so it can't teach anything.

Google runs failure injection continuously: chapter 14 of Software Engineering at Google says teams there run thousands of chaos tests a week. That's Google's scale. A team here can start with one planned test.
-->

---
layout: section
part: "Part 3 · Disaster recovery exercises"
---

# Part 3

## Disaster recovery exercises

<!--
About 10 minutes: exercises across teams, and turning findings into fixes.
-->

---

# Exercises that test people too

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **A scenario across teams:** a zone, a supplier, a key system lost
- **People and plans, not just systems:** who leads, who decides, who's away
- **Everyone knows it's a test,** and anyone can stop it
- **A small team runs it,** and watches what happens

</v-clicks>

</div>
<div v-click>

<Card title="Google's DiRT" icon="i-carbon-earth" tone="muted">An annual exercise, with faults injected at very large scale. One test checked that emergency access worked when the normal access controls were down.</Card>

</div>
</div>

<!--
Google's Disaster Recovery Testing (DiRT) is described in chapter 14 of Software Engineering at Google and chapter 16 of Building Secure and Reliable Systems. Examples from Google: a test of break-glass credentials when the normal access-control services were down, a 2019 exercise around a major earthquake in the San Francisco Bay Area, and cycling power to whole datacentre buildings. Ámbar isn't Google: borrow the shape, not the scale.

People and plans: chapter 16 suggests testing what happens when specific people are unavailable. Chapter 17 ("Crisis Management") is about taking command of an incident: an exercise is a safe place to practise the incident commander role.

DORA's Article 11(6) asks for the continuity and recovery plans to be tested at least yearly, including switchover scenarios. A cross-team exercise is one way to do it.

TODO (maintainers): whether Ámbar runs a cross-team disaster recovery exercise today, who organises it, and how teams join.
-->

---

# Findings into fixes

<div class="text-sm">

| Finding (illustrative) | What it cost in the exercise |
|---|---|
| The restore took 6 hours; the recovery time objective is 1 hour | The function was down five hours too long |
| The playbook's link to the restore procedure was broken | 20 minutes finding it |
| Only one person knew the failover command, and they were "away" | The failover waited for someone to work it out |

</div>

<div v-click>

<Activity minutes="2" kind="room">Which would you fix first, and why?</Activity>

</div>

<!--
The findings are illustrative. They're about systems and plans: the third is a gap in the playbook and the tooling, not a person's fault.

There's no single right answer. Listen for reasons: the restore misses its objective by the most; the broken link is cheapest to fix; the single expert is a risk on every bad day. One approach: fix the cheap one today, and plan the big one.

Then the follow-up: write it up like a short postmortem, track each fix to closure, and test again to show it worked. DORA's Article 24(5) asks for exactly this: prioritise, classify and fix every issue a test reveals, and check that it's fixed.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Sponsor a yearly cross-team exercise, and ask what it found and what was fixed |
| **Engineering managers** | Make room for a failure test each quarter, and for fixing what it finds |
| **Software engineers** | Write a hypothesis for one failure of your service, and plan the test |
| **Data engineers** | Test a pipeline against a late or missing source, and a restore of its output |
| **SREs and platform engineers** | Help teams climb the ladder, and test the platform's own failovers first |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.

"Each quarter" for managers is a suggestion to start a habit, not a standard.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Take the hypothesis you wrote today. Add the blast radius, the stop criteria and the off switch, and share it with your team.</Callout>

<QrCode deck="disaster-recovery/session-2" />

<!--
The task is the plan, not the test. Writing it down and sharing it starts the conversation. Department SREs can review the plan with the team, if asked.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Why climb the ladder one rung at a time?" icon="i-carbon-help"><div v-click class="text-muted">Each rung is more realistic and riskier. The earlier ones find cheap gaps first.</div></Card>
<Card title="2. What does a failure test need before it starts?" icon="i-carbon-help"><div v-click class="text-muted">A hypothesis, a small blast radius, stop criteria, a tried off switch, and the right people told.</div></Card>
<Card title="3. What does a disaster recovery exercise test that a failure test doesn't?" icon="i-carbon-help"><div v-click class="text-muted">People and plans across teams: who leads, who decides, and what happens when someone's away.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="bsrs" ch="16" title="Disaster Planning" />

<SreRef book="bsrs" ch="8" title="Design for Resilience" />

<SreRef book="sre-book" ch="17" slug="testing-reliability" title="Testing for Reliability" />

<SreRef book="swe-book" ch="14" title="Larger Testing" />

<SreRef book="bsrs" ch="17" title="Crisis Management" />

<div class="mt-3 text-sm">

[Regulation (EU) 2022/2554, the Digital Operational Resilience Act, on EUR-Lex](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng): Articles 24 to 26.

</div>

<!--
An appendix: share it in the follow-up email. Chapter 14 of Software Engineering at Google has the section on disaster recovery and chaos engineering.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Testing resilience

<!--
Likely questions:

- "Isn't testing in production reckless?" Not testing means the first test is the real outage, with no stop button. Start in a test environment and climb from there.
- "Is this chaos engineering?" Failure injection is the core of it. The name matters less than the plan: hypothesis, blast radius, stop criteria.
- "Does our test count for DORA?" Where DORA applies, it can be evidence, if it's written up and its findings are tracked. TODO (maintainers): whether any such rules apply at Ámbar, and who decides what counts.
- "We don't have time." A tabletop touches no systems and still finds real gaps. Start there.
-->
