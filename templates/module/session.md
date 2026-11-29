---
theme: sre-education
title: "{{TITLE_YAML}}: Session {{N}}"
module: "{{TITLE_YAML}}"
session: "Session {{N}} of {{SESSIONS}}"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Session {{N}} title

One sentence: what this session is about.

<!--
Session goal: by the end, people can… (the objectives on the next slide, as one sentence).

Who it's for: the roles in the room. See CURRICULUM.md for the learning paths.
-->

---

# What you'll be able to do

<v-clicks>

- First objective: something a person can do afterwards
- Second objective
- Third objective

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| The hook | 5 |
| Part 1 · Name it | 10 |
| Part 2 · Name it | 10 |
| Part 3 · Name it | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Don't read the table. Point at "How we'll work with you" briefly.
-->

---

# The hook

<Activity minutes="3" kind="predict" title="Guess first">A question the room answers before anything is explained.</Activity>

<div v-click class="mt-5 text-center text-lg">The answer, and the idea it leads to.</div>

<!--
Take answers before revealing. Say what the hook shows, and what to say if most of the room
guesses one way.
-->

---
layout: section
part: "Part 1 · Name it"
---

# Part 1

## Name it

<!--
About 10 minutes: what this part covers.
-->

---

# A content slide

<Placeholder label="To write: one idea, with a worked example">

- The idea, in a sentence
- A concrete example from your organisation's kind of systems

</Placeholder>

<!--
What to say. Cite Google's SRE books with <SreRef> where they're the source.
-->

---

# Another content slide

<Placeholder label="To write: the idea applied" />

<Activity minutes="2" kind="pairs">An activity: the room applies the idea to its own systems.</Activity>

<!--
How to run the activity: the instruction, the timing, and what to listen for.
-->

---
layout: section
part: "Part 2 · Name it"
---

# Part 2

## Name it

<!--
About 10 minutes: what this part covers.
-->

---

# A content slide

<Placeholder label="To write: one idea, with a worked example" />

<!--
What to say.
-->

---

# Another content slide

<Placeholder label="To write: the idea applied" />

<Activity minutes="2" kind="pairs">An activity about systems and habits, never people.</Activity>

<!--
How to run the activity, and what to listen for.
-->

---
layout: section
part: "Part 3 · Name it"
---

# Part 3

## Name it

<!--
About 10 minutes: what this part covers.
-->

---

# A content slide

<Placeholder label="To write: one idea, with a worked example" />

<!--
What to say.
-->

---

# Another content slide

<Placeholder label="To write: the idea applied" />

<Activity minutes="2" kind="solo">An activity: each person writes one thing about their own team.</Activity>

<!--
How to run the activity, and what to listen for.
-->

{{WRAP_UP}}
# Try it this week

<Callout kind="key" title="Your turn">One small, specific task on their own service or team, doable in under an hour.</Callout>

<QrCode deck="{{SLUG}}/session-{{N}}" />

<!--
Why this task, and what people should bring back.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. A question about the first objective?" icon="i-carbon-help"><div v-click class="text-muted">The answer.</div></Card>
<Card title="2. A question about the second objective?" icon="i-carbon-help"><div v-click class="text-muted">The answer.</div></Card>
<Card title="3. A question about the third objective?" icon="i-carbon-help"><div v-click class="text-muted">The answer.</div></Card>
</div>

<!--
Ask each question, wait for answers, then reveal. A week later, send the questions again.
-->

---

# Further reading

<Placeholder label="To add: sources, with SreRef for Google's SRE books" />

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session {{N}} of {{SESSIONS}}

<!--
Likely questions, and suggested answers.
-->
