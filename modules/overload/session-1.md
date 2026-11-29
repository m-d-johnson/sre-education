---
theme: sre-education
title: "Handling overload: Graceful degradation"
module: "Handling overload"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Graceful degradation

What overload looks like, shedding load, and retries and timeouts that help instead of hurt.

<!--
Session goal: by the end, people can recognise overload, shed load and degrade gracefully, retry safely with backoff and budgets, and use timeouts and deadlines properly.

This session is for software engineers who build and run services.
-->

---

# What you'll be able to do

<v-clicks>

- Recognise what overload looks like
- Shed load and degrade gracefully
- Retry safely, with backoff and budgets
- Use timeouts and deadlines properly

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Traffic triples | 5 |
| Part 1 · What overload looks like | 10 |
| Part 2 · Shedding and degrading | 10 |
| Part 3 · Retries done right | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": department SREs can help plan a load test or review a service's limits, if asked.
-->

---

# Traffic triples

<Activity minutes="3" kind="predict" title="Predict">Traffic to your service triples in five minutes. It has no limits on what it accepts. What happens?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="A third of users get errors" icon="i-carbon-user-multiple" tone="muted" />
<Card title="Everyone gets slow" icon="i-carbon-time" tone="muted" />
<Card title="Everyone gets slow, then everyone gets errors" icon="i-carbon-warning-alt" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">Usually the last. <b>A service that accepts everything can end up serving nobody.</b></div>

<!--
Take a vote. Many pick the first, which is what we'd want: serve what we can, reject the rest. Without limits, the service tries to serve everything, slows down for everyone, runs out of memory or threads, and fails for everyone.

TODO (maintainers): an Acme traffic peak example, such as a busy renewal period, if there is one.
-->

---
layout: section
part: "Part 1 · What overload looks like"
---

# Part 1

## What overload looks like

<!--
About 10 minutes: the signs, and planning for it.
-->

---

# Signs of overload

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click eyebrow="First" title="Latency climbs" icon="i-carbon-time">Requests wait in queues.</Card>
<Card v-click eyebrow="Then" title="Resources run out" icon="i-carbon-meter">Memory, threads, connections.</Card>
<Card v-click eyebrow="Finally" title="Errors" icon="i-carbon-warning-alt" tone="danger">For everyone, not just the extra traffic.</Card>
</div>

<Callout v-click kind="tip">Measure capacity in useful work, like CPU per request, not just requests per second. Requests aren't all the same size.</Callout>

<!--
Latency is the early warning: it climbs before errors appear. That's why latency SLIs and saturation dashboards matter.

The tip is from chapter 21 of the SRE book: "queries per second" hides that some requests cost far more than others. Measuring by resources, like CPU, gives a truer picture of capacity.
-->

---

# Planning for it

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Know your limits:** load test to find them
- **Limits per client:** one busy caller can't take everything
- **Reject some** rather than fail all

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="pairs">Do you know how much traffic your service can take before it slows down? How do you know?</Activity>

</div>
</div>

<!--
Most teams don't know their limit until they hit it. A load test, even a rough one, tells you where it is.

Per-client limits protect everyone from one misbehaving caller, often another internal service with a bug.

In the activity, the honest answer is often "we'd find out in production".
-->

---
layout: section
part: "Part 2 · Shedding and degrading"
---

# Part 2

## Shedding and degrading

<!--
About 10 minutes: rejecting load early, and serving something cheaper.
-->

---

# Load shedding

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Reject early" icon="i-carbon-close-outline">Before doing expensive work, with a clear "try later" error.</Card>
<Card v-click title="Prioritise" icon="i-carbon-flag">Buying a policy matters more than a background refresh.</Card>
<Card v-click title="Clients back off too" icon="i-carbon-arrow-down">When the server says "too busy", clients slow down.</Card>
</div>

<Callout v-click kind="key">Rejecting a request cheaply is far better than accepting it and failing slowly.</Callout>

<!--
Chapter 21 of the SRE book: a rejected request costs little; a request that waits, times out and is retried costs a lot. Shed load at the front door.

Prioritising means knowing which requests matter most. The example is illustrative: decide with your product manager.

Client-side throttling, from the same chapter: clients track how often their requests are rejected, and start rejecting locally before even sending.
-->

---

# Graceful degradation

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **A cheaper answer:** cached prices, fewer results
- **Turn off extras:** recommendations, non-essential widgets
- **Test the degraded mode,** or it won't work when needed

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="pairs">Under heavy load, what could your service turn off or simplify, and still be useful?</Activity>

</div>
</div>

<!--
Graceful degradation means users get something useful instead of an error. The examples are illustrative.

A degraded mode that's never used is a degraded mode that doesn't work. Test it, or turn it on briefly in a game day.

In the activity, push pairs to be specific: which feature, and what users would see instead.
-->

---
layout: section
part: "Part 3 · Retries done right"
---

# Part 3

## Retries done right

<!--
About 10 minutes: retries that don't make overload worse, and deadlines.
-->

---

# Retries

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Back off, with jitter:** wait longer each time, randomly
- **Limit them:** a few per request, and a budget overall
- **Retry at one layer only**

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="solo" title="Work it out">Three layers of services. Each tries a call up to 4 times. One request at the top fails all the way down. How many calls hit the bottom?</Activity>

<div v-click class="mt-3 text-sm">4 × 4 × 4 = <b>64</b>. Retries at every layer multiply.</div>

</div>
</div>

<!--
Jitter spreads retries out, so clients don't all retry at the same moment. Without it, retries arrive in waves.

The worked example is from chapter 22 of the SRE book: retries at several layers multiply the load on the bottom layer, exactly when it's struggling. Google suggests a retry budget, such as retries making up no more than about 10% of requests from a client. Attribute these figures to Google.
-->

---

# Deadlines

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="A timeout on every call" icon="i-carbon-time">No call waits forever.</Card>
<Card v-click title="Pass deadlines down" icon="i-carbon-flow">If the caller has 2 seconds left, so do you.</Card>
<Card v-click title="Stop when they give up" icon="i-carbon-stop-outline">Don't finish work nobody will read.</Card>
</div>

<Callout v-click kind="tip">Many HTTP clients have no timeout by default. Check yours.</Callout>

<!--
Chapter 22 of the SRE book: deadlines should travel with the request, so every service knows how long it has left. Work on a request whose caller has already timed out is wasted, and it takes capacity from requests that could still succeed.

The tip is a common surprise: many HTTP and database clients wait forever, or for minutes, unless told otherwise.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Ask what customers see at peak load: a slower answer, a simpler one, or none? |
| **Engineering managers** | Make time for a load test before the busy season |
| **Software engineers** | Give every outbound call a timeout, a retry limit and backoff |
| **Data engineers** | Limit concurrent reruns, and back off retries after an outage |
| **SREs and platform engineers** | Build load shedding, limits and safe client defaults into the platform |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Check one outbound call in your service. Does it have a timeout, a retry limit, and backoff with jitter?</Callout>

<QrCode deck="overload/session-1" />

<!--
One call, three checks. Often under an hour to fix too. The most valuable call to check is the one to your slowest dependency.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What usually shows overload first?" icon="i-carbon-help"><div v-click class="text-muted">Latency climbs, before errors appear.</div></Card>
<Card title="2. Why reject requests rather than accept them all?" icon="i-carbon-help"><div v-click class="text-muted">Rejecting is cheap. Accepting too much can make the service fail for everyone.</div></Card>
<Card title="3. Why retry at only one layer?" icon="i-carbon-help"><div v-click class="text-muted">Retries at several layers multiply the load on the bottom one.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book" ch="21" slug="handling-overload" title="Handling Overload" />

<SreRef book="workbook" ch="11" slug="managing-load" title="Managing Load" />

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Graceful degradation

<!--
Likely questions:

- "Can't we just autoscale?" It helps, but it takes minutes, and it has limits. Shedding protects you while scaling catches up.
- "Isn't rejecting requests bad for users?" Less bad than failing for everyone. And clients can retry later.
- "What timeout should we use?" Shorter than your caller's, and based on your dependency's real latency.
-->
