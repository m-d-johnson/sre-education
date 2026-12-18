---
theme: sre-education
title: "AI for SRE: AI in incident work"
module: "AI for SRE"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# AI in incident work

Where AI helps during and after an incident, and how to check what it tells you.

<!--
Session goal: by the end, people can say where AI helps in incident work and which decisions stay with people, check an AI's finding against the source data before acting on it, and review an AI-drafted postmortem for gaps, invented facts and blame.

Who it's for: anyone joining an on-call rotation (the On-call add-on), and SREs and platform engineers. Engineers who use an AI assistant to investigate their own service's problems will get the most from it. It assumes people have seen an incident, or Managing incidents session 1, but no knowledge of how AI models work.

The source for the module is chapter 21 of the SRE book's second edition, "How AI Supports SRE". The decks also draw on Google's published accounts of how its SREs use AI (see the further reading slide), the first edition's chapters on troubleshooting and postmortems, and research on automation. TODO (maintainers): check the slides against chapter 21 once someone on the team has read it; the decks don't quote it.
-->

---

# What you'll be able to do

<v-clicks>

- Say where AI helps in incident work, and which decisions stay with people
- Check an AI's finding against the source data before acting on it
- Review an AI-drafted postmortem for gaps, invented facts and blame

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".

Say early that the session is about any AI assistant, not one product. Where Ámbar's own tools matter, the slides say so.
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| The assistant is sure | 5 |
| Part 1 · Where AI helps | 10 |
| Part 2 · Asking your telemetry questions | 10 |
| Part 3 · Drafting the postmortem | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": department SREs can go through an AI assistant's findings, or an AI-drafted postmortem, with a team if the team asks.
-->

---

# The assistant is sure

<Activity minutes="3" kind="predict" title="Predict">You're paged at 14:10: booking errors are up. The AI assistant says "Root cause: the 14:02 deploy of the pricing service. Confidence: high." What do you do first?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="Roll back the 14:02 deploy" icon="i-carbon-undo" tone="muted" />
<Card title="Open the evidence it links to" icon="i-carbon-search" tone="muted" />
<Card title="Ask it to explain again" icon="i-carbon-chat" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">A rollback may well be right. Make that call because the evidence supports it, not because the assistant sounds sure.</div>

<!--
The scenario is illustrative, not an Ámbar incident. Take a vote by show of hands, then reveal.

There's no single right card, and say so. Mitigation comes first in an incident (Managing incidents covers it), and rolling back a recent deploy is usually cheap and reversible, so it can be a good first move even on thin evidence. Opening the evidence takes a minute and tells you whether the rollback is likely to help. Asking again is the weakest choice: a fluent second answer isn't new evidence.

What the hook sets up: an assistant's confidence is a statement about its own output, not about your system. The session is about using what AI does well (gathering and linking evidence quickly) while people keep the decisions.

Listen for people who say "it depends on whether a rollback is safe": that's the judgement the session wants to keep with people.
-->

---
layout: section
part: "Part 1 · Where AI helps"
---

# Part 1

## Where AI helps

<!--
About 10 minutes: what AI can take on in an incident, then who decides what.
-->

---

# Gathering evidence, faster

<div class="grid grid-cols-2 gap-4 mt-2 text-sm">
<Card v-click title="Enrich the alert" icon="i-carbon-alarm">What changed, related signals and similar past incidents, with links back to the source.</Card>
<Card v-click title="Suggest hypotheses" icon="i-carbon-idea">Likely causes, each with the check that would confirm or rule it out.</Card>
<Card v-click title="Keep the record" icon="i-carbon-notebook">A timeline from chat, alerts and deploys; handover notes; drafts of status updates.</Card>
<Card v-click title="Draft afterwards" icon="i-carbon-document">A first draft of the postmortem and its action items, for the team to rewrite.</Card>
</div>

<Callout v-click kind="key" title="What Google's SREs report">Tools that gathered and linked evidence for the on-call engineer cut mean time to mitigate for Google, by 10% in one A/B test.</Callout>

<!--
The four cards follow the uses Google describes in two published accounts: "AI in SRE: How Google is Engineering the Future of Reliable Operations" on sre.google (Papapanagiotou, Malesevic, Heiser and Meshenberg), and "How Google SRE is using agentic AI to improve operations" on the Google Cloud blog (Malesevic and Heiser, May 2026). The second edition's chapter 21 covers the same ground under "Situational Awareness" and "Continuous Preparedness". Google's second-edition announcement lists AI-assisted incident triage, postmortem generation and natural-language queries over telemetry.

The callout: the sre.google page says its "Incident Hypothesis" tool, which proposes a likely cause and the steps to verify it, gave "a 10% reduction in Mean Time to Mitigate", from an A/B test, and that investigation dashboards gave "a roughly 44% reduction" for the incidents they supported. These are Google's own figures, at Google's scale, with no published method. Don't present them as what Ámbar will see.

Note what the cards have in common: each one gathers, links or drafts. None of them decides. The alerting agent on the sre.google page "operates in a read-only mode", and "all findings are presented with links back to the source data".

For data engineers: the same uses apply to a failed pipeline run: what changed upstream, which runs failed the same way, a timeline of retries and backfills.
-->

---

# Who decides what

<div class="text-sm">

| Step in an incident | AI can | A person |
|---|---|---|
| Gather signals and recent changes | Collect them, read-only, with links | Opens the links that matter |
| Suggest causes | List hypotheses and a check for each | Chooses which to test |
| Choose a mitigation | Propose one from known playbooks | Decides, and authorises it |
| Make the change | Run an approved, typed tool, if allowed | Approves, and watches the result |
| Tell customers | Draft the update | Approves the wording |

</div>

<div v-click>

<Activity minutes="3" kind="pairs">Take one recent incident or a practice scenario. Which steps would you hand to an AI assistant today, and which would you keep? Why?</Activity>

</div>

<!--
The table follows Google's examples. In the Gemini CLI walkthrough on the Google Cloud blog ("How Google SREs Use Gemini CLI to Solve Real-World Outages", January 2026, a simulated outage) the assistant gathers context, picks a playbook and later writes the fix, but the engineer authorises the restart and reviews the code change before submitting it. The authors call the approach "Copilot, Not Autopilot". Session 2 goes into how much autonomy a tool can earn.

In the activity, take answers from two or three pairs. Listen for reasons, not just a list: "it's reversible", "it only reads", "customers see it". Those are the questions session 2 turns into levels of autonomy. If someone says they'd keep everything, ask what slows them down most during an incident: that's usually the gathering step, which is the safest to hand over.

Keep the activity about systems and steps. Don't ask anyone to describe their part in a past incident.
-->

---
layout: section
part: "Part 2 · Asking your telemetry questions"
---

# Part 2

## Asking your telemetry questions

<!--
About 10 minutes: what to check when an assistant answers a question about your metrics, logs or traces, then a worked example.
-->

---

# Plain-language questions, checkable answers

<div class="grid grid-cols-2 gap-4 mt-2 text-sm">
<Card v-click title="Read the query it ran" icon="i-carbon-search">The service, the filters, the time range and how it combined the numbers.</Card>
<Card v-click title="Open the source" icon="i-carbon-chart-line">The graph, the logs or the trace it summarised. Look at the shape yourself.</Card>
<Card v-click title="Ask what would rule it out" icon="i-carbon-help">Then check that too. A cause should explain when the problem started and where.</Card>
<Card v-click title="Timing isn't cause" icon="i-carbon-time">A change just before the errors is a lead to test, not the answer.</Card>
</div>

<Placeholder v-click label="To add: which AI tools Ámbar's teams can use with incident data">

- TODO (maintainers): the tools teams can use (the Ámbar AI skill reads Datadog through the Datadog MCP), and what data may be sent to them

</Placeholder>

<!--
The checks come from troubleshooting practice, not from AI. Chapter 12 of the SRE book ("Effective Troubleshooting") lists common pitfalls, including mistaking correlation for causation, and teaches testing a hypothesis by looking for evidence that would disprove it. Asking an assistant a question in plain words is fast; the answer is only as good as the query behind it.

The sre.google page on AI in SRE says its alerting agent focuses on "verifiable facts and evidence-based insights rather than speculative conclusions", with links back to the source data. Ask for the same from any assistant you use: if it can't show you the query or the source, treat the answer as a hypothesis.

What's confirmed about Ámbar: the Ámbar AI skill uses the Datadog MCP, so it can read your metrics and monitors. TODO (maintainers): which other AI tools teams can use with incident data, and the policy on what data (above all personal data and customer details) may be sent to an AI provider.
-->

---

# Did the 14:02 deploy cause it?

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

### The assistant's answer (illustrative)

> "Yes. Booking errors rose from 0.2% to 3.1% after the 14:02 pricing deploy."

<div class="text-muted mt-2">Query it ran: errors ÷ requests for the booking service, region eu-west only, 13:55 to 14:20.</div>

</div>
<div>

| Time | Quote error rate |
|---|---|
| 13:55 | 0.2% |
| 13:58 | 1.4% |
| 14:02 (deploy) | 2.6% |
| 14:10 | 3.1% |

</div>
</div>

<div v-click>

<Activity minutes="3" kind="pairs">What would you check before you believe the answer?</Activity>

</div>

<div v-click class="mt-3 text-sm">Errors started at 13:58, before the deploy · one region only · a seven-minute baseline.</div>

<!--
A worked example. The service, numbers and region are illustrative, not Ámbar's.

Give pairs the full three minutes, then reveal the last line. What to listen for:

- The errors began at 13:58, four minutes before the deploy. The deploy may have made things worse, but it didn't start them.
- The query looked at one region. Is the problem in every region, or only this one? If only this one, a region-wide cause (a dependency, the network) is more likely than a deploy that went everywhere.
- The baseline is seven minutes. Is 0.2% normal for this time of day? Compare with the same hour yesterday.

The assistant's sentence was true as far as it went: errors did rise after 14:02. The mistake is in the question it answered and the data it chose. That's why reading the query matters more than reading the summary.

If someone asks "would a better model have got it right?": maybe, and the checks still take a minute. The point is that the person acting on the answer can see what it rests on.
-->

---
layout: section
part: "Part 3 · Drafting the postmortem"
---

# Part 3

## Drafting the postmortem

<!--
About 10 minutes: what an AI draft can and can't know, then reviewing one.
-->

---

# A draft is a start

<div class="grid grid-cols-2 gap-6 mt-2 text-sm">
<div>

### What a draft gets from the record

<v-clicks>

- A timeline from alerts, deploys and the incident chat
- Graphs and numbers for the impact, with their sources
- A first list of action items

</v-clicks>

</div>
<div>

### What only the team knows

<v-clicks>

- What people knew at the time, and why they chose what they did
- Contributing factors that left no trace in the telemetry
- Where you got lucky

</v-clicks>

</div>
</div>

<Callout v-click kind="key" title="AI drafts; you decide">The team owns the postmortem. Its department's SRE can review it with them, if they ask.</Callout>

<!--
Google describes agents that "automatically create drafts of incident postmortems" (Google Cloud blog, May 2026), and the Gemini CLI walkthrough generates a postmortem from the incident's chat, metrics and logs, then files the action items. Both are drafts that people finish.

The right-hand column is what makes a postmortem worth writing. Chapter 15 of the SRE book ("Postmortem Culture") says a blameless postmortem "assumes that everyone involved in an incident had good intentions and did the right thing with the information they had". An AI reading the record sees actions, not the information people had or the reasons they acted. If the draft fills that gap, it guesses.

This curriculum's own postmortem-drafter skill is built this way: it drafts from Datadog and GitHub, writes nothing to any tool, and says the team owns the draft. Mention it for teams that want a starting point.

"AI drafts; you decide" is Ámbar's confirmed position for the AI skill: the team owns what the AI produces.
-->

---

# Review the draft

<div class="text-sm bg-surface p-3">

**Postmortem draft (AI-generated, illustrative)**

- 14:06 The on-call engineer ignored the first alert.
- **Root cause:** a bad deploy.
- **Impact:** about 1,200 customers couldn't book a tour.
- **Action item:** be more careful when deploying.

</div>

<div v-click>

<Activity minutes="3" kind="pairs">What would you change before this goes to review?</Activity>

</div>

<!--
The draft is illustrative and written to have problems. Give pairs three minutes, then take one problem from each of three or four pairs.

What to listen for:

- "Ignored the first alert" blames a person and guesses at intent. What does the record show? Perhaps the alert arrived during another page, or didn't say which service. Rewrite it as what the system allowed: "The first alert didn't say which service was affected."
- "A bad deploy" isn't deep enough. Chapter 15's review questions include "Was the root cause sufficiently deep?" What in the deploy, and why did testing and the rollout not catch it? (And part 2's example: did the deploy start it at all?)
- "About 1,200 customers" has no source. Where did the number come from? A draft can produce a plausible figure that no query supports: ask for the query, or take it out.
- "Be more careful" isn't an action. A good action item is a change to the system, with an owner and a date.

If time allows, ask: which of these would you have caught if you'd written it yourself? The blame and the shallow cause, perhaps; the invented figure is the one AI makes more likely.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Ask what an AI tool may read and change, and how a wrong answer would be caught, before asking how fast it is |
| **Engineering managers** | Give the team time to review AI-drafted postmortems properly: the draft saves the typing, not the thinking |
| **Software engineers** | Read the query behind the answer, and open the source before you act on it |
| **Data engineers** | Check an AI's answer covers every partition, region or run it claims to |
| **SREs and platform engineers** | Choose and build tools that link every finding to its source data |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Take your service's most recent alert. Ask an AI assistant your team can use what changed around it, then check each claim against the source. Note one it got right and one you couldn't check.</Callout>

<QrCode deck="ai-for-sre/session-1" />

<!--
If the team has no AI assistant it can use with its service's data, the task becomes: write down which tool you'd want and what it would need to read. Bring it to session 2.

TODO (maintainers): link to how teams get access to the Ámbar AI skill and the Datadog MCP, and to the policy on what data may be sent to AI tools.

Department SREs can go through the results with the team, if asked.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Which incident steps are safest to hand to an AI assistant?" icon="i-carbon-help"><div v-click class="text-muted">Read-only ones: gathering signals and recent changes, suggesting hypotheses, keeping the timeline, drafting.</div></Card>
<Card title="2. An assistant says a deploy caused the errors. Name two things to check." icon="i-carbon-help"><div v-click class="text-muted">Any two of: the query it ran (service, filters, time range), when the errors started, whether every region is affected, and what normal looks like.</div></Card>
<Card title="3. What can't an AI-drafted postmortem know from the record?" icon="i-carbon-help"><div v-click class="text-muted">What people knew and why they chose what they did, factors with no trace in the telemetry, and where you got lucky.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book-2e" ch="21" title="How AI Supports SRE" />

<SreRef book="sre-book" ch="12" slug="effective-troubleshooting" title="Effective Troubleshooting" />

<SreRef book="sre-book" ch="15" slug="postmortem-culture" title="Postmortem Culture: Learning from Failure" />

<div class="mt-4 text-sm">

Google's accounts: [AI in SRE on sre.google](https://sre.google/resources/practices-and-processes/ai-engineering-reliable-operations/) · [How Google SRE is using agentic AI](https://cloud.google.com/blog/products/devops-sre/how-google-sre-is-using-agentic-ai-to-improve-operations) · [How Google SREs use Gemini CLI in outages](https://cloud.google.com/blog/topics/developers-practitioners/how-google-sres-use-gemini-cli-to-solve-real-world-outages)

</div>

<!--
An appendix: share it in the follow-up email. Chapter 21 of the second edition isn't free online; the link goes to the book's page at O'Reilly. The first-edition chapters are free on sre.google. The three Google pages describe Google's own tools, some of which only exist inside Google: read them for the ideas and the safety controls, not as products to copy.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · AI in incident work

<!--
Likely questions:

- "Will AI replace on-call?" Google's accounts describe AI taking on more of the investigation and some mitigations, with people approving changes for higher-risk services. Session 2 covers how much autonomy a tool should have, and how it earns more.
- "Which AI tool should we use?" Say what's confirmed (the Ámbar AI skill, with the Datadog MCP) and that the full list is still to be added. Don't recommend a product.
- "Can I paste logs into a public chatbot?" Not until you know the policy on what data may leave Ámbar: it's a TODO (maintainers) on slide 9. Logs often hold personal data.
- "Isn't checking everything slower than doing it myself?" Sometimes. Opening the linked source usually takes less time than gathering it yourself would, and the checks on slide 9 take a minute.
-->