---
theme: sre-education
title: "Reliability You Can Measure: SLOs at Acme"
module: Service level objectives
session: The 90-minute version
routerMode: hash
transition: slide-left
mdc: true
duration: 90min
timer: countdown
layout: cover
---

# Reliability you can measure

SLIs, SLOs and error budgets for Acme engineering: what they are,<br>
why they're worth it, and how AI tools help you set one up for your service in an afternoon

<!--
Goal for this session: by the end, everyone can explain an SLO to a colleague, believes it's worth doing, and could draft one for their own service this week.

Tell them up front: there is an ask at the end. Better they hear it now than feel ambushed.
-->

---
layout: center
---

# Quick question

<Activity minutes="3" kind="predict" title="Answer first">Think of your own service. Is it reliable? How do you know?</Activity>

<div class="text-4xl mt-6">Is <span class="text-accent font-bold">your service</span> reliable?</div>

<v-click>

<div class="mt-8 grid grid-cols-2 gap-4 text-xl text-muted">
  <div>"Seems fine"</div>
  <div>"No alerts this week"</div>
  <div>"We had that incident on Tuesday"</div>
  <div>"Support haven't complained"</div>
</div>

</v-click>

<!--
Ask the room, and actually wait for answers. Invite two or three volunteers to answer about the same service.

Click to show the typical answers. Point out that every answer is a feeling or an anecdote, and different people give different answers about the same service. Nobody is wrong, we just have no shared definition of "reliable".
-->

---

# Sound familiar?

<v-clicks>

- **Paged at 3 a.m.** for high CPU, while every customer was perfectly happy
- **Hearing about an outage from customers** before any dashboard turned red
- **The same argument every sprint:** "ship the feature" versus "fix the flaky stuff"
- **After an incident:** "How bad was it?" and nobody can answer with a number
- **Reliability work that never gets prioritised**, because "it's a bit flaky" doesn't beat a feature on a roadmap

</v-clicks>

<!--
Pause on each one. Ask for a show of hands: who's had this in the last month?

This is the problem slide. Everything after this is the fix. If people nod here, you've already got half the buy-in.
-->

---
layout: statement
---

# SLOs turn "is it reliable enough?" from an opinion into a number

<div class="mt-6 text-muted">and a number we agreed on before anything broke</div>

<OurCommitments v-click />

<!--
This is the one sentence to remember. If they forget everything else, this is the point.

"Agreed before anything broke" matters: arguments during an incident are emotional. A number agreed on a calm Tuesday is not.

Click once more for "How we'll work with you", and say it in your own words: the point of all this is to keep teams shipping fast and remove friction. Every standard in this talk comes with its reasoning, and if one doesn't work for a team, the platform team wants to hear it and will change it or explain why not. Teams own their services.
-->

---
layout: section
part: "Part 1 · What they are"
---

# Part 1
## What they are, in plain English

<!--
Signpost the session: three parts. What SLOs are, why they're worth your time, and how to set one up.

Part 1 is vocabulary only. Nobody needs to know any SRE to follow it.
-->

---

# You already use SLOs: you just call them promises

<div class="grid grid-cols-2 gap-10 mt-6">
<div>

### A train operator

Doesn't promise every train is on time. It promises:

<blockquote class="text-xl mt-4">"<b>95%</b> of trains arrive <b>within 5 minutes</b> of schedule, <b>each month</b>"</blockquote>

</div>
<div v-click>

### Our quote service

Shouldn't promise every quote succeeds. It should promise:

<blockquote class="text-xl mt-4">"<b>99.9%</b> of quote requests <b>return a price</b>, measured over <b>30 days</b>"</blockquote>

</div>
</div>

<div v-click class="mt-8 text-lg">
Both name <b>what's measured</b>, <b>how good is good enough</b>, and <b>over what period</b>. That's all an SLO is.
</div>

<!--
The train analogy works because everyone accepts it. Nobody expects 100% punctuality, and nobody thinks a train operator is "failing" because one train was late.

The three parts (measurement, target, period) map directly onto SLI, target, window on the next slide.
-->

---

# Three terms, that's all

<div class="grid grid-cols-3 gap-6 mt-8">

<Card v-click eyebrow="SLI" title="Service Level Indicator" icon="i-carbon-meter">

A measurement of what users experience

<div class="mt-3 text-muted text-sm">"% of quote requests that returned a price"</div>
</Card>

<Card v-click eyebrow="SLO" title="Service Level Objective" icon="i-carbon-target">

The target for that measurement, over a window

<div class="mt-3 text-muted text-sm">"99.9%, over 30 days"</div>
</Card>

<Card v-click eyebrow="Error budget" title="What's left: 100% − SLO" icon="i-carbon-wallet" tone="accent">

How much failure we can afford. More on this shortly

<div class="mt-3 text-muted text-sm">"0.1%: about 43 minutes a month"</div>
</Card>

</div>

<div v-click class="mt-8 text-sm text-muted">
You may also hear <b>SLA</b>: a contract with customers, with penalties. It's a business document, set looser than the SLO. Today is about SLOs, which are our own internal goal.
</div>

<!--
Keep SLA out of the main story. People conflate them, and SLA brings legal and blame baggage. An SLO is internal, owned by the team, and missing it triggers a conversation, not a refund.
-->

---

# An SLI is a ratio: good events ÷ valid events

<div class="text-center text-3xl mt-10 whitespace-nowrap">

<span class="text-primary font-bold">999,200</span> returned ÷ <span class="text-ink font-bold">1,000,000</span> requests = <span class="text-accent font-bold">99.92%</span>

</div>

<div class="text-center text-muted mt-2">quotes returned ÷ quote requests</div>

<div class="grid grid-cols-3 gap-5 mt-12">
<Card v-click eyebrow="Good" title="Succeeded, and fast enough" icon="i-carbon-checkmark" />
<Card v-click eyebrow="Valid" title="Everything that counts" icon="i-carbon-filter" tone="muted"><span class="text-sm text-muted">Not health checks or bots</span></Card>
<Card v-click eyebrow="The SLI" title="Always between 0 and 100%" icon="i-carbon-percentage" tone="accent" />
</div>

<!--
Why a ratio? Because it's comparable across services, it doesn't change meaning when traffic doubles, and 100% always means perfect.

"Valid" is where most of the subtlety lives. The how-to section and the worksheet come back to it.
-->

---

# Measure what users feel, not what machines feel

<div class="grid grid-cols-2 gap-10 mt-6">
<div>

### <span class="i-carbon-close-outline text-danger mr-1" />Not an SLI

- CPU at 90%
- A pod restarted
- Queue depth is high
- Disk is 80% full

<div class="mt-4 text-muted">Useful for debugging. But users can't feel any of these directly.</div>

</div>
<div v-click>

### <span class="i-carbon-checkmark-outline text-ok mr-1" />An SLI

- The film started without buffering
- The home screen loaded in under 2 seconds
- The customer got their quote
- Renewal notices went out on time

<div class="mt-4 text-muted">Each is something a user would notice and complain about.</div>

</div>
</div>

<div v-click class="mt-8 text-xl text-center">
Test: <i>"If this number got worse, would a user notice?"</i> If not, it's not an SLI.
</div>

<!--
This is the mindset shift. Most of our monitoring today is cause-based: CPU, memory, restarts. SLIs are symptom-based: did the user get what they came for?

A server at 90% CPU serving every request quickly is fine. A server at 10% CPU returning errors is not.
-->

---

# Example: what would you measure at Netflix?

<Activity minutes="3" kind="room" title="Guess first">For each journey, call out the "good" event, and its kind of SLI, before the row appears.</Activity>

<div class="text-sm mt-2">

| Journey | A "good" event | Kind of SLI |
|---|---|---|
| <span v-click="1">Browsing</span> | <span v-click="1">The home screen loads in under 2 seconds</span> | <span v-click="1">Latency</span> |
| <span v-click="2">Watching</span> | <span v-click="2">Playback starts quickly and never stops to buffer</span> | <span v-click="2">Latency + quality</span> |
| <span v-click="3">Logging in</span> | <span v-click="3">Login succeeds first time</span> | <span v-click="3">Availability</span> |
| <span v-click="4">Recommendations</span> | <span v-click="4">Personalised rows shown, not the generic fallback</span> | <span v-click="4">Quality</span> |
| <span v-click="5">Marketing emails</span> | <span v-click="5">The campaign goes out by its scheduled time</span> | <span v-click="5">Completion</span> |
| <span v-click="6">Payments</span> | <span v-click="6">The monthly charge goes through</span> | <span v-click="6">Correctness</span> |

</div>

<div v-click="7" class="mt-4">
Not all of these are requests and errors. Some measure <b>quality</b>, <b>timeliness</b> or <b>money</b>. <span class="text-subtle text-sm">(Illustrative, not Netflix's real SLOs.)</span>
</div>

<!--
Ask the room to guess the good event for each before you click. Everyone has used Netflix, so everyone has an opinion on buffering.

[click] Browsing: a latency SLI. Slow is as bad as broken.

[click] Watching: buffering is the one users hate most, and it's invisible to "was there a 5xx?" monitoring.

[click] Logging in: plain availability.

[click] Recommendations: when personalisation fails, Netflix can show a generic row instead. The page still works, just less well. That's a quality SLI: degraded, not down.

[click] Marketing emails: nobody is paged at 3 a.m. for an email that's an hour late. It still deserves an SLI, with a loose target.

[click] Payments: a card the bank declines isn't our failure, so it's not a valid event. Defining "valid" carefully matters.

[click] The summary: not everything is requests and errors.

These are whole journeys, each crossing many services. The aim is an SLI for each critical user journey (CUJ): the things users come to do, like getting a quote. At Acme we start one level down, with one SLO per microservice scoped to its own requests, and build up to the journeys from there.
-->

---

# Why not just aim for 100%?

<div class="grid grid-cols-2 gap-10">
<div>

<v-clicks>

- **It's impossible.** Networks, clouds and dependencies all fail sometimes
- **Users can't tell.** Their own Wi-Fi and phone are less reliable than 99.99%
- **Each extra nine costs far more**: about 10× by a common rule of thumb
- **It freezes change.** If no failure is allowed, every deploy is a threat

</v-clicks>

</div>
<div v-click>

| Target | Downtime allowed per 30 days |
|---|---|
| 99% | 7 h 12 min |
| 99.9% | 43 min |
| 99.99% | 4 min 19 s |
| 99.999% | 26 s |

<div class="text-sm text-muted mt-2">At 99.999%, one slow rollback uses up the month.</div>

</div>
</div>

<!--
The key reframe: 100% isn't a high bar, it's the wrong bar. The right target is "reliable enough that users are happy, and no more", because everything beyond that is effort we could spend on features.

The 99.999% row usually gets a laugh. Nobody's on-call process can react within 26 seconds.
-->

---

# The gap below 100% is your error budget

<div class="mt-6">
<div class="flex h-14 rounded-lg overflow-hidden font-650 text-[var(--sre-on-primary)]">
  <div class="flex items-center justify-center bg-[var(--sre-primary)]" style="width:80%">SLO: 99.9% of quote requests must succeed</div>
  <div class="flex items-center justify-center bg-[var(--sre-accent)]" style="width:20%">0.1% may fail</div>
</div>
<div class="flex justify-between text-xs text-subtle mt-1"><span>0%</span><span>not to scale</span><span>100%</span></div>
</div>

<div class="grid grid-cols-3 gap-5 mt-8">
<Card v-click title="In requests" icon="i-carbon-data-share">

**1,000** of every 1,000,000 quote requests may fail

</Card>
<Card v-click title="In time" icon="i-carbon-time">

About **43 minutes** of full outage in 30 days

</Card>
<Card v-click title="As a budget" icon="i-carbon-wallet" tone="accent">

Every failure **spends** some of it. As old failures leave the window, it **refills**

</Card>
</div>

<div v-click class="mt-8 text-lg text-center">
It's a <b>resource to spend</b>: on deploys, experiments, migrations and the incidents you can't avoid.<br>
<b>When it's gone, the SLO is missed</b>, and the team slows down to fix reliability.
</div>

<!--
This is where the error budget gets its proper introduction. The three-terms slide only named it.

Analogy: a mobile data allowance. You don't aim to use zero data; you use it for things you value, keep an eye on how fast it's going, and change your behaviour when it's running low.

Stress that failure here means anything that misses the SLI: errors, but also responses that were too slow.

This is the most important reframe in the deck: the error budget is permission to fail, not a failure allowance to feel guilty about. It's what lets us deploy on a Friday, run an experiment, or do a risky migration, as long as we've got budget left.

Don't go into policies yet: Part 2 shows what teams do as the budget runs low.
-->

---

# Spending the budget: one month (illustrative)

<BurnDown />

<div class="text-sm text-muted mt-2">
The dashed line is a <b>burn rate of 1×</b>: the pace that uses up the budget exactly on day 30. Steeper means we're spending faster than we can afford.
<span v-click="3">Here, two incidents used most of the budget, but we finished the month with 10% left: <b>SLO met</b>.</span>
</div>

<!--
The chart builds over three clicks. First, name the dashed line: a burn rate of 1×, spending at exactly the pace the budget allows. "Burn rate" comes back in the calculator and in the alerting step, so make sure it lands.

We start the month with 100% of the budget. For 11 days, background errors nibble away slowly: we're well above the dashed line.

[click] The bad deploy on day 12 takes 42% in one go, and puts us below the dashed line: we've spent more than 12 days' worth. Stop here and ask: with 47% left and 18 days to go, should we ship the big risky migration? Let people disagree. That's exactly the decision the error budget helps you make.

[click] The vehicle-data provider outage on day 22 takes another 21%. We're down to 18%, with 8 days still to go.

[click] A quiet last week, and we finish with 10% left. SLO met, but only just: the answer to the migration question was "not this month".
-->

---

# Try it: what does your target actually mean?

<div class="mt-6">
<BudgetCalculator />
</div>

<!--
Live demo. Click through 99%, 99.9%, 99.99%. Ask the room to guess the 99.99% budget before you click.

Then put in a real request volume for one of our services. Seeing "you can afford 1,000 failures this month" makes it concrete.
-->

---

# Not everything needs the same target

<div class="grid grid-cols-2 gap-10 mt-4">
<div>

### Back at Netflix <span class="text-sm text-subtle">(illustrative)</span>

<div class="text-sm">

| Journey | Target | Why |
|---|---|---|
| Login | **99.95%** | Nothing works without it |
| Playback | **99.9%** | The core product |
| Payments | **99.5%** | A failed charge can be retried later |
| Personal rows | **99%** | There's a fallback |
| Emails on time | **95%** | Late hurts nobody |

</div>

</div>
<div v-click>

### Same idea at Acme

- The service that takes a new **claim** deserves a tighter target than the one that sends **renewal reminders**
- The **quote** service has to answer comparison sites within their timeout, or we're simply not in the results
- Ask: **how much does a failure here hurt the customer?** That sets the target, not how important the team feels

</div>
</div>


<!--
The common instinct is to give everything the same high target. Netflix shows why that's wrong: the right target depends on how much a failure hurts, and on whether there's a fallback.
-->

---
layout: section
part: "Part 2 · Why it's worth it"
---

# Part 2
## Why this is worth your time

<!--
Change of gear: Part 1 was what SLOs are, Part 2 is what's in it for the people in the room.

Engineers get fewer pages and a licence to ship. Engineering managers get a rule for the features-versus-reliability argument.
-->

---

# Why this matters at Acme

<div class="text-xs text-subtle -mt-2">Examples (illustrative)</div>

<div class="grid grid-cols-2 gap-x-10 gap-y-6 mt-6">

<div v-click>

### <span class="i-carbon-calculator text-primary mr-1" />Getting a quote
If a quote fails or is slow, on our site or on a comparison site, the customer doesn't wait. **They pick another insurer.**

</div>

<div v-click>

### <span class="i-carbon-warning-alt text-primary mr-1" />Reporting a claim
Customers come to us at a stressful moment, often just after an accident. **Reliability here is trust.**

</div>

<div v-click>

### <span class="i-carbon-purchase text-primary mr-1" />Buying and renewing
This is where revenue happens. Every error becomes a lost sale or **a call to customer care**.

</div>

<div v-click>

### <span class="i-carbon-document text-primary mr-1" />Documents and the app
A customer at the roadside needs their policy documents **now**, not after a retry.

</div>

</div>

<div v-click class="mt-8 text-xl text-center">
Customers judge us on these moments, not on our CPU graphs. <b>That's what SLOs measure</b>, one
service at a time.
</div>

<!--
This is the "why us" slide. Make it concrete with your own team's service and, if you can, a real number from Datadog: quote error rate last month, or an incident customers noticed.

The examples are illustrative: swap in the services your audience owns.

Each of these moments is a critical user journey, and runs through several services. The aim is an SLI for each journey; we start by giving each service on it its own SLO, then build up to the whole journey.
-->

---

# 1. Fewer, better pages

<div class="grid grid-cols-2 gap-10 mt-6">
<div>

### Today
- Alert on CPU, memory, restarts, queue depth…
- Dozens of alerts, most need no action
- The real outage hides in the noise
- On-call learns to ignore pages

</div>
<div v-click>

### With SLOs
- Alert on **how fast we're spending the error budget**
- Fast burn → page now. Slow burn → ticket for the morning
- No burn → **no page**, even if CPU is at 95%
- Every page means users are affected

</div>
</div>

<div v-click class="mt-8 text-lg text-center">
The old cause-based alerts don't disappear: they become <b>dashboards for debugging</b>, not reasons to wake someone up.
</div>

<!--
This is usually the strongest selling point for engineers. Burn-rate alerting is covered properly in Part 3.

Reassure: we're not deleting monitoring. We're changing what's allowed to wake people up.
-->

---

# 2. It ends the "features vs. reliability" argument

<div class="mt-6 text-lg">

The error budget gives both sides the same rule, **agreed in advance**:

</div>

<div class="grid grid-cols-3 gap-5 mt-8">
<Card v-click title="Budget left" icon="i-carbon-rocket" tone="ok">

Ship features. Take risks. Run experiments. **Reliability is good enough: don't gold-plate it.**

</Card>
<Card v-click title="Budget running low" icon="i-carbon-warning" tone="warn">

Slow down risky changes. Prioritise the fixes that would have stopped recent incidents.

</Card>
<Card v-click title="Budget spent" icon="i-carbon-stop-outline" tone="danger">

Reliability work comes first and risky releases wait, **until the budget recovers**. The team decides how.

</Card>
</div>

<div v-click class="mt-8 text-center text-muted">
Notice the green card: SLOs also protect you from <b>over-investing</b> in reliability.
</div>

<!--
This is the slide for engineering managers: it's the agreement you take to your product manager. The error budget isn't an SRE tool for blocking releases. Most of the time it says "go faster".

The decision is made by the policy, not by whoever argues loudest during an incident.
-->

---

# 3. Reliability work gets funded

<div class="grid grid-cols-2 gap-10 mt-10">
<div>

### Without SLOs

<blockquote class="text-xl mt-4 quote-muted">"The database is a bit flaky. We should probably look at it at some point."</blockquote>

<div class="mt-4 text-muted">Loses to every feature, every time.</div>

</div>
<div v-click>

### With SLOs

<blockquote class="text-xl mt-4">"Timeouts from the vehicle-data lookup used <b>60% of quote-api's error budget</b> this quarter. Caching the lookups is two sprints."</blockquote>

<div class="mt-4 text-muted">A specific cost, a specific fix. That's a decision product can make.</div>

</div>
</div>

<!--
This is why engineers should want SLOs, even if they're cynical about process. It's the evidence that gets your tech debt prioritised.
-->

---

# "But…"

<Activity minutes="2" kind="room" title="Before we start">What's your biggest objection? Call it out before the answers appear.</Activity>

<div class="text-sm mt-2">

| You might be thinking | The honest answer |
|---|---|
| <span v-click="1">"This is more work."</span> | <span v-click="1">One SLO per service to start. The Acme AI skill suggests the SLIs, checks Datadog and writes the Pulumi. An afternoon, not a project.</span> |
| <span v-click="2">"We'll be blamed when we miss it."</span> | <span v-click="2">An SLO is not a performance review. Missing it triggers a conversation about priorities, not about people.</span> |
| <span v-click="3">"We already have monitoring."</span> | <span v-click="3">Monitoring says <i>something changed</i>. An SLO says <i>whether it matters to users</i>.</span> |
| <span v-click="4">"My service is internal / a batch job."</span> | <span v-click="4">Internal teams are users too. Batch jobs get freshness and completion SLIs.</span> |
| <span v-click="5">"What if we pick the wrong number?"</span> | <span v-click="5">You will, at first. That's expected: your domain SRE can double-check it, and you review it monthly.</span> |
| <span v-click="6">"Our service doesn't export the metrics we'd need."</span> | <span v-click="6">Common, and fixable: an AI skill can tell you what to change in the service so it emits them.</span> |
| <span v-click="7">"I don't know where to start."</span> | <span v-click="7">Ask the Acme AI skill: it suggests SLIs and targets for your service. Your domain SRE checks the result.</span> |

</div>

<style>
td, th { padding-top: 0.25rem !important; padding-bottom: 0.25rem !important; }
</style>

<!--
Ask the room for other objections before clicking through. Anything not on this list, write down and answer honestly, or follow up afterwards.

The blame one is the most important. Say it explicitly, and make sure leadership in the room backs it: if SLOs become a stick, people will set them too low to be useful.
-->

---
layout: section
part: "Part 3 · How to do it"
---

# Part 3
## How to set one up for your service

<!--
This is where adoption is won or lost. Say up front: you won't do this alone, and you won't write the code by hand.

Spend the time you saved on definitions here.
-->

---

# The whole process on one slide

<div class="grid grid-cols-4 gap-4 mt-6">
<Card eyebrow="Step 1" tone="primary"><b class="text-base">Pick a service and its users</b><div class="text-xs text-muted mt-1">AI skill · domain SRE</div></Card>
<Card eyebrow="Step 2" tone="primary"><b class="text-base">Choose the SLI</b><div class="text-xs text-muted mt-1">AI skill</div></Card>
<Card eyebrow="Step 3" tone="primary"><b class="text-base">Measure today</b><div class="text-xs text-muted mt-1">AI skill, via Datadog MCP</div></Card>
<Card eyebrow="Step 4" tone="primary"><b class="text-base">Set the target</b><div class="text-xs text-muted mt-1">AI skill · domain SRE</div></Card>
<Card eyebrow="Step 5" tone="primary"><b class="text-base">Prototype, then Pulumi</b><div class="text-xs text-muted mt-1">AI skill · Backstage</div></Card>
<Card eyebrow="Step 6" tone="primary"><b class="text-base">Add burn-rate alerts</b><div class="text-xs text-muted mt-1">AI skill · Backstage</div></Card>
<Card eyebrow="Step 7" tone="primary"><b class="text-base">Agree the policy</b><div class="text-xs text-muted mt-1">wiki policy</div></Card>
<Card eyebrow="Step 8" tone="primary"><b class="text-base">Review monthly</b><div class="text-xs text-muted mt-1">domain SRE</div></Card>
</div>

<div class="mt-6 text-center text-lg">
<b>Aim:</b> an SLI for each critical user journey. <b>Start:</b> one microservice, on its own requests.
</div>

<div class="mt-2 text-center text-muted">
Steps 1–4 and a prototype are an afternoon. Step 7 is a conversation with your product manager. Step 8 is 15 minutes a month.
</div>

<!--
Show the whole process first, so the tools on the next slides make sense: each one helps with some of these steps.

Read the line out. The aim is an SLI for each critical user journey: the things users come to do, like getting a quote end to end. Those journeys cross several services and teams, so every team starts with one microservice, and an SLO that covers only that service's own requests: the journey's first step. Journey SLIs come next, built on the services' own SLOs. The critical-user-journey-mapper AI skill can find a product's journeys from its code and behaviour. Then each step gets its own slides. There's a worksheet at the end that walks through all eight.
-->

---

# You won't be doing this alone

<div class="grid grid-cols-3 gap-4 mt-2">

<Card v-click title="Acme AI skill" icon="i-carbon-machine-learning-model" tone="primary">

Your starting point for almost everything: suggests SLIs and targets, checks your real data through the Datadog MCP, and writes the Pulumi in our format.

<div class="eyebrow mt-2">Every step</div>
</Card>

<Card v-click title="Datadog MCP" icon="i-carbon-chart-line" tone="primary">

The AI skill uses it to read your metrics and history. Also for <b>prototyping</b> an SLO before it goes into Pulumi.

<div class="eyebrow mt-2">Steps 2–5</div>
</Card>

<Card v-click title="Backstage SLO generator" icon="i-carbon-template" tone="primary">

Generates the Pulumi boilerplate for your SLO and its alerts, if you prefer a form.

<div class="eyebrow mt-2">Steps 5–6</div>
</Card>

<Card v-click title="SLO policy on the Acme wiki" icon="i-carbon-rule" tone="muted">

Acme's shared guidance on SLOs and error budgets. Your team's own policy builds on it.

<div class="eyebrow mt-2">Step 7</div>
</Card>

<Card v-click title="Your domain SRE" icon="i-carbon-user-favorite" tone="accent">

Advice on formulating your SLIs and SLOs, and a second opinion on the target.

<div class="eyebrow mt-2">Any step</div>
</Card>

</div>

<!--
This is the slide that turns "sounds like a lot of work" into "I can do this". Name each domain's SRE out loud if you can.

Before presenting: add links to the AI skill, the Backstage template and the wiki policy, or put them in the meeting chat.
-->

---

# Let AI do the heavy lifting

<div class="flex flex-col gap-3 mt-2 text-sm">

<div v-click class="self-end max-w-xl px-4 py-2 rounded-xl rounded-br-sm bg-[var(--sre-primary)] text-[var(--sre-on-primary)]">
I own <b>quote-api</b>. Help me choose SLIs and an SLO for it.
</div>

<div v-click class="self-start max-w-2xl px-4 py-2 rounded-xl rounded-bl-sm border border-[var(--sre-line)] bg-surface">
<span class="eyebrow"><span class="i-carbon-machine-learning-model mr-1" />Acme AI skill</span><br> quote-api's main job is <b>returning a price</b>, to our website and to comparison sites. Start with <b>availability</b> (quote responses that aren't errors) and <b>latency</b> (answered within the comparison sites' timeout). Exclude health checks and invalid requests.
</div>

<div v-click class="self-end max-w-xl px-4 py-2 rounded-xl rounded-br-sm bg-[var(--sre-primary)] text-[var(--sre-on-primary)]">
How are we doing on those today?
</div>

<div v-click class="self-start max-w-2xl px-4 py-2 rounded-xl rounded-bl-sm border border-[var(--sre-line)] bg-surface">
<span class="eyebrow"><span class="i-carbon-machine-learning-model mr-1" />Acme AI skill, using the Datadog MCP</span><br> Over the last 90 days, about <b>99.96%</b> of quote requests were non-5xx. The worst days line up with timeouts from the vehicle-data lookup. A <b>99.9%</b> target over 30 days leaves you a 43-minute budget.
</div>

<div v-click class="self-end max-w-xl px-4 py-2 rounded-xl rounded-br-sm bg-[var(--sre-primary)] text-[var(--sre-on-primary)]">
Great. Now generate the code.
</div>

</div>

<div v-click class="mt-4 text-center">
The AI skill writes the Pulumi; <b>your domain SRE</b> can review it with you. <b class="text-accent">AI drafts; you decide.</b>
<div class="text-xs text-subtle mt-1">Illustrative conversation and numbers.</div>
</div>

<!--
This is the most important slide for adoption. The message: you don't need to become an SRE expert to do this. The tools do the legwork; you bring knowledge of your users.

Stress "AI drafts, you decide": the team owns the SLO. Check the numbers the AI gives you in Datadog, and have your domain SRE review the result.

Better still, if you have the 90-minute slot: replace this slide with a live demo on a real service from the audience.
-->

---

# Step 1 · Pick one service, and what it's for

Start with **one microservice** and what its users need from it. Its users may be customers or other services.

<div class="grid grid-cols-2 gap-10 mt-6">
<div>

### Ask your team

<v-clicks>

1. Who calls this service? (Customers? Other services?)
2. What do they need from it?
3. When it breaks, **what do they notice**?
4. Which of its requests would hurt most if they failed?

</v-clicks>

</div>
<div v-click>

### Good first SLOs <span class="text-sm text-subtle">(illustrative)</span>

- The quote service **returns a price**
- The policy service **issues the policy**
- The claims service **accepts a new claim**
- The pricing service **answers the quote service** in time
- The documents service **returns a document**

<div class="mt-4 text-muted text-sm">Start with <b>this service only</b>: the first step towards an SLI for each critical user journey.</div>



</div>
</div>

<AiTip v-click tool="Acme AI skill" prompt="I own quote-api. Who calls it, and which of its requests matter most to them?" />

<!--
Say the scope plainly: one microservice, and an SLO that covers only that service's own requests. Its users are whoever calls it: customers through the website, or other services. If someone asks about end-to-end journeys like getting a quote: they're the aim, an SLI for each critical user journey, and they come next, built on top of each service's own SLO.

The common mistake is starting with "we should have an SLO for every endpoint". Start with the single most important thing the service does for its users.
-->

---

# Step 2 · Choose the SLI

Pick by **what kind of thing your service is**:

<div class="text-sm">

| If your service… | Measure | Example SLI (illustrative) |
|---|---|---|
| Answers requests | **Availability** | % of quote requests without a 5xx |
| Answers requests | **Latency** | % of comparison-site quotes answered within their timeout |
| Moves or processes data | **Freshness** | % of prices calculated with current tariffs |
| Moves or processes data | **Correctness** | % of new policies accepted by the national insurance database |
| Runs scheduled jobs | **Completion** | % of renewal notices sent before their deadline |
| Stores things | **Durability** | % of policy documents readable when requested |

</div>

<div class="mt-4 text-muted">Most request-driven services want <b>availability + latency</b>. One or two SLIs per service is plenty.</div>

<!--
People ask "which one should I pick?" Use this table. If in doubt, availability on its own is a perfectly good first SLO.
-->

---

# Step 2 · Where to measure it

The closer to the user you measure, the more honest the SLI.

| Source in Datadog | Pros | Cons |
|---|---|---|
| **Synthetics** | Sees exactly what users see | Samples, doesn't count real traffic |
| **Load balancer metrics** | Counts every real request | Can't see inside the app |
| **APM traces** (`trace.*.hits` / `.errors`) | Rich, per-endpoint, already there | Misses failures before the app |
| **Logs** | Flexible | Easy to miss events, slower |

<div class="text-sm mt-2">Start with APM if you have it. <b>No suitable metric?</b> An AI skill can tell you what your service needs to emit.</div>
<Callout kind="warn">Synthetic tests can't run from inside our Kubernetes clusters yet. The SREs are working on it.</Callout>

<!--
The closer to the user, the more honest the SLI. If the load balancer returns 503 because every pod crashed, the app's own metrics see nothing at all, and your SLI says 100%.
-->

---

# Step 2 · Define "good" and "valid" precisely

<div class="grid grid-cols-2 gap-8 mt-2 text-base">
<div>

### A service: quote availability and latency

- **Good:** the response isn't an error (2xx or 3xx); for latency, it came back in **under 2 seconds**
- **Valid:** requests to the **quote endpoint**, minus health checks, load tests, and 4xx that are the caller's mistake (400 Bad Request, 404 for a quote that doesn't exist)

</div>
<div v-click>

### A pipeline: nightly renewal pricing <span class="text-sm text-subtle">(illustrative)</span>

- **Good:** a renewal priced **by 06:00**, using **today's** tariffs (freshness)
- **Valid:** every renewal due to be priced that night, minus policies already cancelled

</div>
</div>

<Callout v-click kind="warn" title="Watch out" class="mt-4">429 Too Many Requests means <i>we</i> turned the user away: count it as bad, like timeouts (408, or 499 where the user gave up). A fast error isn't good. Files that never arrive don't reach your logs: measure against what you expected.</Callout>

<AiTip v-click tool="Acme AI skill" prompt="Draft good and valid event definitions for quote-api's availability SLI. Which edge cases should I exclude?" />

<!--
This is where SLIs quietly go wrong. Write the definitions down in plain English first, then translate them into a Datadog query.

The service example: two SLIs, two SLOs. Availability and latency share the same valid events but have different good events. The Pulumi slide shows the availability one.

The pipeline example is for the data engineers in the room, and it's illustrative. The same method works: what does the user of the data need (prices ready by the morning, from current tariffs), and which items should count (renewals due, not cancelled policies)? The valid events are what you expected to process, so missing input shows up as bad, not as nothing.

The warning: 429s, fast errors and missing input are the three most common ways an SLI looks healthier than users feel.

On 4xx: leave out only the ones that mean the caller asked for something wrong, such as 400 Bad Request (a malformed quote request) or 404 for a quote that doesn't exist. Count as bad the ones where we failed the user: 429 Too Many Requests (we turned them away), 408 Request Timeout, and 499 where a proxy records that the user gave up waiting. And watch 401, 403 and 404 for a sudden jump: callers rarely all go wrong at once, so a jump usually means our bug, such as a broken sign-in service or a bad route after a deploy.
-->

---

# Step 3 · Measure today, before you set a target

<div class="grid grid-cols-2 gap-10 mt-4">
<div>

<v-clicks>

- Ask the **Acme AI skill**: it queries Datadog for you through the MCP
- Look at the last **30–90 days**
- Write down what it **actually** was, and when it dipped
- Ask: **did users complain during those dips?**

</v-clicks>

</div>
<div v-click>

### What the answer tells you

- **Dips matched complaints?** Your SLI is good
- **Users complained but the SLI was fine?** It's measuring the wrong thing
- **The SLI dipped but nobody noticed?** The target can be looser than you think

</div>
</div>

<AiTip v-click tool="Acme AI skill" prompt="Using Datadog, what was the 5xx rate for quote-api over the last 90 days, and which days were worst?" />

<!--
Example prompt: "Using Datadog, what was the 5xx rate for quote-api over the last 90 days, and when were the worst days?"

Never set a target without data. Teams that pick a target first almost always pick 99.99% and then spend every month in the red, which teaches everyone to ignore it.
-->

---

# Step 4 · Set the target

<div class="grid grid-cols-2 gap-10 mt-4">
<div>

### Rules of thumb

<v-clicks>

- Start **slightly below** what you achieve today
- Ask **what users would notice**, not what sounds impressive
- Use a **30-day rolling window**: long enough to be stable, short enough to matter
- **Tighten later** if it's too easy. Loosening is harder politically
- Ask your **domain SRE** for a second opinion

</v-clicks>

</div>
<div v-click>

### Your dependencies cap you

If your service calls three others, each at 99.9%:

<div class="text-2xl mt-4 text-center">
99.9% × 99.9% × 99.9% ≈ <b class="text-danger">99.7%</b>
</div>

<div class="mt-4 text-muted text-sm">You can't promise 99.99% on top of them without extra work: retries, caching, fallbacks. And it works both ways: <b>your SLO is what the teams that depend on you can plan around.</b></div>

</div>
</div>

<AiTip v-click tool="Acme AI skill" prompt="Suggest an SLO target for quote-api from its last 90 days, and check it against its dependencies." />

<!--
If today you're at 99.95%, a 99.9% SLO is a great starting point. You'll meet it most months, and when you don't, it'll be because something genuinely went wrong.

Dependencies: ask the teams you depend on for their SLOs, and design for them. For third parties like a vehicle-data provider, you can't set their SLO, but you can measure them as an SLI of your own and design around them with caching and fallbacks.
-->

---

# Step 5 · Prototype, then put it in Pulumi

<div class="grid grid-cols-2 gap-8 mt-2">
<div>

### 1 · Prototype
- Ask the AI skill to create a **prototype SLO** in Datadog through the MCP
- Watch it for a week: does it dip when users felt pain?
- Adjust the SLI or target until the team agrees

</div>
<div v-click>

### 2 · Put it in Pulumi <span class="text-sm text-primary">the default</span>
- **Manage the SLO and its alerts with Pulumi:** reviewed, versioned and easy to recreate
- The AI skill or the Backstage generator writes it for you, in our format
- Review it like any change, merge, then **delete the prototype**

</div>
</div>

<div v-click class="text-sm mt-4">

| SLO type | Use it for | Example |
|---|---|---|
| **Metric-based** | Counting good ÷ total events (most SLIs) | APM hits minus errors ÷ hits |
| **Time slice** | Latency, measured per minute | % of minutes where p95 latency is under 2 s |
| **Monitor-based** | Uptime from an existing monitor | An existing uptime check |

</div>

<!--
Give the reason, not just the default: prototype as much as you like, then move the SLO and its alerts into Pulumi. That gives them code review, history and an easy way to recreate them, and because the AI skill and the generator write Pulumi anyway, it's usually less work than clicking. If a team has a good reason to do something different, hear it out: the platform team would rather improve a default than have teams work around it.

Metric-based covers most cases. Time slice checks a condition every 1 or 5 minutes, and is the easy way to do a latency SLO when you only have a percentile metric rather than a count of fast requests. Use a 30-day window and tag it with service: and team:.
-->

---

# Step 5 · The final version, in Pulumi <span class="text-sm text-subtle">(illustrative)</span>

```python {3-6|8-11|16|17-20|21|22|all}{lines:false}
import pulumi_datadog as datadog

# Requests to quote-api's quote endpoint, counted by HTTP status
m = "sum:trace.http.request.hits.by_http_status"
scope = "service:quote-api,resource_name:post_/quote"
def count(status): return f"{m}{{{scope},{status}}}.as_count()"

good = f"{count('http.status_class:2xx')} + {count('http.status_class:3xx')}"
# Bad: our errors, plus requests we turned away (429) or that timed out or were given up on
bad = " + ".join(count(s) for s in ["http.status_class:5xx", "http.status_code:429",
                                     "http.status_code:408", "http.status_code:499"])

quote_slo = datadog.ServiceLevelObjective(
    "quote-availability",
    name="Quote availability",
    type="metric",
    query=datadog.ServiceLevelObjectiveQueryArgs(
        numerator=good,
        denominator=f"{good} + {bad}",  # valid: other 4xx (400, 404) are the caller's
    ),
    thresholds=[datadog.ServiceLevelObjectiveThresholdArgs(timeframe="30d", target=99.9)],
    tags=["service:quote-api", "team:quotes"],
)
```

<div class="text-sm text-muted"><b>Illustrative: never copy code from a slide.</b> Your code comes from <b>the AI skill</b> or the <b>Backstage SLO generator</b>, in our format. Here, good = 2xx and 3xx; bad = 5xx, 429, 408 and 499; other 4xx are the caller's mistake and don't count.</div>

<!--
Say first: this code is illustrative. Nobody copies code from a slide: the AI skill or the Backstage SLO generator writes it, in Acme's format. The slide just shows what's in it.

Don't read the code out. It starts on what we count: requests to quote-api's quote endpoint, by HTTP status. Measuring one endpoint also keeps health checks out.

[click] Good is 2xx and 3xx. Bad is 5xx, plus 429 (we turned the caller away), 408 (the request timed out) and 499 (where a proxy records that the user gave up waiting). Other 4xx, such as 400 and 404, are usually the caller's mistake, so they're neither. Watch 401, 403 and 404 for a jump, though: that usually means our bug.

[click] The type: metric-based, counting events.

[click] Good over valid, as numerator and denominator. Valid is good plus bad.

[click] The target and the window.

[click] The tags: service and team.

[click] The whole thing. This is the availability SLI; the latency SLI is a second SLO of the same shape.

Put it in the same Pulumi stack as the service's other Datadog resources, so the SLO gets code review and history like everything else.
-->

---

# Step 6 · Alert on burn rate

**Burn rate** = how fast we're spending the budget. At **1×** it runs out exactly at the end of the window.

| Burn rate | Budget gone in | Datadog windows | What to do |
|---|---|---|---|
| **14.4×** | ~2 days | 1 h long, 5 min short | **Page**: users are hurting now |
| **6×** | 5 days | 6 h long, 30 min short | **Page**: a serious ongoing problem |
| Budget **75% used** | | 30-day window | **Ticket**: look at it this week |

<v-click>

The query of a Datadog monitor of type `slo alert` <span class="text-sm text-subtle">(illustrative)</span>:

```text
burn_rate("<slo_id>").over("30d").long_window("1h").short_window("5m") > 14.4
```

</v-click>

<div v-click class="text-sm text-muted mt-2">
Both windows must be burning fast: the long one proves it's real, the short one lets the alert clear soon after it's fixed.
</div>

<!--
This is the payoff for on-call: two pages and a ticket per SLO, replacing a pile of cause-based alerts.

Datadog burn-rate long windows max out at 48 hours, which is why slow burns use the error budget alert instead.
-->

---

# Step 6 · All three alerts in Pulumi <span class="text-sm text-subtle">(illustrative)</span>

```python {5-9|11-18|16|3,17|all}{lines:false}
import pulumi

page, ticket = "@oncall-quotes", "@quotes-tickets"

alerts = [  # name, query, condition, who hears about it
    ("fast-burn", "burn_rate", '.long_window("1h").short_window("5m") > 14.4', page),
    ("slow-burn", "burn_rate", '.long_window("6h").short_window("30m") > 6', page),
    ("budget-75", "error_budget", " > 75", ticket),
]

for name, fn, condition, notify in alerts:
    datadog.Monitor(
        f"quote-{name}",
        name=f"Quote SLO: {name}",
        type="slo alert",
        query=pulumi.Output.concat(fn, '("', quote_slo.id, '").over("30d")', condition),
        message=f"Quote SLO alert: {name}. {notify}",
    )
```

<div class="text-sm text-muted">
<b>Illustrative: never copy code from a slide.</b> The AI skill or the Backstage SLO generator writes your alerts, in Pulumi like the SLO. In code, one loop gives every SLO the same three alerts, and the SLO's ID is wired in for you.
</div>

<!--
Illustrative again: the AI skill or the Backstage SLO generator writes the real thing. The handles @oncall-quotes and @quotes-tickets are placeholders.

It starts on the alerts, written as data: the two burn-rate pages and the 75% budget ticket from the last slide.

[click] One loop creates a monitor for each.

[click] The query is built from the SLO's ID, so the two can't drift apart.

[click] Who hears about it: the burn-rate alerts page someone, the budget alert opens a ticket.

[click] The whole thing.

Teams with several SLOs can wrap the SLO and its alerts in one function or ComponentResource, so every new SLO comes with alerting by default.
-->

---

# Step 7 · Write the error budget policy

Start from Acme's **SLO policy on the Acme wiki**, then agree your team's version with your product manager **before** you need it. For example:

<div class="grid grid-cols-2 gap-8 mt-4 text-sm">
<div>

| Budget used | We will… |
|---|---|
| **< 50%** | Ship as normal |
| **50–75%** | Review recent incidents at stand-up; extra care with risky changes |
| **75–100%** | Prefer low-risk releases; top reliability fix goes into this sprint |
| **> 100%** | Reliability work first, risky releases wait, until back under budget |

</div>
<div>

### Also agree

- **Who decides** when it's 75%? (A name, not "the team")
- **Exceptions:** security fixes and the fix itself always ship
- **One-off incidents:** a single huge outage can be discussed, not automatically freeze everything
- **Where it lives:** linked from the SLO's description in Datadog

</div>
</div>

<AiTip v-click tool="Acme AI skill" prompt="Help me draft our team's error budget policy, based on the SLO policy on the Acme wiki." />

<!--
Without a policy, an SLO is just a dashboard. The policy is what turns the number into decisions.

The policy is the team's own agreement with its product manager, not something imposed from outside. Nobody else enforces it: it works because the team chose it on a calm day, before it was needed. The table is an example to adapt.

Keep it to one page, and agree it with your product manager, so it holds when there's a deadline.
-->

---

# Step 8 · Review it monthly

Fifteen minutes, every month, with the team and product:

<v-clicks>

- **Did we meet it?** If not, what used the budget?
- **Did users complain while it was green?** The SLI is measuring the wrong thing
- **Were we paged while users were fine?** The alerts need tuning
- **Is it always easily met?** Consider tightening, or relaxing effort elsewhere
- **Is it never met?** Either the target's unrealistic, or reliability needs real investment

</v-clicks>

<AiTip v-click tool="Acme AI skill" prompt="Using Datadog, summarise quote-api's SLO for last month: did we meet it, and what used the error budget?" />

<!--
The review is what keeps the SLO honest. Put it in the calendar on the day you create the SLO, otherwise it won't happen.
-->

---

# Common mistakes

<div class="grid grid-cols-2 gap-x-10 gap-y-4 mt-6">

<Card v-click title="Too many SLOs" icon="i-carbon-close" tone="danger"><span class="text-sm">20 SLOs means none of them matter. Start with one service, and one or two SLIs.</span></Card>
<Card v-click title='Targets of 99.99% "because it sounds good"' icon="i-carbon-close" tone="danger"><span class="text-sm">Always red, so everyone learns to ignore it.</span></Card>
<Card v-click title="Leaving hand-made SLOs in Datadog" icon="i-carbon-close" tone="danger"><span class="text-sm">Prototypes are fine. Without Pulumi, the final SLO has no review or history.</span></Card>
<Card v-click title="No error budget policy" icon="i-carbon-close" tone="danger"><span class="text-sm">A number with no consequence is just another dashboard.</span></Card>
<Card v-click title="Using it to blame people" icon="i-carbon-close" tone="danger"><span class="text-sm">Targets get set too low to be useful, and trust goes.</span></Card>
<Card v-click title="Set and forget" icon="i-carbon-close" tone="danger"><span class="text-sm">Services change. Review monthly.</span></Card>

</div>

<!--
Go through these quickly: each one has already come up in the steps. Ask the room which one they think their team is most at risk of.

The Pulumi one is Acme's rule: prototypes are fine, hand-made SLOs and alerts left behind in Datadog are not.
-->

---

# Prompts to get you started

<div class="text-sm">

| Step | Ask the Acme AI skill… |
|---|---|
| 1 · Scope | "Who calls my service, and which of its requests matter most to them?" |
| 2 · SLI | "Suggest SLIs for my service, with good and valid event definitions." |
| 2 · Metrics | "Which metrics does my service send for this? If none, what should we add?" |
| 3–4 · Target | "Using Datadog, how has this SLI done over 90 days, and what target do you suggest?" |
| 5 · Prototype | "Create a prototype of this SLO in Datadog so we can watch it for a week." |
| 5–6 · Pulumi | "Write the Pulumi for this SLO and its burn-rate alerts." |
| 7 · Policy | "Draft our error budget policy from the SLO policy on the Acme wiki." |
| 8 · Review | "Did we meet our SLO last month? What used the budget?" |

</div>

<div class="mt-3 text-center">It uses the Datadog MCP for you. Then take the draft to <b>your domain SRE</b>. <b>AI drafts; you decide.</b></div>

<style>
td, th { padding-top: 0.3rem !important; padding-bottom: 0.3rem !important; }
</style>

<!--
Leave this slide up during Q&A, or share it in the meeting chat. It's also in the worksheet.
-->

---

# Your SLO on one page

<div class="grid grid-cols-2 gap-6 mt-2 text-sm">

<div class="p-4 rounded-lg border border-[var(--sre-line)] bg-surface">

**Service:** ________________ **Team:** ____________

**What its users need:** ________________________

**SLI, good events:** ___________________________

**SLI, valid events:** ___________________________

**Measured from:** APM / LB / Logs

</div>

<div class="p-4 rounded-lg border border-[var(--sre-line)] bg-surface">

**Last 30 days, actual:** ________ %

**Target:** ________ % over **30** days

**Error budget:** ________ min / ________ requests

**Alerts:** 14.4× page · 6× page · 75% ticket

**Policy agreed with:** _______________ **Review:** monthly

</div>

</div>

<div class="mt-6 text-center">
<span class="i-carbon-document-download text-primary mr-1" />Download the full worksheet: <a href="slo-worksheet.md" target="_blank">slo-worksheet.md</a>
</div>

<!--
Hand this out, or put the worksheet link in the meeting chat. If there's time, do one live with the room for a real service.
-->

---
layout: center
class: text-center
part: Close
---

# Four things to remember

<div class="text-2xl mt-10 flex flex-col gap-6">
<div v-click><span class="i-carbon-ruler text-primary mr-2" /><b>Measure what users feel</b>, as a ratio of good to valid events</div>
<div v-click><span class="i-carbon-target text-primary mr-2" /><b>100% is the wrong target.</b> Aim for "good enough", and spend the rest</div>
<div v-click><span class="i-carbon-wallet text-primary mr-2" /><b>The error budget decides</b>: ship when there's budget, fix when there isn't</div>
<div v-click><span class="i-carbon-machine-learning-model text-primary mr-2" /><b>You don't start from a blank page</b>: AI drafts; you decide</div>
</div>

<!--
Read the four lines slowly, one click each. Don't add to them.

The fourth is the AI message. The next slide, the ask, names the tools and the people who help.
-->

---

# An invitation to every team

<div class="mt-6 text-xl">

<v-clicks>

1. **Pick one service** and what its users need most from it
2. **Draft one SLO** with the worksheet and the Acme AI skill
3. **Prototype it, then put it in Pulumi** with the AI skill, including its alerts
4. **Agree an error budget policy** with your product manager, based on the one on the Acme wiki
5. **Review it** after the first month, and share what you learned

</v-clicks>

</div>

<div v-click class="mt-8 text-muted">
Start when it suits your team: volunteer teams go first and share what they learn. You're not on your own: the <b>AI skill</b>, the <b>Datadog MCP</b> and the <b>Backstage generator</b> do the legwork, and <b>your domain SRE</b> can help you formulate your SLIs and SLOs.
</div>

<!--
This is an invitation, not a mandate. Teams here decide how they work, and SLOs will spread because they're useful, not because they're required. Be explicit about the support on offer.

Ask for volunteer teams to go first, and offer them their domain SRE's help. If there's a date for the pilots, say it, but don't present it as a deadline for everyone. One success story sells it to the rest far better than this deck can.

This is the last slide before questions: end on the ask.
-->

---
layout: end
---

# Questions?

<!--
If this version of the deck has the prompts slide, go back to it and leave it up while you take questions.

If you don't know an answer, say so and follow up afterwards. Send SLO-design questions to the domain SRE.
-->

---

# Further reading

- **Acme SLO policy** on the Acme wiki: Acme's shared guidance on SLOs and error budgets
- [Google SRE book, ch. 4: Service Level Objectives](https://sre.google/sre-book/service-level-objectives/): the original explanation
- [SRE Workbook: Implementing SLOs](https://sre.google/workbook/implementing-slos/): practical, with worked examples
- [SRE Workbook: Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/): where 14.4× and 6× come from
- [Datadog: Service Level Objectives](https://docs.datadoghq.com/service_management/service_level_objectives/)
- [Datadog: SLO burn rate alerts](https://docs.datadoghq.com/service_management/service_level_objectives/burn_rate/)

<!--
An appendix after the questions: don't present it. Share it in the follow-up email, or show it if someone asks where to read more. Point at the first one: the SLO policy on the Acme wiki is the place to start, and it's the source of truth for Acme's rules.

If someone asks where 14.4× and 6× come from, it's the SRE Workbook chapter on alerting.
-->

---

# Kinds of SLI

<div class="grid grid-cols-4 gap-3 mt-1 text-sm">
<Card v-click="1" eyebrow="Requests" title="Availability" icon="i-carbon-checkmark-outline">Requests that succeed<div class="text-muted">Quotes returned without error</div></Card>
<Card v-click="1" eyebrow="Requests" title="Latency" icon="i-carbon-time">Answered fast enough<div class="text-muted">Quotes priced within 2 s</div></Card>
<Card v-click="1" eyebrow="Requests" title="Quality" icon="i-carbon-star">Served in full, not degraded<div class="text-muted">Every insurer, not a fallback</div></Card>
<Card v-click="2" eyebrow="Data" title="Freshness" icon="i-carbon-renew">Data recent enough<div class="text-muted">Prices use today's tariffs</div></Card>
<Card v-click="2" eyebrow="Data" title="Correctness" icon="i-carbon-task">Output that's right<div class="text-muted">Accepted by the national database</div></Card>
<Card v-click="2" eyebrow="Data" title="Coverage" icon="i-carbon-data-base">Expected input processed<div class="text-muted">Every partner's file, every night</div></Card>
<Card v-click="3" eyebrow="Scheduled jobs" title="Completion" icon="i-carbon-calendar">Runs finished on time<div class="text-muted">Renewal notices sent by the deadline</div></Card>
<Card v-click="3" eyebrow="Storage" title="Durability" icon="i-carbon-data-backup">Data readable when needed<div class="text-muted">Policy documents open on request</div></Card>
</div>

<div v-click="4" class="mt-3 text-center">Each is still <b>good ÷ valid</b>. Pick by <b>the kind of system</b>. <span class="text-subtle text-sm">(Examples illustrative.)</span></div>

<!--
This slide is in session 1, just before the Netflix example. It sorts the kinds of SLI by the kind of system, following the SRE workbook's "Implementing SLOs" chapter: services that answer requests, data pipelines, scheduled jobs and storage.

[click] Requests: availability (did it work?), latency (was it fast enough?) and quality (was it complete, or a degraded fallback?). Most request-driven services want availability and latency.

[click] Data: freshness (is it recent enough?), correctness (is it right?) and coverage (did we process everything we expected?). These are the data engineers' SLIs: a pipeline can succeed and still be stale, wrong or incomplete.

[click] Scheduled jobs: completion on time. Storage: durability, whether data can be read back when needed.

[click] The thread through all of them: each is still good events divided by valid events. The kind of system tells you which to start with. The Netflix example that follows uses these same names, so ask the room to call out the kind for each row.

All the Acme examples are illustrative.
-->
