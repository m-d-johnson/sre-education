---
theme: sre-education
title: "Practising SRE: Facilitating learning"
module: "Practising SRE"
session: "Session 3 of 4"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Facilitating learning

Running blameless postmortems and practice sessions that make teams better at incidents.

<!--
Session goal: by the end, people can facilitate a blameless postmortem, run a wheel of misfortune, coach people into incident roles, and spread what one team learns to others.

Facilitation is a skill this room will use more than almost any other. It's also where the platform team's credibility is made or lost: a postmortem that feels like blame drives problems underground.
-->

---

# What you'll be able to do

<v-clicks>

- Facilitate a blameless postmortem
- Run a wheel of misfortune
- Coach people into incident roles
- Spread what one team learns to others

</v-clicks>

<!--
Retrieval warm-up from session 2: "in an SLO review, what's the first question you'd ask?" Take two answers.
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| The first minute of a postmortem | 5 |
| Part 1 · Facilitating postmortems | 10 |
| Part 2 · Practice sessions | 10 |
| Part 3 · Sharing learning | 10 |
| Try it this week, and check yourself | 3 |
| Questions | 7 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": in postmortems, "you own your service" means the team owns its findings and actions. We facilitate; we don't judge.
-->

---

# The first minute of a postmortem

<Activity minutes="3" kind="predict" title="Vote: which opening gets people talking?">Two facilitators open the same meeting. Which room will tell you what really happened?</Activity>

<div class="grid grid-cols-2 gap-4 mt-4">
<Card title="Opening A" icon="i-carbon-chat" tone="muted">"Let's work out which change caused this and who pushed it."</Card>
<Card title="Opening B" icon="i-carbon-chat" tone="muted">"We're here to understand how the system let this happen. Nobody's in trouble, and the people closest to it know the most."</Card>
</div>

<div v-click class="mt-6 text-center text-lg">People only volunteer mistakes when it feels safe. <b>The first minute sets that.</b></div>

<!--
Take a vote, then reveal. Everyone picks B, which is the point: we all know it, and yet A is what many meetings sound like.

The research behind this is Amy Edmondson's work on psychological safety: teams where it's safe to speak up report more errors, and learn more from them.
-->

---
layout: section
part: "Part 1 · Facilitating postmortems"
---

# Part 1

## Facilitating postmortems

<!--
About 10 minutes: how to run the meeting, and the questions that open people up.
-->

---

# Before and during

<div class="grid grid-cols-2 gap-6 mt-2">
<Card v-click eyebrow="Before" title="Prepare the facts" icon="i-carbon-calendar">

- Build a draft timeline from chat, alerts and deploys
- Invite the people involved, and the owners of what failed
- Share the blameless norm in the invitation

</Card>
<Card v-click eyebrow="During" title="Timeline, then causes" icon="i-carbon-list-checked">

- Walk the timeline first: agree what happened
- Then contributing factors: usually several, rarely one root cause
- Ask what went well, and where we got lucky

</Card>
</div>

<!--
Most of a good postmortem happens before the meeting: a draft timeline means the meeting spends its time on understanding, not reconstructing.

"Where we got lucky" is the question people forget. It finds the near-misses that will bite next time.
-->

---

# Questions that open people up

<div class="text-sm">

| Instead of… | Try… |
|---|---|
| <span v-click="1">"Why did you do that?"</span> | <span v-click="1">"What were you seeing at that point? What made it look right?"</span> |
| <span v-click="2">"Who approved it?"</span> | <span v-click="2">"What in the process let this through?"</span> |
| <span v-click="3">"What was the root cause?"</span> | <span v-click="3">"What contributed? What else?"</span> |
| <span v-click="4">"Why didn't anyone notice?"</span> | <span v-click="4">"What would have told us sooner?"</span> |

</div>

<Activity v-click="5" minutes="2" kind="pairs">Pick a question you've heard in a postmortem that shut people down. Rewrite it.</Activity>

<!--
Each "instead of" asks about a person; each "try" asks about the system and the situation. The answers to the right-hand questions are the ones that lead to useful action items.

Run the activity, then ask two pairs to share. If nobody volunteers, go first with your own example: that models the safety you're asking for.
-->

---
layout: section
part: "Part 2 · Practice sessions"
---

# Part 2

## Practice sessions

<!--
About 10 minutes: practising incidents before they're real.
-->

---

# Wheel of misfortune

<div class="grid grid-cols-4 gap-3 mt-4 text-sm">
<Card v-click eyebrow="1" title="Pick an incident" icon="i-carbon-document">A real one, with a good postmortem.</Card>
<Card v-click eyebrow="2" title="Prepare" icon="i-carbon-data-share">The facilitator gathers the timeline, graphs and logs.</Card>
<Card v-click eyebrow="3" title="Play" icon="i-carbon-game-console">A volunteer responds out loud, asking for data; the facilitator reveals it.</Card>
<Card v-click eyebrow="4" title="Debrief" icon="i-carbon-chat">What went well? What would we change in playbooks and tools?</Card>
</div>

<Callout v-click kind="tip">The volunteer isn't being tested. The playbooks and tools are.</Callout>

<!--
The wheel of misfortune is from chapter 28 of the SRE book. It's a role-play: someone plays on-call, the facilitator plays the system.

Make the callout explicit every time you run one. If it feels like an exam, nobody volunteers twice.
-->

---

# Coaching incident roles

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Shadow:** watch an experienced responder
- **Reverse shadow:** lead, with them watching
- **Lead,** with a named backup
- **Practise command** in drills, not only real incidents

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="room" title="A mini wheel, now">

I'll read you an alert. Ask me for the data you'd want, one question at a time.

</Activity>

</div>
</div>

<!--
The ladder on the left is how people grow into on-call and incident roles without being thrown in.

For the mini wheel: prepare one simple alert in advance, for example "Checkout error rate 8%, started 4 minutes ago". Answer the room's questions with made-up but plausible data. Stop after three minutes and ask: which question got us furthest? Usually "what changed?".
-->

---
layout: section
part: "Part 3 · Sharing learning"
---

# Part 3

## Sharing learning

<!--
About 10 minutes: making one team's lesson everyone's.
-->

---

# Across teams

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Reading clubs" icon="i-carbon-education">One postmortem, 30 minutes, any team welcome.</Card>
<Card v-click title="Trends" icon="i-carbon-chart-line">Tag incidents consistently, and look for repeats across teams.</Card>
<Card v-click title="Easy to find" icon="i-carbon-search">Postmortems where people will actually look.</Card>
</div>

<Placeholder v-click label="To add: Acme's channels">

- TODO (maintainers): where Acme publishes postmortems, and any existing review or reading sessions

</Placeholder>

<!--
A lesson that stays in one team is half-learned. Reading clubs are cheap and popular; trends need consistent tags, which is something the platform team can make easy.

TODO (maintainers): where postmortems live at Acme, and any existing forums.
-->

---

# Is the learning working?

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Repeat incidents" icon="i-carbon-renew">Fewer incidents with causes we've seen before.</Card>
<Card v-click title="Time to mitigate" icon="i-carbon-time">Falling, as playbooks and practice improve.</Card>
<Card v-click title="Actions completed" icon="i-carbon-task">Postmortem actions that actually get done.</Card>
</div>

<Callout v-click kind="warn">Watch these as signals, not targets. Once a number becomes a target, people start managing the number.</Callout>

<Activity v-click minutes="2" kind="solo">Which of these would most convince a sceptical manager? Why?</Activity>

<!--
The warning is Goodhart's law: when a measure becomes a target, it stops being a good measure. If teams are judged on incident counts, they declare fewer incidents.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Pick a recent incident with a postmortem, and book a 30-minute wheel of misfortune with the team that handled it.</Callout>

<QrCode deck="practising-sre/session-3" />

<!--
Booking it is the commitment: a date in the calendar this week. Offer to co-facilitate the first one with anyone who's nervous.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What should the first minute of a postmortem do?" icon="i-carbon-help"><div v-click class="text-muted">Make it safe: say we're here to understand the system, and nobody's in trouble.</div></Card>
<Card title="2. Rewrite: &quot;Why didn't anyone notice?&quot;" icon="i-carbon-help"><div v-click class="text-muted">"What would have told us sooner?"</div></Card>
<Card title="3. In a wheel of misfortune, what's being tested?" icon="i-carbon-help"><div v-click class="text-muted">The playbooks and tools, not the volunteer.</div></Card>
</div>

<!--
Ask, wait, reveal. Repeat in the follow-up email a week later.
-->

---

# Further reading

<SreRef book="sre-book" ch="15" slug="postmortem-culture" title="Postmortem Culture: Learning from Failure" />

<SreRef book="sre-book" ch="28" slug="accelerating-sre-on-call" title="Accelerating SREs to On-Call and Beyond" />

<SreRef book="workbook" ch="9" slug="incident-response" title="Incident Response" />

<SreRef book="workbook" ch="10" slug="postmortem-culture" title="Postmortem Culture: Learning from Failure" />

<!--
An appendix: share it in the follow-up email. Chapter 28 has the wheel of misfortune in detail.
-->

---
layout: end
---

# Questions?

Session 3 of 4 · Facilitating learning

<!--
Likely questions:

- "What if someone really did make a careless mistake?" Then ask what made the mistake easy to make, and what would catch it next time. People make mistakes; systems should expect them.
- "Who should facilitate?" Someone who wasn't involved in the incident, ideally.
- "What if a team doesn't want a postmortem?" Offer, don't insist. Share how others have found them useful.
-->
