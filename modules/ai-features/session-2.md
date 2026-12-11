---
theme: sre-education
title: "Reliability of AI features: Changing and running an AI feature"
module: "Reliability of AI features"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Changing and running an AI feature

How to change models and prompts safely, degrade instead of failing, and plan for capacity, cost and misuse.

<!--
Session goal: by the end, people can treat a change to a model, a prompt or the data a feature reads as a release with an evaluation before it ships, design fallbacks so an AI feature degrades instead of failing, and plan for capacity, cost and misuse before launch.

Who it's for: the same room as session 1. It builds on session 1's quality SLI and evaluation set, but stands alone: slide 7 recaps what an evaluation set is.

Where it comes from: chapter 20 of the second edition of Google's SRE book, "How SRE Supports AI", which has sections on launching an AI feature, qualifying new models, evaluating AI workflows, capacity, and security; the first edition and the workbook for canarying and overload; Building Secure and Reliable Systems for least privilege. The second edition isn't free online: the slides paraphrase it and cite it, and never copy from it.
-->

---

# What you'll be able to do

<v-clicks>

- Treat a change to a model, a prompt or its data as a release, evaluated before it ships
- Design fallbacks so an AI feature degrades instead of failing
- Plan for capacity, cost and misuse before launch

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".

Ask who did session 1's "Try it this week": the one sentence on what a good answer means, and one check. Those are the start of this session's evaluation set.
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| A one-line prompt change | 5 |
| Part 1 · Every change is a release | 10 |
| Part 2 · Degrade, don't fail | 10 |
| Part 3 · Capacity, cost and misuse | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": a department SRE can review an AI feature's launch plan with the team, if asked.

Acme isn't Google: Google qualifies models on its own accelerator fleet. The practices here are the same idea at Acme's scale.
-->

---

# A one-line prompt change

<Activity minutes="3" kind="predict" title="Predict">A team changes one line of the claims assistant's prompt. The 20 examples they tried by hand all look better. How should it reach users?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="Ship it: it worked on every example" icon="i-carbon-rocket" tone="muted" />
<Card title="Release it to a few users first" icon="i-carbon-user-multiple" tone="muted" />
<Card title="Score it on a fixed evaluation set, then release it to a few users" icon="i-carbon-list-checked" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">A prompt is part of the feature's code. Twenty examples someone chose are a small test, and the answers vary from run to run.</div>

<!--
The scenario is illustrative. Take a vote, then reveal.

The third card is the session's answer, and the second is half of it. Hand-picked examples tend to be the cases the change was written for, so they show the change helps there and say nothing about the cases it might break. Because outputs vary, a single run on each example can also look better by chance.

A fixed evaluation set, scored the same way each time and compared with the current prompt, shows whether answers got better overall. Releasing to a few users first shows what the set can't: real inputs, real latency, real cost.

Chapter 20 of the second edition has sections on launching an AI feature and on evaluating AI workflows, which make the same case.
-->

---
layout: section
part: "Part 1 · Every change is a release"
---

# Part 1

## Every change is a release

<!--
About 10 minutes: what counts as a change, then how to release one.
-->

---

# What counts as a change

<div class="grid grid-cols-3 gap-3 mt-2 text-sm">
<Card v-click title="The model" icon="i-carbon-model-alt">A new version from the provider, or a different model.</Card>
<Card v-click title="The prompt" icon="i-carbon-document">The template and the instructions around the user's input.</Card>
<Card v-click title="The data it reads" icon="i-carbon-data-base">Documents, a search index, reference tables.</Card>
<Card v-click title="Settings" icon="i-carbon-settings">Output limits, temperature, timeouts.</Card>
<Card v-click title="Tools it can use" icon="i-carbon-tool-kit">What an agent is allowed to look up or do.</Card>
<Card v-click title="Checks and filters" icon="i-carbon-filter">What's blocked, and what counts as a valid answer.</Card>
</div>

<Callout v-click kind="key" title="Version each one">Keep them in version control where you can, and record which versions served each answer.</Callout>

<!--
Any of these can change the answers as much as a code change. Several don't go through the usual code release at all, which is why they catch teams out.

- The model: providers update and retire models. Pinning a version (session 1) means the change happens when you choose, through this process.
- The data: for a feature that looks up documents before answering, a new index or a change in the pipeline that builds it changes the answers. Data engineers: this is your release too.
- Settings and filters are configuration; Releasing safely covers configuration changes as releases.

Chapter 20 of the second edition describes Google qualifying new models and architectures before they serve users, as part of the product's lifecycle.

The callout follows session 1: recording the versions on every call is what lets you tie a drop in quality to a change.
-->

---

# Evaluate, then release a little at a time

<div class="grid grid-cols-3 gap-4 mt-2 text-sm">
<Card v-click title="1. Evaluate" icon="i-carbon-list-checked" eyebrow="Before release">Run the fixed set on the current and the new version. Compare quality, length and cost.</Card>
<Card v-click title="2. Canary" icon="i-carbon-user-multiple" eyebrow="A few users">Compare the quality SLI, latency and cost with everyone else's.</Card>
<Card v-click title="3. Roll out" icon="i-carbon-undo" eyebrow="Everyone">Keep the previous version ready, so going back is a setting, not a rebuild.</Card>
</div>

<div v-click>

<Activity minutes="3" kind="pairs">The new prompt scores better on the evaluation set, and its answers are much longer (illustrative). What would you check before releasing it?</Activity>

</div>

<!--
A worked example of the release, using the prompt change from the hook.

1. Evaluate: an evaluation set is a fixed collection of real inputs, with personal data removed, and criteria for a good answer. Run it on the current and the new version and compare them, rather than against a fixed pass mark: the question is "is it better?". Run each input more than once if answers vary a lot.
2. Canary: Releasing safely and the workbook's chapter on canarying cover how. For an AI feature, compare the quality SLI as well as errors and latency. Quality is measured on a sample, so the canary may need to run longer to collect enough answers.
3. Roll out: with the prompt and model version in configuration, rolling back is quick.

In the activity, listen for: latency (longer answers take longer), cost (more tokens), whether answers now hit the output limit and get cut off, and whether users want longer answers at all. If someone says "ask the product manager", that's a good answer: length is a product decision.
-->

---
layout: section
part: "Part 2 · Degrade, don't fail"
---

# Part 2

## Degrade, don't fail

<!--
About 10 minutes: fallbacks, then limits that protect the feature and everyone else.
-->

---

# A ladder of fallbacks

<div class="grid grid-cols-5 gap-2 mt-2 text-sm">
<Card v-click title="Retry once" icon="i-carbon-renew">Within the request's deadline.</Card>
<Card v-click title="Another model" icon="i-carbon-model-alt">Smaller, cheaper or from another provider.</Card>
<Card v-click title="A stored answer" icon="i-carbon-data-base">Cached or worked out in advance.</Card>
<Card v-click title="A path without AI" icon="i-carbon-flow">Rules, search or a form.</Card>
<Card v-click title="Say so" icon="i-carbon-information">Tell the user, and let them carry on.</Card>
</div>

<Callout v-click kind="key" title="Choose with the product manager, before launch">Which fallback is good enough is a product decision. It also decides how available the feature can be.</Callout>

<!--
Go through the rungs from top to bottom: each gives a little less, and each depends less on the model.

- Retry once: only within the deadline, and not on rate-limit errors without waiting. Retries multiply load on a provider that's already struggling: Handling overload and the SRE book's chapter on cascading failures cover why.
- Another model: answers will differ, so put the fallback model through the same evaluation set.
- A stored answer: works where many users ask the same thing, or where answers can be prepared in a batch job.
- A path without AI: the claims handler opens the documents and reads them, as before the assistant. Keep it working.
- Say so: an honest "the summary isn't available, here are the documents" keeps trust better than a slow failure or a wrong answer.

The callout ties back to Dependencies and journey SLOs: a fallback that doesn't need the model is how a feature can be more available than the model.
-->

---

# Limits that protect everyone

<v-clicks>

- **A deadline for every call:** cap the output length, so a long answer can't run past it
- **A share of the quota for each feature:** so one feature can't use up everyone's
- **Background work waits first:** batch jobs and enrichment yield to users
- **Stop calling a failing model for a while:** fall back, then try again later

</v-clicks>

<div v-click>

<Activity minutes="3" kind="pairs">Your provider starts rejecting calls at the busiest hour. List your AI calls: which keep going, and which wait?</Activity>

</div>

<!--
These are the overload practices from Handling overload, applied to a model.

- Deadlines: time grows with the length of the answer, so a cap on output length is also a cap on time.
- Quota shares: if several features share one provider account, they share its limits. TODO (maintainers): whether Acme's features share provider accounts and quotas.
- Background work: chapter 21 of the first edition ("Handling Overload") describes giving requests a criticality, and dropping the least critical first. A batch job that summarises yesterday's documents can wait; a handler waiting for an answer can't.
- The last bullet is the pattern often called a circuit breaker.

In the activity, prompt data engineers to list pipeline jobs that call a model; they're usually the first to wait. Listen for whether pairs know which calls are user-facing. If they don't, recording a feature name on each call (session 1) is the fix.
-->

---
layout: section
part: "Part 3 · Capacity, cost and misuse"
---

# Part 3

## Capacity, cost and misuse

<!--
About 10 minutes: planning capacity and cost, then treating misuse as a reliability risk.
-->

---

# Capacity and cost

<div class="grid grid-cols-2 gap-4 mt-2 text-sm">
<Card v-click title="If you call a hosted model" icon="i-carbon-cloud">Capacity is the quota you have. Forecast tokens a minute at peak, and ask for more before you launch.</Card>
<Card v-click title="If you host a model" icon="i-carbon-chip">Capacity is accelerators: scarce, slow to get and costly to leave idle.</Card>
</div>

<div class="mt-3">

<v-clicks>

- **Forecast in tokens,** not requests: requests at peak × tokens per request
- **Watch cost per good answer,** next to latency and quality

</v-clicks>

</div>

<Placeholder v-click label="To add: how Acme gets model capacity, and who owns the cost">

- TODO (maintainers): how quotas are requested, and how AI cost is reported to teams

</Placeholder>

<!--
Chapter 20 of the second edition spends much of its length on capacity, because Google runs its own accelerator fleet: how well the accelerators are used, scheduling, managing the fleet centrally, and power. Google's scale isn't Acme's, but two ideas carry over.

- Forecast in tokens: a request with a long document in its prompt can use many times the tokens of a short one. Capacity planning's method applies: forecast demand, add headroom, and check the forecast against what happened.
- Cost per good answer: a change that makes answers better and twice as long may be worth it or not. Seeing cost next to quality makes that a decision rather than a surprise on the bill.

If Acme hosts models itself, the Capacity planning module applies directly, with accelerators as the resource.

TODO (maintainers): whether Acme calls hosted models, hosts its own or both; how teams request more quota; and how AI costs are reported. Remove the card that doesn't apply.
-->

---

# Misuse is a reliability risk

<div class="grid grid-cols-2 gap-3 mt-2 text-sm">
<Card v-click title="Instructions hidden in the input" icon="i-carbon-warning-alt">A document or message tells the model to do something else. Treat the model's output as untrusted input.</Card>
<Card v-click title="Too much power" icon="i-carbon-locked">Give an agent's tools least privilege. A person approves actions that can't be undone.</Card>
<Card v-click title="Leaking data" icon="i-carbon-security">The answer repeats something the user shouldn't see. Fetch only what this user may read.</Card>
<Card v-click title="Unbounded use" icon="i-carbon-meter">Huge inputs or endless calls run up cost and use the quota. Limit both.</Card>
</div>

<div v-click>

<Activity minutes="2" kind="solo">List what your AI feature can read and what it can change. If an attacker wrote its output, which would you take away?</Activity>

</div>

<!--
These four are from the OWASP Top 10 for LLM Applications, the OWASP Gen AI Security Project's list of risks for features built on language models (named here by topic, since the numbering changes between editions). They're reliability risks as much as security ones: each can make the feature give wrong answers, take wrong actions or stop working.

- Instructions hidden in the input are usually called prompt injection. No prompt wording fully prevents it, so design as if it will sometimes succeed: check the output like any untrusted input, and limit what it can do.
- Too much power: chapter 5 of Building Secure and Reliable Systems ("Design for Least Privilege") applies to an agent's tools as it does to people.
- Leaking data: if the feature fetches documents for its answer, fetch them with the user's own permissions.
- Unbounded use links back to part 2's limits.

Chapter 20 of the second edition also has a section on security and compliance for AI systems.

In the activity, listen for write access that the feature doesn't need ("it can update the claim, but only ever reads it"). Removing it is a good "Try it this week".

TODO (maintainers): Acme's policy on using AI models, including what data may be sent to a provider.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Ask what each AI feature does when the model is unavailable, and who decided it's good enough |
| **Engineering managers** | Plan the evaluation set and the fallback as part of the feature, not after launch |
| **Software engineers** | Put prompt and model versions in configuration, run the evaluation set before each change, and canary |
| **Data engineers** | A new index or source data is a release for the AI feature: evaluate it, and let batch calls wait under load |
| **SREs and platform engineers** | Offer quotas, limits and fallbacks for model calls on the paved road |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Start an evaluation set for one AI feature: collect real inputs with personal data removed (aim for 20), write what a good answer looks like for each, and score today's version.</Callout>

<QrCode deck="ai-features/session-2" />

<!--
Twenty is a starting point to aim for, not a target from anywhere: enough to be more than hand-picked examples, small enough to do in under an hour. Grow it each time a real answer goes wrong: that case goes in the set.

If the team has no AI feature, write down the fallback ladder (slide 9) for one that's planned.

Department SREs can review the set with the team, if asked.

TODO (maintainers): any rules on storing real inputs for evaluation, and where teams keep evaluation sets.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Why isn't &quot;it worked on the examples I tried&quot; enough for a prompt change?" icon="i-carbon-help"><div v-click class="text-muted">A few chosen examples can't show what the change breaks, and answers vary. Compare on a fixed evaluation set, then canary.</div></Card>
<Card title="2. Name three fallbacks for when the model is unavailable." icon="i-carbon-help"><div v-click class="text-muted">Any three of: retry once within the deadline, another model, a stored answer, a path without AI, telling the user.</div></Card>
<Card title="3. Why treat the model's output as untrusted input?" icon="i-carbon-help"><div v-click class="text-muted">Text it reads can steer it, so what it shows or does needs the same checks as anything a user sends.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="sre-book-2e" ch="20" title="How SRE Supports AI" />

<SreRef book="workbook" ch="16" slug="canarying-releases" title="Canarying Releases" />

<SreRef book="sre-book" ch="22" slug="addressing-cascading-failures" title="Addressing Cascading Failures" />

<SreRef book="bsrs" ch="5" title="Design for Least Privilege" />

<div class="mt-4 text-sm">

[OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)

</div>

<!--
An appendix: share it in the follow-up email. The second edition of the SRE book isn't free online; the link goes to its page at O'Reilly. Chapter 20's sections on launching an AI feature, qualifying models, capacity and security are the background to this session. The workbook's canarying chapter covers releasing to a few users first; the SRE book's cascading failures chapter covers retries and load; Building Secure and Reliable Systems chapter 5 covers least privilege.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Changing and running an AI feature

<!--
Likely questions:

- "How big should an evaluation set be?" Start small and real, and grow it from every answer that goes wrong. A bigger set catches smaller differences, but a small one that runs before every change is worth more than a big one that never runs.
- "Can we test against the provider's own benchmarks?" They say how the model does on general tasks, not on your inputs with your prompt. Use your own set.
- "Who owns the fallback when the model is down?" The team that owns the feature, with its product manager. A department SRE can review the plan with you, if asked.
- "What about using AI to help with incidents?" That's a different subject, covered by the AI for SRE module: this module is about running AI features.
-->