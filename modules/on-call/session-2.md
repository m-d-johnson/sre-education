---
theme: sre-education
title: "Being on-call: Interrupts, playbooks and handovers"
module: "Being on-call"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Interrupts, playbooks and handovers

Handling the interrupts that come with on-call, and passing on what you know.

<!--
Session goal: by the end, people can classify the interrupts on-call engineers face, protect focus time while staying responsive, write a playbook entry that helps at 3 a.m., and hand over a shift without losing context.
-->

---

# What you'll be able to do

<v-clicks>

- Classify the interrupts on-call engineers face
- Protect focus time while staying responsive
- Write a playbook entry that helps at 3 a.m.
- Hand over a shift without losing context

</v-clicks>

<!--
Retrieval warm-up from session 1: "what are the four parts of the on-call job?" (Respond, triage, mitigate, escalate.)
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Death by a thousand pings | 5 |
| Part 1 · Kinds of interrupt | 10 |
| Part 2 · Managing them | 10 |
| Part 3 · Playbooks and handovers | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you" briefly, then move on.
-->

---

# Death by a thousand pings

<Activity minutes="3" kind="predict" title="Guess first">How many times were you interrupted yesterday? Write a number, then count properly: messages, pings, "quick questions".</Activity>

<div v-click class="mt-6 grid grid-cols-2 gap-4">
<Card title="Guess, then count" icon="i-carbon-chart-line" tone="muted">Was the count higher than your guess?</Card>
<Card title="Each one costs more than its minutes" icon="i-carbon-time" tone="muted">Getting back into focus takes time too.</Card>
</div>

<!--
Give people a minute to guess, then a minute to count from their chat history. Ask for a few numbers, and whether anyone's count was higher than their guess.

An interruption costs more than the time it takes. Chapter 29 of the SRE book says a 20-minute interruption means two context switches, and can cost a couple of hours of truly productive work. This session is about reducing that cost.
-->

---
layout: section
part: "Part 1 · Kinds of interrupt"
---

# Part 1

## Kinds of interrupt

<!--
About 10 minutes: the three kinds, and what they cost.
-->

---

# Pages, tickets and ongoing work

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Pages" icon="i-carbon-notification" tone="danger">Urgent. A response in minutes.</Card>
<Card v-click title="Tickets" icon="i-carbon-task" tone="warn">Requests with a deadline in days.</Card>
<Card v-click title="Ongoing duties" icon="i-carbon-renew">Rollouts, flag flips, routine checks.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Sort your last five interrupts into these three. Which kind took most time?</Activity>

<!--
These three come from chapter 29 of the SRE book, "Dealing with Interrupts". Each needs different handling: pages need an immediate response, tickets a response within days, and ongoing duties a schedule.

In the activity, ask which kind took most time. If it's tickets or ongoing duties, point out that they're less visible than pages, so they're easy to underestimate.
-->

---

# The cost of interrupts

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Context switching** breaks focus, and focus is slow to rebuild
- **Project work needs long blocks** of uninterrupted time
- **Measure interrupts** like any other load: count them

</v-clicks>

</div>
<div v-click>

<Callout kind="key">When interrupts are spread across the team, nobody gets long blocks of focus.</Callout>

</div>
</div>

<!--
Chapter 29 of the SRE book uses the idea of "flow": the state of deep focus where hard problems get solved. Interrupts break it, and it takes time to get back.

Part 2 shows the alternative: one person takes the interrupts for a while.
-->

---
layout: section
part: "Part 2 · Managing them"
---

# Part 2

## Managing them

<!--
About 10 minutes: one person takes the interrupts, and the team works to reduce them.
-->

---

# One person takes the interrupts

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **A rotating interrupt handler** takes the pages, tickets and questions
- **Everyone else gets focus time**
- **The handler clears the queue,** and doesn't start big projects
- **Hand over** what's unfinished

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="pairs">Could your team try this for one week? What would get in the way?</Activity>

</div>
</div>

<!--
This is the core recommendation of chapter 29: concentrate interrupts on one person at a time, so the rest of the team can focus. The handler's week is about responsiveness; their project work waits.

If pairs say people would still message whoever they know, suggest a team channel, or a pinned "who's on interrupts" note.
-->

---

# Reducing them

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Fix repeat causes" icon="i-carbon-tool-kit">The same ticket every week is a bug.</Card>
<Card v-click title="Self-service" icon="i-carbon-user">Let people do common requests themselves.</Card>
<Card v-click title="Better docs" icon="i-carbon-document">Answer the question once, in writing.</Card>
</div>

<Placeholder v-click label="To add: Ámbar's request channels">

- TODO (maintainers): Ámbar's ticketing and request channels

</Placeholder>

<!--
The interrupt handler should spend some of their week reducing interrupts as well as handling them. That's the link to the Toil and automation module: repeated interrupts are toil.

TODO (maintainers): Ámbar's ticketing and request channels.
-->

---
layout: section
part: "Part 3 · Playbooks and handovers"
---

# Part 3

## Playbooks and handovers

<!--
About 10 minutes: playbooks that help, and handovers that keep context.
-->

---

# Playbooks that help

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Written for someone tired** and new to the service
- **Steps, not essays:** what to check, what to do, who to call
- **Linked from the alert,** so it's one click away

</v-clicks>

</div>
<div v-click>

### Worked example <span class="text-sm text-subtle">(illustrative)</span>

<div class="text-sm">

1. Check the booking error dashboard: is it one partner or all?
2. One partner: disable it with the flag `partner-x-enabled`.
3. All partners: roll back the last deploy.
4. Still failing after 15 minutes? Call the secondary.

</div>
</div>
</div>

<!--
Chapter 1 of the SRE book notes that playbooks speed up response a lot: Google found that recording best practices in a playbook gives roughly a 3x improvement in time to repair. Attribute it to Google.

The example is illustrative. Point out what makes it good: every step is an action, with a decision and a time limit.
-->

---

# Good handovers

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="What happened" icon="i-carbon-time">Incidents and pages this shift.</Card>
<Card v-click title="What's ongoing" icon="i-carbon-renew">Open issues, and who owns them.</Card>
<Card v-click title="What to watch" icon="i-carbon-view">Risky changes, known problems.</Card>
</div>

<div v-click class="mt-4 text-center">New people learn by <b>shadowing</b>, then <b>reverse shadowing</b>: they lead, an expert watches.</div>

<Activity v-click minutes="2" kind="solo">Write the three lines you'd hand over if your shift ended now.</Activity>

<!--
A written handover note takes five minutes and saves the next person from rediscovering everything.

Shadowing and reverse shadowing are from chapter 28 of the SRE book. Make sure reverse shadowing isn't skipped: the new person leads, with an expert watching, before they're on their own.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Protect focus time: one person on interrupts lets the rest build |
| **Engineering managers** | Try a rotating interrupt handler, and count interrupts like any other load |
| **Software engineers** | Write the playbook you'd want at 3 a.m., and link it from the alert |
| **Data engineers** | Give reruns and backfills playbooks too: they're common pages |
| **SREs and platform engineers** | Turn repeat requests into self-service, so fewer interrupts reach you |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Pick your noisiest alert. Does it link to a playbook? Would a new team member know what to do? If not, write the first four steps.</Callout>

<QrCode deck="on-call/session-2" />

<!--
It takes under an hour, and it helps the next person paged at 3 a.m.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Name the three kinds of interrupt." icon="i-carbon-help"><div v-click class="text-muted">Pages, tickets and ongoing duties.</div></Card>
<Card title="2. Why give interrupts to one person at a time?" icon="i-carbon-help"><div v-click class="text-muted">So everyone else gets focus time for project work.</div></Card>
<Card title="3. What makes a playbook useful at 3 a.m.?" icon="i-carbon-help"><div v-click class="text-muted">Short action steps, written for someone tired, linked from the alert.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="sre-book" ch="29" slug="dealing-with-interrupts" title="Dealing with Interrupts" />

<SreRef book="sre-book" ch="28" slug="accelerating-sre-on-call" title="Accelerating SREs to On-Call and Beyond" />

<SreRef book="sre-book" ch="11" slug="being-on-call" title="Being On-Call" />

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Interrupts, playbooks and handovers

<!--
Likely questions:

- "People still message me directly." Point them to the handler, kindly, every time. It takes a few weeks to stick.
- "Who writes the playbooks?" Whoever handles the alert next, while it's fresh. Improve them after each use.
- "Can the Ámbar AI skill help?" It can draft a playbook from an alert and past incidents. AI drafts; you decide.
-->
