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

Building, configuring and rolling out changes so that releases are routine, not risky.

<!--
PLACEHOLDER: speaker notes to be written.

Session goal: by the end, people can explain what a canary release is and why it works; choose what to compare, and for how long; roll back quickly and safely; prepare a launch with a checklist.
-->

---

# What you'll be able to do

<v-clicks>

- Explain what a canary release is and why it works
- Choose what to compare, and for how long
- Roll back quickly and safely
- Prepare a launch with a checklist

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
| The canary in the coal mine | 5 |
| Part 1 · Canarying | 10 |
| Part 2 · Rolling back | 10 |
| Part 3 · Launches | 10 |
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

# The canary in the coal mine

<Placeholder label="Placeholder: the hook">

- Ask: how would you know a release was bad before every user did?

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Five minutes. Get the room talking before teaching anything.
-->

---
layout: section
part: "Part 1 · Canarying"
---

# Part 1

## Canarying

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# What a canary is

<Placeholder>

- Send a small part of the traffic to the new version
- Compare it with the old version
- Proceed, pause or roll back

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Designing a canary

<Placeholder>

- Pick metrics users feel: the SLIs
- Long enough to see problems, short enough to keep moving
- Avoid comparing against the wrong baseline

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 2 · Rolling back"
---

# Part 2

## Rolling back

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Rollback as a habit

<Placeholder>

- Roll back first, debug later
- Make rollback fast and tested
- Watch for changes that can't be rolled back: data migrations

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# Feature flags

<Placeholder>

- Separate deploying code from releasing features
- Turn a feature off instead of redeploying
- Clean up old flags

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
layout: section
part: "Part 3 · Launches"
---

# Part 3

## Launches

<!--
PLACEHOLDER: speaker notes to be written.

About 10 minutes for this part.
-->

---

# Reliable launches

<Placeholder>

- Launch coordination: a checklist and a reviewer
- Capacity, monitoring and rollback ready before launch
- Gradual and staged rollouts

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---

# The launch checklist

<Placeholder>

- Walk through the SRE book's launch coordination checklist
- TODO (maintainers): Acme's launch process, if there is one
- Link to production readiness reviews

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">For your next release, write down which metric would tell you to roll back, and how quickly you could.</Callout>

<!--
PLACEHOLDER: speaker notes to be written.

Make the exercise small enough to do in under an hour.
-->

---

# What to remember

<Placeholder label="Placeholder: one line per objective">

- Explain what a canary release is and why it works
- Choose what to compare, and for how long
- Roll back quickly and safely
- Prepare a launch with a checklist

</Placeholder>

<!--
PLACEHOLDER: speaker notes to be written.

Three or four lines, one per objective. Read them slowly.
-->

---

# Further reading

<SreRef book="workbook" ch="16" slug="canarying-releases" title="Canarying Releases" />

<SreRef book="sre-book" ch="27" slug="reliable-product-launches" title="Reliable Product Launches at Scale" />

<SreRef book="sre-book" ch="E" slug="launch-checklist" title="Launch Coordination Checklist" />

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

Session 2 of 2 · Canaries and progressive rollouts

<!--
Seven minutes of questions. If you don't know an answer, say so and follow up.
-->
