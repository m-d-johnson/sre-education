---
theme: sre-education
title: "Managing incidents: Troubleshooting under pressure"
module: "Managing incidents"
session: "Session 2 of 3"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Troubleshooting under pressure

A method for finding the cause, why mitigation comes first, and the traps that catch everyone.

<!--
Session goal: by the end, people can use a systematic method to troubleshoot, put mitigation before root cause, avoid the common traps, and use telemetry to test hypotheses quickly.
-->

---

# What you'll be able to do

<v-clicks>

- Use a systematic method to troubleshoot
- Put mitigation before root cause
- Avoid the common traps when debugging
- Use telemetry to test hypotheses quickly

</v-clicks>

<!--
Retrieval warm-up from session 1: "what does the incident commander not do?" (Debug, or change the system.)
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| The deploy that didn't do it | 5 |
| Part 1 · A method | 10 |
| Part 2 · Stop the bleeding first | 10 |
| Part 3 · Traps | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you" briefly, then move on.
-->

---

# The deploy that didn't do it

<Activity minutes="3" kind="predict" title="Predict the cause">Quote latency doubles at 14:03. A deploy went out at 14:00. What's the most likely cause?</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-sm">
<Card title="The deploy" icon="i-carbon-deploy" tone="muted" />
<Card title="The database" icon="i-carbon-data-base" tone="muted" />
<Card title="A dependency" icon="i-carbon-flow" tone="muted" />
<Card title="A traffic spike" icon="i-carbon-growth" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">In this story, a partner's traffic doubled at 14:02. The deploy was a coincidence.</div>

<!--
Take a vote. If most pick the deploy, say that's a good first guess: in real life, recent changes are the usual suspect. The story is made up to show the trap of trusting timing alone.

The right move would still be to check the deploy first. Test the hypothesis before acting on it: that's the method in Part 1.
-->

---
layout: section
part: "Part 1 · A method"
---

# Part 1

## A method

<!--
About 10 minutes: a systematic way to go from "something's wrong" to "here's why".
-->

---

# From report to fix

<div class="grid grid-cols-5 gap-2 mt-4 text-sm">
<Card v-click eyebrow="1" title="Triage" icon="i-carbon-warning-alt">How bad? Stop the bleeding.</Card>
<Card v-click eyebrow="2" title="Examine" icon="i-carbon-view">What do the metrics, logs and traces say?</Card>
<Card v-click eyebrow="3" title="Diagnose" icon="i-carbon-idea">Form a hypothesis.</Card>
<Card v-click eyebrow="4" title="Test" icon="i-carbon-task">Prove or disprove it.</Card>
<Card v-click eyebrow="5" title="Fix" icon="i-carbon-tool-kit">Then prevent a repeat.</Card>
</div>

<Callout v-click kind="tip">Write down every hypothesis and what you tried. It stops loops, and becomes the postmortem timeline.</Callout>

<!--
This is the method from chapter 12 of the SRE book. Its core is the scientific loop: form a hypothesis, test it, repeat. Under pressure, people skip straight from "examine" to "fix", which is how the deploy gets rolled back for no reason.

The written log matters more than it looks: tired people re-test the same idea twice.
-->

---

# Questions that narrow it down

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="What changed?" icon="i-carbon-renew">Deploys, config, traffic, dependencies. Most incidents start with a change.</Card>
<Card v-click title="Where does it break?" icon="i-carbon-flow">Which component, which dependency? Bisect the path.</Card>
<Card v-click title="What does working look like?" icon="i-carbon-compare">Compare with a healthy instance, or with yesterday.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">For your service: where would you look first to answer "what changed?"</Activity>

<!--
Three questions that narrow most problems quickly. "What changed?" is first because changes cause most outages (Google's experience puts it at roughly 70%; see the What SRE is module).

The activity often reveals that the answer is scattered: deploys in one place, config in another, feature flags in a third. That's a finding worth taking back to the team.
-->

---
layout: section
part: "Part 2 · Stop the bleeding first"
---

# Part 2

## Stop the bleeding first

<!--
About 10 minutes: mitigation before root cause.
-->

---

# Mitigate, then fix

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

### Ways to stop the bleeding

<v-clicks>

- **Roll back** the last change
- **Turn off** the feature flag
- **Fail over,** or route around the problem
- **Shed load,** or add capacity

</v-clicks>

</div>
<div v-click>

<Callout kind="key" title="Restore service first">Users don't care why it's broken. Get them working, then find the cause.</Callout>

<Callout kind="tip" title="Keep the evidence">Snapshot logs and metrics before you change things.</Callout>

</div>
</div>

<!--
Mitigation first is the biggest shift for engineers who love finding root causes. The SRE book's troubleshooting chapter says it directly: make the system work as well as it can under the circumstances, before investigating why.

Keeping evidence matters, because rolling back can erase the clues. A quick snapshot first costs seconds.
-->

---

# When it's urgent

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Don't panic:** everyone in the room is better than they feel right now
- **Ask for help early,** and declare an incident
- **Follow the playbook,** if there is one
- **Keep a log** of what you do and when

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="predict">A deploy goes out at 14:00. Errors start at 14:03. Roll back first, or debug first?</Activity>

<div v-click class="mt-3 text-sm"><b>Roll back first,</b> if it's safe and quick. Debug afterwards, with the evidence you kept.</div>

</div>
</div>

<!--
These lessons are from chapter 13 of the SRE book, which tells stories of real emergencies: some caused by tests, some by changes, some by process.

The prediction reinforces the last slide: rolling back is cheap and usually safe, while debugging first leaves users waiting. The exception is changes that can't be rolled back, like some data migrations.
-->

---
layout: section
part: "Part 3 · Traps"
---

# Part 3

## Traps

<!--
About 10 minutes: the mistakes everyone makes, and how telemetry helps avoid them.
-->

---

# Common traps

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Chasing irrelevant symptoms" icon="i-carbon-search" tone="muted">That error has been in the logs for months.</Card>
<Card v-click title="Correlation as cause" icon="i-carbon-time" tone="muted">It started after the deploy, so it must be the deploy.</Card>
<Card v-click title="Last time's cause" icon="i-carbon-recently-viewed" tone="muted">It was DNS last time, so it's DNS again.</Card>
<Card v-click title="Zebras, not horses" icon="i-carbon-idea" tone="muted">Exotic causes first, before the common ones.</Card>
</div>

<Activity v-click minutes="2" kind="solo">Which of these four have you fallen into? (Everyone has.)</Activity>

<!--
These traps are pitfalls named in chapter 12 of the SRE book. The first is looking at symptoms that aren't relevant. The second is the chapter's spurious correlations: correlation is not causation. The third is latching on to the causes of past problems: assuming that because it happened once, it's happening again. The fourth is coming up with wildly improbable theories; the chapter quotes the medical saying: when you hear hoofbeats, think of horses, not zebras.

Go first in the activity with your own example. It makes it easier for others to admit theirs.
-->

---

# Using telemetry

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Traces" icon="i-carbon-flow">Where in the request path it's slow or failing.</Card>
<Card v-click title="Metrics" icon="i-carbon-chart-line">How much, how often, and since when.</Card>
<Card v-click title="Logs" icon="i-carbon-document">What exactly happened, for one request.</Card>
</div>

<Placeholder v-click label="To add: Ámbar's debugging tools">

- TODO (maintainers): Ámbar's debugging tools and guides: Datadog APM, logs, deploy history, and asking the Ámbar AI skill via the Datadog MCP

</Placeholder>

<!--
Use them in that order, roughly: traces to find where, metrics to measure how much, logs to see exactly what. Each tests a hypothesis quickly.

The Ámbar AI skill can query Datadog through the Datadog MCP, which helps under pressure: you can ask it in plain words. As always, AI drafts and you decide: check what it tells you.

TODO (maintainers): link Ámbar's debugging tools and guides.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Mitigation first means customers recover sooner: back teams that roll back |
| **Engineering managers** | Make rolling back the normal move, not an admission of failure |
| **Software engineers** | Stop the bleeding, then debug: write down every hypothesis |
| **Data engineers** | Quarantine bad data first; find the cause afterwards |
| **SREs and platform engineers** | Make deploy history and telemetry easy for every team to find |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Take a past incident. Write down the hypotheses the team tested, in order. Which trap, if any, slowed you down? What would you try first next time?</Callout>

<QrCode deck="incident-response/session-2" />

<!--
A short retrospective on one incident. It's also good practice for the postmortem's timeline.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What comes before finding the root cause?" icon="i-carbon-help"><div v-click class="text-muted">Mitigation: restore service, and keep the evidence.</div></Card>
<Card title="2. Errors started three minutes after a deploy. Is the deploy the cause?" icon="i-carbon-help"><div v-click class="text-muted">Maybe. It's a good first hypothesis, but timing isn't proof. Test it.</div></Card>
<Card title="3. Why write down every hypothesis you try?" icon="i-carbon-help"><div v-click class="text-muted">It stops you going in circles, and becomes the postmortem's timeline.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="sre-book" ch="12" slug="effective-troubleshooting" title="Effective Troubleshooting" />

<SreRef book="sre-book" ch="13" slug="emergency-response" title="Emergency Response" />

<!--
An appendix: share it in the follow-up email. Chapter 13 has real emergency stories that make good discussion material.
-->

---
layout: end
---

# Questions?

Session 2 of 3 · Troubleshooting under pressure

<!--
Likely questions:

- "What if rolling back is risky?" Then choose another mitigation: a feature flag, failing over, or shedding load. Some changes, like data migrations, can't be rolled back: plan for that before deploying.
- "How long before we escalate?" If you're not making progress in 15–30 minutes, ask for help. Declaring early is cheap.
- "Can the AI skill debug for us?" It can help query and summarise data. People still form and test the hypotheses.
-->
