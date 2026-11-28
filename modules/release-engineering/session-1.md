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

Building, configuring and rolling out changes so that releases are routine, not risky.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can name the principles of release engineering; describe a reliable build and deploy pipeline; treat configuration as carefully as code; know Acme's release tooling.
-->

---

# What you'll be able to do

<v-clicks>

- Name the principles of release engineering
- Describe a reliable build and deploy pipeline
- Treat configuration as carefully as code
- Know Acme's release tooling

</v-clicks>

<!--
PLACEHOLDER: speaker notes to be written.

Read the objectives out. Come back to them in the recap.
-->

---

# The next 45 minutes

<div class="text-sm">

| | Minutes |
|---|---|
| Friday deploys | 5 |
| Part 1 · Principles | 10 |
| Part 2 · The pipeline | 10 |
| Part 3 · Configuration | 10 |
| Recap, and try it this week | 3 |
| Questions | 7 |

</div>

<OurCommitments compact />

<!--
PLACEHOLDER: speaker notes to be written.

The 45-minute session template: a 5-minute hook, three 10-minute parts, a 3-minute recap and 7 minutes of questions.

Then point at "How we'll work with you": we want to keep teams shipping fast and remove friction, every default comes with its reasoning, and if one doesn't work for a team we want to hear it.
-->

---

# Friday deploys

<Placeholder label="Placeholder: the hook">

- Ask: who here avoids deploying on a Friday? Why?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · Principles"
---

# Part 1

## Principles

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Self-service and high velocity

<Placeholder>

- Teams release on their own, without a gatekeeper
- Frequent, small releases are safer than rare, big ones
- Automation enforces the rules

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Hermetic, repeatable builds

<Placeholder>

- The same inputs always produce the same output
- Build once, promote the same artefact
- Enforce policies: reviews, tests, approvals

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · The pipeline"
---

# Part 2

## The pipeline

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# From commit to production

<Placeholder>

- Build, test, package, deploy
- Every step automated and visible
- TODO (maintainers): Acme's CI/CD and deployment tooling

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Making it boring

<Placeholder>

- Releases that nobody notices
- Fast rollback as a feature
- Measure deployment frequency and failure rate

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Configuration"
---

# Part 3

## Configuration

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Configuration is code

<Placeholder>

- A config change can break production as easily as a code change
- Review, test and version it
- Pulumi for infrastructure: TODO (maintainers): Acme conventions

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Designing configuration

<Placeholder>

- Fewer knobs, good defaults
- Validate early, fail safely
- Roll config out progressively too

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Time your team's path from merge to production. Which step is slowest, and which is riskiest?</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Name the principles of release engineering
- Describe a reliable build and deploy pipeline
- Treat configuration as carefully as code
- Know Acme's release tooling

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="sre-book" ch="8" slug="release-engineering" title="Release Engineering" />

<SreRef book="workbook" ch="14" slug="configuration-design" title="Configuration Design and Best Practices" />

<Placeholder label="Placeholder: Acme links">

- TODO (maintainers): Acme's policies, runbooks and tools for this topic

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Release engineering

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
