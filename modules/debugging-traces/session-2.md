---
theme: sre-education
title: "Debugging with traces: From alert to root cause"
module: "Debugging with traces"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# From alert to root cause

Going from an SLO alert to the requests that failed, what they share, and why.

<!--
Session goal: by the end, people can say why some questions need traces or logs rather than metrics, follow a path from an SLO alert to the requests that failed and what they have in common, and build in the telemetry the next investigation will need, while protecting it.

Who it's for: the same room as session 1: the On-call add-on, software engineers and data engineers who own a service, and SREs and platform engineers. Session 1 helps but isn't needed: recap a trace in one sentence on slide 4 if people didn't take it.
-->

---

# What you'll be able to do

<v-clicks>

- Say why some questions need traces or logs, not metrics
- Go from an SLO alert to the failing requests, and what they share
- Build in the telemetry the next investigation needs, and protect it

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Two per cent of bookings | 5 |
| Part 1 · Questions metrics can't answer | 10 |
| Part 2 · From alert to cause | 10 |
| Part 3 · Ready before the page | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": department SREs can walk through a past incident's investigation with a team, if asked.
-->

---

# Two per cent of bookings

<Activity minutes="3" kind="predict" title="Predict">An SLO burn-rate alert fires: about 2% of booking requests are failing. Nothing was deployed in the last hour. What do you look at first?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="The logs of the busiest service" icon="i-carbon-document" tone="muted" />
<Card title="Every dashboard, one by one" icon="i-carbon-dashboard" tone="muted" />
<Card title="What the failing requests have in common" icon="i-carbon-filter" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">2% fail and 98% don't. Something about those 2% is different: find it, and you know where to look.</div>

<!--
The scenario is illustrative. Take a vote, then reveal.

None of the options is wrong, but the first two start from a guess about where the problem is. The third starts from the evidence. Chapter 12 of the SRE book ("Effective Troubleshooting") suggests asking "what", "where" and "why", and notes that "a malfunctioning system is often still trying to do something—just not the thing you want it to be doing."

Say that mitigation still comes first when there's an obvious way to stop the harm, such as rolling back a recent change: Managing incidents, session 2, covers that. This session is about finding where the problem is when there's no obvious change to undo.
-->

---
layout: section
part: "Part 1 · Questions metrics can't answer"
---

# Part 1

## Questions metrics can't answer

<!--
About 10 minutes: cardinality, and a worked example of comparing failing requests with all of them.
-->

---

# Which requests, not how many

<div class="grid grid-cols-2 gap-5 mt-2 text-sm">
<Card v-click title="Metrics" icon="i-carbon-chart-line">How many, how fast, since when. Cheap and near real time, because each label has a small, known set of values.</Card>
<Card v-click title="Traces and logs" icon="i-carbon-flow">Which requests, and what they had in common. Each one keeps its own details, however many different values they take.</Card>
</div>

<v-clicks>

- **Cardinality** is how many different values a field can take: a region has a few, a customer ID has millions
- A metric label with millions of values isn't practical; a span attribute or a log field can carry it

</v-clicks>

<!--
From chapter 4 of the Site Reliability Workbook ("Monitoring"), section "Sources of Monitoring Data". Metrics give "much less granular information, but in near real time"; Google's SREs "tend to use logs to find the root cause of an issue". The chapter's example: an entity ID that "could take on millions of different values... would not be practical as a metric label". The same chapter says it doesn't cover distributed tracing, which plays the same part as logs here.

Monitoring and alerting tells you that users are hurting, and roughly where. Traces and logs are for the next question: which requests, and why those.

Data engineers: the same idea applies to a run that fails for some partitions or some files. Record which partition or file on the span or log line, not as a metric label.
-->

---

# What do the failing requests share?

<div class="text-sm">

| Attribute | All booking requests | Failing booking requests |
|---|---|---|
| **Service version** | 50% v41, 50% v42 | 51% v41, 49% v42 |
| **Region** | 60% A, 40% B | 59% A, 41% B |
| **Channel** | 30% reseller site | 97% reseller site |
| **Device** | 70% mobile | 69% mobile |

</div>

<div v-click>

<Activity minutes="3" kind="pairs">Which attribute stands out, and where would you look next? Then: which attribute on your own service would you want to compare like this?</Activity>

</div>

<!--
A worked example. The attributes and the numbers are illustrative, not Ámbar's.

Explain how to read it: for each attribute, compare the share in failing requests with the share in all requests. An attribute that's spread the same way in both isn't related. One that's very different points at the cause, or close to it.

Channel stands out: reseller requests are 30% of traffic but 97% of failures. Version, region and device are spread the same way in both, so they're unlikely to be the cause. That's useful too: chapter 12 of the SRE book says negative results "should not be ignored or discounted".

In the activity, listen for attributes that split traffic in a way the team understands: client or partner, version, region, product, dataset or partition for data pipelines. If a pair names something their spans don't record today, note it for part 3.

Some tools compare failing and all requests for you. Doing it once by hand is how people learn what the comparison means.
-->

---
layout: section
part: "Part 2 · From alert to cause"
---

# Part 2

## From alert to cause

<!--
About 10 minutes: one path from the page to the cause, then the worked example along it.
-->

---

# A path from page to cause

<div class="grid grid-cols-3 gap-3 mt-2 text-sm">
<Card v-click title="1. Symptom" icon="i-carbon-target">The SLO alert: what users feel, and how fast the error budget is going.</Card>
<Card v-click title="2. Scope" icon="i-carbon-chart-line">Metrics: which journey, which endpoint, since when.</Card>
<Card v-click title="3. Compare" icon="i-carbon-filter">Traces: what the failing requests share that the rest don't.</Card>
<Card v-click title="4. Example" icon="i-carbon-flow">Open a few failing traces: which span fails, and how.</Card>
<Card v-click title="5. Detail" icon="i-carbon-document">The logs with that trace ID: exactly what happened.</Card>
<Card v-click title="6. Test" icon="i-carbon-help">One hypothesis at a time: write it down, test it, keep the result.</Card>
</div>

<Placeholder v-click label="To add: whether Ámbar's SLO alerts link to traces">

- TODO (maintainers): whether alerts and dashboards link to example traces, and how teams get from one to the other

</Placeholder>

<!--
This path follows the SRE book's troubleshooting method (chapter 12): start from the problem report, examine, diagnose, then test hypotheses, "an application of the hypothetico-deductive method". Steps 3 to 5 are where traces and logs do the work.

Two OpenTelemetry features join the steps up. An exemplar is a metric value recorded with the trace ID of a request behind it, so a chart can link to example traces (OpenTelemetry metrics data model). And OpenTelemetry includes the trace ID and span ID in log records, so you can find every log line for one request (OpenTelemetry logging specification).

The SRE book's chapter 12 makes the same point about logs before tracing tools: use a unique request identifier across every component, so log entries can be matched up.

Step 6 is from the same chapter and from chapter 15 of Building Secure and Reliable Systems: "Write down what you see. Separately, write down your theories, even if you've already rejected them."

TODO (maintainers): whether Ámbar's SLO alerts or dashboards link to traces.
-->

---

# The reseller bookings

<div class="text-sm">

| Step | What the team found (illustrative) |
|---|---|
| **Symptom** | Booking SLO burning: about 2% of bookings failing since 14:05 |
| **Scope** | All of it on POST /bookings, in the booking service; no change deployed at 14:05 |
| **Compare** | 97% of failing requests come from the reseller site |
| **Example** | Each failing trace ends in an error in the hotel pick-up lookup span: "postcode not recognised" |
| **Detail** | The logs for those trace IDs show postcodes arriving without a space |
| **Test** | Replay one request with and without the space: only the one without fails |

</div>

<div v-click>

<Activity minutes="3" kind="room">Think of your own service's tools. At which step would your team have been stuck, and what was missing?</Activity>

</div>

<!--
The worked example from slide 7, continued. Everything here is illustrative.

Walk down the rows. Point out that the team never had to guess which of five services was at fault: each step narrowed the search. The cause was outside Ámbar's code (a partner sent a field in a new format), which is common: a malfunctioning system is still doing something, just not the thing you want.

What happens next: mitigate (accept both formats), tell the partner, and add a test. The postmortem covers the rest.

In the activity, take answers from a few volunteers. Listen for: "we don't have that attribute", "the trace stops at the queue", "we can't get from the alert to traces", "our logs don't have the trace ID". Each is a fix for part 3.
-->

---
layout: section
part: "Part 3 · Ready before the page"
---

# Part 3

## Ready before the page

<!--
About 10 minutes: what to build in before you need it, and how to keep telemetry safe.
-->

---

# Build it in before you need it

<div class="grid grid-cols-2 gap-4 mt-2 text-sm">
<Card v-click title="Observability from the start" icon="i-carbon-code">Spans, metrics and structured logs in each component, with clear interfaces between them.</Card>
<Card v-click title="A trace ID in every log line" icon="i-carbon-connect">One ID joins the alert, the trace and the logs for one request.</Card>
<Card v-click title="Know what's normal" icon="i-carbon-chart-line">Look at healthy traces before an incident, so an unusual one stands out.</Card>
<Card v-click title="Fix the gap each incident finds" icon="i-carbon-tool-box">A missing attribute or a broken hop becomes a small follow-up action.</Card>
</div>

<div v-click>

<Activity minutes="2" kind="solo">Think of your service's last incident. Which step from page to cause took longest? What one change would have made it shorter?</Activity>

</div>

<!--
From chapter 12 of the SRE book, section "Making Troubleshooting Easier": the two most fundamental steps are building observability, with white-box metrics and structured logs, into each component from the start, and designing systems with well-understood and observable interfaces between components. The same section recommends a consistent request identifier across components.

"Know what's normal for your system" is a debugging technique in chapter 15 of Building Secure and Reliable Systems ("Investigating Systems"). The chapter also warns: "Observability is not a substitute for understanding your system." Traces show where; knowing the system says why.

The last card ties to Postmortems: missing telemetry found in an incident is a good postmortem action, small and specific.

In the activity, people work alone for two minutes. Then ask for a couple of volunteers to share the change, not the incident.
-->

---

# Telemetry needs care too

<div class="grid grid-cols-2 gap-4 mt-2 text-sm">
<Card v-click title="Agree what's recorded" icon="i-carbon-rule">A shared policy on what may go into logs and traces, especially personal data.</Card>
<Card v-click title="Protect it like other data" icon="i-carbon-locked">Access and audit controls on logs and traces. IDs and metadata can be sensitive too.</Card>
<Card v-click title="Budget for it" icon="i-carbon-wallet">Plan storage and retention in advance, and degrade gracefully when it fills.</Card>
<Card v-click title="Secure debugging access" icon="i-carbon-security">Tools that let you look inside production need the same care as production.</Card>
</div>

<Placeholder v-click label="To add: Ámbar's policy for logs and traces">

- TODO (maintainers): what may be recorded, who can read it, and how long it's kept

</Placeholder>

<!--
All four are from chapter 15 of Building Secure and Reliable Systems ("Investigating Systems").

- Policy: "Agree on an organizational policy about what information is acceptable to log."
- Protection: "Be sure to protect logs and metadata just as you protect other data." The chapter warns that "one possible mistake is to treat metadata as nonsensitive."
- Budget: "we strongly recommend that you budget for logging in advance", and design logs "to degrade gracefully, instead of halting log collection when you reach storage capacity."
- Debugging access: "Debugging endpoints—from impersonation to raw database access—need to be secured."

The wallet icon here means a budget for storage, not the error budget: say so if anyone asks.

Security and reliability as one discipline goes further on access and least privilege, if the room wants more.

TODO (maintainers): Ámbar's policy on what may be logged or traced, who can read it, and retention.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Ask in incident reviews which step from page to cause lacked data, and fund that gap |
| **Engineering managers** | Treat missing telemetry found in an incident as a small follow-up action, with time to fix it |
| **Software engineers** | Put the trace ID in every log line, and record the attributes you'd compare failures by |
| **Data engineers** | Record the run, dataset and partition on spans and logs, so a bad run leads back to its inputs |
| **SREs and platform engineers** | Link SLO alerts to the traces behind them, and keep a short guide from page to cause |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Find last week's failing requests for your service, and compare them with all requests by one attribute. If you can't, write down the step that stopped you.</Callout>

<QrCode deck="debugging-traces/session-2" />

<!--
Either result is useful. A comparison that shows nothing unusual is a negative result worth keeping. A step that stops you is the gap to fix first. Department SREs can look at it with the team, if asked.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Why not add a customer ID as a metric label?" icon="i-carbon-help"><div v-click class="text-muted">It can take millions of values. Keep it on spans or in logs, where each request keeps its own details.</div></Card>
<Card title="2. After an SLO alert, what do you find out before opening traces?" icon="i-carbon-help"><div v-click class="text-muted">The scope: which journey or endpoint, and since when.</div></Card>
<Card title="3. What joins a log line to the trace it belongs to?" icon="i-carbon-help"><div v-click class="text-muted">The trace ID (and span ID) recorded in the log line.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="workbook" ch="4" slug="monitoring" title="Monitoring" />

<SreRef book="sre-book" ch="12" slug="effective-troubleshooting" title="Effective Troubleshooting" />

<SreRef book="bsrs" ch="15" title="Investigating Systems" />

<div class="mt-4 text-sm">

[OpenTelemetry logging specification: correlating logs with traces](https://opentelemetry.io/docs/specs/otel/logs/) · [OpenTelemetry metrics data model: exemplars](https://opentelemetry.io/docs/specs/otel/metrics/data-model/)

</div>

<!--
An appendix: share it in the follow-up email. The workbook's section "Sources of Monitoring Data" is the part on metrics and logs. Chapter 15's first half is on debugging techniques; its second half is on logs and secure debugging access.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · From alert to root cause

<!--
Likely questions:

- "Our tool already finds the attribute for us. Why learn to do it by hand?" Use the tool. Knowing what it compares helps you judge its answer, and AI drafts, you decide applies to automated analysis too.
- "Where do I start if we have no traces at all?" With the endpoint behind your SLO, and zero-code instrumentation (session 1, slide 9). TODO (maintainers): how teams get instrumentation at Ámbar.
- "What about personal data in traces?" Keep it out, and use IDs that mean nothing outside your systems. TODO (maintainers): Ámbar's policy.
-->
