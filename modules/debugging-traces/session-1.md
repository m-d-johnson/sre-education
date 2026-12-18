---
theme: sre-education
title: "Debugging with traces: Following a request"
module: "Debugging with traces"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Following a request

How distributed tracing shows where one request spent its time, and what OpenTelemetry standardises.

<!--
Session goal: by the end, people can read a trace and say where a request spent its time, say what OpenTelemetry standardises and where trace context gets lost, and choose span attributes and sampling that will answer the questions they'll have during an incident.

Who it's for: anyone joining an on-call rotation (the On-call add-on), software engineers and data engineers who own a service, and SREs and platform engineers. It picks up where Monitoring and alerting stops: that module covers what to measure and when to page; this one covers how to find out why.
-->

---

# What you'll be able to do

<v-clicks>

- Read a trace: its spans, their parents, and where the time went
- Say what OpenTelemetry standardises, and where trace context gets lost
- Choose span attributes and sampling that will answer tomorrow's questions

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".

Say early that the session is vendor-neutral: the ideas work in any tracing tool. Where Ámbar's own tool matters, the slides say so.
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Five green dashboards | 5 |
| Part 1 · What a trace is | 10 |
| Part 2 · OpenTelemetry | 10 |
| Part 3 · Spans that answer questions | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": department SREs can look at a service's traces with the team, if asked.
-->

---

# Five green dashboards

<Activity minutes="3" kind="predict" title="Predict">Some booking requests take three seconds. The five services behind a booking each have a dashboard, and each shows a normal average latency. Where is the time going?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="The busiest of the five services" icon="i-carbon-chart-line" tone="muted" />
<Card title="The network between them" icon="i-carbon-network-3" tone="muted" />
<Card title="These dashboards can't say" icon="i-carbon-help" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">Each dashboard averages many requests in one service. The slow request crosses all five.</div>

<!--
The scenario is illustrative. Take a vote, then reveal.

The third card is the answer the session builds on. A per-service average hides a slow minority of requests, and no single service sees the whole request. Monitoring and alerting covered tail latency: the SRE book's chapter 6 suggests latency histograms rather than averages, so the slow "tail" shows up. Even then, a histogram says that some requests are slow, not which ones or where they spent the time.

Chapter 12 of the SRE book ("Effective Troubleshooting") names the tool for this: tracing requests through the whole stack, with tools such as Google's Dapper, "provides a very powerful way" to understand how a distributed system works.

Say what the session will do: read a trace, see how OpenTelemetry produces one, and decide what to record on it.
-->

---
layout: section
part: "Part 1 · What a trace is"
---

# Part 1

## What a trace is

<!--
About 10 minutes: the three words, then a worked example.
-->

---

# Traces, spans and context

<div class="grid grid-cols-3 gap-4 mt-2 text-sm">
<Card v-click title="Span" icon="i-carbon-time">One unit of work, such as a call to another service, with a start, an end and details about it.</Card>
<Card v-click title="Trace" icon="i-carbon-flow">Every span for one request, joined by a trace ID, from the first service to the last.</Card>
<Card v-click title="Context" icon="i-carbon-connect">The trace ID and the parent span's ID, passed along with each call so the next span can join the trace.</Card>
</div>

<Callout v-click kind="key" title="Why it helps">A trace follows one request across every service it touches, so you can see where the time went and which call failed.</Callout>

<!--
The definitions are from OpenTelemetry's documentation ("Traces", under Concepts on opentelemetry.io). A span "represents a unit of work or operation"; spans are "the building blocks of Traces". The first span is the root span: it has a trace ID but no parent. Every child span records its parent's span ID, and every span in the trace shares the trace ID. That's what lets a tool draw the tree.

The callout paraphrases OpenTelemetry's observability primer: distributed tracing "lets you observe requests as they propagate through complex, distributed systems", and helps debug behaviour that's hard to reproduce locally.

For data engineers: a pipeline run can be a trace too, with a span per step. Part 2 covers what happens when work passes through a queue.
-->

---

# Reading a trace

<div role="img" aria-label="A trace of one booking request, 2.9 seconds in all. The gateway and booking service spans cover the whole request. Pricing takes 0.18 seconds. Two calls to the weather data partner each time out after 1.2 seconds; the third takes 0.16 seconds. Saving the booking takes 0.07 seconds." class="text-sm mt-2">
<div class="grid grid-cols-[17rem_1fr] gap-x-3 gap-y-1 items-center">
<div>gateway: POST /bookings, 2.9 s</div><div class="relative h-4"><div class="absolute h-4 bg-[var(--sre-primary)]" style="left:0%;width:100%"></div></div>
<div class="pl-3">booking service: create booking, 2.9 s</div><div class="relative h-4"><div class="absolute h-4 bg-[var(--sre-primary)]" style="left:0.3%;width:99.4%"></div></div>
<div class="pl-6">pricing: price, 0.18 s</div><div class="relative h-4"><div class="absolute h-4 bg-[var(--sre-primary)]" style="left:1%;width:6.2%"></div></div>
<div class="pl-6">weather data, try 1: timeout, 1.2 s</div><div class="relative h-4"><div class="absolute h-4 bg-[var(--sre-accent)]" style="left:7.5%;width:41.1%"></div></div>
<div class="pl-6">weather data, try 2: timeout, 1.2 s</div><div class="relative h-4"><div class="absolute h-4 bg-[var(--sre-accent)]" style="left:49%;width:41.1%"></div></div>
<div class="pl-6">weather data, try 3: ok, 0.16 s</div><div class="relative h-4"><div class="absolute h-4 bg-[var(--sre-primary)]" style="left:90.4%;width:5.5%"></div></div>
<div class="pl-6">booking store: save, 0.07 s</div><div class="relative h-4"><div class="absolute h-4 bg-[var(--sre-primary)]" style="left:96.2%;width:2.4%"></div></div>
</div>
<div class="flex justify-between text-muted mt-1 pl-[17.75rem]"><span>0 s</span> <span>2.9 s</span></div>
</div>

<div v-click>

<Activity minutes="3" kind="pairs">Where did the 2.9 seconds go? What would you change first, and what would you check before changing it?</Activity>

</div>

<!--
A worked example. The trace, the services and the timings are illustrative, not Ámbar's.

Walk through how to read it: each row is a span; indentation shows the parent; the bar shows when it started and how long it took, on one time axis. Wide bars that sit side by side, rather than inside each other, are calls made one after another.

The answer: about 2.4 of the 2.9 seconds are two calls to the weather data partner that each waited 1.2 seconds and timed out, before a third try succeeded. No single service's average would show that: the booking service's latency looks like its own.

In the activity, listen for: a shorter timeout or an overall deadline for the request; fewer or smarter retries; caching weather data. Then ask what they'd check first: whether this happens to many requests or just a few. That's session 2's question. Handling overload covers retries and deadlines in depth.
-->

---
layout: section
part: "Part 2 · OpenTelemetry"
---

# Part 2

## OpenTelemetry

<!--
About 10 minutes: what the standard covers, and where traces break.
-->

---

# One standard for telemetry

<div class="grid grid-cols-2 gap-4 mt-2 text-sm">
<Card v-click title="Instrumentation" icon="i-carbon-code">Zero-code: libraries and the runtime, at the edges of your service. Code-based: your own spans, for deeper detail. You can use both.</Card>
<Card v-click title="Context propagation" icon="i-carbon-connect">Context moves between services in standard headers (W3C Trace Context), so a trace survives a hop between languages and teams.</Card>
<Card v-click title="Semantic conventions" icon="i-carbon-tag">Common names for common things, such as an HTTP route or a database operation, so queries work across services.</Card>
<Card v-click title="Vendor-neutral" icon="i-carbon-data-share">Instrument once, and send traces, metrics and logs to whichever tool reads them.</Card>
</div>

<Placeholder v-click label="To add: how Ámbar's services are instrumented, and where their traces go">

- TODO (maintainers): whether services use OpenTelemetry, a vendor agent or both, and the tracing tool teams open (Datadog APM, if that's it)

</Placeholder>

<!--
All four are from OpenTelemetry's documentation on opentelemetry.io (Concepts).

- Instrumentation: the page "Instrumentation" says zero-code solutions are "great for getting started, or when you can't modify the application", and give telemetry from libraries and the runtime, "at the edges" of the application. Code-based instrumentation gives "deeper insight and rich telemetry from your application itself". The two can be used together.
- Context propagation: "Propagation is the mechanism that moves context between services and processes." The default propagator "uses the headers specified by the W3C TraceContext specification".
- Semantic conventions "provide a common naming schema that can be used for standardization across code bases and platforms".
- The page "What is OpenTelemetry?" calls it "vendor- and tool-agnostic", and says it "is not an observability backend itself": it produces and exports telemetry, and a separate tool stores and shows it.

TODO (maintainers): how Ámbar's services are instrumented (OpenTelemetry, a vendor's agent, or both), and which tool teams open to see traces. Keep the rest of the slide vendor-neutral.
-->

---

# Where context gets lost

<v-clicks>

- **Queues and events:** the message carries the context, or the consumer starts a new trace
- **Scheduled and batch jobs:** a run starts its own trace; a span link can point back to what triggered it
- **Work handed to another thread:** in-process context has to be passed on too
- **A hop that drops the headers:** a proxy, a gateway or a partner's API outside your control

</v-clicks>

<div v-click>

<Activity minutes="3" kind="pairs">Draw the path of one request or job through your service, as boxes and arrows. Circle each hop where the trace could break.</Activity>

</div>

<!--
A broken trace looks like two or more short traces instead of one long one, so the slow part seems to come from nowhere.

From OpenTelemetry's "Traces" page: span kinds include Producer and Consumer for work that goes through a queue, and links "associate one span with one or more spans, implying a causal relationship", which suits a batch job that processes many messages. Zero-code instrumentation covers many common HTTP and messaging libraries; custom protocols and hand-written thread pools are where gaps usually appear.

In the activity, prompt data engineers to draw a pipeline: a file lands, a job runs, a table is written. Prompt software engineers to include asynchronous work, such as sending an email after a quote. Listen for "we don't know whether it's propagated there": checking that is a good "Try it this week".
-->

---
layout: section
part: "Part 3 · Spans that answer questions"
---

# Part 3

## Spans that answer questions

<!--
About 10 minutes: what to record on a span, and what to keep.
-->

---

# What to put on a span

<div class="grid grid-cols-3 gap-4 mt-2 text-sm">
<Card v-click title="Attributes" icon="i-carbon-tag">Facts about the request: version, region, channel, customer type, feature flag. Add them when the span starts.</Card>
<Card v-click title="Events" icon="i-carbon-time">Something that happened at a moment, such as a retry or a cache miss.</Card>
<Card v-click title="Status" icon="i-carbon-warning-alt">Mark the span as an error when the work failed, so failures can be found and kept.</Card>
</div>

<Callout v-click kind="warn" title="Telemetry is data too">Keep personal data, credentials and payment details out of attributes. Use an ID that means nothing outside your systems.</Callout>

<div v-click>

<Activity minutes="2" kind="solo">Name three attributes you'd want on your service's main span the next time it's slow. Which of them does it have today?</Activity>

</div>

<!--
From OpenTelemetry's "Traces" page. Attributes: "Prefer adding attributes at span creation to make the attributes available to SDK sampling." Span events are like "a structured log message (or annotation) on a Span": use an event when the moment matters, an attribute when it doesn't. Status is Unset by default; Error means the operation failed.

Attributes on a span can take many different values (customer IDs, versions, flags) without the cost that the same labels would add to a metric. Session 2 shows why that matters.

The callout is from chapter 15 of Building Secure and Reliable Systems ("Investigating Systems"): "Agree on an organizational policy about what information is acceptable to log", and "protect logs and metadata just as you protect other data". The same applies to span attributes.

TODO (maintainers): Ámbar's policy on what may go into logs and traces, especially personal data.

In the activity, listen for attributes that would split the traffic in a useful way: channel, client version, partner, dataset. If someone names a customer's name or email, point back at the callout.
-->

---

# Sampling: keep what you'll need

<div class="text-sm">

| Sampling | Head sampling | Tail sampling |
|---|---|---|
| **Decides** | When the trace starts | After seeing most of the trace |
| **Good at** | Cheap and simple: keep a fixed share | Keeping every error and every slow trace |
| **Costs** | It can't know yet which traces will fail | Harder to run: it holds spans until it decides |

</div>

<v-clicks>

- **At low volume,** you may not need to sample at all
- **Whatever you choose,** know what you keep before the incident, not during it

</v-clicks>

<Placeholder v-click label="To add: Ámbar's sampling and retention for traces">

- TODO (maintainers): what share of traces is kept, whether errors and slow traces are always kept, and for how long

</Placeholder>

<!--
From OpenTelemetry's "Sampling" page. Sampling is "one of the most effective ways to reduce the costs of observability without losing visibility". Head sampling makes the decision "as early as possible", so "it is not possible to make a sampling decision based on data in the entire trace". Tail sampling considers "all or most of the spans within the trace", which lets it keep every trace with an error or high latency; the page lists its costs: it's harder to implement and operate, needs components that hold a lot of data, and is often vendor-specific.

The page suggests sampling when you generate 1,000 or more traces a second, and not when you generate "tens of small traces per second or lower". Treat those as OpenTelemetry's guidance, not Ámbar's.

TODO (maintainers): Ámbar's sampling and retention settings for traces.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Tracing shortens the "where is it?" part of an incident: back the work to instrument key journeys |
| **Engineering managers** | Make room for small instrumentation fixes, such as one missing attribute or one broken hop |
| **Software engineers** | Check your service passes trace context on every call, and add the attributes you'd search by |
| **Data engineers** | Give each pipeline run a trace, and link it to what triggered it |
| **SREs and platform engineers** | Make instrumentation the default in the paved road, and make traces easy to find from an alert |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Open the traces for your service's busiest endpoint or job. Find one slow trace, write down where its time went, and note one attribute you wished it had.</Callout>

<QrCode deck="debugging-traces/session-1" />

<!--
If the team can't find any traces for the service, that's the finding: write down why (not instrumented, context lost, sampled away) and bring it to session 2. Department SREs can look at it with the team, if asked.

TODO (maintainers): link to how teams find their service's traces in Ámbar's tracing tool.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What joins the spans of one request into one trace?" icon="i-carbon-help"><div v-click class="text-muted">The trace ID, passed along with each call as context, and each span's parent ID.</div></Card>
<Card title="2. Name two places where trace context often gets lost." icon="i-carbon-help"><div v-click class="text-muted">Any two of: queues and events, scheduled or batch jobs, work handed to another thread, a hop that drops the headers.</div></Card>
<Card title="3. Why can head sampling miss the trace you need?" icon="i-carbon-help"><div v-click class="text-muted">It decides when the trace starts, before it knows whether the request will fail or be slow.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book" ch="12" slug="effective-troubleshooting" title="Effective Troubleshooting" />

<SreRef book="sre-book" ch="6" slug="monitoring-distributed-systems" title="Monitoring Distributed Systems" />

<div class="mt-4 text-sm">

[OpenTelemetry documentation: traces](https://opentelemetry.io/docs/concepts/signals/traces/) · [context propagation](https://opentelemetry.io/docs/concepts/context-propagation/) · [sampling](https://opentelemetry.io/docs/concepts/sampling/) · [semantic conventions](https://opentelemetry.io/docs/concepts/semantic-conventions/)

</div>

<!--
An appendix: share it in the follow-up email. Chapter 12's "Examine" section is where the SRE book discusses logging and tracing. The OpenTelemetry pages are the project's own concept guides, and the place to start for the detail on this session's slides.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Following a request

<!--
Likely questions:

- "Isn't this what our monitoring tool already does?" Many tools show traces. This session is about reading them and making them useful; which tool Ámbar uses is a TODO (maintainers) on slide 9.
- "Do traces replace logs?" No. Traces show where; logs show exactly what happened in one place. Session 2 shows how a trace ID in each log line joins them up.
- "Won't tracing slow the service down?" Instrumentation has a cost, and sampling is how most teams control it. Measure it on your own service rather than assume.
-->
