---
theme: sre-education
title: "Releasing safely: Release engineering"
module: "Releasing safely"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Release engineering

Building, deploying and configuring software so that releases are routine, not risky.

<!--
Session goal: by the end, people can name the principles of release engineering, describe a reliable path from commit to production, treat configuration as carefully as code, and find Acme's release tooling.

This session is for software engineers and anyone who ships changes.
-->

---

# What you'll be able to do

<v-clicks>

- Name the principles of release engineering
- Describe a reliable path from commit to production
- Treat configuration as carefully as code
- Find Acme's release tooling and guides

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Big or small? | 5 |
| Part 1 · Principles | 10 |
| Part 2 · The pipeline | 10 |
| Part 3 · Configuration | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": the aim of this session is faster, safer releases, not more gates.
-->

---

# Big or small?

<Activity minutes="3" kind="predict" title="Vote">Which is less likely to cause an outage: one big release a month, or 20 small releases?</Activity>

<div class="grid grid-cols-2 gap-4 mt-4 text-center">
<Card tone="muted"><div class="text-xl font-bold">One big release</div></Card>
<Card tone="muted"><div class="text-xl font-bold">20 small releases</div></Card>
</div>

<div v-click class="mt-5 text-center text-lg">Small releases. <b>Each one is easier to test, understand and roll back.</b></div>

<!--
Take a vote. Some people pick the big release: fewer changes to production feels safer. Then ask: "who here avoids deploying on a Friday? Why?"

The DORA research programme (Forsgren, Humble and Kim, "Accelerate") found that teams that deploy more often also have lower change failure rates and recover faster. Speed and stability go together. Small changes are easier to review, to test, to find the cause of, and to roll back.

If Friday deploys feel risky, the fix is to make every deploy boring, not to stop deploying on Fridays.
-->

---
layout: section
part: "Part 1 · Principles"
---

# Part 1

## Principles

<!--
About 10 minutes: the principles from Google's release engineering chapter.
-->

---

# Self-service and high velocity

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Self-service" icon="i-carbon-user">Teams release on their own, without waiting for a gatekeeper.</Card>
<Card v-click title="Small and frequent" icon="i-carbon-renew">Small changes are safer than rare, big ones.</Card>
<Card v-click title="Automation checks" icon="i-carbon-bot">Reviews and tests run every time, so people don't have to remember.</Card>
</div>

<Callout v-click kind="key">Good release engineering makes teams <b>faster</b>, not slower.</Callout>

<!--
These come from chapter 8 of the SRE book. Google's teams release on their own, often many times a day, and the automation enforces the checks that matter.

This fits Acme's autonomous teams well: the aim is a paved road that's faster than doing it by hand, not a release manager who approves everything.
-->

---

# Repeatable builds

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Same inputs, same output:** pinned versions, no "works on my machine"
- **Build once, promote the same artefact** through every environment
- **Know what's running:** every deploy traceable to a commit

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="pairs">Could you rebuild last month's release, exactly? How sure are you?</Activity>

</div>
</div>

<!--
Google calls these "hermetic" builds: they don't depend on whatever happens to be installed on the build machine.

"Build once, promote" means the artefact tested in staging is exactly the one that reaches production. Rebuilding for each environment is how untested changes slip in.

In the activity, the honest answer is often "not sure". Lockfiles and pinned base images are the usual fix.
-->

---
layout: section
part: "Part 2 · The pipeline"
---

# Part 2

## The pipeline

<!--
About 10 minutes: from commit to production, and making it boring.
-->

---

# From commit to production

<div class="grid grid-cols-5 gap-2 mt-4 text-sm">
<Card v-click eyebrow="1" title="Build" icon="i-carbon-build-tool">Once, repeatably.</Card>
<Card v-click eyebrow="2" title="Test" icon="i-carbon-task">Automatically, every time.</Card>
<Card v-click eyebrow="3" title="Package" icon="i-carbon-box">One versioned artefact.</Card>
<Card v-click eyebrow="4" title="Deploy" icon="i-carbon-deploy">Gradually, with checks.</Card>
<Card v-click eyebrow="5" title="Watch" icon="i-carbon-view">SLIs, then proceed or roll back.</Card>
</div>

<Placeholder v-click label="To add: Acme's CI/CD">

- TODO (maintainers): Acme's CI/CD and deployment tooling, and guides

</Placeholder>

<!--
Every step automated and visible. The fifth step is the one teams skip: watching the service's SLIs after a deploy, and rolling back if they move. Session 2 is about doing that well.

TODO (maintainers): Acme's CI/CD and deployment tooling.
-->

---

# Making it boring

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Releases nobody notices** are the goal
- **Fast rollback** is a feature: build it, test it
- **Measure it:** how often you deploy, how often a deploy fails, how fast you recover

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="solo">How long does your team's rollback take? Minutes, hours, or "we've never tried"?</Activity>

</div>
</div>

<!--
The three measures are from the DORA research: deployment frequency, change failure rate, and time to restore. They show whether releases are getting safer and faster.

If nobody has tried a rollback recently, it may not work when needed. Try it on a quiet day.
-->

---
layout: section
part: "Part 3 · Configuration"
---

# Part 3

## Configuration

<!--
About 10 minutes: configuration is code, and how to design it well.
-->

---

# Configuration is code

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **A config change can break production** as easily as a code change
- **Review, test and version it,** like code
- **Roll it out gradually,** like code

</v-clicks>

</div>
<div v-click>

<Callout kind="note">At Acme, SLOs and alerts are managed with Pulumi by default: for review, history and easy recreation.</Callout>

<Placeholder label="To add: Pulumi conventions" class="mt-3">

- TODO (maintainers): Acme's Pulumi and configuration conventions

</Placeholder>

</div>
</div>

<!--
Google's postmortem analysis (workbook appendix C) found configuration pushes among the top triggers of outages, alongside binary pushes. Config deserves the same care as code.

Keep the Pulumi claim narrow: it's confirmed for Datadog SLOs and alerts. Don't say all infrastructure is in Pulumi.

TODO (maintainers): Acme's Pulumi and configuration conventions.
-->

---

# Designing configuration

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Fewer knobs" icon="i-carbon-settings-adjust">Good defaults. Every option is something to get wrong.</Card>
<Card v-click title="Validate early" icon="i-carbon-checkmark-outline">Reject bad values before they deploy.</Card>
<Card v-click title="Fail safely" icon="i-carbon-security">Bad config keeps the last good one, not nothing.</Card>
</div>

<Activity v-click minutes="3" kind="pairs">Think of a config change that caused trouble. Which of these three would have caught it?</Activity>

<!--
These come from workbook chapter 14, "Configuration Design and Best Practices". The best configuration asks users for as little as possible, and checks what it's given.

In the activity, "validate early" is the usual answer: a typo or an out-of-range value that a simple check would have caught.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Don't slow releases down to make them safe: make them small instead |
| **Engineering managers** | Track deploy frequency, change failure rate and time to restore |
| **Software engineers** | Ship small changes, built once, with config reviewed like code |
| **Data engineers** | Version and review pipeline and schema changes like any other release |
| **SREs and platform engineers** | Make the safe path the fast path: pipelines that check things automatically |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Time your team's path from merge to production. Which step is slowest, and which is riskiest?</Callout>

<QrCode deck="release-engineering/session-1" />

<!--
One measurement. The slowest and riskiest steps are often the same, and often a manual one.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Why are small, frequent releases safer?" icon="i-carbon-help"><div v-click class="text-muted">Each is easier to test, understand and roll back.</div></Card>
<Card title="2. What does &quot;build once, promote&quot; mean?" icon="i-carbon-help"><div v-click class="text-muted">The artefact tested in staging is exactly the one deployed to production.</div></Card>
<Card title="3. Name two ways to make configuration safer." icon="i-carbon-help"><div v-click class="text-muted">Review and version it, validate early, fail safely, roll it out gradually, fewer knobs.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book" ch="8" slug="release-engineering" title="Release Engineering" />

<SreRef book="workbook" ch="14" slug="configuration-design" title="Configuration Design and Best Practices" />

<!--
An appendix: share it in the follow-up email. "Accelerate" by Forsgren, Humble and Kim is the book behind the DORA measures.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Release engineering

<!--
Likely questions:

- "Should we stop deploying on Fridays?" Make every deploy boring instead. If Friday still feels risky, ask what would make it safe.
- "Who approves releases?" The team, with the checks automation runs. Department SREs can review a risky change if asked.
- "Is everything in Pulumi?" SLOs and alerts are, by default. Ask your department's SRE about other infrastructure.
-->
