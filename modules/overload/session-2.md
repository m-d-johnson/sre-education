---
theme: sre-education
title: "Handling overload: Cascading failures"
module: "Handling overload"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Cascading failures

How one failure spreads to others, how to design against it, and what to do when it starts.

<!--
Session goal: by the end, people can explain how one failure spreads to others, identify the common causes of cascading failure, design to prevent cascades, and respond when one starts.
-->

---

# What you'll be able to do

<v-clicks>

- Explain how one failure spreads to others
- Identify the common causes of cascading failure
- Design to prevent cascades
- Respond when a cascade starts

</v-clicks>

<!--
Retrieval warm-up from session 1: "why retry at only one layer?" (Retries multiply the load on the bottom layer.)
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Dominoes | 5 |
| Part 1 · How cascades start | 10 |
| Part 2 · Preventing cascades | 10 |
| Part 3 · Responding | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you" briefly, then move on.
-->

---

# Dominoes

<Activity minutes="3" kind="predict" title="Predict">The partner API starts taking 10 seconds to answer, instead of 200 ms. Nothing is down. What breaks next?</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-sm">
<Card eyebrow="Users see" title="Web" icon="i-carbon-application" tone="muted" />
<Card eyebrow="Calls" title="Quotes" icon="i-carbon-flow" tone="muted" />
<Card eyebrow="Calls" title="Pricing" icon="i-carbon-flow" tone="muted" />
<Card eyebrow="Slow" title="Partner API" icon="i-carbon-time" tone="warn" />
</div>
<div class="text-xs text-subtle text-right mt-1">Illustrative services</div>

<div v-click class="mt-5 text-center text-lg">Pricing's threads fill up waiting. Quotes times out and retries. Web fails.</div>

<!--
The services are illustrative. Take predictions, then reveal.

If the partner API were down, calls would fail fast. Because it's slow, every call holds a thread or a connection for 10 seconds. Pricing runs out, Quotes retries (adding load), and soon Web fails, though only the partner was slow. A slow dependency can do more harm than one that's down.
-->

---
layout: section
part: "Part 1 · How cascades start"
---

# Part 1

## How cascades start

<!--
About 10 minutes: positive feedback, and the usual triggers.
-->

---

# Positive feedback

<div class="grid grid-cols-4 gap-3 mt-2 text-sm">
<Card v-click eyebrow="1" title="Overload" icon="i-carbon-meter">One server gets too much.</Card>
<Card v-click eyebrow="2" title="It fails" icon="i-carbon-warning-alt">Or becomes unhealthy.</Card>
<Card v-click eyebrow="3" title="Load shifts" icon="i-carbon-arrows-horizontal">Its traffic moves to the others.</Card>
<Card v-click eyebrow="4" title="More overload" icon="i-carbon-renew" tone="danger">And the next one fails.</Card>
</div>

<div v-click class="mt-5 text-center">What runs out: <b>CPU, memory, threads, connections, file handles.</b></div>

<!--
This loop is the heart of chapter 22 of the SRE book. Each step makes the next more likely, so a small problem grows quickly.

Resource exhaustion is usually what fails. Often what runs out first is threads or connections held by slow calls, as in the dominoes example.
-->

---

# Common triggers

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="A change" icon="i-carbon-deploy">A bad deploy, or a config change, that costs more per request.</Card>
<Card v-click title="A slow dependency" icon="i-carbon-time">Calls pile up waiting for it.</Card>
<Card v-click title="A spike, or a recovery" icon="i-carbon-growth">Everyone retrying at once after an outage.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Which of these three is most likely for your service? What would happen?</Activity>

<!--
The third card may surprise people: recovery can trigger a cascade. When a service comes back, every client that was waiting retries at once, and it falls over again. That's why backoff with jitter matters.

In the activity, if pairs pick the slow dependency, ask what their timeout to it is.
-->

---
layout: section
part: "Part 2 · Preventing cascades"
---

# Part 2

## Preventing cascades

<!--
About 10 minutes: design defences, and testing them.
-->

---

# Design defences

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Shed load and set limits" icon="i-carbon-close-outline">From session 1: reject early.</Card>
<Card v-click title="Timeouts and deadlines" icon="i-carbon-time">No call waits forever.</Card>
<Card v-click title="Circuit breakers" icon="i-carbon-power">Stop calling a failing dependency for a while.</Card>
<Card v-click title="Bulkheads" icon="i-carbon-container-services">Separate pools, so one slow dependency can't use every thread.</Card>
</div>

<!--
The first two are from session 1. Circuit breakers stop the retry storm: after enough failures, fail fast for a while, then try again carefully.

Bulkheads come from ship design: separate compartments so one leak doesn't sink the ship. A separate connection pool per dependency means a slow partner API can only use its own threads. In the dominoes example, that would have saved Pricing's other work.
-->

---

# Testing

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Load test to the breaking point,** in a safe environment
- **Watch how it fails:** gracefully, or all at once?
- **Test the recovery:** does it come back when load drops?

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="solo">If your service were pushed past its limit, how do you think it would fail? Write one sentence.</Activity>

</div>
</div>

<!--
Chapter 22 of the SRE book suggests testing until failure, and beyond: you learn how the service fails, which you can't learn from normal load. Some services don't recover on their own when load drops: that's important to know before a real incident.

The activity's sentence is a hypothesis. A load test is how to check it.
-->

---
layout: section
part: "Part 3 · Responding"
---

# Part 3

## Responding

<!--
About 10 minutes: what to do when a cascade has started.
-->

---

# Immediate steps

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Add capacity, if it helps" icon="i-carbon-growth">If the problem is load, not a bug.</Card>
<Card v-click title="Stop health checks restarting servers" icon="i-carbon-health-cross">Restarting busy servers moves their load to the rest.</Card>
<Card v-click title="Drop traffic, then let it back" icon="i-carbon-arrow-down">Gradually, so the recovery doesn't cause a new spike.</Card>
<Card v-click title="Turn off extras" icon="i-carbon-power">Degraded modes, batch jobs, non-essential callers.</Card>
</div>

<!--
These are from chapter 22 of the SRE book. The second card is counter-intuitive: health checks that restart slow servers make the cascade worse, because each restart pushes load onto the servers that are left.

Dropping traffic and letting it back gradually is how you escape the loop: give the service room to recover, then raise load step by step.
-->

---

# After the cascade

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Restore service first,** then find the cause
- **Then reduce the load for good:** limits, bulkheads, fewer retries
- **Write it up,** and share it: cascades teach well

</v-clicks>

<Placeholder v-click label="To add: an Ámbar example">

- TODO (maintainers): an Ámbar incident that cascaded, if one can be shared

</Placeholder>

</div>
<div v-click>

<Activity minutes="2" kind="pairs">Which defence from Part 2 would your service most benefit from? Why?</Activity>

</div>
</div>

<!--
The postmortem for a cascade usually finds several missing defences. Pick the cheapest one that would have stopped the spread.

TODO (maintainers): an Ámbar incident that cascaded, if one can be shared, with the team's permission.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Slow dependencies cause the worst outages: support work that isolates them |
| **Engineering managers** | Find out which dependency would hurt your service most if it slowed down |
| **Software engineers** | Ask "what if it's slow, not down?" for every dependency |
| **Data engineers** | A slow warehouse can stall every pipeline: keep heavy jobs apart |
| **SREs and platform engineers** | Load test to the breaking point with teams, and share how things fail |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Draw your service's dependencies. For each, write what happens to your service if it becomes slow, not down.</Callout>

<QrCode deck="overload/session-2" />

<!--
A sketch on paper is enough. The "slow, not down" question is the one that finds the risks.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Why can slow be worse than down?" icon="i-carbon-help"><div v-click class="text-muted">Slow calls hold threads and connections, so callers run out of resources.</div></Card>
<Card title="2. What does a bulkhead do?" icon="i-carbon-help"><div v-click class="text-muted">Separates resources, so one slow dependency can't use them all.</div></Card>
<Card title="3. Why let traffic back gradually after a cascade?" icon="i-carbon-help"><div v-click class="text-muted">A sudden return of all traffic can overload the service again.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="sre-book" ch="22" slug="addressing-cascading-failures" title="Addressing Cascading Failures" />

<SreRef book="workbook" ch="17" slug="overload" title="Identifying and Recovering from Overload" />

<!--
An appendix: share it in the follow-up email. The workbook chapter is about overloaded teams as well as systems: worth reading for managers.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Cascading failures

<!--
Likely questions:

- "Does our service mesh do this for us?" It can provide timeouts, retries and circuit breakers. Check they're set, and that retries aren't added at several layers.
- "How do we load test safely?" In a separate environment first, and announce it. Department SREs can help plan one.
- "What if the slow dependency is another Ámbar team's?" Talk to them, and protect yourself with timeouts and bulkheads meanwhile.
-->
