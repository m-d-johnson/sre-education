---
theme: sre-education
title: "Practising SRE: From DevOps to SRE"
module: "Practising SRE"
session: "Session 1 of 4"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# From DevOps to SRE

What SRE adds to the DevOps practice you already have, starting with the platform itself.

<!--
Audience: the SREs and platform engineers who will support every other team. Many came from DevOps and were given an SRE title; this module gives them the SRE methodology as practitioners. They go through the whole curriculum first, so they're ready before teams are sent to them.

Session goal: by the end, people can explain what SRE adds to DevOps, apply SLOs, error budgets and the toil cap to the platform team's own work, set an SLO for a platform service, and describe the platform team's role in a company of autonomous teams.

Tone: this is not remedial. The room already knows automation, CI/CD and infrastructure. Treat them as experts learning an adjacent discipline.
-->

---

# What you'll be able to do

<v-clicks>

- Explain what SRE adds to the DevOps practice you already have
- Apply SLOs, error budgets and the toil cap to the platform team's own work
- Set an SLO for a platform service other teams depend on
- Describe our role in a company of autonomous teams

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself" near the end.
-->

---

# The next 45 minutes

<div class="text-sm">

| | Minutes |
|---|---|
| DevOps, SRE, or habit? | 5 |
| Part 1 · What SRE adds | 10 |
| Part 2 · SRE for the platform itself | 10 |
| Part 3 · Earning trust | 10 |
| Try it this week, and check yourself | 3 |
| Questions | 7 |

</div>

<OurCommitments compact />

<!--
Don't read the table: three parts, ten minutes each, then questions.

Point at "How we'll work with you". For this audience it's different from every other session: these are the commitments this room has to keep. Say so now, and come back to it in Part 3.
-->

---

# DevOps, SRE, or habit?

<Activity minutes="3" kind="predict" title="Predict first, as a room">For each practice, call out: is it DevOps, SRE, or just a habit?</Activity>

<div class="grid grid-cols-2 gap-4 mt-4">
<Card title="We deploy many times a day" icon="i-carbon-deploy"><div v-click="1" class="eyebrow mt-1">Both. DevOps made it normal; SRE keeps it safe</div></Card>
<Card title="We page on CPU above 90%" icon="i-carbon-meter"><div v-click="2" class="eyebrow mt-1 text-warn">Habit. Users can't feel CPU</div></Card>
<Card title="Release pace follows the error budget" icon="i-carbon-wallet"><div v-click="3" class="eyebrow mt-1">SRE: an agreed number decides</div></Card>
<Card title="Ops work is capped at half our time" icon="i-carbon-hourglass"><div v-click="4" class="eyebrow mt-1">SRE: the toil cap</div></Card>
</div>

<!--
Run it as a quick vote. Read each card, let the room call out an answer, then click to reveal. Don't argue about the answers: the point is to notice that the room's own practice is a mix of both, plus some habits.

Listen for anyone who says "we do the CPU one". That's the bridge to Part 1: a habit DevOps teams often carry, and the first thing SRE changes.
-->

---
layout: section
part: "Part 1 · What SRE adds"
---

# Part 1

## What SRE adds

<!--
About 10 minutes. DevOps gave us the culture and the tooling. SRE adds specific practices with numbers attached.
-->

---

# Principles become practices

<div class="text-sm">

| DevOps principle | The SRE practice | What you'll do with teams |
|---|---|---|
| <span v-click="1">Measure everything</span> | <span v-click="1">**SLIs and SLOs:** measure what users feel</span> | <span v-click="1">Help teams pick SLIs and targets</span> |
| <span v-click="2">Accidents are normal</span> | <span v-click="2">**Error budgets:** plan for some failure</span> | <span v-click="2">Help teams agree a budget policy</span> |
| <span v-click="3">Reduce toil</span> | <span v-click="3">**The toil cap:** at most half your time</span> | <span v-click="3">Measure toil, ours and theirs</span> |
| <span v-click="4">Learn from failure</span> | <span v-click="4">**Blameless postmortems**</span> | <span v-click="4">Facilitate them (session 3)</span> |
| <span v-click="5">Build quality in</span> | <span v-click="5">**Readiness reviews** and design reviews</span> | <span v-click="5">Run them when asked (session 2)</span> |

</div>

<div v-click="6" class="mt-4 text-center">Google's workbook puts it as a joke: <b>SRE is a class that implements the DevOps interface.</b></div>

<!--
Click through the rows. The left column is familiar to everyone here. The middle column is what SRE adds: a specific practice, usually with a number. The right column is what this room will actually do with product teams.

The workbook's joke (chapter 1) is a good way to remember it: DevOps describes what good looks like; SRE is one concrete implementation.

Point out that two of the rows have whole sessions later in this module. The rest are covered in the modules everyone takes.
-->

---

# DevOps habits that mislead

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Alerting on causes" icon="i-carbon-notification" tone="muted">CPU, memory, restarts. Noisy, and blind to what users feel. <b>Instead:</b> alert on SLO burn rate; keep causes on dashboards.</Card>
<Card v-click title="Heroics" icon="i-carbon-fire" tone="muted">The person who always fixes it. Unsustainable, and the system never improves. <b>Instead:</b> fix the system and share the load.</Card>
<Card v-click title="Automation without an owner" icon="i-carbon-bot" tone="muted">Scripts that grew until nobody understands them. <b>Instead:</b> treat automation as software, with an owner.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Which of these three does our own team still do? Agree one example with your neighbour.</Activity>

<!--
These aren't failures of DevOps: they're habits that DevOps teams often carry. SRE practice replaces each with something measurable.

Run the activity for two minutes, then take two or three examples from the room. Model it first with an example of your own: psychological safety comes from the presenter going first. Keep it about habits and systems, not people.
-->

---
layout: section
part: "Part 2 · SRE for the platform itself"
---

# Part 2

## SRE for the platform itself

<!--
About 10 minutes. Before we ask any team to adopt SLOs, we adopt them ourselves. It's the most credible thing a platform team can do.
-->

---

# Platform services have users too

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

### Our users are the product teams

<v-clicks>

- **Deployment pipeline:** can they ship when they want?
- **Clusters:** do their workloads get scheduled and stay up?
- **Observability:** do their metrics and logs arrive, on time?

</v-clicks>

</div>
<div v-click>

### Worked example <span class="text-sm text-subtle">(illustrative)</span>

<Card title="Deployment pipeline: deploy success" icon="i-carbon-deploy">

- **Good:** deploys that succeed in under 15 minutes
- **Valid:** all deploys, minus cancelled ones
- **Target:** 99% over 30 days

</Card>

</div>
</div>

<Activity v-click minutes="2" kind="pairs" class="mt-3">Pick one platform service you run. What would its users call "good"?</Activity>

<!--
The same method teams will use: users, what they need, an SLI that measures it. Here the users are other engineers.

The worked example is illustrative: the numbers are placeholders. Walk through it slowly: good events, valid events, target. Ask: would a product team agree that "finished in under 15 minutes" is what they feel? That's the same question they'll ask about their customers.

Activity (2 minutes, pairs): listen for answers phrased as users would put them ("my deploy finished", "my logs showed up"), not as machine metrics.
-->

---

# Practise what we preach

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Publish our SLOs" icon="i-carbon-target">Our services' SLOs and error budgets, visible to every team.</Card>
<Card v-click title="Measure our toil" icon="i-carbon-hourglass">Our tickets are a product signal: what should become self-service?</Card>
<Card v-click title="Use our own paved road" icon="i-carbon-road">If our defaults are painful for us, they're painful for everyone.</Card>
</div>

<Callout v-click kind="key">Teams trust advice from people who visibly follow it.</Callout>

<Placeholder v-click label="To add: our first platform SLOs">

- TODO (maintainers): which platform services get published SLOs first, and where they'll be shown

</Placeholder>

<!--
This is the credibility slide. In a company where nobody has to follow our advice, the strongest argument is our own example: our SLOs published, our budget visible, our toil measured.

The toil point matters for this audience: tickets from other teams are a signal about what we should build, not just work to clear.

TODO (maintainers): name the first platform services to get published SLOs.
-->

---
layout: section
part: "Part 3 · Earning trust"
---

# Part 3

## Earning trust

<!--
About 10 minutes. Our role in a company of autonomous teams, and what our commitments ask of us.
-->

---

# No enforcement, so the reasons must be good

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Be useful first" icon="i-carbon-tool-kit">Remove friction before asking for anything.</Card>
<Card v-click title="Make the right thing easy" icon="i-carbon-road">Paved roads that are easier than the alternatives.</Card>
<Card v-click title="Give the reasons" icon="i-carbon-idea">Every default comes with the problem it solves and what it costs.</Card>
<Card v-click title="Accept no" icon="i-carbon-partnership">A team that declines may be right. Ask why, and learn from it.</Card>
</div>

<!--
Teams here are unusually autonomous, and nobody is punished for ignoring a standard. That's not an obstacle: it's a quality bar. If teams don't adopt something, either it isn't useful enough yet, or we haven't explained it well.

Ask the room: which of these four do we find hardest? Usually "accept no".
-->

---

# Our commitments, and what they ask of us

<OurCommitments />

<Activity v-click minutes="3" kind="pairs">Which commitment will be hardest for us to keep? What would we need to change to keep it?</Activity>

<!--
Every session in the course shows these commitments. In every other session, we're making a promise. Here, the room is the people who have to keep it.

Run the activity for three minutes, then take a few answers. Note anything that needs a change in how the platform team works: it's useful input for the team's own planning.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Pick one platform service your team runs. Draft one SLO for it, using the same steps we'll ask teams to use, and share it with one team that depends on it: does it match what they feel?</Callout>

<div class="mt-6 text-muted">
Bring it to session 2, where we'll review SLOs.
</div>

<!--
This is the implementation intention: one service, one SLO, one conversation, this week. It also gives everyone a real SLO to use in session 2's review practice.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. A team gets paged for high CPU while users are fine. What do you suggest?" icon="i-carbon-help"><div v-click class="text-muted">Alert on symptoms users feel, such as SLO burn rate. Keep CPU on a dashboard for debugging.</div></Card>
<Card title="2. What's the most credible first step for the platform team?" icon="i-carbon-help"><div v-click class="text-muted">Publish SLOs for our own services, and meet them.</div></Card>
<Card title="3. A team declines one of our defaults. What do we do?" icon="i-carbon-help"><div v-click class="text-muted">Ask why. Then change the default, or explain the reasoning. They own their service.</div></Card>
</div>

<!--
Retrieval practice: ask each question and give the room ten seconds to think, or to answer out loud, before clicking for the answer. Recalling is what makes it stick; reading the answer isn't.
-->

---

# Further reading

<SreRef book="workbook" ch="1" slug="how-sre-relates" title="How SRE Relates to DevOps" />

<SreRef book="workbook" ch="20" slug="team-lifecycles" title="SRE Team Lifecycles" />

<SreRef book="workbook" ch="18" slug="engagement-model" title="SRE Engagement Model" />

<Placeholder label="To add: Acme links">

- TODO (maintainers): the platform team's service catalogue, and where platform SLOs will be published

</Placeholder>

<!--
An appendix: don't present it. Share it in the follow-up email, with the "Check yourself" questions again a week later (spaced retrieval).
-->

---
layout: end
---

# Questions?

Session 1 of 4 · From DevOps to SRE

<!--
Seven minutes of questions. Likely ones:

- "Are we expected to become Google-style SREs?" No: we're adopting the practices that help here, starting with SLOs, toil and postmortems.
- "Who owns a service's SLO, us or the team?" The team. We advise and, when asked, review.
- "What if our own SLO is red?" Then we say so, and act on it. That's what earns trust.
-->
