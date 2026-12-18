---
theme: sre-education
title: "Reliability for leaders: Reliability as a business decision"
module: "Reliability for leaders"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Reliability as a business decision

How SLOs turn reliability into decisions you can make, and how to sponsor them without mandating them.

<!--
Audience: VPs, directors and senior leaders. They don't need the eight steps; they need to know what SLOs let them decide, how to read the numbers, what not to do with them, and how to help them spread in a company of autonomous teams.

Session goal: by the end, people can explain SLOs and error budgets in business terms, use SLO data for feature-versus-reliability trade-offs, sponsor reliability work without mandating it, and know what the platform and SRE teams will and won't ask of their teams.

Keep the register conversational: this audience learns best by discussing decisions.
-->

---

# What you'll be able to do

<v-clicks>

- Explain SLOs and error budgets in business terms
- Use SLO data to trade off features and reliability
- Sponsor reliability work without mandating it
- Know what the platform and SRE teams will, and won't, ask of your teams

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Is reliability getting better or worse? | 5 |
| Part 1 · Reliability as a number | 10 |
| Part 2 · The decisions it enables | 10 |
| Part 3 · Sponsoring, not mandating | 10 |
| Try it this week, and check yourself | 3 |
| Questions | 7 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Say the last line out loud: Ámbar isn't Google, so its numbers and details will differ, but the principles are the same. It answers "that's fine for Google, but we're not Google" before anyone has to ask it.

Point at "How we'll work with you": these are the commitments the platform and SRE teams make to every team. Leaders can help most by holding us to them.
-->

---

# Is reliability getting better or worse?

<Activity minutes="3" kind="predict" title="Write it down first">How would you know if reliability in your area improved this quarter? Write your answer before we compare.</Activity>

<div class="grid grid-cols-3 gap-4 mt-4">
<Card v-click title="Incident count" icon="i-carbon-warning-alt" tone="muted">Lagging, and depends on what gets declared.</Card>
<Card v-click title="Complaints" icon="i-carbon-chat" tone="muted">Late, and only from the loudest customers.</Card>
<Card v-click title="Gut feel" icon="i-carbon-help" tone="muted">Different for every person in the room.</Card>
</div>

<div v-click class="mt-5 text-center text-lg">None of them says whether reliability is <b>good enough</b>.</div>

<!--
Give the room a minute to write, then invite two or three volunteers to read theirs out. Then reveal the three cards, and ask whose answers fall into these buckets.

Draw out that we usually measure reliability by its failures, after the fact, and nobody agrees what "good enough" means.
-->

---
layout: section
part: "Part 1 · Reliability as a number"
---

# Part 1

## Reliability as a number

<!--
About 10 minutes: what SLOs and error budgets are, in business terms, and how to read a report.
-->

---

# From opinion to number

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="The SLO" icon="i-carbon-target">A promise about what users experience, agreed in advance: "99.9% of bookings return a price".</Card>
<Card v-click title="The error budget" icon="i-carbon-wallet" tone="accent">The failure we can afford: 0.1%. Spent on speed: releases, experiments, migrations.</Card>
<Card v-click title="Not 100%" icon="i-carbon-growth">Each extra nine costs far more, and past a point users can't tell.</Card>
</div>

<div v-click class="mt-6 text-center text-lg">SLOs turn "is it reliable enough?" from an opinion into a number <b>agreed before anything broke</b>.</div>

<!--
In business terms: the SLO is the service level we promise users; the error budget is the risk appetite, how much failure we're willing to spend to move faster; and 100% is the wrong target because the cost rises steeply while the benefit disappears.

"Agreed before anything broke" is the line to land. Decisions made in calm are better than decisions made mid-incident.
-->

---

# Reading an SLO report

<div class="text-sm">

| Service <span class="text-subtle">(illustrative)</span> | Target | Last 30 days | Budget left |
|---|---|---|---|
| Bookings | 99.9% | 99.95% | 50% |
| Payments | 99.5% | 99.2% | <span class="text-danger font-bold">spent</span> |
| Live map | 99.9% | 99.999% | 99% |
| Paddock gates | 99.9% | 99.91% | 10% |

</div>

<Activity minutes="3" kind="pairs">Which service would you ask about first? What would you ask?</Activity>

<div v-click class="mt-3 text-sm"><b>Payments:</b> what's spending the budget, and does the team have time to fix it? <b>Live map:</b> are we over-investing, or could the team move faster?</div>

<!--
This is the worked example. The numbers are illustrative.

Give pairs three minutes, then reveal. Payments is the right first pick: the budget is spent, so the question is what's causing it and whether the team has time to fix it.

If few pick the live map, draw it out, because it's the interesting one: 99% of its budget unspent means either the target is too loose or the team is over-investing in reliability and could ship faster: that's speed the team isn't using.

Red is a prioritisation signal, not a grade.
-->

---
layout: section
part: "Part 2 · The decisions it enables"
---

# Part 2

## The decisions it enables

<!--
About 10 minutes: the decisions SLOs make easier, and the ways leaders accidentally break them.
-->

---

# Better decisions

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Prioritisation" icon="i-carbon-list">Reliability work funded with evidence: "this used 60% of our budget".</Card>
<Card v-click title="Speed" icon="i-carbon-rocket" tone="accent">Budget left? Ship faster, approve the risky migration.</Card>
<Card v-click title="On-call cost" icon="i-carbon-notification">Fewer, better pages: people only woken when users are hurting.</Card>
<Card v-click title="A shared language" icon="i-carbon-partnership">Product and engineering discuss one agreed number.</Card>
</div>

<!--
Each card is a decision that gets easier. The second matters most to leaders: SLOs aren't mainly a brake. Most of the time, a healthy error budget is permission to go faster.

The fourth: teams agree an error budget policy with their product manager in advance, so the features-versus-reliability argument is settled by a rule both sides chose.
-->

---

# What not to do

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Rank teams by their SLOs" icon="i-carbon-close" tone="danger">Targets get set to be easy, not to match what users need.</Card>
<Card v-click title="Set targets from the top" icon="i-carbon-close" tone="danger">Teams know their users; a target they didn't choose isn't theirs.</Card>
<Card v-click title="Use SLOs in performance reviews" icon="i-carbon-close" tone="danger">People will protect the number, not the users.</Card>
<Card v-click title="Treat a missed SLO as failure" icon="i-carbon-close" tone="danger">It's a signal to prioritise. Blame drives problems underground.</Card>
</div>

<Activity v-click minutes="2" kind="room">Which of these four would be most tempting here? What would stop us?</Activity>

<!--
Each of these turns a useful signal into a target, and once a measure becomes a target, people manage the measure (Goodhart's law).

Run the activity as an open discussion. It can be the most valuable part of the session: leaders naming the temptation out loud makes it less likely to happen.
-->

---
layout: section
part: "Part 3 · Sponsoring, not mandating"
---

# Part 3

## Sponsoring, not mandating

<!--
About 10 minutes: how practices actually spread in a company of autonomous teams, and what leaders can do to help.
-->

---

# Questions beat mandates

<div class="text-sm">

| When… | Ask… |
|---|---|
| <span v-click="1">Planning</span> | <span v-click="1">"What's our most important service to customers, and how would we know if it got worse?"</span> |
| <span v-click="2">After an incident</span> | <span v-click="2">"How much of the budget did it use, and what will we change?"</span> |
| <span v-click="3">Reviewing a risky change</span> | <span v-click="3">"Is there budget for this risk right now?"</span> |
| <span v-click="4">A team is always green</span> | <span v-click="4">"Could you move faster? What's the budget for?"</span> |

</div>

<Callout v-click="5" kind="key">When a leader asks these questions, an SLO is the easiest way to answer.</Callout>

<!--
In a company of autonomous teams, mandates produce compliance at best. Questions work better: if a leader regularly asks "how would we know if this got worse?", teams find that having an SLO is the easiest way to answer.

These four questions are the practical takeaway for this audience.
-->

---

# What we ask of you

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Make room" icon="i-carbon-calendar">Time in plans for one SLO per team.</Card>
<Card v-click title="Back blameless learning" icon="i-carbon-partnership">In public, especially after a bad incident.</Card>
<Card v-click title="Sponsor the pilots" icon="i-carbon-rocket">Help volunteer teams go first, and share their results.</Card>
</div>

<Placeholder v-click label="To add: the specific asks and offers">

- TODO (maintainers): what the platform team asks of leaders, and offers their teams in return

</Placeholder>

<Activity v-click minutes="2" kind="solo">Which of your teams would make a good volunteer pilot? Why them?</Activity>

<!--
Three asks, all sponsorship rather than mandate. The placeholder is for anything more specific the platform team agrees to ask, and what it offers in return.

The activity names a specific pilot team: an implementation intention for the leader.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">In your next team review, ask: "Which service matters most to our customers, and how would we know if it got worse?" Listen to the answer.</Callout>

<QrCode deck="reliability-for-leaders/session-1" />

<!--
Ask it in one meeting this week. The answer tells the leader how ready the team is, and asking it shows the team that reliability work matters.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. A service always has 95% of its error budget left. What might that mean?" icon="i-carbon-help"><div v-click class="text-muted">The target may be too loose, or the team could move faster.</div></Card>
<Card title="2. Why not rank teams by their SLOs?" icon="i-carbon-help"><div v-click class="text-muted">Teams would set targets that are easy to hit.</div></Card>
<Card title="3. What helps SLOs spread most in a company of autonomous teams?" icon="i-carbon-help"><div v-click class="text-muted">Sponsorship: time, good questions, and public backing for blameless learning. Not mandates.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.

Then point to session 2, "What we ask of teams, and why": the reasons behind what teams will hear about incidents, postmortems, on-call and releases.
-->

---

# Further reading

<SreRef book="sre-book" ch="3" slug="embracing-risk" title="Embracing Risk" />

<SreRef book="sre-book" ch="4" slug="service-level-objectives" title="Service Level Objectives" />

<SreRef book="workbook" ch="B" slug="error-budget-policy" title="Example Error Budget Policy" />

<SreRef book="workbook" ch="21" slug="organizational-change" title="Organizational Change Management in SRE" />

<!--
An appendix: share it in the follow-up email. The example error budget policy is a short, readable illustration of what teams agree with their product managers.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Reliability as a business decision

<!--
Likely questions:

- "How do I compare reliability across teams?" Compare whether each team has an SLO it trusts and acts on, not the numbers themselves.
- "Should I set a target for my area?" No: help teams set their own, and ask how they chose them.
- "What's this going to cost?" We aim for an afternoon per team for a first SLO, plus a policy conversation. The tools do most of the drafting. TODO (maintainers): confirm how long this takes once a pilot team has done it.
-->
