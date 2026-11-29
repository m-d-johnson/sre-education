---
theme: sre-education
title: "Releasing safely: Canaries and progressive rollouts"
module: "Releasing safely"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Canaries and progressive rollouts

Finding a bad release before every user does, rolling back fast, and launching safely.

<!--
Session goal: by the end, people can explain what a canary release is and why it works, choose what to compare and for how long, roll back quickly and safely, and prepare a launch with a checklist.
-->

---

# What you'll be able to do

<v-clicks>

- Explain what a canary release is, and why it works
- Choose what to compare, and for how long
- Roll back quickly and safely
- Prepare a launch with a checklist

</v-clicks>

<!--
Retrieval warm-up from session 1: "why are small, frequent releases safer?" (Easier to test, understand and roll back.)
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Who finds out first? | 5 |
| Part 1 · Canarying | 10 |
| Part 2 · Rolling back | 10 |
| Part 3 · Launches | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you" briefly, then move on.
-->

---

# Who finds out first?

<Activity minutes="3" kind="predict" title="Predict">A release breaks quotes for one partner. With an all-at-once deploy, who notices first?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="An alert" icon="i-carbon-notification" tone="muted" />
<Card title="The team watching the deploy" icon="i-carbon-view" tone="muted" />
<Card title="The partner's customers" icon="i-carbon-user-multiple" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">Often the customers. <b>A canary lets a few users, or a few machines, find out first.</b></div>

<!--
Take a vote. The scenario is made up. A narrow failure, one partner, may not move the overall error rate enough to alert. With an all-at-once deploy, every user is exposed before anyone notices.

Ask: "how would you know a release was bad before every user did?" That's what a canary is for.
-->

---
layout: section
part: "Part 1 · Canarying"
---

# Part 1

## Canarying

<!--
About 10 minutes: what a canary is, and how to design one.
-->

---

# What a canary is

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click eyebrow="1" title="Send a little traffic" icon="i-carbon-data-share">A small share of requests goes to the new version.</Card>
<Card v-click eyebrow="2" title="Compare" icon="i-carbon-compare">New version against old, at the same time.</Card>
<Card v-click eyebrow="3" title="Decide" icon="i-carbon-decision-tree">Proceed, pause, or roll back.</Card>
</div>

<Callout v-click kind="key">A canary turns "everyone is affected" into "a few were, briefly".</Callout>

<!--
The name comes from canaries in coal mines: an early warning. Workbook chapter 16 covers it in depth.

The comparison is the key: compare the canary with the old version running at the same time, not with yesterday. Traffic changes during the day; a fair comparison removes that.
-->

---

# Designing a canary

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Compare what users feel:** the SLIs, like error rate and latency
- **Long enough** to see problems, **short enough** to keep moving
- **The right baseline:** the old version, at the same time

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="pairs">For your service: which two metrics would you compare in a canary, and for how long?</Activity>

</div>
</div>

<!--
The service's SLIs are the natural metrics: they're what users feel. Add anything specific to the change, like a new endpoint's error rate.

Duration is a trade-off: long enough to cover a few minutes of real traffic and any slow-building problem, like a memory leak; short enough that releases stay fast. Many teams start with 10 to 30 minutes. That range is a suggestion, not a Google figure.
-->

---
layout: section
part: "Part 2 · Rolling back"
---

# Part 2

## Rolling back

<!--
About 10 minutes: rollback as a habit, and feature flags.
-->

---

# Rollback as a habit

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Roll back first,** debug later
- **Make rollback fast** and test it regularly
- **Plan for changes that can't be rolled back,** like data migrations

</v-clicks>

</div>
<div v-click>

<Callout kind="tip" title="Expand, then contract">Add the new column, move to it, then remove the old one later. Each step can be undone.</Callout>

</div>
</div>

<!--
Rolling back should be routine, not an admission of failure. If it's quick and safe, people do it without hesitating.

The callout is the usual answer to migrations that can't be undone: split them into steps that can. Add before you remove; never do both in one release.
-->

---

# Feature flags

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Deploy is not release" icon="i-carbon-deploy">Ship the code turned off. Turn it on when ready.</Card>
<Card v-click title="Off switch" icon="i-carbon-power">Turn a feature off in seconds, without a deploy.</Card>
<Card v-click title="Clean up" icon="i-carbon-trash-can">Old flags are hidden complexity. Remove them.</Card>
</div>

<Activity v-click minutes="2" kind="room">Show of hands: who has a feature flag older than six months?</Activity>

<!--
Flags separate deploying code from releasing a feature. The feature can go to 1% of users, then 10%, then everyone: a canary for features.

The show of hands usually gets a laugh. Old flags are hidden branches nobody tests.
-->

---
layout: section
part: "Part 3 · Launches"
---

# Part 3

## Launches

<!--
About 10 minutes: launching something new, safely.
-->

---

# Reliable launches

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Ready before launch:** capacity, monitoring, a rollback plan
- **Gradual:** a few users, then more
- **A second pair of eyes:** someone who has launched before

</v-clicks>

</div>
<div v-click>

<Callout kind="note">Google has a team of Launch Coordination Engineers who review launches. At Acme, your department's SRE can review one with you, if you ask.</Callout>

<Activity minutes="2" kind="pairs" class="mt-3">Your next launch: which of the three on the left is least ready?</Activity>

</div>
</div>

<!--
Chapter 27 of the SRE book describes Launch Coordination Engineering at Google: experienced engineers who help teams launch, using a checklist.

At Acme the reviewer is optional and offered: the department's SRE can go through a launch with the team, if they ask. Don't promise more capacity than exists.

Activity (2 minutes, pairs): monitoring and the rollback plan are the usual answers.
-->

---

# The launch checklist

<div class="grid grid-cols-3 gap-3 mt-2 text-sm">
<Card v-click title="Architecture" icon="i-carbon-flow">Dependencies, single points of failure.</Card>
<Card v-click title="Capacity" icon="i-carbon-growth">Expected load, and room for a spike.</Card>
<Card v-click title="Monitoring" icon="i-carbon-chart-line">SLIs, alerts, dashboards.</Card>
<Card v-click title="Failure modes" icon="i-carbon-warning-alt">What breaks, and what users see then.</Card>
<Card v-click title="Rollout plan" icon="i-carbon-deploy">Stages, flags, and when to stop.</Card>
<Card v-click title="Rollback" icon="i-carbon-undo">Tested, and fast.</Card>
</div>

<Placeholder v-click label="To add: Acme's launch process">

- TODO (maintainers): Acme's launch process, if there is one

</Placeholder>

<!--
These headings are condensed from appendix E of the SRE book, the Launch Coordination Checklist. It's long; most launches need only a few items from each section.

The Production readiness module goes deeper on the same questions, for services already running.

TODO (maintainers): Acme's launch process, if there is one.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Tell engineering about launches and campaigns early |
| **Engineering managers** | Ask for a rollback plan before every significant release |
| **Software engineers** | Decide which metric would make you roll back, before you release |
| **Data engineers** | Roll out pipeline changes to one dataset first, and compare |
| **SREs and platform engineers** | Make canaries and fast rollback defaults in the shared tools |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">For your next release, write down which metric would tell you to roll back, and how quickly you could.</Callout>

<QrCode deck="release-engineering/session-2" />

<!--
Two lines, before the release. Deciding in advance makes the decision easy under pressure.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What does a canary compare?" icon="i-carbon-help"><div v-click class="text-muted">The new version against the old one, at the same time, on the SLIs users feel.</div></Card>
<Card title="2. How do you make a migration safe to roll back?" icon="i-carbon-help"><div v-click class="text-muted">Expand, then contract: add the new, move to it, remove the old later.</div></Card>
<Card title="3. Why separate deploying from releasing?" icon="i-carbon-help"><div v-click class="text-muted">A feature flag turns a feature off in seconds, without a deploy.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="workbook" ch="16" slug="canarying-releases" title="Canarying Releases" />

<SreRef book="sre-book" ch="27" slug="reliable-product-launches" title="Reliable Product Launches at Scale" />

<SreRef book="sre-book" ch="E" slug="launch-checklist" title="Launch Coordination Checklist" />

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Canaries and progressive rollouts

<!--
Likely questions:

- "Our traffic is too low for a canary." Canary by time instead: deploy to one instance and watch it longer, or use synthetic checks where they can run.
- "Do we need a canary for every change?" For risky ones, yes. Small, well-tested changes can move faster.
- "Who reviews launches?" The team owns it. A department's SRE can review it with you, if you ask.
-->
