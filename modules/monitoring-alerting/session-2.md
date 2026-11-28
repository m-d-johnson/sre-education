---
theme: sre-education
title: "Monitoring and alerting: Alerts that matter"
module: "Monitoring and alerting"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Alerts that matter

How to page people only when users are hurting, and turn everything else into a ticket or a dashboard.

<!--
Session goal: by the end, people can say what makes a page worth waking up for, alert on SLO burn rate instead of causes, cut noisy alerts without losing coverage, and route each alert to a page, a ticket or a dashboard.

Builds on session 1 (symptoms versus causes) and the Service level objectives module (error budgets), but stands alone.
-->

---

# What you'll be able to do

<v-clicks>

- Say what makes a page worth waking up for
- Alert on SLO burn rate instead of causes
- Cut noisy alerts without losing coverage
- Route each alert to a page, a ticket or a dashboard

</v-clicks>

<!--
Retrieval warm-up from session 1: "CPU is at 95%, errors and latency are normal. Should someone be paged?" Wait for "no".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| The 3 a.m. test | 5 |
| Part 1 · Make every page matter | 10 |
| Part 2 · Alerting on SLOs | 10 |
| Part 3 · Cutting the noise | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": fewer, better pages is one of the most direct ways to remove friction from a team's week.
-->

---

# The 3 a.m. test

<Activity minutes="3" kind="predict" title="Vote: page, ticket or dashboard?">For each alert, decide: wake someone, open a ticket, or just show it on a dashboard?</Activity>

<div class="grid grid-cols-2 gap-3 mt-3 text-sm">
<Card title="Checkout error budget burning 14× too fast" icon="i-carbon-notification"><div v-click="1" class="eyebrow mt-1 text-danger">Page: users are hurting now</div></Card>
<Card title="Disk 85% full, growing 1% a day" icon="i-carbon-data-base"><div v-click="2" class="eyebrow mt-1">Ticket: fix it this week</div></Card>
<Card title="One pod restarted, then recovered" icon="i-carbon-restart"><div v-click="3" class="eyebrow mt-1 text-muted">Dashboard: nobody needs to act</div></Card>
<Card title="p99 latency doubled for 2 minutes, then recovered" icon="i-carbon-time"><div v-click="4" class="eyebrow mt-1 text-muted">Dashboard, or a ticket if it repeats</div></Card>
</div>

<!--
Read each alert, take a quick vote, then click to reveal. The alerts are illustrative.

The question behind every vote: would a human need to do something, now? If not, it shouldn't wake anyone. Expect disagreement on the last one: that's useful, and the answer depends on whether it repeats.
-->

---
layout: section
part: "Part 1 · Make every page matter"
---

# Part 1

## Make every page matter

<!--
About 10 minutes: what a good page is, and what noise costs.
-->

---

# A good page

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Urgent" icon="i-carbon-time">It can't wait until working hours.</Card>
<Card v-click title="Actionable" icon="i-carbon-task">There's something a person can do about it.</Card>
<Card v-click title="Visible to users" icon="i-carbon-user-multiple">Users are hurting, or are about to be.</Card>
<Card v-click title="Needs judgement" icon="i-carbon-idea">If a script could handle it, a script should.</Card>
</div>

<Callout v-click kind="key">If the runbook says "acknowledge and ignore", delete the alert.</Callout>

<!--
These four come from chapter 6 of the SRE book. Every page should pass all four. Most noisy alerts fail the third: they measure a cause that hasn't reached users.

The callout gets a laugh, and it's true: an alert whose instruction is "ignore it" is training people to ignore alerts.
-->

---

# The cost of noise

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **People learn to ignore pages.** The real one gets missed
- **Sleep and focus,** on-call after on-call
- **Burnout,** and good people leaving the rotation

</v-clicks>

<Placeholder v-click label="To add: Acme's page volume">

- TODO (maintainers): page volume and the share that needed action, for teams that track it

</Placeholder>

</div>
<div v-click>

<Activity minutes="3" kind="pairs">Think of your team's last five pages. How many needed a human to act, right then?</Activity>

</div>
</div>

<!--
Alert fatigue is the result: when most pages need no action, people stop reacting quickly to any of them.

The activity usually produces sobering numbers. Ask pairs to share their ratio, not the details. If real Acme data exists, the placeholder slot is for it.
-->

---
layout: section
part: "Part 2 · Alerting on SLOs"
---

# Part 2

## Alerting on SLOs

<!--
About 10 minutes: burn rate, and why two windows.
-->

---

# Burn rate

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

**Burn rate** is how fast you're spending the error budget. At **1×**, the budget lasts exactly the 30-day window.

<div class="text-sm mt-4">

| Burn rate | A 30-day budget is gone in |
|---|---|
| <span v-click="1">1×</span> | <span v-click="1">30 days</span> |
| <span v-click="2">6×</span> | <span v-click="2">5 days</span> |
| <span v-click="3">14.4×</span> | <span v-click="3">about 2 days</span> |

</div>
</div>
<div v-click="4">

<Card title="Why it's better than a threshold" icon="i-carbon-idea">

- It's a **symptom**: users are getting failures
- It scales with the **SLO**, not a guess
- It says **how urgent**: faster burn, faster response

</Card>

</div>
</div>

<!--
Burn rate turns the SLO into an alert. 14.4× means an hour of burning uses 2% of a 30-day budget, and the whole budget would be gone in about two days. That's worth waking someone. 6× over six hours uses 5%: still a page, less urgent.

The SLO module covers how to set these up with Acme's tools.
-->

---

# Two windows

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **A long window** (1 hour) proves it's real, not a blip
- **A short window** (5 minutes) lets it clear soon after a fix
- **Page** on fast burns (14.4×) and slow burns (6×); **ticket** at 75% of the budget used

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="predict">On a 99.9% SLO, errors jump to 2%: a 20× burn. Does the 1-hour, 14.4× alert fire after 10 minutes? After 45?</Activity>

<div v-click class="mt-3 text-sm"><b>10 minutes:</b> no: the hour averages 3.3×, under 0.5% of the month's budget. <b>45 minutes:</b> yes, at about 43 minutes, once the hour averages over 14.4×.</div>

</div>
</div>

<!--
The two-window pattern is from chapter 5 of the workbook. It balances catching real problems quickly against paging for blips.

Work through the prediction together. 2% errors against a 0.1% budget is a 20× burn. After 10 minutes, the one-hour average is 20 × 10/60 ≈ 3.3×: no page, which is right, because ten minutes at 2% uses under half a percent of the month's budget. If it carries on, the hour's average passes 14.4× at about 43 minutes, and the page fires.

The point: burn-rate alerts trade a little detection time for far fewer false alarms. Acme's tools generate these alerts, managed in Pulumi.
-->

---
layout: section
part: "Part 3 · Cutting the noise"
---

# Part 3

## Cutting the noise

<!--
About 10 minutes: reviewing alerts, and routing each one to the right place.
-->

---

# Review every page

<div class="text-sm">

| After each page, ask… | If the answer is no… |
|---|---|
| <span v-click="1">Did users feel it?</span> | <span v-click="1">Move it to a dashboard</span> |
| <span v-click="2">Did a human need to act?</span> | <span v-click="2">Automate the response, or delete it</span> |
| <span v-click="3">Did it need to be now?</span> | <span v-click="3">Make it a ticket</span> |
| <span v-click="4">Did the runbook help?</span> | <span v-click="4">Fix the runbook this week</span> |

</div>

<Callout v-click="5" kind="tip">Review pages together, weekly. Ten minutes is enough, and the noise drops fast.</Callout>

<!--
A simple routine: every page gets four questions, and any "no" leads to a change. Teams that do this weekly typically cut their noise quickly, because the same few alerts cause most of it.
-->

---

# Pages, tickets and dashboards

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Page" icon="i-carbon-notification" tone="danger">Users are hurting now, and a human must act now.</Card>
<Card v-click title="Ticket" icon="i-carbon-task" tone="warn">Needs attention within days. Nobody wakes up.</Card>
<Card v-click title="Dashboard" icon="i-carbon-chart-line" tone="muted">Useful for debugging. Never wakes anyone.</Card>
</div>

<Activity v-click minutes="2" kind="solo">Name one of your team's alerts that should move down a level.</Activity>

<!--
Three destinations, and most alerts belong in the last two. Moving an alert down isn't losing coverage: the information is still there when you need it.

Invite two or three volunteers to share their alert. Each is a small, real improvement.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Fewer, better pages mean faster fixes and less burnout |
| **Engineering managers** | Review your team's pages each month: fix or delete any that needed no action |
| **Software engineers** | Make every page urgent, actionable and about users, or turn it into a ticket |
| **Data engineers** | Page on data users will miss today; open a ticket for slow drift |
| **SREs and platform engineers** | Set up burn-rate alerts with teams, and help them retire the noisy ones |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">List your team's alerts from last month. Mark each one: page, ticket, dashboard or delete. Change one this week.</Callout>

<QrCode deck="monitoring-alerting/session-2" />

<!--
One list, one change. The Acme AI skill can pull the alert history from Datadog through the Datadog MCP.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What does a burn rate of 1× mean?" icon="i-carbon-help"><div v-click class="text-muted">The error budget is being spent at exactly the pace that uses it up at the end of the window.</div></Card>
<Card title="2. Why do burn-rate alerts use two windows?" icon="i-carbon-help"><div v-click class="text-muted">The long one proves it's real; the short one lets the alert clear soon after it's fixed.</div></Card>
<Card title="3. An alert's runbook says &quot;acknowledge and ignore&quot;. What do you do?" icon="i-carbon-help"><div v-click class="text-muted">Delete it, or move it to a dashboard. It's training people to ignore pages.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="sre-book" ch="10" slug="practical-alerting" title="Practical Alerting" />

<SreRef book="workbook" ch="5" slug="alerting-on-slos" title="Alerting on SLOs" />

<SreRef book="sre-book" ch="6" slug="monitoring-distributed-systems" title="Monitoring Distributed Systems" />

<!--
An appendix: share it in the follow-up email. Workbook chapter 5 walks through why multiwindow, multi-burn-rate alerts work best.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Alerts that matter

<!--
Likely questions:

- "Won't we miss things if we delete alerts?" Not if users' experience is covered by burn-rate alerts. The causes stay on dashboards.
- "What if we don't have an SLO yet?" Start with an SLO (the Service level objectives module); until then, keep pages on clear user-facing symptoms.
- "Who should be paged?" The team that owns the service. Each team decides its own rotation.
-->
