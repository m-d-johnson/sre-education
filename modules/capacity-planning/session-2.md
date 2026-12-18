---
theme: sre-education
title: "Capacity planning: Designing for scale"
module: "Capacity planning"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Designing for scale

Designing systems with real numbers: estimates, iterations and comparisons.

<!--
Session goal: by the end, people can explain non-abstract large system design (NALSD), estimate resources with back-of-the-envelope numbers, iterate a design from basic to scalable, and use estimates to compare designs.

This session suits software engineers and SREs who design services.
-->

---

# What you'll be able to do

<v-clicks>

- Explain non-abstract large system design (NALSD)
- Estimate resources with back-of-the-envelope numbers
- Iterate a design from basic to scalable
- Use estimates to compare designs

</v-clicks>

<!--
Retrieval warm-up from session 1: "what does N+2 mean?" (Enough capacity for the peak with two instances down.)
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Napkin maths | 5 |
| Part 1 · The method | 10 |
| Part 2 · A worked example | 10 |
| Part 3 · Your turn | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you" briefly, then move on.
-->

---

# Napkin maths

<Activity minutes="3" kind="predict" title="Guess">How many CPU cores would you need to price a million bookings a day?</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-center">
<Card tone="muted"><div class="text-2xl font-bold">1</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">10</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">100</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">1,000</div></Card>
</div>

<div v-click class="mt-5 text-center text-lg">The guesses spread widely. We'll work it out in Part 2.</div>

<!--
Get three guesses from the room, and write them down. They usually span two orders of magnitude. Point out the spread: without numbers, a design discussion can only compare opinions.

Come back to the guesses at the end of Part 2.
-->

---
layout: section
part: "Part 1 · The method"
---

# Part 1

## The method

<!--
About 10 minutes: non-abstract design, and the numbers it uses.
-->

---

# Non-abstract design

<div class="grid grid-cols-4 gap-3 mt-2 text-sm">
<Card v-click eyebrow="1" title="Is it possible?" icon="i-carbon-idea">A design that works, ignoring cost.</Card>
<Card v-click eyebrow="2" title="Can it be better?" icon="i-carbon-renew">Simpler, faster, cheaper.</Card>
<Card v-click eyebrow="3" title="Is it feasible?" icon="i-carbon-currency">Within budget, with real numbers.</Card>
<Card v-click eyebrow="4" title="Is it resilient?" icon="i-carbon-security">What happens when parts fail?</Card>
</div>

<Callout v-click kind="key">Put a number on every box and arrow: requests, bytes, machines.</Callout>

<Activity v-click minutes="2" kind="pairs" class="mt-3">Think of your team's last design discussion. Which number, if anyone had known it, would have settled it faster?</Activity>

<!--
These questions are from workbook chapter 12, "Introducing Non-Abstract Large System Design". Google uses NALSD to train SREs and in design reviews: every component gets a number, like requests per second, bytes, or machines.

The steps repeat: after each change, ask the questions again.

Activity (2 minutes, pairs): common answers are expected traffic, data size and a dependency's limits. Note them: they're the numbers Part 2 estimates.
-->

---

# Useful numbers

<div class="text-sm">

| Operation | Roughly |
|---|---|
| <span v-click="1">Read from memory</span> | <span v-click="1">100 nanoseconds</span> |
| <span v-click="2">Read from SSD</span> | <span v-click="2">0.1 milliseconds</span> |
| <span v-click="3">Round trip in one data centre</span> | <span v-click="3">0.5 milliseconds</span> |
| <span v-click="4">Round trip between Europe and the US</span> | <span v-click="4">100 milliseconds</span> |
| <span v-click="5">Seconds in a day</span> | <span v-click="5">86,400, or about 100,000</span> |

</div>

<Callout v-click="6" kind="tip">Approximate, widely published figures. Write your assumptions down.</Callout>

<!--
These are approximate figures, widely published in engineering articles and talks, and good to within a factor of a few. They aren't from the SRE books, so don't present them as Google's. Draw attention to the ratios: memory is a thousand times faster than SSD, and a cross-ocean round trip costs as much as hundreds of local ones.

"About 100,000 seconds a day" makes daily-to-per-second conversion easy: a million a day is about 10 a second.
-->

---
layout: section
part: "Part 2 · A worked example"
---

# Part 2

## A worked example

<!--
About 10 minutes: the booking pricing example, start simple, then scale.
-->

---

# Start simple

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

### Assumptions <span class="text-sm text-subtle">(illustrative)</span>

<v-clicks>

- **1 million** bookings a day
- Peak is **10×** the average
- Each booking uses **200 ms** of CPU

</v-clicks>

</div>
<div v-click>

### Working

<div class="text-sm">

- Average: 1,000,000 ÷ 86,400 ≈ **12 a second**
- Peak: 12 × 10 = **120 a second**
- CPU at peak: 120 × 0.2 s = **24 cores**
- N+2, in 8-core machines: 3 needed, run **5**

</div>
</div>
</div>

<!--
Walk through it line by line. Every number is illustrative, and every one is an assumption to check: the peak factor and the CPU per booking matter most.

Then go back to the room's guesses from the hook. Compare them with 24 cores: three assumptions and some arithmetic settle what the guesses couldn't.

TODO (maintainers): replace with an Ámbar-like example, with real numbers if they can be shared.
-->

---

# Scale it

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Cache" icon="i-carbon-data-base">If half the price lookups repeat, half the CPU. Recalculate.</Card>
<Card v-click title="Shard" icon="i-carbon-data-share">Split by market or partner, when one database can't keep up.</Card>
<Card v-click title="Replicate" icon="i-carbon-copy">Copies in more zones, for resilience. Recalculate.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Which assumption on the last slide would change the answer most? How would you check it?</Activity>

<!--
After each change, recalculate: the method is a loop. Then check against the SLO (will latency still fit?) and against cost.

The activity: the CPU per booking and the peak factor both scale the answer directly. The CPU per booking can be measured from traces; the peak factor from last year's traffic.
-->

---
layout: section
part: "Part 3 · Your turn"
---

# Part 3

## Your turn

<!--
About 10 minutes: a short group exercise, then a debrief.
-->

---

# Design with numbers

<Activity minutes="6" kind="pairs" title="In small groups">

Design storage for booking receipts: **1 million a day**, **50 KB** each, kept for **7 years**.

How much storage? How many reads a second, if each is read 3 times in its first week?

</Activity>

<div v-click class="mt-4 grid grid-cols-2 gap-4 text-sm">
<Card title="Storage" icon="i-carbon-data-base">50 GB a day, about 18 TB a year, about 130 TB over 7 years.</Card>
<Card title="Reads" icon="i-carbon-chart-line">About 3 million a week, or about 5 a second on average.</Card>
</div>

<!--
Groups of three or four. Six minutes. The scenario and numbers are illustrative.

The working: 1,000,000 × 50 KB = 50 GB a day; × 365 ≈ 18 TB a year; × 7 ≈ 128 TB. Reads: 3 million a week ÷ about 600,000 seconds a week ≈ 5 a second on average. Peaks will be higher.

Draw out that storage is the big number here, and reads are modest. That changes the design: cheap, durable storage matters more than a fast database.
-->

---

# Debrief

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Which assumptions mattered?" icon="i-carbon-idea">Document size and retention drive everything.</Card>
<Card v-click title="Where did designs differ?" icon="i-carbon-compare">Compare storage types and peaks.</Card>
<Card v-click title="How would you check?" icon="i-carbon-task">Measure real sizes. Ask about retention rules.</Card>
</div>

<Callout v-click kind="tip">The exercise also shows which numbers you don't know yet.</Callout>

<!--
Ask each group for its storage number. Small differences in assumptions lead to big differences in answers. Discuss which assumptions moved the result most.

The tip is the main lesson: NALSD shows you what to measure before you build.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Designs with numbers are cheaper to fix on paper than in production |
| **Engineering managers** | Ask for the numbers behind a design in design reviews |
| **Software engineers** | Put rough numbers on your next design: traffic, data, limits |
| **Data engineers** | Estimate data size and retention before choosing storage |
| **SREs and platform engineers** | Bring napkin maths to design reviews, and teach it |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Write down the three numbers that limit your service's capacity, and how you know each one.</Callout>

<QrCode deck="capacity-planning/session-2" />

<!--
For example: CPU per request, connections to the database, and the partner's rate limit. Ask people to note how they know each one: measured, documented, or guessed. The guessed ones are worth checking first.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What makes a design &quot;non-abstract&quot;?" icon="i-carbon-help"><div v-click class="text-muted">Every part has real numbers: requests, bytes, machines.</div></Card>
<Card title="2. A million a day is roughly how many a second?" icon="i-carbon-help"><div v-click class="text-muted">About 10 to 12, on average. Peaks are higher.</div></Card>
<Card title="3. What do you do after each change to a design?" icon="i-carbon-help"><div v-click class="text-muted">Recalculate, and check against the SLO and cost.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="workbook" ch="12" slug="non-abstract-design" title="Introducing Non-Abstract Large System Design" />

<!--
An appendix: share it in the follow-up email. The chapter's worked example is long but repays reading.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Designing for scale

<!--
Likely questions:

- "Isn't this overkill for a small service?" The maths takes ten minutes, and catches designs that can't work.
- "Where do we get real numbers?" Traces and metrics in Datadog for your own service, and load tests.
- "What about cloud services that scale automatically?" They still have limits and costs. Put numbers on those too.
-->
