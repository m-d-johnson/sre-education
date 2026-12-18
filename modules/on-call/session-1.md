---
theme: sre-education
title: "Being on-call: Sustainable on-call"
module: "Being on-call"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Sustainable on-call

What on-call involves, how much is too much, and the support that makes it feel safe.

<!--
Session goal: by the end, people can describe what an on-call engineer is responsible for, balance the quantity and quality of on-call work, know the support available, and recognise and fix operational overload.

This session is for anyone who is, or will be, on call, and their managers. It's part of the on-call add-on path.
-->

---

# What you'll be able to do

<v-clicks>

- Describe what an on-call engineer is responsible for
- Balance the quantity and quality of on-call work
- Know the support available when things go wrong
- Recognise and fix operational overload

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| How many is too many? | 5 |
| Part 1 · What on-call involves | 10 |
| Part 2 · Balanced on-call | 10 |
| Part 3 · Feeling safe | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": each team runs its own on-call. Department SREs can help review alert load and rotations, if asked.
-->

---

# How many is too many?

<Activity minutes="3" kind="predict" title="Guess first">In a 12-hour shift, how many incidents can one person handle well, including the follow-up?</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-center">
<Card tone="muted"><div class="text-2xl font-bold">2</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">5</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">10</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">As many as come</div></Card>
</div>

<div v-click class="mt-5 text-center text-lg">Google's SREs aim for <b>at most 2</b>. Each incident, with its follow-up, takes about 6 hours.</div>

<!--
Take a show of hands. If most guess higher than 2, explain why the number is low. The figure is from chapter 11 of the SRE book: Google found an incident takes about 6 hours to handle well, counting diagnosis, mitigation, the postmortem and follow-up. So 2 per 12-hour shift is the most anyone can do well.

It's Google's number, not Ámbar's policy. Explain the reasoning: handling an incident well takes far longer than acknowledging the page.

Then invite a volunteer to describe their first page: what they felt, and what they wish they'd had. If nobody offers, describe your own first page.
-->

---
layout: section
part: "Part 1 · What on-call involves"
---

# Part 1

## What on-call involves

<!--
About 10 minutes: the job, and what it isn't.
-->

---

# The job

<div class="grid grid-cols-4 gap-3 mt-2 text-sm">
<Card v-click eyebrow="1" title="Respond" icon="i-carbon-notification">Acknowledge within the agreed time.</Card>
<Card v-click eyebrow="2" title="Triage" icon="i-carbon-warning-alt">How bad is it, and is it growing?</Card>
<Card v-click eyebrow="3" title="Mitigate" icon="i-carbon-tool-kit">Stop the user impact first.</Card>
<Card v-click eyebrow="4" title="Escalate" icon="i-carbon-user-multiple">Bring in help when you need it.</Card>
</div>

<div v-click class="mt-4 text-center">A <b>primary</b> responds first. A <b>secondary</b> backs them up.</div>

<Placeholder v-click label="To add: Ámbar's on-call tooling and response times">

- TODO (maintainers): Ámbar's on-call tooling and response times

</Placeholder>

<!--
These four are the core of the job. Escalating is part of the job, and the earlier the better.

The secondary covers if the primary misses a page, and is someone to call when stuck.

TODO (maintainers): Ámbar's on-call tooling and agreed response times.
-->

---

# What on-call is not

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Not fixing everything alone" icon="i-carbon-user" tone="muted">Escalating early is part of the job.</Card>
<Card v-click title="Not working all night" icon="i-carbon-time" tone="muted">After a long night, someone else takes over.</Card>
<Card v-click title="Not a substitute for fixes" icon="i-carbon-tool-kit" tone="muted">Repeat pages are bugs to fix in working hours.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Which of these three is hardest for your team? Why?</Activity>

<!--
On-call goes wrong when it becomes heroics: one person, all night, patching the same problem every week.

In the activity, listen for the third card: a team can get used to a known problem and keep paging people for it instead of fixing it.
-->

---
layout: section
part: "Part 2 · Balanced on-call"
---

# Part 2

## Balanced on-call

<!--
About 10 minutes: how much on-call, and how hard each shift is.
-->

---

# Quantity

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- Google caps on-call at **25%** of an SRE's time
- So a rotation needs enough people: Google suggests **at least 8** at one site
- Across time zones, nobody needs to be paged at night

</v-clicks>

</div>
<div v-click>

<Callout kind="note">These are Google's numbers. Your team may well be smaller. The question is whether the load is sustainable.</Callout>

</div>
</div>

<!--
From chapter 11 of the SRE book: at most 25% of an SRE's time on call, and at least 8 engineers for a single-site rotation (or 6 per site for two sites), so each engineer is on call (primary or secondary) for one week every month.

Your team may be smaller than this, and that's fine. The exact numbers matter less than measuring how much time on-call takes, and acting if it grows.
-->

---

# Quality

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Incidents per shift:** at most a couple, done well
- **Time to follow up:** postmortems and fixes need working hours
- **Rest:** after a bad night, time off to recover

</v-clicks>

<Placeholder v-click label="To add: compensation and rest">

- TODO (maintainers): Ámbar's on-call compensation and rest policy

</Placeholder>

</div>
<div v-click>

<Activity minutes="2" kind="solo">Think of your last on-call shift. Was there time to follow up on what happened?</Activity>

</div>
</div>

<!--
Quantity is how often you're on call; quality is how hard each shift is. A team can have a fair rotation and still burn people out if every shift has five incidents.

TODO (maintainers): Ámbar's on-call compensation and rest policy.
-->

---
layout: section
part: "Part 3 · Feeling safe"
---

# Part 3

## Feeling safe

<!--
About 10 minutes: the support that makes on-call safe, and what overload looks like.
-->

---

# Support when it matters

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Clear escalation" icon="i-carbon-user-multiple">Who to call, and that calling is welcome.</Card>
<Card v-click title="Incident procedures" icon="i-carbon-document">Roles and steps, so nobody improvises alone.</Card>
<Card v-click title="Blameless culture" icon="i-carbon-partnership">Mistakes are for learning, not punishment.</Card>
</div>

<Callout v-click kind="key">Stress makes people hasty. Support lets them slow down and think.</Callout>

<!--
Chapter 11 of the SRE book stresses this: under stress, people fall back on intuition and act hastily, rather than thinking things through. Support makes it safe to slow down.

Being afraid of blame makes people hide mistakes, or not ask for help. Both make incidents longer.
-->

---

# Operational overload

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Signs of overload" icon="i-carbon-warning-alt" tone="warn">Too many pages. No time for project work. People dread their shift.</Card>
<Card v-click title="Fixes" icon="i-carbon-tool-kit" tone="ok">Cut noisy alerts. Fix repeat causes. Hand work back. Add people.</Card>
<Card v-click title="Too little is a risk too" icon="i-carbon-time" tone="muted">Rare pages mean skills fade. Practise, with drills.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Which sign of overload, if any, does your team show?</Activity>

<!--
Overload is fixable. Check whether a few alerts cause most of your pages: if they do, fixing those is the quickest win.

Underload is the opposite risk: if pages are rare, people forget how to respond. The fix is practice: see the Managing incidents module, session 3.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Ask about on-call load in reviews: tired people make worse calls, and leave |
| **Engineering managers** | Count pages per shift, and protect time to fix the noisy ones |
| **Software engineers** | Escalate early: it's part of the job, not a failure |
| **Data engineers** | Pipeline on-call counts too: measure its load like anyone else's |
| **SREs and platform engineers** | Your own on-call load matters as much as anyone's: measure it, and say when it's too much |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Count your team's pages per on-call shift over the last month. Is the load sustainable? Share the number with your team.</Callout>

<QrCode deck="on-call/session-1" />

<!--
One number, from the paging tool. Sharing it starts the conversation about whether it's acceptable.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What are the four parts of the on-call job?" icon="i-carbon-help"><div v-click class="text-muted">Respond, triage, mitigate, escalate.</div></Card>
<Card title="2. Why do Google's SREs aim for at most 2 incidents per shift?" icon="i-carbon-help"><div v-click class="text-muted">Each takes about 6 hours to handle well, including the follow-up.</div></Card>
<Card title="3. Name two fixes for operational overload." icon="i-carbon-help"><div v-click class="text-muted">Cut noisy alerts, fix repeat causes, hand work back, or add people.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book" ch="11" slug="being-on-call" title="Being On-Call" />

<SreRef book="workbook" ch="8" slug="on-call" title="On-Call" />

<!--
An appendix: share it in the follow-up email. Workbook chapter 8 has case studies of teams fixing overloaded rotations.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Sustainable on-call

<!--
Likely questions:

- "Our team is too small for a rotation of 8." That's fine: 8 is Google's number. Measure the load, keep it low, and share rotations with a related team if it helps.
- "Who decides if the load is too high?" The team, with its manager. Department SREs can help analyse the pages.
- "Should developers be on call for their own services?" At Ámbar, teams own their services. The aim is to make that sustainable.
-->
