---
theme: sre-education
title: "Dependencies and journey SLOs: Availability across dependencies"
module: "Dependencies and journey SLOs"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Availability across dependencies

Why a service can't be more available than what it depends on, and what to do about it.

<!--
Session goal: by the end, people can work out how critical dependencies limit their service's availability, make more of their dependencies non-critical, measure a third party from their own side, and decide in advance how a dependency's outage counts against their error budget.

Who it's for: software engineers, data engineers and SREs who own services with SLOs, plus engineering managers. It builds on the Service level objectives module: people should know what an SLO and an error budget are. If the room hasn't taken it, spend a minute on slide 4 recapping "the SLO is the target; the error budget is what's left".
-->

---

# What you'll be able to do

<v-clicks>

- Work out how dependencies limit your service's availability
- Make more of your dependencies non-critical
- Measure a third party from your own side
- Decide in advance how a dependency's outage counts against your budget

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Five dependencies | 5 |
| Part 1 · The arithmetic | 10 |
| Part 2 · Making dependencies matter less | 10 |
| Part 3 · Third parties | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Don't read the table. Point at "How we'll work with you": the department's SRE can help a team map its dependencies, if asked.
-->

---

# Five dependencies

<Activity minutes="3" kind="predict" title="Predict">A booking service can't answer without any one of five other services. Each is up 99.9% of the time, and they fail independently. At best, how available is the booking service?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="99.9%" icon="i-carbon-checkmark-outline" tone="muted" />
<Card title="99.5%" icon="i-carbon-chart-line-data" tone="muted" />
<Card title="99%" icon="i-carbon-chart-line-data" tone="muted" />
</div>
<div class="text-xs text-subtle text-right mt-1">Illustrative numbers</div>

<div v-click class="mt-4 text-center text-lg">About <b>99.5%</b>: 0.999 × 0.999 × 0.999 × 0.999 × 0.999. Before its own bugs.</div>

<!--
Take a show of hands for each answer before revealing.

If most pick 99.9%, that's the intuition this session corrects: each dependency's downtime adds to the others'. If most pick 99.5%, ask someone to explain how they got there.

Put it in minutes. Over 30 days, 99.9% allows about 43 minutes of failure. 99.5% allows about 216 minutes, over three and a half hours. So five dependencies that each meet 99.9% could, between them, use five times a 99.9% error budget, before the booking service has a single bug of its own.

The numbers and the services are illustrative. Don't present them as Ámbar's.
-->

---
layout: section
part: "Part 1 · The arithmetic"
---

# Part 1

## The arithmetic

<!--
About 10 minutes: how critical dependencies combine, and how much of your budget to leave them.
-->

---

# Availability multiplies

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- A **critical dependency** is one whose failure means your service fails too
- Your service **can't be more available** than all its critical dependencies together
- Count each dependency **once**, however deep it sits
- Copies help **only if they fail independently**

</v-clicks>

</div>
<div v-click>

<Callout kind="key" title="Rough rule">For critical dependencies called one after another, multiply their availabilities. The answer is your ceiling.</Callout>

</div>
</div>

<!--
The definition of a critical dependency is from the workbook's chapter 2, "Implementing SLOs": "its unavailability means that your service is also unavailable".

"Can't be more available than the intersection of its critical dependencies" is from Treynor and colleagues, "The Calculus of Service Availability" (ACM Queue, 2017), on the further reading slide.

Count each dependency once: if the pricing engine and the booking service both use the same database, it's one dependency, not two.

Copies: three independent copies that are each 99.9% available would in theory almost never all fail together. The paper's warning is that real copies share things (a region, a configuration, a deploy) and fail together far more often than the arithmetic says. Ask: "What do your copies share?"

Multiplying is a simplification: it assumes failures are independent and every request needs every dependency. It's enough to see the shape of the problem.
-->

---

# The extra nine

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- Google's rule of thumb: a critical dependency offers **one more nine** than the service that needs it
- **99.99%** over a year is 53 minutes of budget
- Five dependencies at **99.999%** use about 26 of them
- That leaves **27 minutes** for the service's own outages

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="pairs" title="Work it out">Your service's SLO is 99.9% over 30 days: 43 minutes. Your three critical dependencies offer 99.9% each. How much budget is left for your own outages?</Activity>

<div v-click class="mt-3 text-sm">None. The dependencies could use up to <b>130 minutes</b> on their own.</div>

</div>
</div>

<!--
The worked example is from "The Calculus of Service Availability". Attribute it to Google: "Google's SREs suggest…". It's a rule of thumb for planning, not a standard at Ámbar.

The point to make: the budget is shared. If you don't decide how much of it your dependencies may use, they decide for you.

Run the activity in pairs, 3 minutes. 3 × 43 = 129, about 130 minutes, three times the whole budget. Listen for the two ways out, and write them up if pairs suggest them: ask more of the dependencies (an extra nine), or depend on fewer of them for each request. Part 2 is about the second.

If someone asks "So should our SLO be lower?": maybe. An SLO that your dependencies make impossible pages people for things they can't fix. Setting the target is the SLO module's subject; this is one more input to it.
-->

---
layout: section
part: "Part 2 · Making dependencies matter less"
---

# Part 2

## Making dependencies matter less

<!--
About 10 minutes: turning critical dependencies into non-critical ones, and when not to.
-->

---

# Ways to make a dependency non-critical

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Don't wait for it" icon="i-carbon-flow">Call it asynchronously, or after answering the user. Its latency stops being yours.</Card>
<Card v-click title="Fall back" icon="i-carbon-data-base">Serve a cached or slightly stale answer when it doesn't reply.</Card>
<Card v-click title="Degrade" icon="i-carbon-settings-adjust">Leave out the feature it powers, and say so to the user.</Card>
<Card v-click title="Fail open or closed, on purpose" icon="i-carbon-locked">Decide what happens when a check can't run. Security checks fail closed.</Card>
</div>

<!--
These come from "The Calculus of Service Availability" and from Building Secure and Reliable Systems, chapter 8, "Design for Resilience".

Asynchronous: the paper notes that calling a non-critical dependency asynchronously decouples your latency from its latency.

Fall back: a stale price list for a few minutes may be better than no price. Whether it is, is a product decision: decide it with your product manager.

Degrade: the Handling overload module covers degraded modes in depth. Here the point is that a feature can depend on something without the whole page depending on it.

Fail open or closed: failing open means allowing the action when a check can't run; failing closed means refusing it. BSRS chapter 8 says security-critical operations shouldn't fail open. Payments, authentication and anything with personal data fail closed. A recommendation widget can fail open.

Each of these costs something: code, testing, a worse answer for a while. A fallback nobody has tested may not work when it's needed.
-->

---

# A booking, one dependency at a time

<div class="text-sm">

| Dependency (illustrative) | Critical today? | Could it be less critical? |
|---|---|---|
| Pricing engine | Yes | <span v-click>No: no price, no booking</span> |
| Tour vehicle availability | Yes | <span v-click>Hold the seat, assign a vehicle later</span> |
| Hotel lookup for pick-up (third party) | Yes | <span v-click>Manual entry</span> |
| Marketing preferences | Yes | <span v-click>Save it after the booking is confirmed</span> |
| Payment provider (only at checkout) | No | <span v-click>Not part of choosing a tour: keep it that way</span> |

</div>

<Activity minutes="3" kind="pairs">Before each answer appears: could the booking work without it? How?</Activity>

<!--
The dependencies are illustrative: TODO (maintainers): replace them with a real Ámbar journey's dependencies if one can be shared. Don't present this as Ámbar's architecture.

Run it in pairs for 3 minutes, then reveal one row at a time and take an answer from a pair before each click.

Listen for: "it depends what the product manager accepts". That's right: manual entry is slower for the visitor, and holding a seat before a vehicle is assigned risks overbooking, so it's a product decision, not just an engineering one.

The last row makes a different point: keep non-critical dependencies non-critical. A change that adds a synchronous call to a new service turns it into a critical dependency without anyone deciding to. Code review is the place to catch it.

Data engineers: the same applies to pipelines. A nightly job that can't start until three upstream extracts land has three critical dependencies; one that can run on yesterday's data for one input has two.
-->

---
layout: section
part: "Part 3 · Third parties"
---

# Part 3

## Third parties

<!--
About 10 minutes: dependencies you don't run and can't change, and deciding how their outages count.
-->

---

# What a provider's SLA tells you

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="It's a contract" icon="i-carbon-document">It says what you get back if they miss it. Credits don't give your customer their booking.</Card>
<Card v-click title="It's measured their way" icon="i-carbon-chart-line">Across all their customers and regions. Your part of an outage can disappear in their average.</Card>
<Card v-click title="So measure it yourself" icon="i-carbon-meter">An SLI on your own calls to them: success rate and latency, as your service sees them.</Card>
</div>

<Callout v-click kind="tip">Your own measurements are also your evidence when you talk to the provider.</Callout>

<!--
An SLA (service level agreement) is a promise with consequences, usually money back. It isn't an SLO: it's set by the provider's lawyers and commercial team, measured by the provider.

The workbook's chapter 3 has Evernote's case study. Evernote runs on Google Cloud, and noted that a regional outage can be lost in a provider's global numbers, so a green status page didn't match what its users saw. Evernote measured its own service with probes that ran independently of its cloud provider, and shared its SLO dashboards with Google so both looked at the same numbers.

For Ámbar's services: the outbound calls to a third party are already visible from your side. An SLI on them shows how the provider behaves for you. TODO (maintainers): how Ámbar's teams measure outbound calls to third parties in Datadog, if there's a standard way.

Don't name real providers as unreliable. If the room starts on a particular vendor, bring it back to "what would you measure?".
-->

---

# When a dependency spends your budget

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Users don't see whose fault it was,** so count it in your SLO
- **Decide in advance** what you'll do, in your error budget policy
- **What you do can differ:** a fallback, a cache, a conversation with the provider

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="room" title="Vote">The payment provider was down for 30 minutes. Your 30-day budget is 43. Do you pause feature work?</Activity>

</div>
</div>

<!--
The workbook's chapter 2 describes two views when a dependency causes a missed SLO: don't halt releases, because your code didn't cause it; or freeze changes anyway. It says the second "will make your users happier". Present that as Google's view.

At Ámbar, the error budget policy is each team's own agreement with its product manager. Neither answer is imposed. What helps is deciding before it happens, so nobody argues it during an incident.

Run the vote: hands up for "pause", then for "carry on". Ask one person from each side for their reason. Both can be right. The useful question is: "What work would make the next outage of this provider cost us less?" That work (a retry queue for payments, a clear message to the customer, a second provider) is often the best use of the budget.

The error-budget-policy-drafter AI skill can help a team write this down with its product manager.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | A target is only as good as what it depends on. Ask which dependencies limit it |
| **Engineering managers** | Make time to make a critical dependency non-critical: it's reliability work |
| **Software engineers** | Know your critical dependencies, and give each call a fallback or a reason why not |
| **Data engineers** | List each pipeline's upstream inputs, and which could run on yesterday's data |
| **SREs and platform engineers** | Publish platform services' SLOs, so teams can plan around them |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.

The SRE line links to the workbook's Home Depot case study (chapter 3): every service published SLOs for the APIs others called, so teams could check a dependency's target before setting their own.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">List your service's dependencies. Mark each one critical or not, and check whether you measure each critical one's success rate from your side.</Callout>

<QrCode deck="dependencies-journeys/session-1" />

<!--
One service is enough. The dependency-cascade-mapper AI skill can draft the list from the code and Datadog for the team to check; the team owns the result.

If a critical dependency has no measurement from your side, that's the first SLI to add.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Five critical dependencies at 99.9% each. What's your ceiling?" icon="i-carbon-help"><div v-click class="text-muted">About 99.5%, if they fail independently. Before your own bugs.</div></Card>
<Card title="2. Name two ways to make a dependency non-critical." icon="i-carbon-help"><div v-click class="text-muted">Call it asynchronously, fall back to a cached answer, or degrade the feature it powers.</div></Card>
<Card title="3. Why measure a third party yourself, when it has an SLA?" icon="i-carbon-help"><div v-click class="text-muted">The SLA is measured their way, across all customers. Your SLI shows what your users get.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book" ch="3" slug="embracing-risk" title="Embracing Risk" />

<SreRef book="workbook" ch="2" slug="implementing-slos" title="Implementing SLOs" />

<SreRef book="workbook" ch="3" slug="slo-engineering-case-studies" title="SLO Engineering Case Studies" />

<SreRef book="bsrs" ch="8" title="Design for Resilience" />

<SreRef book="swe-book" ch="21" title="Dependency Management" />

[The Calculus of Service Availability](https://queue.acm.org/detail.cfm?id=3096459): Treynor, Dahlin, Rau and Beyer, ACM Queue, 2017

<!--
An appendix: share it in the follow-up email.

The ACM Queue paper is the source of the arithmetic in part 1. The workbook's chapter 2 has the "Modeling Dependencies" section. Software Engineering at Google, chapter 21, applies the same thinking to code libraries: "adding a dependency isn't free".
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Availability across dependencies

<!--
Likely questions:

- "Our dependency is another Ámbar team's service. Can we ask them for an extra nine?" You can ask, and it's a good conversation to have with their SLO in front of you. An extra nine costs them a lot. Often making the call non-critical is cheaper.
- "Do retries count as making it non-critical?" They help with short failures. They don't help when it's down for minutes, and they add load when it's struggling: see Handling overload.
- "What about Kubernetes, the network, DNS?" They're dependencies too. The platform publishing its own SLOs is how teams can plan around them. TODO (maintainers): which platform services have published SLOs.
-->
