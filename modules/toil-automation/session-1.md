---
theme: sre-education
title: "Toil and automation: Recognising toil"
module: "Toil and automation"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Recognising toil

What toil is, how to measure it, and why too much of it hurts teams and services.

<!--
Session goal: by the end, people can define toil and tell it apart from other operational work, measure how much of it a team does, explain why too much of it hurts, and choose which toil to tackle first.

If the room has done "What SRE is", remind them of the 50% rule: this session is about the half of the work that rule caps. Session 2, "Automating it away", follows on.
-->

---

# What you'll be able to do

<v-clicks>

- Define toil, and tell it apart from other operational work
- Measure how much toil a team does
- Explain why too much toil hurts teams and services
- Choose which toil to tackle first

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".

Tell people the exercise at the end is a toil log for their own team: session 2 uses it.
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Groundhog day | 5 |
| Part 1 · What toil is | 10 |
| Part 2 · Measuring toil | 10 |
| Part 3 · Why it matters | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Don't read the table. Three parts, ten minutes each, then questions.

Then point at "How we'll work with you": we want to keep teams shipping fast and remove friction, every default comes with its reasoning, and if one doesn't work for a team we want to hear it.
-->

---

# Groundhog day

<Activity minutes="3" kind="predict" title="Guess first">How much of your last week went on work you also did the week before? Write a percentage, and one example.</Activity>

<div class="grid grid-cols-2 gap-4 mt-4">
<Card v-click title="Restarting the stuck worker" icon="i-carbon-restart" tone="muted">Again. It's in the runbook.</Card>
<Card v-click title="Granting access on request" icon="i-carbon-password" tone="muted">A ticket, a click, a reply.</Card>
<Card v-click title="Renewing a certificate by hand" icon="i-carbon-certificate" tone="muted">Every few months, from memory.</Card>
<Card v-click title="Copying release notes around" icon="i-carbon-copy" tone="muted">Into three different places.</Card>
</div>

<div v-click class="mt-4 text-center text-muted text-sm">Illustrative examples. Yours will be better.</div>

<!--
Run the activity first: people write a percentage and an example. Collect two or three answers from the room, and write them down: you'll come back to them in Part 1 to check them against the definition.

Then click through the illustrative examples if the room is slow to start. Everyone recognises at least one.

The point: everyone does work like this, and nobody planned to.
-->

---
layout: section
part: "Part 1 · What toil is"
---

# Part 1

## What toil is

<!--
About 10 minutes: Google's definition of toil, and what doesn't count.
-->

---

# The definition

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card v-click title="Manual" icon="i-carbon-touch-1">A person has to do it, even if they only run a script.</Card>
<Card v-click title="Repetitive" icon="i-carbon-renew">You've done it before, and you'll do it again.</Card>
<Card v-click title="Automatable" icon="i-carbon-bot">A machine could do it just as well.</Card>
<Card v-click title="Tactical" icon="i-carbon-warning-alt">Interrupt-driven and reactive, not planned.</Card>
<Card v-click title="No enduring value" icon="i-carbon-subtract-alt">Afterwards, the service is no better than before.</Card>
<Card v-click title="Grows with the service" icon="i-carbon-growth" tone="accent">Twice the traffic or customers, twice the work.</Card>
</div>

<div v-click class="mt-6 text-center">The more of these a task has, the more it's <b>toil</b>.</div>

<!--
This is the definition from chapter 5 of the SRE book: toil is work tied to running a production service that tends to be manual, repetitive, automatable, tactical, without enduring value, and that grows as the service grows.

Click through the six. Then go back to the examples the room gave in the hook and test one or two against the list.

The last property matters most: work that grows with the service will eventually swallow the team. That's why the 50% rule exists.

Toil isn't all-or-nothing. A task can tick four of the six boxes. The more it ticks, the more it's toil.
-->

---

# What isn't toil

<div class="grid grid-cols-2 gap-6 mt-4">

<Card v-click title="Overhead" icon="i-carbon-calendar" tone="muted">

Meetings, planning, goal-setting, HR paperwork. Necessary, but not tied to running a service.

</Card>

<Card v-click title="Grungy work with lasting value" icon="i-carbon-clean" tone="ok">

Cleaning up alert rules, a painful migration that removes a whole class of problem. Dull, but the service is **better afterwards**.

</Card>

</div>

<Callout v-click kind="key" title="The test">After you've done it, is the service permanently better? If not, it's probably toil.</Callout>

<Activity v-click minutes="3" kind="pairs" title="Sort these" class="mt-4">Restarting a stuck worker · a quarterly planning meeting · migrating off a deprecated library. Toil, overhead, or lasting value?</Activity>

<!--
Two things often get mislabelled as toil.

Overhead is work that isn't about running a service at all: meetings, planning, HR. It has to be done, but you can't automate a performance review.

Some engineering work is tedious but leaves the service better: cleaning up alerts, finishing a migration. That's not toil, because it has lasting value.

The test on the callout is the one to remember. "Work I don't enjoy" isn't the test.

Activity (3 minutes, pairs): the answers are toil, overhead, and lasting value. The migration is the one people argue about: it's tedious, but the service is better afterwards.

The SRE book is clear that a small amount of toil isn't a problem. Some people like predictable, low-stress tasks. The trouble starts when there's a lot of it.
-->

---
layout: section
part: "Part 2 · Measuring toil"
---

# Part 2

## Measuring toil

<!--
About 10 minutes: where toil hides, and how to put a number on it. You can't reduce what you don't measure.
-->

---

# Finding it

<div class="grid grid-cols-2 gap-8 mt-2">
<div>

### Where toil hides

<v-clicks>

- **Business processes:** access requests, reports, sign-offs
- **Production interrupts:** restarts, full disks, stuck jobs
- **Release shepherding:** babysitting deploys step by step
- **Migrations** done by hand, service by service
- **Troubleshooting** systems nobody understands

</v-clicks>

</div>
<div v-click>

### Where the evidence is

- Tickets and requests
- Pages and alerts
- Chat: "can you just…?"
- A week of the team logging what it does

<Placeholder label="To add: Acme data sources">

- TODO (maintainers): where Acme teams can find ticket and page data

</Placeholder>

</div>
</div>

<!--
The left column is a short version of the workbook's list of common kinds of toil (chapter 6). Ask the room which one costs their team most.

The right column is where to find evidence. Tickets and pages give you numbers. Chat requests are often invisible, which is why a simple self-reported log for one week is so useful.

TODO (maintainers): point to Acme's ticket and paging data, so teams can measure without starting from scratch.
-->

---

# Sizing it

<div class="text-sm">

| Task <span class="text-subtle">(illustrative)</span> | How often | Time each | Hours a week | Grows with… |
|---|---|---|---|---|
| <span v-click="1">Restart the stuck worker</span> | <span v-click="1">4 a week</span> | <span v-click="1">20 min</span> | <span v-click="1">1.3</span> | <span v-click="1">Traffic</span> |
| <span v-click="2">Grant access on request</span> | <span v-click="2">15 a week</span> | <span v-click="2">10 min</span> | <span v-click="2">2.5</span> | <span v-click="2">Headcount</span> |
| <span v-click="3">Shepherd a release</span> | <span v-click="3">5 a week</span> | <span v-click="3">45 min</span> | <span v-click="3">3.8</span> | <span v-click="3">Release frequency</span> |

</div>

<v-clicks at="4">

- Add it up: **how close to 50% are you?** Track it every quarter
- **Toil that grows is the toil to fix first**

</v-clicks>

<Activity v-click="6" minutes="2" kind="solo" class="mt-3">Size one toil task of your own: how often, how long, and what makes it grow?</Activity>

<!--
The numbers are illustrative: a made-up team. What matters is the shape: how often, how long, and what makes it grow.

Three columns are easy to fill in from a week's log. The last one, "grows with…", needs a moment's thought, and it's the one that decides priorities. Toil that grows with traffic will double when traffic does.

Measuring doesn't need to be precise. A rough number, tracked over time, is enough to make the case for fixing it.

Activity (2 minutes, solo): people fill in one row for their own team. Invite one or two volunteers to read theirs out. It's a rehearsal for this week's toil log.
-->

---
layout: section
part: "Part 3 · Why it matters"
---

# Part 3

## Why it matters

<!--
About 10 minutes: what too much toil does to people and to teams, and how to keep it in check.
-->

---

# The cost of toil

<div class="grid grid-cols-2 gap-6 mt-4">

<Card v-click title="For people" icon="i-carbon-user" tone="danger">

- **Career stagnation:** nobody gets promoted for restarting workers
- **Low morale and burnout**
- Mistakes: repetitive manual work is where errors happen

</Card>

<Card v-click title="For the team" icon="i-carbon-group" tone="danger">

- **Slower progress:** engineering time gets squeezed out
- **It sets a precedent:** take on toil and others send you more
- **People leave** for work they find more rewarding

</Card>

</div>

<div v-click class="mt-5 text-lg text-center">
Toil invites more toil. Left alone, it <b>grows until it fills the team</b>.
</div>

<Activity v-click minutes="2" kind="pairs" class="mt-3">Which of these costs is your team feeling most? What's causing it?</Activity>

<!--
From chapter 5 of the SRE book. The costs to individuals are easy to see. The costs to the team are slower but worse.

The precedent point lands with engineering managers: if your team quietly absorbs manual work, other teams learn to send it to you. The more you do, the more you get.

The closing line is the reason the 50% cap exists.

Activity (2 minutes, pairs): keep it about systems and habits, not people. "Slower progress" is the usual answer.
-->

---

# Keeping it in check

<div class="grid grid-cols-2 gap-8 mt-2">
<div>

### Set a limit

<v-clicks>

- SRE caps operational work at **about 50%**
- Google's SREs report spending around **a third** of their time on toil
- Agree a limit for your team, and measure against it

</v-clicks>

</div>
<div v-click>

### Pick what to tackle

1. **Stop doing it.** Does anyone still need it?
2. **Let people serve themselves** instead of asking you
3. **Engineer it out** of the system
4. **Automate it:** session 2

</div>
</div>

<Callout v-click kind="tip">Start with the toil that grows fastest, or that goes wrong most often.</Callout>

<!--
Two halves: set a limit, then choose what to fix.

The numbers are Google's, from chapter 5: the cap is 50%, and surveys of Google SREs found toil averaging around a third of their time. They're a reference point, not an Acme target. Each team should agree its own limit.

The right column is in order of preference, from the workbook's strategies. Before automating anything, ask whether the task needs doing at all. Then whether the people asking could do it themselves. Then whether the system could be changed so the task disappears. Automation comes last, and session 2 covers it.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Toil grows with the business: funding its removal buys speed later |
| **Engineering managers** | Track your team's toil each quarter, and act when it creeps towards half |
| **Software engineers** | Log the repetitive work you do: it's the evidence for fixing it |
| **Data engineers** | Manual reruns and backfills are toil: count them like any other |
| **SREs and platform engineers** | Measure your own toil first, and treat other teams' tickets as product signals |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Start your team's toil log: list five toil tasks from the last week, with how long each takes, how often it happens, and what makes it grow. Then add to it as the week goes on.</Callout>

<div class="mt-6 text-muted">
Bring it to session 2: we'll decide what to do with the biggest item.
</div>

<QrCode deck="toil-automation/session-1" />

<!--
The log can be a shared spreadsheet or a chat thread. Starting it takes under an hour; adding to it for the rest of the week is enough to see the pattern.

If anyone did the exercise from "What SRE is" (listing last week's operational work), they can start from that list.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What's the quickest test for toil?" icon="i-carbon-help"><div v-click class="text-muted">After you've done it, is the service permanently better? If not, it's probably toil.</div></Card>
<Card title="2. Which toil should you fix first?" icon="i-carbon-help"><div v-click class="text-muted">The toil that grows with the service, or goes wrong most often.</div></Card>
<Card title="3. Before automating a task, what should you ask?" icon="i-carbon-help"><div v-click class="text-muted">Can we stop doing it? Can people serve themselves? Can we engineer it out?</div></Card>
</div>

<!--
Ask each question, wait for answers, then reveal. A week later, send the three questions again.

Then: "Next time, how to automate the toil that's left, and when not to."
-->

---

# Further reading

<SreRef book="sre-book" ch="5" slug="eliminating-toil" title="Eliminating Toil" />

<SreRef book="workbook" ch="6" slug="eliminating-toil" title="Eliminating Toil" />

<div class="mt-6">

- **Next session:** Automating it away

</div>

<Placeholder label="To add: Acme links">

- TODO (maintainers): where Acme teams track toil, tickets and pages

</Placeholder>

<!--
An appendix: don't present it. Share it in the follow-up email.

Chapter 5 of the SRE book is short and is the source of the definition. Chapter 6 of the workbook has the list of kinds of toil and many strategies for reducing it, with case studies.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Recognising toil

<!--
Seven minutes of questions. Common ones:

- "Isn't on-call toil?" Responding to pages is operational work, and the repetitive parts are toil. Investigating a new kind of failure isn't.
- "Is writing a script toil?" No: if it removes future work, it has lasting value. Running the script by hand every week is.
- "My manager wants features, not toil reduction." Use the numbers from your log: hours a week, and the growth trend. That's the case for funding it.

If you don't know an answer, say so and follow up.
-->
