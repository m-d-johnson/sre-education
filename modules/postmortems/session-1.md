---
theme: sre-education
title: "Postmortems: Blameless postmortems"
module: "Postmortems"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Blameless postmortems

When to write a postmortem, what "blameless" really means, and what a good one contains.

<!--
Session goal: by the end, people can decide when a postmortem is needed, explain what "blameless" means and why it matters, write the sections of a good postmortem, and review one constructively.

Session 2, "From postmortem to change", follows. This session is on every engineer's path.
-->

---

# What you'll be able to do

<v-clicks>

- Decide when a postmortem is needed
- Explain what "blameless" means, and why it matters
- Write the sections of a good postmortem
- Review a postmortem constructively

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| What caused it? | 5 |
| Part 1 · When and why | 10 |
| Part 2 · Blameless culture | 10 |
| Part 3 · Anatomy of a postmortem | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": postmortems are owned by the team that had the incident. Department SREs can facilitate if asked.
-->

---

# What caused it?

<Activity minutes="3" kind="predict" title="Vote: what's the cause?">An engineer runs a migration script against production instead of staging. Checkout is down for 20 minutes.</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-sm">
<Card title="The engineer" icon="i-carbon-user" tone="muted" />
<Card title="The script took any target" icon="i-carbon-code" tone="muted" />
<Card title="Production and staging look the same" icon="i-carbon-compare" tone="muted" />
<Card title="No confirmation step" icon="i-carbon-checkbox" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">The last three. <b>"Human error" is where an investigation starts, not where it ends.</b></div>

<!--
Take a vote. Some rooms pick "the engineer"; ask them what would stop the next person making the same mistake. Firing or blaming the engineer doesn't change the script, the environments or the missing confirmation. The scenario is made up, and common.

This is the core idea of the session: people make mistakes; systems should make them hard to make and easy to catch.
-->

---
layout: section
part: "Part 1 · When and why"
---

# Part 1

## When and why

<!--
About 10 minutes: when a postmortem is worth writing, and what it's for.
-->

---

# When to write one

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Users noticed" icon="i-carbon-user-multiple">Downtime or degradation over an agreed threshold.</Card>
<Card v-click title="Data was lost" icon="i-carbon-data-base">Any data loss, however small.</Card>
<Card v-click title="Someone had to step in" icon="i-carbon-tool-kit">On-call had to roll back, reroute or intervene.</Card>
<Card v-click title="Monitoring missed it" icon="i-carbon-view">It was found by a person, not an alert.</Card>
</div>

<div v-click class="mt-4 text-center">And <b>anyone can ask for one</b>, for any incident.</div>

<Placeholder v-click label="To add: Acme's triggers and template">

- TODO (maintainers): Acme's postmortem triggers (any thresholds) and template

</Placeholder>

<!--
These triggers are adapted from chapter 15 of the SRE book. Teams set their own thresholds; what matters is that the triggers are agreed in advance, so writing a postmortem isn't a judgement about anyone.

"Monitoring missed it" is the one people forget: an incident found by a human means a monitoring gap.

TODO (maintainers): Acme's triggers and template.
-->

---

# What they're for

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Learn" icon="i-carbon-education">Understand what happened, so it doesn't happen again.</Card>
<Card v-click title="Share" icon="i-carbon-share">Other teams learn without having the incident.</Card>
<Card v-click title="Record" icon="i-carbon-document">A history to spot trends across incidents.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Your team's last incident: was there a postmortem? If not, which trigger did it meet?</Activity>

<!--
A postmortem isn't paperwork or punishment. It's the cheapest way to learn from an expensive event, and it lets other teams learn too.

In the activity, don't judge teams that skipped one: the question is whether a trigger would have helped.
-->

---
layout: section
part: "Part 2 · Blameless culture"
---

# Part 2

## Blameless culture

<!--
About 10 minutes: what blameless means, and the language that makes it real.
-->

---

# Blameless, not careless

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Assume people acted reasonably** with what they knew at the time
- **Fix systems and processes,** not people
- **Still own the actions:** blameless isn't the same as unaccountable

</v-clicks>

</div>
<div v-click>

<Callout kind="key">If people are punished for mistakes, they stop reporting them, and the organisation stops learning.</Callout>

</div>
</div>

<!--
Blameless doesn't mean nobody is responsible for fixing things; it means the investigation looks at why the system allowed the mistake, not who to punish.

The callout is the core argument, and it's backed by research on psychological safety (Edmondson): teams where it's safe to admit mistakes report more of them, and learn more.
-->

---

# Language matters

<div class="text-sm">

| Instead of… | Try… |
|---|---|
| <span v-click="1">"Sam deployed a bad config."</span> | <span v-click="1">"A config with an invalid value passed review and the deploy checks."</span> |
| <span v-click="2">"Root cause: human error."</span> | <span v-click="2">"Contributing factors: no validation, no staged rollout."</span> |
| <span v-click="3">"They should have known."</span> | <span v-click="3">"Nothing told them. What would have?"</span> |

</div>

<Activity v-click="4" minutes="3" kind="pairs">Rewrite: <i>"The on-call engineer ignored the alert for 40 minutes."</i></Activity>

<!--
Small changes in wording change what the team looks for. Sentences about people lead to "be more careful"; sentences about systems lead to real fixes.

A good rewrite of the activity sentence: "The alert fired 40 minutes before mitigation. It was one of 30 that night, and didn't say how many users were affected." That leads to fixing alert noise, not to blaming the engineer.
-->

---
layout: section
part: "Part 3 · Anatomy of a postmortem"
---

# Part 3

## Anatomy of a postmortem

<!--
About 10 minutes: what goes in a postmortem, and what makes one useful.
-->

---

# The sections

<div class="grid grid-cols-4 gap-3 mt-2 text-sm">
<Card v-click title="Summary" icon="i-carbon-document">Two or three sentences anyone can read.</Card>
<Card v-click title="Impact" icon="i-carbon-user-multiple">Who was affected, how badly, for how long.</Card>
<Card v-click title="Timeline" icon="i-carbon-time">What happened when, from first sign to resolution.</Card>
<Card v-click title="Contributing factors" icon="i-carbon-flow">Usually several. Rarely one root cause.</Card>
<Card v-click title="What went well" icon="i-carbon-checkmark-outline" tone="ok">So we keep doing it.</Card>
<Card v-click title="Where we got lucky" icon="i-carbon-warning-alt" tone="warn">The near-misses that will bite next time.</Card>
<Card v-click title="Action items" icon="i-carbon-task" tone="accent">Owned and dated. The point of the whole thing.</Card>
</div>

<!--
This structure follows the example postmortem in appendix D of the SRE book. Two sections people skip: "what went well" (it tells you what to protect) and "where we got lucky" (it finds the next incident).

Action items are the point of the whole document: session 2 is about making them happen.
-->

---

# What makes one useful

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Plain language:** someone from another team can follow it
- **Times and numbers:** "5% of quotes failed for 35 minutes"
- **Reviewed by a peer** before it's published
- **Published where people will find it**

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="solo">Read the summary of your last postmortem in your head. Would someone outside your team understand it?</Activity>

</div>
</div>

<!--
The test for a postmortem is whether it's useful to someone who wasn't there. A peer review before publishing catches jargon and blame.

The activity often prompts a laugh of recognition. It's a gentle way to show the gap.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Your first question after an incident teaches what matters: ask "what will we change?" |
| **Engineering managers** | Keep postmortems blameless, and make sure they happen when a trigger is met |
| **Software engineers** | Write about systems, not people: ask what made the mistake easy |
| **Data engineers** | Silent data errors deserve postmortems too |
| **SREs and platform engineers** | Facilitate when asked, and model the blameless language |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Read your team's last postmortem. Find any sentence about a person rather than a system, and rewrite it.</Callout>

<QrCode deck="postmortems/session-1" />

<!--
A small, concrete edit. It also builds the habit for the next postmortem.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Name three triggers for writing a postmortem." icon="i-carbon-help"><div v-click class="text-muted">Users noticed, data was lost, someone had to intervene, monitoring missed it. And anyone can ask.</div></Card>
<Card title="2. What does &quot;blameless&quot; mean?" icon="i-carbon-help"><div v-click class="text-muted">Assume people acted reasonably, and fix the system. The team still owns the actions.</div></Card>
<Card title="3. What's wrong with &quot;root cause: human error&quot;?" icon="i-carbon-help"><div v-click class="text-muted">It stops the investigation. Ask what made the mistake easy and hard to catch.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book" ch="15" slug="postmortem-culture" title="Postmortem Culture: Learning from Failure" />

<SreRef book="sre-book" ch="D" slug="example-postmortem" title="Example Postmortem" />

<SreRef book="workbook" ch="10" slug="postmortem-culture" title="Postmortem Culture: Learning from Failure" />

<!--
An appendix: share it in the follow-up email. The workbook chapter has a bad and a good version of the same postmortem side by side: a great teaching example.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Blameless postmortems

<!--
Likely questions:

- "What if someone really was careless?" Ask what made carelessness easy and costly. If the same mistake is possible tomorrow, the system hasn't been fixed.
- "Isn't this a lot of writing?" A short postmortem for a small incident is a page. The template helps.
- "Who writes it?" Usually the incident commander or someone involved, with the team. Department SREs can facilitate.
-->
