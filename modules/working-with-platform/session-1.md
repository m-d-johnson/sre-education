---
theme: sre-education
title: "Working with the platform: Paved roads"
module: "Working with the platform"
session: "Session 1 of 1"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Paved roads

What the platform and SRE teams offer, why each default exists, and how your feedback shapes it.

<!--
Audience: every role. This is the session where the platform team explains itself: what it offers, why its defaults exist, and how teams can shape it.

Session goal: by the end, people can describe what the platform team offers and how to get help, explain why a platform default exists and what it saves them, leave the paved road knowingly when they need to, and give feedback that changes the platform.

Ideally a member of the platform team presents this, with a product engineer co-presenting the "you said, we did" part.
-->

---

# What you'll be able to do

<v-clicks>

- Describe what the platform team offers, and how to get help
- Explain why a platform default exists, and what it saves you
- Leave the paved road knowingly, when your team needs to
- Give feedback that changes the platform

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| The last time you needed something | 5 |
| Part 1 · What the platform offers | 10 |
| Part 2 · Why the defaults exist | 10 |
| Part 3 · Shaping the platform | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": this whole session is about those four lines. Say you'll come back to them at the end, and that the room should hold the platform team to them.
-->

---

# The last time you needed something

<Activity minutes="3" kind="predict" title="Vote, then guess">The last time your team needed something from the platform, what did you do? Then guess how the room voted.</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-sm">
<Card title="Found it" icon="i-carbon-search" tone="muted">It was documented, and easy.</Card>
<Card title="Asked" icon="i-carbon-chat" tone="muted">In a channel, or a ticket.</Card>
<Card title="Built our own" icon="i-carbon-tool-kit" tone="muted">Quicker than waiting.</Card>
<Card title="Gave up" icon="i-carbon-close" tone="muted">Not worth the effort.</Card>
</div>

<div v-click class="mt-6 text-center text-lg">Every "built our own" and "gave up" is something the platform should make easier.</div>

<!--
Ask for a show of hands on each card. Before revealing the line, ask the room to guess which card got the most hands. Thank people who say "built our own" or "gave up": that's the most useful feedback in the room.

If you're on the platform team, write the answers down. They're your backlog.
-->

---
layout: section
part: "Part 1 · What the platform offers"
---

# Part 1

## What the platform offers

<!--
About 10 minutes: what a paved road is, and what's on offer today.
-->

---

# Paved roads, not rules

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Easier than the alternatives" icon="i-carbon-road">The quickest way to do a common job well.</Card>
<Card v-click title="Maintained for you" icon="i-carbon-tool-kit">Upgrades, security fixes and support come with it.</Card>
<Card v-click title="Optional, with reasons" icon="i-carbon-idea">You can leave it. Each default says why it exists.</Card>
</div>

<div v-click class="mt-6">

### Worked example: an SLO on the paved road

<div class="grid grid-cols-4 gap-2 mt-2 text-sm">
<Card eyebrow="1" title="The AI skill drafts it" />
<Card eyebrow="2" title="The generator writes the Pulumi" />
<Card eyebrow="3" title="You review and merge" />
<Card eyebrow="4" title="Alerts come with it" />
</div>

</div>

<!--
A paved road is the easiest route to somewhere many teams need to go. Nobody has to take it, but it's quicker, someone else maintains it, and it comes with its reasons.

The worked example is the SLO path from the Service level objectives module: the Acme AI skill drafts the SLO, the Backstage SLO generator writes Pulumi, the team reviews and merges, and burn-rate alerts come by default. A team that goes off-road has to build each of those steps itself.
-->

---

# What's on offer today

<div class="grid grid-cols-3 gap-3 mt-2">
<Card title="Acme AI skill" icon="i-carbon-machine-learning-model" />
<Card title="Datadog and the MCP" icon="i-carbon-chart-line" />
<Card title="Backstage SLO generator" icon="i-carbon-template" />
<Card title="Pulumi" icon="i-carbon-code" />
<Card title="Your department's SRE" icon="i-carbon-user-favorite" tone="accent" />
<Card title="The SLO policy" icon="i-carbon-rule" tone="muted" />
</div>

<Placeholder label="To add: the platform's services and how to reach us">

- TODO (maintainers): the platform services teams use (for example CI/CD, clusters, observability), with links; office hours and channels

</Placeholder>

<Activity v-click minutes="2" kind="pairs">Which of these have you used? Which didn't you know existed?</Activity>

<!--
The six cards are the tools and help the curriculum already mentions. Say one line about each: the Acme AI skill drafts SLOs, queries and code (AI drafts; you decide); Datadog is the monitoring, and the Datadog MCP gives the AI skill access to your metrics; the Backstage SLO generator is the paved road for SLOs and alerts; Pulumi keeps infrastructure and monitoring as reviewed code; your department's SRE gives advice and reviews when you ask; the SLO policy on the Acme wiki is the shared guidance. The placeholder is for the full list of platform services and how to reach the team: fill it before presenting.

The activity surfaces what people don't know exists, which is a discovery problem the platform team should hear about.
-->

---
layout: section
part: "Part 2 · Why the defaults exist"
---

# Part 2

## Why the defaults exist

<!--
About 10 minutes: every default should come with its reasons. If it can't, it probably shouldn't exist.
-->

---

# Every default has a reason

<div class="text-sm">

| Default | The problem it solves | What it costs you | If you leave it |
|---|---|---|---|
| <span v-click="1">**SLOs and alerts in Pulumi**</span> | <span v-click="1">Hand-made SLOs drift, can't be reviewed, and vanish</span> | <span v-click="1">Minutes: the generator writes it</span> | <span v-click="1">You own review, history and recreation</span> |
| <span v-click="2">**First SLOs per microservice**</span> | <span v-click="2">Journey SLOs need many teams before anyone starts</span> | <span v-click="2">Journey SLIs come next, built on these</span> | <span v-click="2">You coordinate several teams' data</span> |
| <span v-click="3">**Alert on burn rate, not CPU**</span> | <span v-click="3">Cause-based pages wake people when users are fine</span> | <span v-click="3">Setting up an SLO first</span> | <span v-click="3">You own the noise, and the missed outages</span> |

</div>

<Callout v-click="4" kind="key">If a default can't explain its problem, cost and way out, tell us. It should change.</Callout>

<!--
Every default has three things: the problem it solves, what it costs teams, and what they take on if they leave it. These three examples come from the SLO module.

The callout is the commitment in action: a default without a convincing reason is a default the platform team should change.
-->

---

# Leaving the paved road

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **You can.** Teams here decide how they work
- **You then own** what the road gave you: tooling, upgrades, support
- **Tell us why.** Your reason may improve the road for everyone

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="solo">Think of a default your team works around. What's the reason? Is it worth telling the platform team?</Activity>

</div>
</div>

<!--
Leaving the road is legitimate. The point is to do it knowingly: you pick up the work the road was doing for you.

The third point turns workarounds into improvements. Many platform defaults change because one team explained why it didn't fit.

After the activity, invite one or two volunteers to share. Note them down.
-->

---
layout: section
part: "Part 3 · Shaping the platform"
---

# Part 3

## Shaping the platform

<!--
About 10 minutes: how feedback turns into changes, and the commitments the platform team makes.
-->

---

# Your feedback changes it

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Friction is our backlog" icon="i-carbon-list">What slows you down decides what we build next.</Card>
<Card v-click title="Examples help most" icon="i-carbon-document">"It took two days to get X" beats "X is slow".</Card>
<Card v-click title="We report back" icon="i-carbon-chat">What changed, and why some things didn't.</Card>
</div>

<Placeholder v-click label="To add: you said, we did">

- TODO (maintainers): two or three real examples of feedback that changed the platform
- TODO (maintainers): where and how to send feedback

</Placeholder>

<!--
The strongest version of this slide has real examples: "a team told us X, and we changed Y". Fill the placeholder with them, and ideally ask the team that gave the feedback to tell the story.

TODO (maintainers): the feedback channel and "you said, we did" examples.
-->

---

# Hold us to it

<OurCommitments />

<Activity v-click minutes="2" kind="room">Which commitment matters most to your team? Tell us, and hold us to it.</Activity>

<!--
Every session shows these commitments. Here, ask the room which matters most to them, and write the answers down. It tells the platform team where it's on probation.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Back the paved road by asking teams what slows them down, not by mandating it |
| **Engineering managers** | Raise friction with the platform team: your feedback changes the defaults |
| **Software engineers** | Use the paved road where it fits; if you leave it, know what you take on |
| **Data engineers** | Tell the platform team what data work the paved road doesn't cover yet |
| **SREs and platform engineers** | Every default needs a reason you can explain; every "no" from a team is feedback |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Send the platform team the one thing that slows your team down most, with a concrete example: how long it took, and what you were trying to do.</Callout>

<Placeholder label="To add: where to send it">

- TODO (maintainers): the channel or form for platform feedback

</Placeholder>

<QrCode deck="working-with-platform/session-1" />

<!--
One thing, with an example, this week. The example is what makes it actionable.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What makes a default a paved road, not a rule?" icon="i-carbon-help"><div v-click class="text-muted">It's easier than the alternatives, it's maintained for you, and it's optional, with reasons.</div></Card>
<Card title="2. What do you take on if you leave the paved road?" icon="i-carbon-help"><div v-click class="text-muted">What the road gave you: the tooling, upgrades and support.</div></Card>
<Card title="3. Why does your team's friction matter to the platform team?" icon="i-carbon-help"><div v-click class="text-muted">It's their backlog: it decides what they build next.</div></Card>
</div>

<!--
Ask, wait, reveal. Repeat the questions in the follow-up email a week later.
-->

---

# Further reading

<SreRef book="sre-book" ch="32" slug="evolving-sre-engagement-model" title="The Evolving SRE Engagement Model" />

<SreRef book="workbook" ch="18" slug="engagement-model" title="SRE Engagement Model" />

<Placeholder label="To add: Acme links">

- TODO (maintainers): the platform service catalogue, documentation, and the SLO policy on the Acme wiki

</Placeholder>

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 1 of 1 · Paved roads

<!--
Likely questions:

- "Is the paved road mandatory?" No. It's the easiest route, with reasons. You can leave it, knowing what you then own.
- "What if the platform is the thing slowing us down?" Tell us, with an example. That's exactly what we want to hear.
- "Who decides the defaults?" The platform team, with your feedback, and each default comes with its reasons.
-->
