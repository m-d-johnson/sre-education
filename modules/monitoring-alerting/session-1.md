---
theme: sre-education
title: "Monitoring and alerting: What to monitor"
module: "Monitoring and alerting"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# What to monitor

The four golden signals, symptoms versus causes, and dashboards that answer a question.

<!--
Session goal: by the end, people can explain what monitoring is for, use the four golden signals to monitor a service, tell symptoms from causes and black-box from white-box monitoring, and judge whether a dashboard answers a question.

Session 2, "Alerts that matter", builds on this one.
-->

---

# What you'll be able to do

<v-clicks>

- Explain what monitoring is for
- Use the four golden signals to monitor a service
- Tell symptoms from causes, and black-box from white-box monitoring
- Judge whether a dashboard answers a question

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Is it broken, or just red? | 5 |
| Part 1 · Why we monitor | 10 |
| Part 2 · The four golden signals | 10 |
| Part 3 · Symptoms and causes | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you" briefly: the monitoring defaults in this session come with their reasons, and if one doesn't fit your service, say so.
-->

---

# Is it broken, or just red?

<Activity minutes="3" kind="predict" title="Predict: are users affected?">A dashboard during an on-call shift. Decide before the reveal: are users hurting right now?</Activity>

<div class="grid grid-cols-3 gap-3 mt-3 text-sm">
<Card title="CPU 92%" icon="i-carbon-meter" tone="danger" />
<Card title="Queue depth: high" icon="i-carbon-list" tone="danger" />
<Card title="Pod restarts: 3" icon="i-carbon-restart" tone="warn" />
<Card title="Error rate 0.1%" icon="i-carbon-warning-alt" tone="ok" />
<Card title="p95 latency 180 ms" icon="i-carbon-time" tone="ok" />
<Card title="Requests: normal" icon="i-carbon-data-share" tone="ok" />
</div>

<div v-click class="mt-4 text-center text-lg">Probably not. What users feel, <b>errors and latency</b>, looks normal.</div>

<!--
Take a vote: hands up if users are affected. Then reveal.

This dashboard is illustrative. If the room splits, that's useful: ask each side why. Three panels are red or amber, and every signal users can feel is fine. CPU and queues matter for debugging and capacity, but they aren't what users experience. The rest of the session explains how to tell the difference.
-->

---
layout: section
part: "Part 1 · Why we monitor"
---

# Part 1

## Why we monitor

<!--
About 10 minutes: what monitoring is for, and keeping it simple.
-->

---

# Four jobs for monitoring

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Alerting" icon="i-carbon-notification">Tell a human that something needs fixing, now.</Card>
<Card v-click title="Debugging" icon="i-carbon-search">Find out why, once you know something's wrong.</Card>
<Card v-click title="Trends and capacity" icon="i-carbon-chart-line">See growth coming, and plan ahead.</Card>
<Card v-click title="Comparison" icon="i-carbon-compare">Before and after a change: did it help, or hurt?</Card>
</div>

<div v-click class="mt-5 text-center">Every metric and dashboard should do <b>at least one</b> of these jobs.</div>

<!--
These four come from chapter 6 of the SRE book. They're a test for every metric and dashboard: if it doesn't help alert, debug, plan or compare, it's noise and cost.
-->

---

# Good monitoring is simple

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Rules people can predict:** no clever thresholds nobody understands
- **Every alert actionable:** if nobody needs to act, it isn't an alert
- **Delete what nobody uses:** unused dashboards hide the useful ones

</v-clicks>

<Placeholder v-click label="To add: Ámbar's monitoring standards">

- TODO (maintainers): what every Ámbar service is expected to have in Datadog (dashboards, monitors, tags)

</Placeholder>

</div>
<div v-click>

<Activity minutes="3" kind="pairs">Pick one metric your team collects. Which of the four jobs does it do? If none, why keep it?</Activity>

</div>
</div>

<!--
Simplicity is a theme of chapter 6: monitoring that's hard to understand gets ignored or misread at 3 a.m.

Ámbar uses Datadog for monitoring. The placeholder is for what's standard for every service.

In the activity, it's fine if people find metrics with no job: finding them is what the activity is for. Ask one or two pairs what they'd delete.
-->

---
layout: section
part: "Part 2 · The four golden signals"
---

# Part 2

## The four golden signals

<!--
About 10 minutes: the four signals that cover most of what users feel, and a worked example.
-->

---

# The four golden signals

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Latency" icon="i-carbon-time">How long requests take. Measure successes and failures separately, as percentiles.</Card>
<Card v-click title="Traffic" icon="i-carbon-data-share">How much demand the service is serving: requests, messages, jobs.</Card>
<Card v-click title="Errors" icon="i-carbon-warning-alt">Requests that fail: outright, with wrong content, or too slowly to count.</Card>
<Card v-click title="Saturation" icon="i-carbon-meter">How full the service is. Which resource runs out first?</Card>
</div>

<Callout v-click kind="tip">Averages hide pain. A good average latency can hide 1 in 100 users waiting ten seconds.</Callout>

<!--
The golden signals are from chapter 6 of the SRE book: if you can only measure four things about a user-facing system, measure these.

Two subtleties to draw out. Latency: a fast error isn't a success, so separate them. Errors: some failures return 200 with the wrong content, or are too slow to be useful.

The callout is why percentiles matter: p95 and p99 show what the slowest users feel.
-->

---

# Worked example: a booking service

<div class="text-sm">

| Signal | Metric <span class="text-subtle">(illustrative)</span> | Why |
|---|---|---|
| <span v-click="1">Latency</span> | <span v-click="1">p95 and p99 of successful bookings</span> | <span v-click="1">Reseller sites time out on slow bookings</span> |
| <span v-click="2">Traffic</span> | <span v-click="2">Quotes per second, by source</span> | <span v-click="2">A drop can mean a partner stopped sending</span> |
| <span v-click="3">Errors</span> | <span v-click="3">5xx, plus bookings confirmed without a tour slot</span> | <span v-click="3">An empty booking is a failure, even with a 200</span> |
| <span v-click="4">Saturation</span> | <span v-click="4">Worker and connection pool use</span> | <span v-click="4">The first thing to run out under load</span> |

</div>

<Activity v-click="5" minutes="2" kind="solo">Write the four for your own service. Which one don't you have yet?</Activity>

<!--
Walk through one row at a time. The interesting rows are Traffic (a drop is a signal too: a partner may have stopped sending) and Errors (a 200 response with no price is still a failure).

The metrics are illustrative. For the activity, people should write one line per signal for their own service; most find at least one gap.
-->

---
layout: section
part: "Part 3 · Symptoms and causes"
---

# Part 3

## Symptoms and causes

<!--
About 10 minutes: what to alert on, what to debug with, and where to measure from.
-->

---

# Symptoms versus causes

<div class="text-sm">

| Symptom: what users feel | A possible cause: why |
|---|---|
| <span v-click="1">Quotes are slow</span> | <span v-click="1">Database connection pool exhausted</span> |
| <span v-click="2">Payments fail</span> | <span v-click="2">The payment provider is timing out</span> |
| <span v-click="3">Policy documents won't open</span> | <span v-click="3">A storage permission changed in a deploy</span> |

</div>

<div v-click="4" class="grid grid-cols-2 gap-4 mt-4">
<Card title="Alert on symptoms" icon="i-carbon-notification">They mean users are hurting, whatever the cause.</Card>
<Card title="Debug with causes" icon="i-carbon-search" tone="muted">They tell you why, once you know.</Card>
</div>

<!--
A symptom is what users experience; a cause is why. One symptom can have many causes, and many causes never become symptoms.

That's why we alert on symptoms: an alert on "bookings are slow" catches every cause, including ones nobody predicted. Cause metrics belong on dashboards for debugging. SLIs, from the SLO module, are symptom measurements.
-->

---

# Black-box and white-box

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Black-box" icon="i-carbon-view">From outside, like a user: probes and synthetic tests. Catches total outages, DNS and network problems.</Card>
<Card v-click title="White-box" icon="i-carbon-data-share">From inside: the service's own metrics, logs and traces. Shows why, and catches problems early.</Card>
</div>

<Callout v-click kind="warn">Synthetic tests can't yet run from inside Ámbar's Kubernetes clusters. The SREs are working on it. Until then, lean on load balancer and APM metrics.</Callout>

<Activity v-click minutes="2" kind="predict">Every pod crashes, so the load balancer returns 503s. Which kind of monitoring notices?</Activity>

<!--
You need both: black-box sees what users see, including failures the service can't report itself; white-box explains why.

The callout is a known limit at Ámbar: keep stating it, and don't promise a date.

The activity answer: black-box monitoring, or metrics from the load balancer. The service's own white-box metrics see nothing, because the service isn't running to report them. That's why measuring as close to the user as possible matters.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Good monitoring shortens outages: ask whether teams see what users see |
| **Engineering managers** | Fund dashboards and alerts built on what users feel |
| **Software engineers** | Check your service shows latency, traffic, errors and saturation, as users feel them |
| **Data engineers** | Watch the freshness and completeness of your outputs, not only job status |
| **SREs and platform engineers** | Help teams move pages from causes to symptoms, and keep causes on dashboards |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Open your service's main dashboard. Can you read all four golden signals in under a minute? If one is missing, add it.</Callout>

<QrCode deck="monitoring-alerting/session-1" />

<!--
Keep it to one dashboard and one fix. The Ámbar AI skill can help find the right Datadog metrics through the Datadog MCP.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. CPU is at 95%, but errors and latency are normal. Should someone be paged?" icon="i-carbon-help"><div v-click class="text-muted">No. Users aren't affected. Keep CPU on a dashboard, for debugging and capacity.</div></Card>
<Card title="2. Why measure latency as percentiles, not an average?" icon="i-carbon-help"><div v-click class="text-muted">An average hides the slow requests that some users are feeling.</div></Card>
<Card title="3. Name the four golden signals." icon="i-carbon-help"><div v-click class="text-muted">Latency, traffic, errors and saturation.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book" ch="6" slug="monitoring-distributed-systems" title="Monitoring Distributed Systems" />

<SreRef book="workbook" ch="4" slug="monitoring" title="Monitoring" />

<Placeholder label="To add: Ámbar links">

- TODO (maintainers): Ámbar's Datadog standards, dashboard templates and APM guide

</Placeholder>

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · What to monitor

<!--
Likely questions:

- "Should we delete our CPU alerts?" Not straight away. Move them from paging to dashboards once symptom-based alerts are trusted (session 2).
- "How many dashboards should a service have?" As few as do the four jobs: often one overview, plus debugging views.
- "What about logs?" Logs are white-box monitoring: great for debugging, slower and costlier for alerting.
-->
