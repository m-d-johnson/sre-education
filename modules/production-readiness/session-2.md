---
theme: sre-education
title: "Production readiness: Running a readiness review"
module: "Production readiness"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Running a readiness review

A workshop: prepare, run and follow up a readiness review, on a service from the room.

<!--
Session goal: by the end, people can prepare a service for a readiness review, run the review as a constructive conversation, turn findings into a prioritised plan, and repeat the review as the service changes.

This session is a workshop. Ask people beforehand to bring a service their team owns: its architecture, SLOs and dashboards.
-->

---

# What you'll be able to do

<v-clicks>

- Prepare a service for a readiness review
- Run the review as a constructive conversation
- Turn findings into a prioritised plan
- Repeat the review as the service changes

</v-clicks>

<!--
Retrieval warm-up from session 1: "name four areas a review covers." (Architecture, dependencies, capacity, SLOs and alerts, on-call and playbooks, release and rollback.)
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Your weakest area | 5 |
| Part 1 · Before the review | 8 |
| Part 2 · The review | 14 |
| Part 3 · After the review | 8 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": the review is the team's, and the department's SRE can join if asked. Part 2 is longer than usual: it holds the workshop.
-->

---

# Your weakest area

<Activity minutes="3" kind="predict" title="Predict">For the service you brought: which area will the review find weakest? Write it down now.</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="Architecture, dependencies, capacity" icon="i-carbon-flow" tone="muted" />
<Card title="SLOs, alerts, on-call, playbooks" icon="i-carbon-notification" tone="muted" />
<Card title="Release and rollback" icon="i-carbon-deploy" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">Keep your answer: we'll check it in the workshop.</div>

<!--
Writing the prediction down makes the workshop more interesting: people want to know if they were right. Many are surprised.

If someone didn't bring a service, pair them with someone who did.
-->

---
layout: section
part: "Part 1 · Before the review"
---

# Part 1

## Before the review

<!--
About 8 minutes: preparation and scope.
-->

---

# Preparation

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Gather" icon="i-carbon-folder">Architecture, SLOs, dashboards, playbooks.</Card>
<Card v-click title="Invite" icon="i-carbon-user-multiple">The owners, the department's SRE if wanted, and product.</Card>
<Card v-click title="Share the checklist" icon="i-carbon-document">In advance, so nobody is surprised.</Card>
</div>

<Callout v-click kind="tip">Gathering often finds the first gaps: the dashboard nobody can find, the playbook that doesn't exist.</Callout>

<!--
Preparation does a lot of the work, because gathering the material often finds gaps. Invite product: they can say which risks matter most to users, and agree the time to fix them.
-->

---

# Scope

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **One service, one hour**
- **Focus on what would hurt users most**
- **Agree the outcome:** a short list of improvements, owned and dated

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="solo">For your service, write the one failure that would hurt users most.</Activity>

</div>
</div>

<!--
A review that tries to cover everything rarely goes deep on anything. Start with the failure that would hurt most, and work outwards.

The answer to the activity is the first thing the workshop will look at.
-->

---
layout: section
part: "Part 2 · The review"
---

# Part 2

## The review

<!--
About 14 minutes: how to run it, then the workshop.
-->

---

# Running it

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Walk the areas** one by one
- **Ask "what happens when…?"** rather than "have you got…?"
- **Write findings down,** about the system, never people

</v-clicks>

</div>
<div v-click>

### Questions that work

<blockquote class="text-base">"What happens when the database is slow?"</blockquote>

<blockquote class="text-base mt-3">"How would you know users can't buy?"</blockquote>

</div>
</div>

<!--
"Have you got monitoring?" gets a yes. "How would you know users can't buy?" gets a real answer, and often finds a gap.

Blameless language from the Postmortems module applies here too: findings are about the system.
-->

---

# Workshop

<Activity minutes="10" kind="pairs" title="In threes: review one service">

One person owns the service. The other two ask "what happens when…?" questions, area by area.

Write down the **top three findings**. Was your prediction right?

</Activity>

<div class="eyebrow mt-5 mb-2">The six areas</div>
<div class="grid grid-cols-3 gap-3 text-sm">
<Card title="Architecture" icon="i-carbon-flow" />
<Card title="Dependencies" icon="i-carbon-data-share" />
<Card title="Capacity" icon="i-carbon-growth" />
<Card title="SLOs and alerts" icon="i-carbon-chart-line" />
<Card title="On-call and playbooks" icon="i-carbon-notification" />
<Card title="Release and rollback" icon="i-carbon-deploy" />
</div>

<!--
Groups of three. One person presents their service; the other two review it using the six areas and "what happens when…?" questions. Ten minutes. Call time at 5 minutes to make sure they reach the operations areas.

Walk around and listen. Encourage curious questions, and steer any group that starts to criticise back to the system. If a group stalls, suggest: "what happens when your biggest dependency is down?"

Then ask two or three groups for their top finding, and whether the prediction was right.
-->

---
layout: section
part: "Part 3 · After the review"
---

# Part 3

## After the review

<!--
About 8 minutes: the plan, and keeping it current.
-->

---

# The plan

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Rank by risk to users" icon="i-carbon-flag">Not by ease, or by who's loudest.</Card>
<Card v-click title="Owners and dates" icon="i-carbon-user">Like good postmortem actions.</Card>
<Card v-click title="In the normal backlog" icon="i-carbon-task">So it competes fairly with other work.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Rank your three findings. Which one would you do first?</Activity>

<!--
The same rules as postmortem actions: specific, owned, dated, and in the backlog. The error budget helps decide: if the service is within its SLO, there's time; if not, reliability work comes first, by the team's own agreement.
-->

---

# Keep it current

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Again after big changes" icon="i-carbon-renew">New dependencies, new markets, big traffic changes.</Card>
<Card v-click title="Part of launches" icon="i-carbon-rocket">Use it before every significant launch.</Card>
<Card v-click title="Share what you learn" icon="i-carbon-share">Common findings become paved-road fixes.</Card>
</div>

<!--
A review is a snapshot; services change. Repeat it when the service changes significantly.

The third card is how the platform team helps: if every review finds the same gap, the fix belongs in shared tools, not in every team's backlog. Chapter 32 of the SRE book calls this the move from reviews to frameworks.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Common findings across reviews point to platform work worth funding |
| **Engineering managers** | Put review findings in the backlog, ranked by risk to users |
| **Software engineers** | Prepare a service for review: architecture, SLOs, dashboards, playbooks |
| **Data engineers** | Review your most-used pipeline the same way |
| **SREs and platform engineers** | Turn findings that keep coming up into paved-road fixes |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Share today's top three findings with your team, and put the first one in your backlog. If you'd like, ask your department's SRE to join a full review.</Callout>

<QrCode deck="production-readiness/session-2" />

<!--
The findings are already written, so the task is to put one in the backlog. Asking the department's SRE to join is optional: an offer, not a step.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Why ask &quot;what happens when…?&quot; instead of &quot;have you got…?&quot;" icon="i-carbon-help"><div v-click class="text-muted">It gets real answers about behaviour, and finds gaps a yes would hide.</div></Card>
<Card title="2. How should findings be ranked?" icon="i-carbon-help"><div v-click class="text-muted">By risk to users, with owners and dates, in the normal backlog.</div></Card>
<Card title="3. When should a service be reviewed again?" icon="i-carbon-help"><div v-click class="text-muted">After big changes, and before significant launches.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="sre-book" ch="32" slug="evolving-sre-engagement-model" title="The Evolving SRE Engagement Model" />

<SreRef book="sre-book" ch="27" slug="reliable-product-launches" title="Reliable Product Launches at Scale" />

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Running a readiness review

<!--
Likely questions:

- "We found too much. Where do we start?" With the finding that would hurt users most. The rest can wait.
- "Can the department's SRE run it for us?" They can join and help. The team owns the service and the findings.
- "How long should a review take?" An hour for one service, with preparation done in advance.
-->
