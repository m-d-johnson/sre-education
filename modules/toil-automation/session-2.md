---
theme: sre-education
title: "Toil and automation: Automating it away"
module: "Toil and automation"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Automating it away

What automation is worth, how far to take it, when not to, and how to keep systems simple.

<!--
Session goal: by the end, people can explain what automation is worth beyond saving time, place a task on the scale from manual to autonomous, recognise when automation is a bad idea, and keep systems simple as they're automated.

This follows "Recognising toil". Ask who brought a toil log: you'll use one in the exercise.
-->

---

# What you'll be able to do

<v-clicks>

- Explain what automation is worth, beyond saving time
- Place a task on the scale from manual to autonomous
- Recognise when automation is a bad idea
- Keep systems simple as they are automated

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| The script that ran everything | 5 |
| Part 1 · Why automate | 10 |
| Part 2 · How far to go | 10 |
| Part 3 · Keeping it simple | 10 |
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

# The script that ran everything

<Activity minutes="3" kind="predict" title="Predict">Someone writes a handy script that removes a chore. Four years later, how does the story end?</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-sm">
<Card v-click title="Year 1" icon="i-carbon-sprout" tone="ok">Someone writes a handy script to fix a recurring problem.</Card>
<Card v-click title="Year 2" icon="i-carbon-tree" tone="primary">Everyone uses it. It grows flags, special cases and a cron job.</Card>
<Card v-click title="Year 3" icon="i-carbon-logout" tone="warn">Its author leaves. It still runs, every night, as them.</Card>
<Card v-click title="Year 4" icon="i-carbon-fire" tone="danger">It breaks. Nobody knows what it did, or why.</Card>
</div>

<div v-click class="mt-5 text-xl text-center">Who has a script like this?</div>

<div v-click class="mt-2 text-center text-muted text-sm">A composite story, not a real incident.</div>

<!--
Take two or three predictions first. Then tell the story card by card, ask the question and wait. Most rooms have at least one.

The point isn't that the script was bad. It removed toil, which was right. The trouble is that it became critical without anyone treating it as software: no owner, no tests, no review.

That's today's theme: automation is worth a lot, but it's software, and it needs looking after like software.
-->

---
layout: section
part: "Part 1 · Why automate"
---

# Part 1

## Why automate

<!--
About 10 minutes: what automation buys you, which is more than saved time, and what it costs.
-->

---

# What automation buys

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card v-click title="Consistency" icon="i-carbon-target">A machine does it the same way every time. People skip steps when tired.</Card>
<Card v-click title="A platform" icon="i-carbon-layers">Fix a bug once and every run gets the fix. Others can build on it.</Card>
<Card v-click title="Faster repairs" icon="i-carbon-tool-kit">Common failures are fixed in seconds, not when someone notices.</Card>
<Card v-click title="Faster action" icon="i-carbon-flash">Machines react quicker than people, at any hour.</Card>
<Card v-click title="Time saved" icon="i-carbon-hourglass" tone="muted">The obvious one, and often not the biggest.</Card>
</div>

<div v-click class="mt-6 text-center text-lg">Automation is a <b>force multiplier</b>: it makes good processes better, and bad ones fail faster.</div>

<!--
From chapter 7 of the SRE book. Most people start and end with "it saves time". Click through the others.

Consistency is often the biggest win: manual processes drift, and people under pressure skip steps.

The platform point is the one engineers underrate: once a process is code, fixing it fixes it for everyone, and other tools can build on it.

The closing line sets up the next slide: automation multiplies whatever you give it, including mistakes.
-->

---

# What automation costs

<div class="grid grid-cols-2 gap-6 mt-2">

<Card v-click title="It's software" icon="i-carbon-code" tone="muted">

- It needs an **owner**, **tests** and **review**
- It needs maintaining as the system changes
- It needs monitoring: silent failure is the worst kind

</Card>

<Card v-click title="It fails fast and wide" icon="i-carbon-warning-alt" tone="danger">

A manual mistake hits one machine. An automation bug can hit **all of them**, in seconds.

At Google, decommissioning automation once wiped the disks of far more machines than intended.

</Card>

</div>

<Activity v-click minutes="2" kind="solo" title="Work it out: payback" class="mt-4">A task takes 10 minutes, 3 times a week. Automating it takes 2 days. How long until it pays back?</Activity>

<!--
The cost side. Automation is software, with everything that implies.

The second card is the important one. The SRE book ends its automation chapter with a story: a bug in Google's machine-decommissioning automation sent far more machines than intended to have their disks wiped, and it did so quickly. Recovery took days. Use the story to make the point that automation needs safety limits: rate limits, safety checks on how much it's about to change, and a way to stop it.

Activity (2 minutes, solo): 30 minutes a week saved; 2 days is about 16 hours, so about 32 weeks, ignoring maintenance. Then ask what changes if the task grows with traffic, or if a mistake in it causes an incident: consistency and safety have value beyond the time saved.
-->

---
layout: section
part: "Part 2 · How far to go"
---

# Part 2

## How far to go

<!--
About 10 minutes: automation isn't on or off. There's a scale, and the best end of it is a system that doesn't need the automation at all.
-->

---

# From manual to autonomous

<div class="text-sm mt-2">Example: failing over a database when its primary dies</div>

<div class="grid grid-cols-5 gap-2 mt-4 items-end text-sm">
<div v-click><Card title="1 · Manual" icon="i-carbon-touch-1" tone="danger"><div style="min-height:4.5rem">An engineer fails it over by hand, following a runbook.</div></Card></div>
<div v-click><Card title="2 · My script" icon="i-carbon-laptop" tone="warn"><div style="min-height:6.5rem">One engineer has a failover script on their laptop.</div></Card></div>
<div v-click><Card title="3 · Our script" icon="i-carbon-user-multiple" tone="primary"><div style="min-height:8.5rem">A shared, generic failover tool everyone uses and maintains.</div></Card></div>
<div v-click><Card title="4 · Built in" icon="i-carbon-data-base" tone="primary"><div style="min-height:10.5rem">The database ships with its own failover automation, maintained by its owners.</div></Card></div>
<div v-click><Card title="5 · Autopilot" icon="i-carbon-bot" tone="ok"><div style="min-height:12.5rem">The system notices the failure and fails over by itself. No automation needed.</div></Card></div>
</div>

<!--
This is the scale from chapter 7 of the SRE book, using its own example: database failover.

Click up the staircase. Each step removes toil and risk. Step 2 is the script from the hook: better than manual, but fragile. Step 3 shares it. Step 4 puts the automation with the system it controls, so the people who change the system also change the automation. Step 5 is the goal: a system designed so the automation isn't needed.

The question to ask about any toil: which step is it on, and what's the next one up?
-->

---

# Where Acme stands

<div class="grid grid-cols-2 gap-6 mt-2">

<Card v-click title="Infrastructure as code" icon="i-carbon-code">

Acme manages its Datadog SLOs and alerts with **Pulumi**: reviewed, versioned and repeatable, not clicked by hand.

</Card>

<Card v-click title="AI as a helper" icon="i-carbon-machine-learning-model" tone="accent">

The Acme AI skill drafts code and queries Datadog for you. **AI drafts; you decide:** the team still owns the result.

</Card>

</div>

<Placeholder v-click label="To add: Acme examples">

- TODO (maintainers): an Acme example at each step of the scale, and the shared tools teams should build on
- TODO (maintainers): whether Pulumi is the standard for all infrastructure, or only some

</Placeholder>

<Activity v-click minutes="2" kind="pairs" class="mt-3">Your biggest toil item: which step of the scale is it on? What's one step up?</Activity>

<!--
Ground the scale in Acme. Two things are already true: Datadog SLOs and alerts are managed in Pulumi (the Service level objectives module covers this), and the Acme AI skill helps write code and query Datadog, with the team owning the result.

TODO (maintainers): add real Acme examples for each step of the scale, and say which shared automation teams should use rather than writing their own.

Don't claim more than the slide says until the placeholders are filled.

Activity (2 minutes, pairs): most items are on step 1 or 2. One step up is enough: a shared script beats a script on a laptop.
-->

---
layout: section
part: "Part 3 · Keeping it simple"
---

# Part 3

## Keeping it simple

<!--
About 10 minutes: the best toil to remove is the toil that never needed to exist. Simple systems need less automation.
-->

---

# Boring is good

<div class="grid grid-cols-2 gap-8 mt-2">
<div>

<v-clicks>

- **Essential complexity** comes from the problem itself
- **Accidental complexity** comes from how we built it: remove it
- **Delete code** and features nobody uses: every line is something to maintain
- **Small, simple releases** are easier to understand and roll back

</v-clicks>

</div>
<div v-click>

<Callout kind="key" title="Before you automate">

Ask whether the task should exist at all. Automating unnecessary work just makes it **faster and harder to see**.

</Callout>

</div>
</div>

<!--
From chapter 9 of the SRE book. A reliable system is a boring one: predictable, easy to reason about.

Essential complexity can't be removed: insurance pricing is complicated. Accidental complexity can: three ways of deploying, a cache nobody remembers adding.

The callout links back to session 1's order: stop it, self-serve it, engineer it out, then automate. Automation is the last resort, not the first.
-->

---

# Simplicity as a habit

<div class="text-sm mt-2">Signs a system is getting too complex <span class="text-subtle">(from the SRE workbook)</span>:</div>

<div class="text-sm mt-2">

| Measure | Ask |
|---|---|
| <span v-click="1">**Training time**</span> | <span v-click="1">How long until a new team member can go on-call for it?</span> |
| <span v-click="2">**Explanation time**</span> | <span v-click="2">Can someone explain how it works in a few minutes?</span> |
| <span v-click="3">**Administrative diversity**</span> | <span v-click="3">How many different ways are there to do the same thing?</span> |
| <span v-click="4">**Deployed configurations**</span> | <span v-click="4">How many versions and variants are running in production?</span> |
| <span v-click="5">**Age**</span> | <span v-click="5">How much of it is old, and understood by nobody still here?</span> |

</div>

<Activity v-click="6" minutes="2" kind="room" class="mt-3">Which of these five would your service score worst on?</Activity>

<!--
From chapter 7 of the workbook. These are rough measures, not precise metrics, but they're enough to spot a system that's drifting.

Activity (2 minutes, whole room): training time usually gets a laugh.

Then say the point for engineering managers: treat simplification as real work. Simplification projects need time on the roadmap, like features. The toil log from session 1 is the evidence that justifies them.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Simplification and automation are real work: plan and fund them |
| **Engineering managers** | Give automation an owner, tests and review, like any other software |
| **Software engineers** | Move one task one step up the scale, and prefer shared tools to private scripts |
| **Data engineers** | Prefer pipelines that recover on their own to scripts that rerun them |
| **SREs and platform engineers** | Build the shared tools and paved roads that let teams stop the toil altogether |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Take the biggest item from your toil log. Can you stop doing it? If not, which step of the scale is it on, and what would move it one step up?</Callout>

<div class="mt-6 text-muted">
One step is enough. A shared script beats a script on a laptop.
</div>

<QrCode deck="toil-automation/session-2" />

<!--
The exercise should take under an hour to plan. The order of questions matters: first ask whether the task should exist, then how to automate it.

If someone didn't do the toil log, they can pick any repetitive task they did last week.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Besides saving time, what does automation buy?" icon="i-carbon-help"><div v-click class="text-muted">Consistency, a platform others build on, and faster repairs and action.</div></Card>
<Card title="2. What's the top step of the automation scale?" icon="i-carbon-help"><div v-click class="text-muted">A system that handles the problem by itself, so no separate automation is needed.</div></Card>
<Card title="3. What does automation need, because it's software?" icon="i-carbon-help"><div v-click class="text-muted">An owner, tests, review, monitoring, and limits on how much it can change at once.</div></Card>
</div>

<!--
Ask each question, wait for answers, then reveal. A week later, send the three questions again.

That's the end of the module. Suggest "Monitoring and alerting" next.
-->

---

# Further reading

<SreRef book="sre-book" ch="7" slug="automation-at-google" title="The Evolution of Automation at Google" />

<SreRef book="sre-book" ch="9" slug="simplicity" title="Simplicity" />

<SreRef book="workbook" ch="7" slug="simplicity" title="Simplicity" />

<SreRef book="workbook" ch="6" slug="eliminating-toil" title="Eliminating Toil" />

<Placeholder label="To add: Acme links">

- TODO (maintainers): Acme's shared automation and infrastructure-as-code guides

</Placeholder>

<!--
An appendix: don't present it. Share it in the follow-up email.

Chapter 7 of the SRE book has the automation scale and the decommissioning story. Chapter 9 of the SRE book and chapter 7 of the workbook cover simplicity, including the complexity measures.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Automating it away

<!--
Seven minutes of questions. Common ones:

- "We don't have time to automate." Use the toil log: hours a week, and the growth trend. Toil that grows will take more time next year, not less.
- "Should we buy a tool or build one?" Prefer existing and shared tools. Build only what's specific to your system, and give it an owner.
- "Can the AI skill automate this for us?" It can draft the code. The team still owns it, reviews it and maintains it.

If you don't know an answer, say so and follow up.
-->
