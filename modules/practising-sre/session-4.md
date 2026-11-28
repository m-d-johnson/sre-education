---
theme: sre-education
title: "Practising SRE: Influence and teaching"
module: "Practising SRE"
session: "Session 4 of 4"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Influence and teaching

Earning influence without authority, explaining standards so teams can judge them, and presenting this course.

<!--
Session goal: by the end, people can influence teams without authority, explain the reasoning behind a standard so teams can judge it, handle pushback and change a standard when it's right to, and present the sessions in this course.

This session prepares the room to deliver the curriculum to everyone else. It's the most practical of the four: two of the three parts are rehearsal.
-->

---

# What you'll be able to do

<v-clicks>

- Influence teams without authority
- Explain the reasoning behind a standard so teams can judge it
- Handle pushback, and change a standard when it's right to
- Present the sessions in this course

</v-clicks>

<!--
Retrieval warm-up from session 3: "what's being tested in a wheel of misfortune?" (The playbooks and tools, not the volunteer.)
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Nobody has to listen to us | 5 |
| Part 1 · Influence without authority | 10 |
| Part 2 · Standards with reasons | 10 |
| Part 3 · Presenting this course | 10 |
| Try it this week, and check yourself | 3 |
| Questions | 7 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you" once more: when this room presents the course, these are the promises it makes in every session. Part 2 is about keeping the second and third.
-->

---

# What changes a team's mind?

<Activity minutes="3" kind="predict" title="Vote: what changes a team's mind?">A team doesn't see the point of SLOs. Which of these is most likely to change their mind?</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-sm">
<Card title="A policy" icon="i-carbon-rule" tone="muted">"It's in the standards."</Card>
<Card title="A mandate" icon="i-carbon-user-admin" tone="muted">"Your VP wants it."</Card>
<Card title="Their own data" icon="i-carbon-chart-line" tone="muted">"You were paged 23 times last month."</Card>
<Card title="A peer's story" icon="i-carbon-user-multiple" tone="muted">"Team X halved their pages."</Card>
</div>

<div v-click class="mt-6 text-center text-lg">Here, the last two. <b>Influence is earned with evidence and examples.</b></div>

<!--
Take the vote, then reveal. In a company of autonomous teams, the first two don't work: there's no enforcement, and a mandate breeds compliance at best. Teams respond to their own data and to peers they respect, and this room has both: the data in the platform, and the respect of the teams it has helped. Influence built that way is the strongest kind.

The numbers on the cards are made up.
-->

---
layout: section
part: "Part 1 · Influence without authority"
---

# Part 1

## Influence without authority

<!--
About 10 minutes: earning influence, then planning a real conversation.
-->

---

# Earning it

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Be useful first" icon="i-carbon-tool-kit">Remove a friction a team cares about before asking for anything.</Card>
<Card v-click title="Show our own SLOs" icon="i-carbon-target">We don't ask teams to do what we don't do.</Card>
<Card v-click title="Keep commitments" icon="i-carbon-partnership">And say plainly when we can't.</Card>
<Card v-click title="Be easy to find" icon="i-carbon-chat">Office hours, a channel, a name. Help that's hard to reach isn't help.</Card>
</div>

<!--
Influence is a balance: every useful interaction adds to it; every unexplained "no" or broken promise takes from it. These four are how the balance grows.
-->

---

# Making the case

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

### Worked example <span class="text-sm text-subtle">(illustrative)</span>

<v-clicks>

- **Their goal:** fewer pages at night
- **Their data:** 23 pages last month, 19 needed no action
- **A small ask:** one SLO, with burn-rate alerts
- **Our offer:** an hour together, and the AI skill does the drafting

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="pairs" title="Plan a real conversation">

Pick a real team you support. Fill in the four lines for them: goal, data, small ask, offer.

</Activity>

</div>
</div>

<!--
The worked example shows the shape: start from their goal, not ours; use their data; make the ask small; make the offer concrete.

Give pairs three minutes, then hear one or two. Push back gently on any "ask" that's too big: "adopt SLOs everywhere" isn't small.
-->

---
layout: section
part: "Part 2 · Standards with reasons"
---

# Part 2

## Standards with reasons

<!--
About 10 minutes: explaining a standard so a team can judge it, and what to do when they push back.
-->

---

# Explaining a standard

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click eyebrow="1" title="The problem it solves" icon="i-carbon-idea">SLOs clicked together in the UI drift, can't be reviewed, and vanish when someone tidies up.</Card>
<Card v-click eyebrow="2" title="What it costs teams" icon="i-carbon-wallet">A few minutes in Pulumi. The generator and the AI skill write it for them.</Card>
<Card v-click eyebrow="3" title="Leaving the road" icon="i-carbon-road">Possible. The team then owns review, history and recreating the SLO themselves.</Card>
</div>

<div v-click class="mt-6 text-center">Worked example: <b>"SLOs and alerts live in Pulumi"</b>. Every default should have all three, written down.</div>

<!--
Three parts, every time: the problem, the cost, and what you take on if you leave the paved road. If we can't write the first one convincingly, the standard probably shouldn't exist.

The worked example is the Pulumi default the SLO module uses.
-->

---

# Handling pushback

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Listen.** They may be right
- **Separate** a real need from a preference
- **Change the standard,** or explain why not
- **Write the decision down** where teams can find it

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="pairs" title="Role-play">

One of you is a team lead: *"We don't want our alerts in Pulumi. The UI is faster."* The other responds. Then swap.

</Activity>

</div>
</div>

<!--
The third point is the one that makes the commitment real: "change a standard that doesn't work for you, or explain why not". Sometimes the honest answer is to change it.

In the role-play, listen for responders who argue before asking. The best responses start with a question: "Faster for what? Prototyping, or the final alert?" Often the team's real need (fast iteration) is already met: prototype in the UI, then Pulumi.
-->

---
layout: section
part: "Part 3 · Presenting this course"
---

# Part 3

## Presenting this course

<!--
About 10 minutes: what this room needs to do to deliver the curriculum well.
-->

---

# Before a session

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Read the presenter guide" icon="i-carbon-document">Every module has one, with timings and notes for each slide.</Card>
<Card v-click title="Dry-run it and time it" icon="i-carbon-timer">45 minutes goes fast. Cut talk, not the activities.</Card>
<Card v-click title="Use their examples" icon="i-carbon-user-multiple">Swap in services from the audience: relevance is what adults learn from.</Card>
<Card v-click title="Check the Acme facts" icon="i-carbon-task">Tools, policies and names change. Make sure the slides are current.</Card>
</div>

<!--
The second card matters: under time pressure, presenters cut the activities and keep talking. Do the opposite. The activities are where the learning happens; the talk is support.
-->

---

# In the room

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Ask before telling:** run every prediction and vote
- **Go first** in activities, with your own example
- **Say the commitments** in your own words
- **Collect friction,** and follow up
- **Repeat "Check yourself"** in the follow-up email, a week later

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="solo">Which session will you present first, and to which team? Write down a date.</Activity>

</div>
</div>

<!--
These five habits come from how the sessions are designed. Predictions and retrieval practice make the material stick; going first makes it safe to join in; repeating the questions a week later spaces the learning, which makes it last.

The activity is an implementation intention: a specific session, team and date makes delivery far more likely than "I'll present something soon".
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Pick one platform standard. Write down the problem it solves, what it costs teams, and what they take on if they leave it. Share it where teams will see it.</Callout>

<QrCode deck="practising-sre/session-4" />

<!--
This turns Part 2 into something real. Collect the results: together they're the start of a published "why" for every platform default.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What usually changes an autonomous team's mind?" icon="i-carbon-help"><div v-click class="text-muted">Their own data, and stories from peer teams. Not policies or mandates.</div></Card>
<Card title="2. What three things should every standard come with?" icon="i-carbon-help"><div v-click class="text-muted">The problem it solves, what it costs teams, and what they take on if they leave it.</div></Card>
<Card title="3. Short of time in a session: what do you cut?" icon="i-carbon-help"><div v-click class="text-muted">Talk, not activities. The activities are where the learning happens.</div></Card>
</div>

<!--
Ask, wait, reveal. Then tell the room they've finished the module, and are ready to present the curriculum.
-->

---

# Further reading

<SreRef book="workbook" ch="21" slug="organizational-change" title="Organizational Change Management in SRE" />

<SreRef book="sre-book" ch="31" slug="communication-and-collaboration" title="Communication and Collaboration in SRE" />

<SreRef book="workbook" ch="19" slug="reaching-beyond" title="SRE: Reaching Beyond Your Walls" />

<div class="mt-4">

- **The curriculum:** `CURRICULUM.md`, "How sessions teach", for the evidence behind the session design

</div>

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 4 of 4 · Influence and teaching

<!--
Likely questions:

- "What if a leader does mandate it?" Thank them for the support, and ask them to frame it as sponsorship: time and backing, not a requirement.
- "How do I present a module I'm not expert in?" Read the chapters it cites, dry-run it, and say "I don't know, I'll find out" when you need to.
- "Can we change the slides?" Yes: swap in examples, fix errors, and contribute improvements back to the repository.
-->
