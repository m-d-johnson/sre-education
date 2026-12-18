---
theme: sre-education
title: "Reliability of AI features: Measuring an AI feature"
module: "Reliability of AI features"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Measuring an AI feature

How a feature built on an AI model fails differently, and how to measure its quality as well as its speed.

<!--
Session goal: by the end, people can say how an AI feature fails in ways a status code doesn't show, choose SLIs for its availability, latency and quality, and treat the model it calls as a dependency with limits they can see.

Who it's for: tech leads and engineers who own a feature that calls an AI model (the Service owner add-on), data engineers whose data feeds one, and SREs and platform engineers. It assumes the SLO basics from Service level objectives. It's about running AI features reliably; using AI to help with SRE work, such as incident triage, is a different subject.

Where it comes from: chapter 20 of the second edition of Google's SRE book, "How SRE Supports AI", which has sections on SLOs in AI systems, AI reliability, observability and capacity, and launching an AI feature. The second edition isn't free online: the slides paraphrase it and cite it, and never copy from it.
-->

---

# What you'll be able to do

<v-clicks>

- Say how an AI feature fails in ways a status code doesn't show
- Choose SLIs for an AI feature's availability, latency and quality
- Treat a model as a dependency, with limits you can see

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".

Say that "AI feature" here means any part of a product that calls a model to produce its answer: a summary, a classification, a chat assistant, an extracted field. The ideas apply whether the model is hosted by a provider or by Ámbar.
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| A fast, successful, wrong answer | 5 |
| Part 1 · What's different about AI features | 10 |
| Part 2 · SLIs for AI features | 10 |
| Part 3 · The model as a dependency | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": a department SRE can help a team choose SLIs for an AI feature, if asked.

Ámbar isn't Google: Google trains and serves its own models on its own accelerators. The questions in this session apply at any scale, and the answers will be Ámbar's own.
-->

---

# A fast, successful, wrong answer

<Activity minutes="3" kind="predict" title="Predict">An assistant summarises an animal's health records for the park's vets. Its dashboard shows 99.9% of requests succeed, and latency is normal. The vets have stopped using it. What's the most likely reason?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="The model provider is having an outage" icon="i-carbon-cloud-offline" tone="muted" />
<Card title="Vets don't trust new tools" icon="i-carbon-user-multiple" tone="muted" />
<Card title="The summaries got worse, and nothing measures that" icon="i-carbon-help" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">An AI feature can return a fast, successful answer that's wrong. Success and speed are still needed, but they're no longer enough.</div>

<!--
The scenario is illustrative, not an Ámbar feature. Take a vote, then reveal.

The first card doesn't fit: an outage would show on the dashboard. The second may be partly true, but people stop using a tool that used to help them for a reason. The third is the point of the session: every request returned a valid response quickly, so availability and latency looked fine, while the answers themselves got worse. Nothing on the dashboard measured what the vets cared about.

Chapter 20 of the second edition of the SRE book treats this as the core difference: an AI feature's reliability includes the quality of what it produces, not only whether it responded.

If the room asks "what made them worse?", say that's part 1: models, prompts and the data they read all change.
-->

---
layout: section
part: "Part 1 · What's different about AI features"
---

# Part 1

## What's different about AI features

<!--
About 10 minutes: four differences, then a worked example of where an AI feature can fail.
-->

---

# Four things that change

<div class="grid grid-cols-2 gap-4 mt-2 text-sm">
<Card v-click title="Outputs vary" icon="i-carbon-shuffle">The same input can give a different answer each time. A test that compares with one expected string won't work.</Card>
<Card v-click title="Quality can drift quietly" icon="i-carbon-growth">A new model version, a changed prompt or a new kind of input can make answers worse without a single error.</Card>
<Card v-click title="Latency has a new shape" icon="i-carbon-time">Time grows with the length of the answer. Streaming answers have two latencies: to the first word, and to the last.</Card>
<Card v-click title="A new kind of dependency" icon="i-carbon-model-alt">The model has limits, versions and costs, whether a provider hosts it or you do.</Card>
</div>

<Callout v-click kind="key" title="What stays the same">The SRE questions: what do users need from this feature, and how would we know they're getting it?</Callout>

<!--
Walk through the four, one click each.

- Outputs vary: language models generate text by sampling, so the same prompt can give different wording, or a different answer, from one call to the next. Settings such as temperature change how much. Chapter 20 of the second edition calls these outputs non-deterministic.
- Quality drift: there's no error to alert on. The change shows up only if something measures the answers.
- Latency: a model produces its answer a piece (a token) at a time, so a long answer takes longer than a short one. For a streamed answer, users see the first words long before the last.
- Dependency: part 3 covers it.

For data engineers: classic machine learning features (a fraud score, a price model) share the first two. Google's paper "Hidden Technical Debt in Machine Learning Systems" (Sculley and others, NeurIPS 2015) describes how a model's behaviour depends on its data, so a change upstream can change the model's answers with no change to its code.

The callout is the bridge to part 2.
-->

---

# Where an AI feature can fail

<div class="grid grid-cols-3 gap-3 mt-2 text-sm" role="img" aria-label="The steps behind one answer, left to right: the request, fetching context such as documents, building the prompt, calling the model, checking the output, and showing the answer or acting on it.">
<Card title="1. Request" icon="i-carbon-user" />
<Card title="2. Fetch context" icon="i-carbon-data-base" />
<Card title="3. Build the prompt" icon="i-carbon-document" />
<Card title="4. Call the model" icon="i-carbon-model-alt" />
<Card title="5. Check the output" icon="i-carbon-list-checked" />
<Card title="6. Show or act" icon="i-carbon-checkmark-outline" />
</div>

<div v-click>

<Activity minutes="3" kind="pairs">For each step, name one way it could fail while the request still returns success.</Activity>

</div>

<!--
A worked example: the steps behind one answer from the vet records assistant in the hook. The steps are illustrative; many AI features have most of them.

Walk through the steps first, then run the activity. Give pairs two minutes, then take one answer per step.

Answers to listen for:
1. Request: a kind of input the feature was never tested on (a new document type, another language).
2. Fetch context: the documents are out of date, the wrong animal's records come back, or the search finds nothing and the model answers anyway. Data engineers often own this step.
3. Build the prompt: the context is cut off to fit the model's limit, so the answer misses the last pages.
4. Call the model: the model stops at its output limit and the answer is cut short; the provider has quietly changed the model behind a name; the model declines to answer.
5. Check the output: there's no check, so a malformed or empty answer passes.
6. Show or act: the answer is shown as fact with no source, so a wrong one isn't noticed.

Every one of these returns success. The point for part 2: measure the answer, not just the response.
-->

---
layout: section
part: "Part 2 · SLIs for AI features"
---

# Part 2

## SLIs for AI features

<!--
About 10 minutes: three kinds of SLI, then how to measure quality.
-->

---

# Three kinds of SLI

<div class="text-sm">

| SLI | Good events | Counts as bad |
|---|---|---|
| **Availability** | Requests that get a usable answer | Errors, timeouts, refusals, empty or malformed answers |
| **Latency** | Answers fast enough, measured where the user waits | Slow first word for a streamed answer, or slow whole answer when nothing streams |
| **Quality** | Sampled answers that pass your evaluation | Answers that are wrong, unsupported by the context, or unusable |

</div>

<Callout v-click kind="key" title="Quality is measured on a sample, later">Use the quality SLI to spot drift and to decide about releases. Page on availability and latency.</Callout>

<!--
The first two are the SLIs from Service level objectives, with one change each. Availability: a response that comes back with nothing usable in it, such as a refusal or a broken format, counts as bad, because the user got nothing. Latency: choose the moment the user cares about. For a streamed chat answer that's usually the first words; for an extracted field used by the next step, it's the whole answer.

Quality is the new one. Chapter 20 of the second edition has a section on SLOs in AI systems and treats quality as part of reliability.

The callout is our suggestion, with the reason: quality is usually judged on a sample of answers, some time after they were given, so it moves too slowly and too noisily to wake someone up. It's the right signal for trends and for deciding whether a change ships (session 2). If a quality check can run instantly on every answer, such as "the output is valid", it belongs in the availability SLI instead.

TODO (maintainers): whether Ámbar's SLO policy says anything about AI features, and how the SLO generator would handle a quality SLI.
-->

---

# Measuring quality

<div class="grid grid-cols-2 gap-3 mt-2 text-sm">
<Card v-click title="Checks a program can run" icon="i-carbon-list-checked">The format is valid, the answer cites a source it was given, the length is within bounds. On every answer.</Card>
<Card v-click title="An evaluation set" icon="i-carbon-catalog">Fixed inputs with known good answers, scored the same way each time. Run before every change.</Card>
<Card v-click title="A grading model" icon="i-carbon-model-alt">Another model scores answers against a written rubric. Check its scores against people's now and then.</Card>
<Card v-click title="People and users" icon="i-carbon-user-multiple">Experts review a sample. Users rate, edit or abandon answers: a useful signal, but a noisy one.</Card>
</div>

<div v-click>

<Activity minutes="2" kind="solo">Pick an AI feature you own or use. Write one check a program could run on every answer it gives.</Activity>

</div>

<!--
Four ways to measure quality, cheapest and fastest first. Most teams use several.

- Checks a program can run: cheap, instant and exact, but they only catch some failures. A check that the answer cites only documents it was given catches many made-up answers.
- An evaluation set: a fixed collection of inputs and good answers. Because outputs vary, score answers against criteria rather than comparing text exactly. Chapter 20 of the second edition has a section on evaluating AI workflows. Keep personal data out of the set, or follow Ámbar's rules for it.
- A grading model: scales to many answers, but it can be wrong in its own ways, so compare its scores with expert reviews from time to time.
- People and users: expert review is the most trusted and the most expensive. User signals are free but mixed: an edited answer may be wrong, or the user may just prefer other wording.

In the activity, listen for checks that are specific: "the animal ID in the summary matches the record", "the output parses as the schema", "every amount appears in the source document". If someone has no AI feature, ask them to pick one they use at work or at home.

TODO (maintainers): which AI features Ámbar runs, and who owns each. Examples in this deck are illustrative until those are added.
-->

---
layout: section
part: "Part 3 · The model as a dependency"
---

# Part 3

## The model as a dependency

<!--
About 10 minutes: what the model brings as a dependency, and what to record on each call.
-->

---

# A model is a dependency

<div class="grid grid-cols-2 gap-4 mt-2 text-sm">
<Card v-click title="Limits" icon="i-carbon-meter">Requests and tokens per minute. Your peak may hit a quota before it hits your own capacity.</Card>
<Card v-click title="Versions" icon="i-carbon-version">Models are updated and retired. An unpinned name can change the model behind it.</Card>
<Card v-click title="Capacity" icon="i-carbon-chip">Models run on scarce accelerators (GPUs and TPUs). A provider's capacity problem becomes your latency problem.</Card>
<Card v-click title="Cost" icon="i-carbon-currency">You pay per token, so the same request can cost more when the prompt or answer gets longer.</Card>
</div>

<Placeholder v-click label="To add: the models and providers Ámbar's features use">

- TODO (maintainers): whether Ámbar calls hosted models, hosts its own, or both; which ones; and their quotas

</Placeholder>

<!--
The SLO lesson from Dependencies and journey SLOs applies: a feature can't be more available than a dependency it can't do without. Session 2 covers fallbacks, which are how you do better than that.

- Limits: providers usually limit requests and tokens per minute. A long prompt uses more of the quota than a short one.
- Versions: pin a specific model version where the provider allows it, so a change happens when you choose. Watch for retirement dates.
- Capacity: chapter 20 of the second edition spends a lot of time on accelerator capacity, because Google runs its own fleet. If you call a provider, their fleet is your capacity; if Ámbar hosts a model, it's Ámbar's to plan, and Capacity planning applies.
- Cost: cost grows with tokens, so it belongs on the same dashboard as latency.

TODO (maintainers): the models and providers Ámbar's features use, whether Ámbar hosts any itself, and the quotas and any contracted service levels. Don't name a provider on the slide until that's confirmed.
-->

---

# What to record on each call

<div class="grid grid-cols-[1fr_1fr] gap-6 mt-2 text-sm">
<div>

<v-clicks>

- **The model:** provider, the version asked for and the version that answered
- **Tokens:** in and out, which drive cost and time
- **How it ended:** complete, cut off at the limit, or filtered
- **Timing:** to the first token, and in all
- **Your versions:** the prompt template and the context it used

</v-clicks>

</div>
<div>

<Callout v-click kind="warn" title="Prompts and answers are data too">They may hold personal data. OpenTelemetry's conventions for AI calls leave recording them off by default.</Callout>

<div v-click>

<Activity minutes="2" kind="pairs">Which of these would have explained the vet records assistant in the hook?</Activity>

</div>
</div>
</div>

<!--
These are attributes on the span for each model call, if the feature is traced (see Debugging with traces), and dimensions on the metrics.

OpenTelemetry has semantic conventions for generative AI calls: names for the provider, the model asked for and the model that answered, token counts and why the answer finished. They're still marked as in development, so names may change. Recording the content of prompts and answers is opt-in, and the conventions warn that it's likely to include sensitive data.

The callout follows chapter 15 of Building Secure and Reliable Systems: agree what may be logged, and protect logs like other data.

TODO (maintainers): Ámbar's policy on recording prompts and answers, and how long they're kept.

In the activity, listen for: the version that answered (the provider changed the model), the prompt template version (someone changed the prompt), how it ended (answers cut off at the limit), and the context used (the documents changed). Any of them, plotted against the quality SLI, would point at the cause.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Ask how each AI feature's answer quality is measured, not only whether it's up |
| **Engineering managers** | Make room for an evaluation set and quality checks before a feature launches |
| **Software engineers** | Add a quality SLI next to availability and latency, and record the model and prompt version on each call |
| **Data engineers** | The data an AI feature reads is part of its quality: give it freshness and completeness SLIs |
| **SREs and platform engineers** | Make model calls easy to observe on the paved road, with token, version and cost attributes |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Pick one AI feature you own or depend on. Write down what a good answer means for it in one sentence, and one check that could run on every answer.</Callout>

<QrCode deck="ai-features/session-1" />

<!--
If the team has no AI feature yet, pick one that's planned, or a feature that calls a model somewhere in its path. Bring the sentence and the check to session 2: it starts the evaluation set.

Department SREs can review the check with the team, if asked.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Why can't availability and latency alone show an AI feature is working?" icon="i-carbon-help"><div v-click class="text-muted">A fast, successful answer can still be wrong, so quality needs its own measure.</div></Card>
<Card title="2. Name two ways to measure answer quality." icon="i-carbon-help"><div v-click class="text-muted">Any two of: checks a program runs, an evaluation set, a grading model, expert review, user signals.</div></Card>
<Card title="3. What would you record on each model call, and why?" icon="i-carbon-help"><div v-click class="text-muted">The model version that answered, tokens, how it ended, timing and your prompt version: so a change in quality can be traced to its cause.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="sre-book-2e" ch="20" title="How SRE Supports AI" />

<SreRef book="workbook" ch="2" slug="implementing-slos" title="Implementing SLOs" />

<SreRef book="bsrs" ch="15" title="Investigating Systems" />

<div class="mt-4 text-sm">

[OpenTelemetry semantic conventions for generative AI](https://opentelemetry.io/docs/specs/semconv/gen-ai/) · [Hidden Technical Debt in Machine Learning Systems (Google Research)](https://research.google/pubs/hidden-technical-debt-in-machine-learning-systems/)

</div>

<!--
An appendix: share it in the follow-up email. The second edition of the SRE book isn't free online; the link goes to its page at O'Reilly. Chapter 20's sections on SLOs in AI systems, AI reliability, and observability and capacity are the background to this session. The workbook chapter covers choosing SLIs, which applies unchanged to availability and latency. Building Secure and Reliable Systems chapter 15 covers what to log and how to protect it.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Measuring an AI feature

<!--
Likely questions:

- "Can we set an SLO on quality at all, if it's measured on a sample?" Yes, over a longer window, and use it for release decisions and trends rather than paging. Start by measuring it; set a target once you know what normal looks like.
- "Isn't the provider responsible for the model's quality?" For the model in general, yes. For whether it answers your users' questions well, with your prompt and your data, only you can measure that.
- "Should we use AI to grade AI?" It's one of the four ways on slide 10, and it scales. Check it against expert review now and then, because it can be wrong in its own ways.
- "What about using AI in incidents?" That's a different subject, covered by the AI for SRE module: this module is about running AI features.
-->