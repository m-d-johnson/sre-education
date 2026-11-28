---
theme: sre-education
title: "Practising SRE: Reviewing SLOs and readiness"
module: "Practising SRE"
session: "Session 2 of 4"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Reviewing SLOs and readiness

How to review a team's SLO or service so the team leaves faster and safer, not slowed down.

<!--
Session goal: by the end, people can review a team's SLO constructively, run a production readiness review as a conversation, give advice that protects a team's velocity, and know when "good enough" is the right answer.

Teams will ask this room for reviews. In a company of autonomous teams, a review that feels like a gate won't be asked for twice.

Ask people to have the platform SLI they drafted after session 1 to hand: it's used in "Try it this week".
-->

---

# What you'll be able to do

<v-clicks>

- Review a team's SLO constructively
- Run a production readiness review as a conversation
- Give advice that protects a team's velocity
- Know when "good enough" is the right answer

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".

Retrieval warm-up from session 1: ask "what's the most credible first step for a platform team?" and wait for an answer: "publish our own SLOs".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Reviewer or gatekeeper? | 5 |
| Part 1 · Reviewing an SLO | 10 |
| Part 2 · Readiness reviews | 10 |
| Part 3 · Your toolkit | 10 |
| Try it this week, and check yourself | 3 |
| Questions | 7 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": a review is where those commitments are tested most directly. A review that slows a team down without good reason breaks the first one.
-->

---

# Reviewer or gatekeeper?

<Activity minutes="3" kind="predict" title="Vote: which comment helps?">Same SLO, two review comments. Which would make the team want another review?</Activity>

<div class="grid grid-cols-2 gap-4 mt-4">
<Card title="Comment A" icon="i-carbon-chat" tone="muted">"This SLI is wrong. Use latency instead."</Card>
<Card title="Comment B" icon="i-carbon-chat" tone="muted">"When this service breaks, what do users notice first? Would latency catch that?"</Card>
</div>

<div v-click class="mt-6 text-center text-lg">B leaves the decision with the team, and teaches the question they'll ask next time.</div>

<!--
Take a show of hands, then reveal. Most rooms pick B, but invite anyone who picked A to say why: A is faster, and sometimes that matters. The point isn't politeness: B gives the team a reusable question, and keeps the decision with the people who own the service.
-->

---
layout: section
part: "Part 1 · Reviewing an SLO"
---

# Part 1

## Reviewing an SLO

<!--
About 10 minutes: what to look for, then practise spotting it.
-->

---

# Spot the problems

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<Card title="A draft SLO" icon="i-carbon-document" tone="muted">

- **SLI:** % of requests returning HTTP 200, health checks included
- **Target:** 99.99%, "because it sounds good"
- **Alerts:** page when CPU is above 90%
- **Policy:** none yet

</Card>

<Activity minutes="3" kind="pairs">Find three problems, and the question you'd ask the team about each.</Activity>

</div>
<div>

### What to look for

<v-clicks>

- **Valid events:** health checks inflate success. Users don't send them
- **The target:** what did it achieve over 90 days? What would users notice?
- **Alerts:** page on burn rate, not CPU
- **A policy** the team agreed with its product manager

</v-clicks>

</div>
</div>

<!--
Give pairs three minutes on the draft before revealing anything. Then click through the right-hand column, asking pairs which they found.

The SLO is a deliberately bad example. Real ones are subtler, but the same four things come up again and again: valid events, a target without data, cause-based alerts, and no policy.
-->

---

# Feedback that helps

<div class="text-sm">

| Instead of… | Try… |
|---|---|
| <span v-click="1">"This target is too high."</span> | <span v-click="1">"What has it achieved over the last 90 days?"</span> |
| <span v-click="2">"You must exclude health checks."</span> | <span v-click="2">"Health checks count as successes here. Do users send them?"</span> |
| <span v-click="3">Twelve comments, all equal</span> | <span v-click="3">The **one to three** that matter most, in order</span> |
| <span v-click="4">"Come back when it's perfect."</span> | <span v-click="4">"This is good enough to start. Revisit it after a month."</span> |

</div>

<Callout v-click="5" kind="key">Say what's good, too. A first SLO that's good enough beats a perfect one next quarter.</Callout>

<!--
Questions instead of verdicts; the most important points first; and permission to ship something good enough. Each row is a real habit to practise.

The last row is the one reviewers find hardest. A team that ships a good-enough SLO now learns more in a month than a team still polishing.
-->

---
layout: section
part: "Part 2 · Readiness reviews"
---

# Part 2

## Readiness reviews

<!--
About 10 minutes: running a production readiness review as an offer of help.
-->

---

# Running one

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click eyebrow="Before" title="The team asks" icon="i-carbon-calendar">

- Agree the scope: one service, one hour
- They share architecture, SLOs, dashboards and playbooks

</Card>
<Card v-click eyebrow="During" title="Walk the areas" icon="i-carbon-list-checked">

- Dependencies and failure modes
- SLOs, alerts and on-call
- Release, rollback and capacity

</Card>
<Card v-click eyebrow="After" title="The team owns the plan" icon="i-carbon-task">

- Findings ranked by risk to users
- Each with its reason
- Follow up to help

</Card>
</div>

<!--
The structure is simple. What makes it work is that the team asked for it, the findings come with reasons, and the plan is theirs.

The areas come from the SRE book's best practices for production services (appendix B), and the Production readiness module covers them in depth.
-->

---

# An offer, not a gate

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Teams ask** for reviews. We don't impose them
- **Findings are advice,** ranked by risk to users
- **Every finding has a reason** the team can weigh
- **We never block** a launch; we say what we'd worry about

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="pairs" title="Turn a verdict into advice">

Rewrite: *"You need a runbook before you launch."*

Give the risk, the reason, and an offer of help.

</Activity>

</div>
</div>

<!--
A readiness review here is advice, not approval. The team decides whether to launch.

For the activity, a good rewrite sounds like: "If this pages at night, whoever's on call has nothing to go on, which makes the outage longer. Shall we draft the first three steps together?" Ask two pairs to read theirs out.
-->

---
layout: section
part: "Part 3 · Your toolkit"
---

# Part 3

## Your toolkit

<!--
About 10 minutes: the tools that make reviews faster, and how we stay consistent across reviewers.
-->

---

# Acme's tools

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Acme AI skill" icon="i-carbon-machine-learning-model">Drafts SLIs, targets and Pulumi. Use it to show a team a starting point.</Card>
<Card v-click title="Datadog MCP" icon="i-carbon-chart-line">Checks a proposed target against real history, in the review.</Card>
<Card v-click title="Backstage SLO generator" icon="i-carbon-template">The paved road for the code, so the review is about the SLO, not syntax.</Card>
<Card v-click title="Pulumi, the default" icon="i-carbon-code">Review the SLO like any other change, with history.</Card>
</div>

<Placeholder v-click label="To add: review checklists">

- TODO (maintainers): Acme's shared checklists for SLO reviews and readiness reviews, and where they live

</Placeholder>

<!--
The tools let the review focus on judgement: is this what users feel, is the target sensible. Checking real history through the Datadog MCP during the review is often the fastest way to settle a target.

TODO (maintainers): link the shared review checklists.
-->

---

# Staying consistent

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Review each other's reviews" icon="i-carbon-user-multiple">Two reviewers shouldn't give a team opposite advice.</Card>
<Card v-click title="Keep a shared list" icon="i-carbon-list">The questions that come up every time, with good answers.</Card>
<Card v-click title="Fix the paved road" icon="i-carbon-road">If every team trips on the same thing, change the default.</Card>
</div>

<Activity v-click minutes="2" kind="solo">Write down the one question you'd ask every team first in an SLO review.</Activity>

<!--
Consistency is a big part of credibility. If teams get different advice from different reviewers, they stop asking.

The third card is the most important: repeated review findings are a product signal for the platform team. If every team gets valid events wrong, the generator's defaults should change.

Collect the room's "first questions" afterwards: they're the start of the shared list.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Review one SLO or SLI this week with a colleague: a team's, or the platform SLI you drafted after session 1. Afterwards, ask the owner what would have made the review easier.</Callout>

<QrCode deck="practising-sre/session-2" />

<!--
The question at the end is the important part: it's how reviewers improve, and how teams learn that we want their feedback.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. An SLI counts health checks as valid events. Why is that a problem?" icon="i-carbon-help"><div v-click class="text-muted">They nearly always succeed, so they inflate the result. Users don't send them.</div></Card>
<Card title="2. A team picked 99.99% because it sounds good. What do you ask?" icon="i-carbon-help"><div v-click class="text-muted">What has it achieved over the last 90 days, and what would users notice?</div></Card>
<Card title="3. What makes a readiness review an offer, not a gate?" icon="i-carbon-help"><div v-click class="text-muted">The team asks for it, findings are ranked advice with reasons, and the team owns the plan.</div></Card>
</div>

<!--
Ask each question, give the room ten seconds, then reveal. Repeat these in the follow-up email a week later.
-->

---

# Further reading

<SreRef book="workbook" ch="2" slug="implementing-slos" title="Implementing SLOs" />

<SreRef book="workbook" ch="A" slug="slo-document" title="Example SLO Document" />

<SreRef book="sre-book" ch="32" slug="evolving-sre-engagement-model" title="The Evolving SRE Engagement Model" />

<SreRef book="sre-book" ch="B" slug="service-best-practices" title="A Collection of Best Practices for Production Services" />

<!--
An appendix: share it in the follow-up email. The workbook's example SLO document is a good model for what a reviewed SLO should end up looking like.
-->

---
layout: end
---

# Questions?

Session 2 of 4 · Reviewing SLOs and readiness

<!--
Likely questions:

- "What if a team ignores our findings?" That's their call. Note the risk, offer help, and follow up later.
- "What if I'm not sure my advice is right?" Say so, and check with another reviewer. Being honest about uncertainty builds trust.
- "How long should a review take?" An hour for a readiness review; 20–30 minutes for an SLO.
-->
