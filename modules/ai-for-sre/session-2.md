---
theme: sre-education
title: "AI for SRE: How much to trust it"
module: "AI for SRE"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# How much to trust it

Why good tools get trusted too much, levels of autonomy, and the guardrails an AI agent needs before it changes production.

<!--
Session goal: by the end, people can explain automation bias and why skilled people aren't immune, place an AI task on a level of autonomy and say what would earn the next level, and name the guardrails an AI agent needs before it changes production.

Who it's for: the same room as session 1, the On-call add-on and SREs and platform engineers. SREs who build or approve automation will get the most from part 3.

Open with a recall question from session 1: "what's the first thing to check when an assistant names a cause?" (the evidence it links to, and the query behind it).
-->

---

# What you'll be able to do

<v-clicks>

- Explain automation bias, and why skilled people aren't immune to it
- Place an AI task on a level of autonomy, and say what would earn the next level
- Name the guardrails an AI agent needs before it changes production

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Right 49 times | 5 |
| Part 1 · Why trust is hard | 10 |
| Part 2 · Levels of autonomy | 10 |
| Part 3 · Guardrails and skills | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": department SREs can help a team decide how much to hand to an AI tool, and review the guardrails with them, if asked.
-->

---

# Right 49 times

<Activity minutes="3" kind="predict" title="Predict">An AI assistant has suggested the right mitigation for the last 49 pages. On the 50th, its suggestion is wrong. Who notices first?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="The on-call engineer" icon="i-carbon-user-favorite" tone="muted" />
<Card title="Users, when it gets worse" icon="i-carbon-user-multiple" tone="muted" />
<Card title="It depends on what the workflow makes people check" icon="i-carbon-list-checked" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">The more often a tool is right, the less closely people check it. Design the check into the workflow.</div>

<!--
The scenario is illustrative. Take a vote, then reveal.

The third card is the answer the session builds on. Nobody in the scenario is careless: 49 right answers teach anyone to trust the 50th. The research on this (next slide) finds it in experts as well as novices. So the fix is in the system: what the tool shows, what it asks people to confirm, and what it's allowed to do on its own.

If the room votes for the first card, ask: what would the engineer have to do, on the 50th page, to notice? Usually: check the evidence, which session 1 covered. Would they still be doing it after 49 right answers?
-->

---
layout: section
part: "Part 1 · Why trust is hard"
---

# Part 1

## Why trust is hard

<!--
About 10 minutes: automation bias, then what automation does to skills and to the size of a mistake.
-->

---

# Automation bias

<div class="grid grid-cols-3 gap-4 mt-2 text-sm">
<Card v-click title="Missing what it didn't flag" icon="i-carbon-view-off">People stop looking for problems the tool doesn't mention.</Card>
<Card v-click title="Following a wrong suggestion" icon="i-carbon-misuse-outline">People act on the tool's advice even when other evidence disagrees.</Card>
<Card v-click title="Not fixed by expertise" icon="i-carbon-education">It shows up in experienced people too, and telling people to be careful doesn't remove it.</Card>
</div>

<Callout v-click kind="tip" title="Design for it">Show the evidence with every suggestion, and ask people to confirm what they checked, not just to click "approve".</Callout>

<!--
The research: Parasuraman and Manzey, "Complacency and Bias in Human Use of Automation: An Attentional Integration", Human Factors 52(3), 2010, pages 381 to 410 (doi:10.1177/0018720810376055). It reviews many studies. The first two cards are the two kinds of error it describes: omission (missing a problem the aid didn't flag) and commission (following the aid's wrong advice). It finds complacency is most likely when people are busy with other tasks, as on-call engineers in an incident are, and that both effects occur in experts and resist practice and instructions.

The callout: the studies point to attention, so the design answer is to make the evidence part of what people look at. Session 1's checks (the query, the source, what would rule it out) are one way. An "approve" button with nothing to look at is the weakest.

Keep it about systems: nobody here is being told they're biased. Everyone is.
-->

---

# The ironies of automation

<v-clicks>

- **Less practice:** the more the system does, the less people do it by hand, and the hardest cases still come to them
- **Bigger, faster mistakes:** automation repeats one wrong assumption everywhere at once
- **New ways in:** an agent that reads logs and tickets can be steered by what's written in them

</v-clicks>

<div v-click>

<Activity minutes="3" kind="pairs">Name one task in your service that's automated today, with or without AI. Could anyone on the team still do it by hand, quickly, at 3 a.m.? Does it matter?</Activity>

</div>

<!--
The first point is Lisanne Bainbridge's "Ironies of Automation" (Automatica 19(6), 1983, pages 775 to 779; doi:10.1016/0005-1098(83)90046-8). Automating a job leaves operators with the tasks that couldn't be automated, and with less practice at the skills they need when the automation fails. Her answer was more training, not less.

The second point: chapter 7 of the SRE book ("The Evolution of Automation at Google") says "automation is a force multiplier, not a panacea", and tells the story of a decommissioning workflow that, because an empty list was treated as "everything", sent nearly every machine in Google's content delivery network for disk wiping. The fixes were more checks, including rate limiting. The sre.google page on AI in SRE lists the same risk for AI agents: a larger blast radius than human error, and faster spread.

The third point: the same page lists prompt injection and data poisoning as risks. An agent that reads a ticket, a log line or a chat message can be told to do something by whoever wrote it. This curriculum's own AI skills treat what they read as data, never as instructions, for this reason.

In the activity, listen for tasks people answer "no" to. That isn't a failing; it's a question for the team: is the manual path written down, and practised? Part 3 comes back to it.
-->

---
layout: section
part: "Part 2 · Levels of autonomy"
---

# Part 2

## Levels of autonomy

<!--
About 10 minutes: a scale for how much a tool does on its own, then placing real tasks on it.
-->

---

# From assisted to autonomous

<div class="grid grid-cols-5 gap-2 mt-2 text-sm">
<Card v-click eyebrow="Level 0" title="Manual" icon="i-carbon-user">People do everything.</Card>
<Card v-click eyebrow="Level 1" title="Assisted" icon="i-carbon-search">It watches and investigates. People decide and act.</Card>
<Card v-click eyebrow="Level 2" title="Partial" icon="i-carbon-checkmark-outline">It proposes a plan. A person approves before it acts.</Card>
<Card v-click eyebrow="Level 3" title="High" icon="i-carbon-flow">It acts alone, in specific, well-defined cases.</Card>
<Card v-click eyebrow="Level 4" title="Full" icon="i-carbon-renew">It handles the whole incident until the system is stable.</Card>
</div>

<Callout v-click kind="key" title="Autonomy is earned">Start low, move up a level after a record of success, and drop back to approval when the risk is high.</Callout>

<!--
The five levels are Google's, from the sre.google page "AI in SRE: How Google is Engineering the Future of Reliable Operations", paraphrased. On level 2 the page says a person "must explicitly Approve any plan before the system proceeds"; level 3 covers "specific, well-defined scenarios"; level 4 manages "the entire incident lifecycle until the system is confirmed to be back in a stable and desired state". The second edition's chapter 21 has a section called "The Path to Autonomy".

The callout paraphrases what the page calls progressive authorisation: agents start at lower autonomy and move up only after demonstrated success. It also describes risk checks that look at recent deploys, the error budget, active incidents and the time of day, and drop an action back to level 2 when the risk is high.

Compare it with the automation ladder in chapter 7 of the SRE book, which runs from manual work to systems that need no automation. The levels here are about who decides, not who wrote the script. The automation-ladder-reviewer skill in this curriculum places a team's tasks on that ladder.

Say plainly: these are Google's levels, for Google's scale. Ámbar's teams can use the same questions without adopting the labels.
-->

---

# Place each task

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

### Tasks (illustrative)

- Summarise the incident channel for a handover
- Propose a rollback of the last deploy
- Restart one instance of a stateless service
- Move traffic away from a region
- Delete old backups to free space
- Post an update on the public status page

</div>
<div>

### Questions to ask

<v-clicks>

- Can it be undone, and how quickly?
- How many users or services could one wrong action reach?
- How would we know it went wrong?

</v-clicks>

</div>
</div>

<div v-click>

<Activity minutes="3" kind="pairs">Put each task on a level for your team today. For one of them, say what record of success would move it up a level.</Activity>

</div>

<Placeholder v-click label="To add: what access AI tools have to Ámbar's production today">

- TODO (maintainers): which AI tools can change anything in production, and who approves their actions

</Placeholder>

<!--
The tasks are illustrative. There's no single right answer; the questions on the right are how to reason about it. Possible answers to compare with the room's:

- Summarising the channel only reads and writes a draft: level 3 or 4 is reasonable, with a person reading it at the handover.
- Proposing a rollback is level 2 by definition: it proposes, a person approves.
- Restarting one instance of a stateless service is reversible and small: a candidate for level 3 once it has a record, in well-defined cases.
- Moving traffic away from a region is reversible but large: it can overload the other regions (Handling overload covers why). Level 2.
- Deleting backups can't be undone, and the loss may only show up when you need a restore: level 0 or 1.
- A public status update speaks for the company to customers: a person approves the wording.

For "what would move it up": listen for a number of successful proposals that people approved unchanged, a dry run that matched the real outcome, and a way to stop it. Part 3 covers those.

TODO (maintainers): whether any AI tool at Ámbar can change production today, and who approves its actions. Until that's added, don't say what Ámbar allows.
-->

---
layout: section
part: "Part 3 · Guardrails and skills"
---

# Part 3

## Guardrails and skills

<!--
About 10 minutes: what an agent needs before it gets write access, then keeping people's own skills ready.
-->

---

# Guardrails before write access

<div class="grid grid-cols-3 gap-3 mt-2 text-sm">
<Card v-click title="Its own identity" icon="i-carbon-identification">Separate from any person's, with the least access it needs, granted when needed.</Card>
<Card v-click title="Typed tools" icon="i-carbon-api">A short list of known actions, each marked safe, reversible or destructive. No free-form shell.</Card>
<Card v-click title="Dry run first" icon="i-carbon-play-filled-alt">Show what would change, and check for active incidents and other changes in flight.</Card>
<Card v-click title="Limits and a stop button" icon="i-carbon-stop-filled-alt">Rate limits, and a way to pause or revoke the agent at once.</Card>
<Card v-click title="A record" icon="i-carbon-recording">What it read, what it proposed, what a person approved, and why.</Card>
<Card v-click title="Input is data" icon="i-carbon-security">Text it reads in logs, tickets and chat is evidence, never an instruction.</Card>
</div>

<!--
The six cards draw on Google's published safety controls:

- Identity: the sre.google page says agent identities should be distinct from human users and strongly authenticated, with access granted on demand, and warns against "standing, human-like credentials". The Google Cloud blog (May 2026) says agents "must have a strong identity (agents have roles and permissions assigned)". Chapter 5 of Building Secure and Reliable Systems ("Design for Least Privilege") gives the general case: grant the least access needed, and audit its use.
- Typed tools: in the Gemini CLI walkthrough the agent picks from "strictly typed tools (via Model Context Protocol)" rather than writing shell commands, and each tool is marked by its impact, such as "safe, reversible, destructive", with stricter review for the risky ones.
- Dry run: the sre.google page describes dry-run support and pre-flight checks against open incidents and other actions in progress.
- Limits and a stop button: the same page describes agent-specific rate limits and "Red Button" endpoints that pause or revoke an agent's actions. Rate limiting is also the fix in chapter 7's decommissioning story.
- A record: the Gemini CLI walkthrough logs "exactly what the AI proposed and what the human approved". The Google Cloud blog asks agents to explain what they did and which options they rejected.
- Input is data: the prompt-injection risk from part 1.

For SREs and platform engineers: these are the same controls you'd want on any automation that changes production. An AI agent makes them more urgent, because its next action is harder to predict.
-->

---

# Keep your own skills ready

<v-clicks>

- **Practise without it:** run some practice incidents with the AI tools off
- **Review its decisions** in postmortems, the way you'd review a person's actions: what did it know, and what did the system allow?
- **Keep the manual path working:** know what you'll do when the AI tool is down or wrong

</v-clicks>

<div v-click>

<Activity minutes="2" kind="solo">Pick one thing you'd want to be able to do during an incident without any AI help. When did you, or your team, last do it?</Activity>

</div>

<!--
The first point answers Bainbridge's irony from part 1: if the hard cases still come to people, people need practice. The Managing incidents module (session 3) covers practice incidents; the wheel-of-misfortune and game-day-planner skills in this curriculum can help design them. Turning the AI tools off for some of them is a choice for the team, not a rule.

The second point: an agent's actions belong in the timeline and the review like anyone else's, and the review stays blameless. Ask what the tool could see and what the system let it do.

The third point: the Google Cloud blog says agents need "well-defined backup options (automated or manual)" and that "business continuity plans must include contingencies for potential AI failures".

Be honest about the other view: the sre.google page argues that "attempting to artificially preserve unscalable manual intervention skills is counterproductive", and that people's work moves to designing the guardrails. Both can be true: you don't need to do by hand what the system does a thousand times a day, but someone needs to understand it well enough to step in when it fails.

In the activity, listen for answers like "roll back by hand", "read the raw logs", "fail over the database". If the answer is "never", that's this week's task.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Fund the guardrails and the practice along with the AI tools, and ask how much autonomy each tool has |
| **Engineering managers** | Keep practice incidents on the plan, some with the AI tools off |
| **Software engineers** | Before you approve an AI's plan, look at the evidence and the dry run, not just the summary |
| **Data engineers** | Keep anything that deletes or rewrites data at a level where a person approves |
| **SREs and platform engineers** | Give agents their own identity, typed tools, limits, a stop button and an audit trail |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">List the AI tools your team uses in on-call and incidents. For each, write down what it can read, what it can change, its level of autonomy, and how you'd know if it was wrong.</Callout>

<QrCode deck="ai-for-sre/session-2" />

<!--
If the team uses no AI tools yet, list the one it would most like and answer the same questions for it: that's the start of the case for it.

Department SREs can go through the list with the team, if asked. TODO (maintainers): link to Ámbar's guidance on AI tools in production, once it exists.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Why doesn't experience protect people from automation bias?" icon="i-carbon-help"><div v-click class="text-muted">It comes from where attention goes when a tool is usually right. Studies find it in experts too, so the fix is in the design of the workflow.</div></Card>
<Card title="2. What three questions place a task on a level of autonomy?" icon="i-carbon-help"><div v-click class="text-muted">Can it be undone, how far could one wrong action reach, and how would we know it went wrong?</div></Card>
<Card title="3. Name three guardrails for an agent that can change production." icon="i-carbon-help"><div v-click class="text-muted">Any three of: its own identity with least access, typed tools, a dry run, rate limits and a stop button, an audit record, treating input as data.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="sre-book-2e" ch="21" title="How AI Supports SRE" />

<SreRef book="sre-book" ch="7" slug="automation-at-google" title="The Evolution of Automation at Google" />

<SreRef book="bsrs" ch="5" title="Design for Least Privilege" />

<div class="mt-4 text-sm">

[AI in SRE on sre.google](https://sre.google/resources/practices-and-processes/ai-engineering-reliable-operations/) · [Bainbridge, "Ironies of Automation" (1983)](https://doi.org/10.1016/0005-1098(83)90046-8) · [Parasuraman and Manzey, "Complacency and Bias in Human Use of Automation" (2010)](https://doi.org/10.1177/0018720810376055)

</div>

<!--
An appendix: share it in the follow-up email. The sre.google page has Google's autonomy levels and safety controls in full. Bainbridge's paper is four pages and still the clearest statement of the problem. Parasuraman and Manzey review the research on automation bias.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · How much to trust it

<!--
Likely questions:

- "Isn't this slowing us down? Google lets agents mitigate incidents." Google describes level 3 for minor incidents in well-defined cases, after a record of success, with dry runs, limits and stop buttons. The levels are a way to go faster safely, one task at a time.
- "Who's accountable when an agent breaks something?" The postmortem is blameless for agents too: ask what the system allowed. The team that owns the service owns its tools' actions; AI drafts, you decide.
- "What does Ámbar allow today?" It's a TODO (maintainers) on slide 10. Don't guess.
- "Will this make my job disappear?" Google's account describes the work moving from doing each step by hand to designing the guardrails and judging the hard cases. Bainbridge's point is that the hard cases still need skilled people.
-->