---
theme: sre-education
title: "What SRE is: Embracing risk"
module: "What SRE is"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Embracing risk

How reliable should a service be? Why 100% is the wrong answer, and what to aim for instead.

<!--
Session goal: by the end, people can explain why 100% reliability is the wrong target, measure availability by time and by requests, decide how much risk a service can tolerate, and explain how an error budget aligns developers and SREs.

This follows "SRE in a nutshell". If anyone missed it, the one thing they need is the opening conflict: developers want change, operations want stability. This session shows how SRE settles it with numbers.
-->

---

# What you'll be able to do

<v-clicks>

- Explain why 100% reliability is the wrong target
- Measure availability by time and by requests
- Decide how much risk a service can tolerate
- Explain how an error budget aligns developers and SREs

</v-clicks>

<!--
Read the objectives out. Come back to them in the recap.
-->

---

# The next 45 minutes

<div class="text-sm">

| | Minutes |
|---|---|
| How reliable should a service be? | 5 |
| Part 1 · The cost of reliability | 10 |
| Part 2 · Risk tolerance | 10 |
| Part 3 · Error budgets | 10 |
| Recap, and try it this week | 3 |
| Questions | 7 |

</div>

<OurCommitments compact />

<!--
Don't read the table. Three parts, ten minutes each, then questions.

Then point at "How we'll work with you": we want to keep teams shipping fast and remove friction, every default comes with its reasoning, and if one doesn't work for a team we want to hear it.
-->

---

# How reliable should our quote service be?

<div class="grid grid-cols-4 gap-4 mt-10 text-center">
<Card v-click="1" tone="muted"><div class="text-3xl font-bold">99%</div></Card>
<Card v-click="1" tone="muted"><div class="text-3xl font-bold">99.9%</div></Card>
<Card v-click="1" tone="muted"><div class="text-3xl font-bold">99.99%</div></Card>
<Card v-click="1" tone="accent"><div class="text-3xl font-bold">100%</div></Card>
</div>

<div v-click="2" class="mt-10 text-xl text-center">
Last time: developers want <b>change</b>, operations want <b>stability</b>.<br>
Today: a number that settles the argument.
</div>

<!--
Ask the room to vote with a show of hands, before you explain anything. Most people vote for 99.99% or 100%. Leave the result on the board: you'll come back to it at the end of Part 1.

Then click for the one-line recap of session 1: the conflict between change and stability. This session is about the number that settles it.

The quote service is an example the whole room knows. Its real target isn't the point: the reasoning is.
-->

---
layout: section
part: "Part 1 · The cost of reliability"
---

# Part 1

## The cost of reliability

<!--
About 10 minutes: what each extra nine costs, and how to measure availability in the first place.
-->

---

# Each nine costs more, and buys less

<div class="grid grid-cols-2 gap-8 mt-2">
<div>

<v-clicks>

- **Redundancy costs money:** more machines, more regions, more spare capacity
- **Opportunity cost:** engineers building reliability aren't building features
- **Users stop noticing:** on a phone that works 99% of the time, nobody can tell 99.99% from 99.999%

</v-clicks>

</div>
<div v-click>

<div class="text-sm">

| Target | Downtime allowed per 30 days |
|---|---|
| 99% | 7 h 12 min |
| 99.9% | 43 min |
| 99.99% | 4 min 19 s |
| 99.999% | 26 s |

</div>

</div>
</div>

<!--
Two kinds of cost: the redundant capacity you pay for, and the features you don't build because engineers are working on reliability instead. Both grow steeply with each extra nine.

The third point is the one that changes minds. Users reach our services over their own Wi-Fi and phone networks, which fail far more often than our services do. Past a certain point, extra reliability is invisible to them.

Go back to the vote. 99.99% allows 4 minutes 19 seconds of downtime a month. Could we even notice and fix a problem that fast? And 100% means no deploy may ever fail. So the right target is "as reliable as users need, and no more".
-->

---

# Measuring risk

<div class="grid grid-cols-2 gap-6 mt-4">

<Card v-click title="By time" icon="i-carbon-time" tone="muted">

**uptime ÷ (uptime + downtime)**

At 99.99%, about 53 minutes of downtime a year.

Simple, but what counts as "down" when only some requests fail?

</Card>

<Card v-click title="By requests" icon="i-carbon-data-share">

**successful requests ÷ all requests**

At 99.99%, a service handling 2.5 million requests a day can fail 250 of them.

Works for services spread across many machines.

</Card>

</div>

<Callout v-click kind="tip">Acme's SLOs use the request-based form: good events ÷ valid events. The Service level objectives module shows how.</Callout>

<!--
Time-based availability is the classic way: how long was it up? It works for one machine. For a service spread across many machines and regions, it's almost never fully up or fully down: some requests fail somewhere, all the time.

So Google measures availability by requests instead: what share of requests succeeded? The example is from the SRE book: 2.5 million requests a day at 99.99% means up to 250 failures a day.

This is the same ratio the SLO module calls an SLI: good events divided by valid events.
-->

---
layout: section
part: "Part 2 · Risk tolerance"
---

# Part 2

## Risk tolerance

<!--
About 10 minutes: how to decide how much risk a service can take. Consumer-facing services and internal services answer the question differently.
-->

---

# Services our customers use

<div class="text-sm">

| Ask | For example <span class="text-subtle">(illustrative)</span> |
|---|---|
| <span v-click="1">**What do users need?** Paid or free? Is there a competitor one click away?</span> | <span v-click="1">On a comparison site, a slow quote means we're simply not in the results</span> |
| <span v-click="2">**Which failures matter?** A steady trickle of errors, or a rare full outage?</span> | <span v-click="2">A claims form that fails once in a while is retried; one down for an hour is a story</span> |
| <span v-click="3">**What does a failure cost?** Revenue, trust, calls to customer care</span> | <span v-click="3">A failed purchase is a lost sale and often a call to customer care</span> |
| <span v-click="4">**What else do users feel?** Speed, freshness, correctness</span> | <span v-click="4">A quote that's fast but wrong is worse than a slow one</span> |

</div>

<!--
For services customers use directly, risk tolerance is a business decision as much as a technical one. Click through the four questions; each has an illustrative Acme example.

The point to draw out: different services, and different failures, deserve different targets. A renewal reminder email and a quote on a comparison site shouldn't have the same SLO.

The examples are illustrative. If you have a real one from your own team, use it instead.
-->

---

# Services other teams use

<div class="grid grid-cols-2 gap-6 mt-4">

<Card v-click title="Different callers, different needs" icon="i-carbon-flow" tone="muted">

One internal service, two callers <span class="text-subtle">(illustrative)</span>:

- **Live quotes** need fast answers: **low latency**
- **Nightly renewal batches** need lots of answers: **high throughput**

</Card>

<Card v-click title="One target won't fit both" icon="i-carbon-settings-adjust">

- Tuned for latency: expensive spare capacity sits idle for the batch
- Tuned for throughput: live quotes queue behind the batch
- **Offer separate classes of service,** each with its own SLO

</Card>

</div>

<Placeholder v-click label="To add: a real Acme example">

- TODO (maintainers): an internal service at Acme with callers that need different things

</Placeholder>

<!--
Internal services have users too: other teams. The SRE book's example is a storage system used both by online services, which need low latency, and by batch jobs, which need throughput. Running both on the same setup means either paying for idle capacity or making the online services slow.

The fix is to offer separate classes of service, each with its own target and cost. Our example, a pricing service serving live quotes and nightly renewals, is illustrative: replace it with a real one.

TODO (maintainers): a real Acme internal service with callers that need different things.
-->

---
layout: section
part: "Part 3 · Error budgets"
---

# Part 3

## Error budgets

<!--
About 10 minutes: turning the target into a rule that developers and SREs both accept. This is the answer to the conflict from session 1.
-->

---

# Forming an error budget

<div class="grid grid-cols-4 gap-3 mt-6 text-sm">
<Card v-click title="1 · Agree a target" tone="primary">The team and product agree an SLO: say 99.9% of requests succeed.</Card>
<Card v-click title="2 · Measure it" tone="primary">Monitoring, not opinion, says how the service is doing.</Card>
<Card v-click title="3 · The gap is the budget" tone="accent">0.1%: 1,000 failed requests in every million.</Card>
<Card v-click title="4 · Spend it" tone="primary">While there's budget left, releases go ahead.</Card>
</div>

<div v-click class="mt-8 text-lg text-center">
When the budget is spent, the focus moves to reliability <b>until it recovers</b>.
</div>

<!--
Four steps. The target is agreed in advance, on a calm day. The measurement comes from monitoring, so nobody argues about whether the service was "basically fine". The budget is the difference between the target and 100%.

While there's budget left, ship: new features, experiments, risky migrations. When it's gone, the team slows down and works on reliability until the budget recovers.

The Service level objectives module covers how to choose the target and what the team agrees to do as the budget runs low.
-->

---

# Why it works

<div class="grid grid-cols-3 gap-4 mt-4">

<Card v-click title="One shared rule" icon="i-carbon-partnership">

Developers and SREs stop arguing about risk: the **budget** decides, and both sides agreed it.

</Card>

<Card v-click title="Teams regulate themselves" icon="i-carbon-scales" tone="accent">

Plenty of budget: take risks. Running low: test more, ship smaller. **No gatekeeper needed.**

</Card>

<Card v-click title="Failure is expected" icon="i-carbon-fire">

The goal isn't zero incidents, it's the **agreed rate**. That makes it safe to try things.

</Card>

</div>

<Callout v-click kind="key" title="Back to the vote">The right target is the lowest one users are happy with. The rest is budget to spend.</Callout>

<!--
This is the payoff. The error budget turns the developers-versus-operations argument from session 1 into a shared rule, agreed before anything broke.

It also means no gatekeeper: teams with plenty of budget move fast, teams running low slow themselves down, because both care about the same number.

And it makes failure normal. If the target is 99.9%, some failure is part of the plan.

Close the loop on the opening vote: the right answer was never 100%.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Pick one of your services. Which failure would users notice first: errors, slowness, or stale data? Guess its availability over the last 30 days, then check in Datadog.</Callout>

<div class="mt-6 text-muted">
Next: the <b>Service level objectives</b> module turns your answer into an SLO.
</div>

<!--
The exercise should take under an hour. The guess-then-check part is the useful bit: most people are surprised, in one direction or the other.

If they don't know how to check availability in Datadog, the Acme AI skill can do it through the Datadog MCP. The SLO module shows how.
-->

---

# What to remember

<v-clicks>

- **100% is the wrong target:** each nine costs more, and users stop noticing
- **Measure by requests:** successful requests ÷ all requests
- **Risk tolerance depends on the service** and on who calls it
- **An error budget is a shared rule:** ship while there's budget, fix reliability when there isn't

</v-clicks>

<!--
One line per objective. Read them slowly.

That's the end of the "What SRE is" module. Suggest the Service level objectives module next.
-->

---

# Further reading

<SreRef book="sre-book" ch="3" slug="embracing-risk" title="Embracing Risk" />

<SreRef book="sre-book" ch="A" slug="availability-table" title="Availability Table" />

<div class="mt-6">

- **SLO policy on the Acme wiki:** Acme's rules for SLOs and error budgets
- **Next module:** Service level objectives

</div>

<!--
An appendix: don't present it. Share it in the follow-up email.

Chapter 3 of the SRE book is the source for this whole session, including the storage example and the 2.5-million-request example.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Embracing risk

<!--
Seven minutes of questions. Common ones:

- "Won't a lower target make us lazy?" No: the target is what users need, and the budget is spent deliberately. Teams that blow it slow down.
- "Who decides the target?" The team and product, with advice from the domain SRE, following the SLO policy on the Acme wiki.
- "What about outages that aren't our fault?" They still affect users, so they still spend budget. Design for them: retries, caching, fallbacks.

If you don't know an answer, say so and follow up.
-->
