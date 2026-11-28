---
theme: sre-education
title: "Postmortems: From postmortem to change"
module: "Postmortems"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# From postmortem to change

Action items that get done, sharing what you learn, and spotting patterns across incidents.

<!--
Session goal: by the end, people can write action items that get done, track them to completion, share what was learned beyond the team, and spot patterns across many incidents.

This session is on the engineering managers' path.
-->

---

# What you'll be able to do

<v-clicks>

- Write action items that get done
- Track action items to completion
- Share what was learned beyond the team
- Spot patterns across many incidents

</v-clicks>

<!--
Retrieval warm-up from session 1: "what's wrong with 'root cause: human error'?" (It stops the investigation.)
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| The action item graveyard | 5 |
| Part 1 · Action items that get done | 10 |
| Part 2 · Sharing the learning | 10 |
| Part 3 · Learning across incidents | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you" briefly, then move on.
-->

---

# The action item graveyard

<Activity minutes="3" kind="predict" title="Guess first">What share of your team's postmortem action items from last year actually got done?</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-center">
<Card tone="muted"><div class="text-2xl font-bold">25%</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">50%</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">75%</div></Card>
<Card tone="muted"><div class="text-2xl font-bold">I don't know</div></Card>
</div>

<div v-click class="mt-5 text-center text-lg">If "I don't know" is the honest answer, <b>that's the first finding.</b></div>

<!--
Take a show of hands. In most rooms, the honest answer is "I don't know". That's the point: actions that nobody tracks are actions that mostly don't happen, and the incident repeats.
-->

---
layout: section
part: "Part 1 · Action items that get done"
---

# Part 1

## Action items that get done

<!--
About 10 minutes: writing action items, and tracking them.
-->

---

# Good action items

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Specific:** someone could start it tomorrow
- **Owned and dated:** a name and a date, not "the team"
- **A mix:** prevent it, detect it sooner, and limit the damage
- **Ranked** against the team's other work

</v-clicks>

</div>
<div v-click>

### Worked example <span class="text-sm text-subtle">(illustrative)</span>

<blockquote class="text-base quote-muted">"Improve monitoring."</blockquote>

<blockquote class="text-base mt-3">"Add a burn-rate alert on checkout availability. Owner: Priya. By 15 March."</blockquote>

</div>
</div>

<!--
The mix matters: "prevent" stops this cause, "detect" finds the next cause sooner, "mitigate" limits the damage when something new goes wrong. Most postmortems only have "prevent".

The example is illustrative. The vague version could mean anything; the specific one can be started tomorrow and checked next month.
-->

---

# Tracking them

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **In the team's normal backlog,** not a separate document
- **Reviewed regularly** until done
- **Closed or consciously dropped,** never quietly forgotten

</v-clicks>

<Placeholder v-click label="To add: where Acme tracks actions">

- TODO (maintainers): where Acme teams track postmortem action items

</Placeholder>

</div>
<div v-click>

<Activity minutes="3" kind="pairs">Rewrite: <i>"Look into the database issues."</i> Make it specific, owned and dated.</Activity>

</div>
</div>

<!--
Actions in a separate document are out of sight. Putting them in the normal backlog makes them compete fairly with other work, which is where they belong.

"Consciously dropped" is legitimate: sometimes an action isn't worth it any more. The point is to decide, not to forget.

TODO (maintainers): where Acme teams track postmortem actions.
-->

---
layout: section
part: "Part 2 · Sharing the learning"
---

# Part 2

## Sharing the learning

<!--
About 10 minutes: making one team's lesson everyone's.
-->

---

# Spreading the word

<div class="grid grid-cols-2 gap-4 mt-2">
<Card v-click title="Reading clubs" icon="i-carbon-education">One postmortem, 30 minutes, any team welcome.</Card>
<Card v-click title="Postmortem of the month" icon="i-carbon-star">Google shares a notable one widely each month.</Card>
<Card v-click title="Easy to find" icon="i-carbon-search">In one place, searchable, with consistent titles.</Card>
<Card v-click title="Short summaries" icon="i-carbon-document">A paragraph each, in a regular round-up.</Card>
</div>

<!--
A lesson that stays in one team is half-learned. These four ideas come from chapter 15 of the SRE book and workbook chapter 10, and they're cheap to run.

Ask the room which already happens at Acme, and which they'd try first.

TODO (maintainers): where Acme publishes postmortems, and any existing reading or review sessions.
-->

---

# Recognising good postmortems

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Celebrate learning" icon="i-carbon-idea">Not just fixing. A good write-up is a gift to everyone.</Card>
<Card v-click title="Thank the authors" icon="i-carbon-partnership">Publicly, especially after a bad incident.</Card>
<Card v-click title="Leaders show up" icon="i-carbon-user-favorite">Their attention says postmortems matter.</Card>
</div>

<Activity v-click minutes="2" kind="room">What would make you read another team's postmortem?</Activity>

<!--
People repeat what gets recognised. If good postmortems get thanked and read, more good postmortems get written.

The room's answers to the activity are useful: usually "if it's short", "if it's about a system I use", "if it's a good story". Note them for whoever runs the sharing.
-->

---
layout: section
part: "Part 3 · Learning across incidents"
---

# Part 3

## Learning across incidents

<!--
About 10 minutes: spotting patterns across many incidents.
-->

---

# Tracking outages

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Tag every incident** the same way: service, trigger, how it was detected
- **Look across them:** what repeats?
- **Feed patterns into planning,** like any other evidence

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="solo">Which three tags would you want on every incident your team has?</Activity>

</div>
</div>

<!--
Chapter 16 of the SRE book describes a tool Google built for exactly this: every alert and incident tagged consistently, so patterns show up.

Consistent tags are the whole trick. Free-text descriptions can't be counted; "trigger: config change" can.
-->

---

# What patterns show

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- In Google's analysis, **binary and configuration pushes** triggered roughly **two-thirds** of outages
- So **safer changes** often beat more fixes: canaries, rollbacks, validation
- Patterns show **where the error budget goes**, and what to fix first

</v-clicks>

</div>
<div v-click>

<Callout kind="key">One postmortem fixes one incident. A pattern across twenty fixes the next fifty.</Callout>

</div>
</div>

<!--
The figure is from appendix C of the SRE workbook, which analysed thousands of Google postmortems: binary pushes and configuration pushes together were the top triggers, at roughly two-thirds. It's Google's data, not Acme's, but most organisations find something similar.

This links to the Releasing safely module: if changes cause most outages, making changes safer is the highest-leverage reliability work.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Ask whether postmortem actions get done, and make room for the important ones |
| **Engineering managers** | Keep actions in the normal backlog, owned and dated, and review them |
| **Software engineers** | Write actions someone could start tomorrow: prevent, detect, mitigate |
| **Data engineers** | Tag data incidents the same way, so patterns across pipelines show up |
| **SREs and platform engineers** | Look for patterns across teams' incidents, and fix them in shared tools |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">List your team's open postmortem action items. For each, decide: do it, re-rank it, or consciously drop it.</Callout>

<QrCode deck="postmortems/session-2" />

<!--
One list, one decision per item. It usually takes 20 minutes, and clears a lot of guilt.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What makes an action item likely to get done?" icon="i-carbon-help"><div v-click class="text-muted">It's specific, owned by a named person, dated, and in the team's normal backlog.</div></Card>
<Card title="2. Besides preventing a repeat, what else should actions do?" icon="i-carbon-help"><div v-click class="text-muted">Detect problems sooner, and limit the damage when something new goes wrong.</div></Card>
<Card title="3. In Google's analysis, what triggered most outages?" icon="i-carbon-help"><div v-click class="text-muted">Changes: binary and configuration pushes, roughly two-thirds.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="workbook" ch="10" slug="postmortem-culture" title="Postmortem Culture: Learning from Failure" />

<SreRef book="sre-book" ch="16" slug="tracking-outages" title="Tracking Outages" />

<SreRef book="workbook" ch="C" slug="postmortem-analysis" title="Results of Postmortem Analysis" />

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · From postmortem to change

<!--
Likely questions:

- "We have too many actions to do them all." Then rank them, do the top ones, and consciously drop the rest. That's fine.
- "Who checks that actions get done?" The team, in its normal backlog reviews. Leaders can help by asking.
- "Should we track incidents across all of Acme?" Consistent tags make that possible later. Start with your team.
-->
