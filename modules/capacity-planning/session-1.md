---
theme: sre-education
title: "Capacity planning: Planning for demand"
module: "Capacity planning"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Planning for demand

Forecasting demand, provisioning with headroom, and checking capacity before users do.

<!--
Session goal: by the end, people can forecast organic and inorganic demand, provision with headroom for failures and peaks, use load tests to check capacity, and plan capacity for launches and campaigns.

This session is for software engineers and engineering managers.
-->

---

# What you'll be able to do

<v-clicks>

- Forecast organic and inorganic demand
- Provision with headroom for failures and peaks
- Use load tests to check capacity
- Plan capacity for launches and campaigns

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| When is your peak? | 5 |
| Part 1 · Forecasting | 10 |
| Part 2 · Provisioning | 10 |
| Part 3 · Testing capacity | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": department SREs can help with a forecast or a load test plan, if asked.
-->

---

# When is your peak?

<Activity minutes="3" kind="predict" title="Write it down">When is your service's busiest hour of the year? How much busier is it than an average hour?</Activity>

<div v-click class="mt-6 grid grid-cols-2 gap-4">
<Card title="If you knew" icon="i-carbon-checkmark-outline" tone="ok">You can plan for it. This session helps you check.</Card>
<Card title="If you guessed" icon="i-carbon-help" tone="warn">That's common. Finding out is this week's task.</Card>
</div>

<!--
Give people a minute to write an answer, then ask for a few. If the answers are guesses, that's fine. Then ask: "how do we know we'll cope?"

TODO (maintainers): Acme's seasonal and campaign peaks, such as renewal periods or comparison-site traffic, if they can be shared.
-->

---
layout: section
part: "Part 1 · Forecasting"
---

# Part 1

## Forecasting

<!--
About 10 minutes: two kinds of demand, and where the numbers come from.
-->

---

# Two kinds of demand

<div class="grid grid-cols-2 gap-6 mt-2">
<Card v-click title="Organic" icon="i-carbon-growth">

Natural growth: more customers, more use.

<div class="text-sm text-muted mt-2">Visible in the traffic history. Steady, mostly.</div>

</Card>
<Card v-click title="Inorganic" icon="i-carbon-rocket">

Step changes: launches, campaigns, new partners, a new market.

<div class="text-sm text-muted mt-2">Not in the history. Someone has to tell you.</div>

</Card>
</div>

<Callout v-click kind="key" class="mt-4">Forecast both, far enough ahead to act: buying or building capacity takes time.</Callout>

<!--
Chapter 1 of the SRE book names both as essential parts of capacity planning: an accurate organic forecast, and accounting for inorganic demand from launches and marketing.

Inorganic demand is the one that causes outages: a campaign the engineering team didn't hear about until it started.
-->

---

# Where the numbers come from

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Traffic history" icon="i-carbon-chart-line">Daily, weekly and yearly patterns.</Card>
<Card v-click title="Business plans" icon="i-carbon-calendar">Ask product and marketing what's coming.</Card>
<Card v-click title="Last forecast" icon="i-carbon-compare">How wrong were you? Adjust.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Who would tell your team about a big campaign before it starts? Would they?</Activity>

<!--
The history gives organic demand; the business gives inorganic. Comparing last quarter's forecast with what happened shows how much to trust this one.

The activity often reveals that nobody would tell the team. A standing question to product and marketing ("what's coming next quarter?") fixes it cheaply.
-->

---
layout: section
part: "Part 2 · Provisioning"
---

# Part 2

## Provisioning

<!--
About 10 minutes: headroom, and the cost of it.
-->

---

# Headroom

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Plan for peak,** not average
- **Plus failures:** Google's rule of thumb is **N+2**, enough to lose two instances at peak
- **Autoscaling helps,** within limits: it takes minutes, and has a ceiling
- **Dependencies need capacity too:** databases, partners, queues

</v-clicks>

</div>
<div v-click>

### Worked example <span class="text-sm text-subtle">(illustrative)</span>

<div class="text-sm">

- Peak needs **6** instances
- N+2: run **8** at peak
- One maintenance, one failure: still **6** left

</div>
</div>
</div>

<!--
N+2 means: enough capacity for the peak (N), plus one instance down for maintenance, plus one failing unexpectedly. It's a Google rule of thumb, not an Acme standard. The example is illustrative.

The last point is often missed: your service scales, but the database it calls may not.
-->

---

# Cost

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Spare capacity costs money,** every hour
- **Too little costs reliability,** at the worst moment
- **Use the SLO** to decide: how much risk can the error budget take?

</v-clicks>

<Placeholder v-click label="To add: cost owners">

- TODO (maintainers): Acme's cloud cost and capacity owners

</Placeholder>

</div>
<div v-click>

<Activity minutes="2" kind="pairs">For your service: is it more likely to have too much capacity, or too little? How would you know?</Activity>

</div>
</div>

<!--
Capacity is a trade-off, and the SLO makes it explicit: a service with a 99.9% SLO can accept more risk than one with 99.99%, and so needs less spare capacity.

TODO (maintainers): who owns cloud cost and capacity at Acme.
-->

---
layout: section
part: "Part 3 · Testing capacity"
---

# Part 3

## Testing capacity

<!--
About 10 minutes: load tests, and capacity for launches.
-->

---

# Load testing

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="To the breaking point" icon="i-carbon-meter">Not only to the forecast. Know where the limit is.</Card>
<Card v-click title="Production-like" icon="i-carbon-compare">Same sizes, same data volumes, same dependencies.</Card>
<Card v-click title="Again after changes" icon="i-carbon-renew">A new feature can change the cost per request.</Card>
</div>

<Callout v-click kind="tip">The forecast tells you what to expect. The load test tells you whether you'll cope.</Callout>

<!--
Chapter 1 of the SRE book lists regular load testing as an essential step: it's how you connect raw capacity to service capacity.

Testing only to the forecast tells you you'll survive the expected peak. Testing to the breaking point tells you how much margin you have, and how the service fails. See the Handling overload module.
-->

---

# Launches and campaigns

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Capacity is on the launch checklist**
- **Gradual rollouts** protect capacity: grow traffic step by step
- **Ask the "what if it's twice as popular?"** question

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="pairs">A campaign is planned to double quote traffic for a week. What would you check, and when?</Activity>

</div>
</div>

<!--
The Releasing safely module covers launches in more depth.

In the activity, good answers include: the forecast for the campaign, a load test at twice the expected peak, dependencies' capacity (partners especially), and a plan to throttle the campaign if needed. The scenario is illustrative.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Tell engineering about campaigns, partners and new markets early |
| **Engineering managers** | Ask product and marketing what's coming, every quarter |
| **Software engineers** | Know your service's peak and its limit, and how far apart they are |
| **Data engineers** | Plan for data growth: volume, retention and room for backfills |
| **SREs and platform engineers** | Forecast shared infrastructure, and share the forecast with teams |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Find your service's busiest hour last month. How close to its limit was it? If you don't know the limit, that's the next thing to find.</Callout>

<QrCode deck="capacity-planning/session-1" />

<!--
The busiest hour is in Datadog. The limit needs a load test, or at least the saturation metrics at that peak.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What's the difference between organic and inorganic demand?" icon="i-carbon-help"><div v-click class="text-muted">Organic is natural growth. Inorganic is step changes: launches, campaigns, partners.</div></Card>
<Card title="2. What does N+2 mean?" icon="i-carbon-help"><div v-click class="text-muted">Enough capacity for the peak with two instances down: one planned, one not.</div></Card>
<Card title="3. Why load test past the forecast?" icon="i-carbon-help"><div v-click class="text-muted">To know where the limit is, how much margin you have, and how the service fails.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book" ch="1" slug="introduction" title="Introduction" />

<SreRef book="workbook" ch="11" slug="managing-load" title="Managing Load" />

<!--
An appendix: share it in the follow-up email. The capacity planning section of chapter 1 is short and worth reading in full.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Planning for demand

<!--
Likely questions:

- "We autoscale. Do we need to plan?" Yes: autoscaling has limits, takes minutes, and doesn't scale your dependencies.
- "How far ahead should we forecast?" Far enough to act: as long as it takes to get more capacity, plus a margin.
- "Who runs load tests?" The team. Department SREs can help plan the first one.
-->
