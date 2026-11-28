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

The work that keeps Acme running, and what SRE adds to the practice you already have.

<!--
Audience: the SREs and platform engineers who support every other team. Many of them built their careers in DevOps and infrastructure; this module adds the SRE methodology to expertise they already have. They go through the whole curriculum first, so they're ready before teams are sent to them.

Tone: morale on this team has been low. Open by saying plainly, in your own words, that Acme runs on the work in this room: every deploy, every cluster, every incident at 3 a.m. That work is crucial, and it's valued. Mean it, keep it short, and let the rest of the session back it up: the practices in this module make that work visible, and give it the time and credit it deserves. Don't over-promise anything the team hasn't been told is happening.

Session goal: by the end, people can explain what SRE adds to DevOps, apply SLOs, error budgets and the toil cap to the platform team's own work, set an SLO for a platform service, and describe the platform team's role in a company of autonomous teams.

This is not remedial. The room already knows automation, CI/CD and infrastructure better than anyone else at Acme. Treat them as experts adding an adjacent discipline.
-->

---

# What you'll be able to do

<v-clicks>

- Explain what SRE adds to the practice you already have, and how it makes your work visible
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

| Segment | Minutes |
|---|---|
| DevOps, SRE, or habit? | 5 |
| Part 1 · What SRE adds | 10 |
| Part 2 · SRE for the platform itself | 10 |
| Part 3 · Earning trust | 10 |
| Try it this week, and check yourself | 3 |
| Questions | 7 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Say the last line out loud: Acme isn't Google, so its numbers and details will differ, but the principles are the same. It answers "that's fine for Google, but we're not Google" before anyone has to ask it.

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

# Acme runs on this work

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Every deploy" icon="i-carbon-deploy">Every team ships through the pipelines and platform this room runs.</Card>
<Card v-click title="Every hard incident" icon="i-carbon-fire">You're who gets called when it's hard, because you know how production really behaves.</Card>
<Card v-click title="Every paved road" icon="i-carbon-road">The defaults teams rely on without thinking were built, and are kept working, here.</Card>
</div>

<Callout v-click kind="key">When this work goes well, nobody sees it. SRE practices make it visible: SLOs show what the platform delivers, toil numbers show what it costs, so it gets the time and credit it deserves.</Callout>

<Activity v-click minutes="2" kind="pairs">Name one thing you did this month that kept another team shipping. Who knew about it?</Activity>

<!--
Say this one sincerely: it's the most important slide in the module for this audience. Infrastructure work has a cruel property: when it goes well, nobody notices, and the only time it's visible is when something breaks. That's not a reflection of its value. Acme couldn't ship or recover without it.

The callout is the practical point, not a pep talk: SLOs for platform services, measured toil and published postmortems are how this work becomes visible to the rest of the company, and to leaders. Reliability for leaders asks leaders to protect time for exactly this kind of work.

Run the activity for two minutes. Answers are usually small and unglamorous: a quiet fix, a pipeline unblocked, an incident nobody outside heard about. Take two or three, and thank people for them. Then note: "who knew about it?" is usually "almost nobody". Part 2 is about changing that.

Two habits the hook touched on (paging on causes like CPU, and relying on the one person who always fixes it) come up again in the Monitoring and alerting and Being on-call modules. Heroics in particular deserve a kind word: the people who always fix it are often the most exhausted. The fix is a system that doesn't need heroes, not more heroism.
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

# Influence, not enforcement

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Be useful first" icon="i-carbon-tool-kit">Remove friction before asking for anything.</Card>
<Card v-click title="Make the right thing easy" icon="i-carbon-road">Paved roads that are easier than the alternatives.</Card>
<Card v-click title="Give the reasons" icon="i-carbon-idea">Every default comes with the problem it solves and what it costs.</Card>
<Card v-click title="Accept no" icon="i-carbon-partnership">A team that declines may be right. Ask why, and learn from it.</Card>
</div>

<!--
Teams here are unusually autonomous, and nobody is punished for ignoring a standard. That's not a weakness of our position: trust earned this way lasts longer than any mandate. It's also a quality bar. If teams don't adopt something, either it isn't useful enough yet, or we haven't explained it well.

Ask the room: which of these four do we find hardest? Usually "accept no".
-->

---

# Our commitments, and what they ask of us

<OurCommitments />

<Activity v-click minutes="3" kind="pairs">Which commitment will be hardest for us to keep? What would we need, from each other or from leaders, to keep it?</Activity>

<!--
Every session in the course shows these commitments. In every other session, we're making a promise. Here, the room is the people who have to keep it.

Run the activity for three minutes, then take a few answers. Expect answers about time and capacity: they're legitimate. Note anything that needs a change in how the platform team works, or support from leaders, and take it to whoever plans the team's work: it's useful input, and the room should see it acted on.
-->

---
part: Wrap-up
---

# Try it this week

<Callout kind="key" title="Your turn">Pick one platform service your team runs. Draft its SLI (good and valid events, in a sentence each), using the same steps we'll ask teams to use, and ask one team that depends on it: does it match what they feel?</Callout>

<div class="mt-6 text-muted">
Bring it to session 2, where we'll review SLOs.
</div>

<QrCode deck="practising-sre/session-1" />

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
- "Is any of this going to make our work easier, or just add to it?" Fair question. Measuring toil and publishing SLOs is how the case for more time and fewer interruptions gets made. Don't promise outcomes the team hasn't been told about.
- "Does anyone actually value what we do?" Yes, and say so plainly. Then point to the practical part: these practices make the value visible to people who otherwise only see the platform when it breaks.
-->
