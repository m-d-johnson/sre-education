---
theme: sre-education
title: "Security and reliability as one discipline: Understandable systems, shared culture"
module: "Security and reliability as one discipline"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Understandable systems, shared culture

Systems people can reason about, and a culture where security and reliability are everyone's work.

<!--
Session goal: by the end, people can design a service so its key properties are easy to reason about, keep changes simple enough to review, and help build one culture for security and reliability, with specialists as partners.

Who it's for: software engineers and tech leads who own a service (the Service owner add-on), data engineers, and SREs and platform engineers. Engineering managers are welcome: part 3 is about how teams work.
-->

---

# What you'll be able to do

<v-clicks>

- Design a service so its key properties are easy to reason about and hard to break
- Keep changes simple enough to review, and safe to retry
- Know when to bring in security specialists, and how a shared culture helps

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| How sure are you? | 5 |
| Part 1 · Designing for understandability | 10 |
| Part 2 · Simple enough to review | 10 |
| Part 3 · One culture | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": department SREs review designs with teams when asked, and can help find the right security colleague.
-->

---

# How sure are you?

<Activity minutes="3" kind="predict" title="Predict">Take one rule your service should always keep: "only signed-in customers can read their own policy". How sure are you that it holds on every path, today?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="Certain: it's checked in one place" icon="i-carbon-checkmark-outline" tone="muted" />
<Card title="Fairly sure" icon="i-carbon-help" tone="muted" />
<Card title="I'd have to read every handler" icon="i-carbon-search" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">If proving a rule means reading every handler, the design makes it hard to know. Design can make it easy.</div>

<!--
Start with recall: ask the room for the three ways to separate compartments, from session 1 (role, location, time). Take one answer, then move on.

Take a vote. There's no wrong answer here: the third is the honest one for most code that grew over time. The point is that "how sure are you?" is a property of the design, not of how careful people are.

Say what the session will do: designs that are easy to reason about, changes that are easy to review, and the culture that keeps both going.
-->

---
layout: section
part: "Part 1 · Designing for understandability"
---

# Part 1

## Designing for understandability

<!--
About 10 minutes: invariants and mental models, and making the safe way the only way.
-->

---

# Invariants and mental models

<div class="grid grid-cols-2 gap-6 mt-2 text-sm">
<Card v-click title="An invariant" icon="i-carbon-rule">A property that holds whatever happens: "only authorised callers can read this table". The system keeps it, not the caller.</Card>
<Card v-click title="A mental model" icon="i-carbon-idea">How people picture the system. Good designs keep it true under load and under attack, not just on a quiet day.</Card>
</div>

<Callout v-click kind="tip" title="Why it matters">A system you can reason about is easier to keep secure, and faster to fix in an incident.</Callout>

<!--
From chapter 6 of Building Secure and Reliable Systems ("Design for Understandability"). It defines understandability as "the extent to which a person with relevant technical background can accurately and confidently reason about" a system's operation and its invariants, and says it reduces the chance of security and resilience failures and speeds up incident response.

Invariants: the chapter says the system "is fully responsible for ensuring that a desired property is in fact an invariant". Its example is the same as the hook's: only authenticated, authorised users can reach a data store. Tests rarely prove an invariant on their own, so the design has to make it easy to see.

Mental models: they break under unusual conditions such as overload or attack. The chapter's example is running servers without swap, so that running out of memory gives a predictable error instead of a slow crawl nobody can reason about.

For data engineers: "every row in this table has a valid customer ID" is an invariant too, and the same question applies: where is it kept?
-->

---

# Make the safe way the only way

<div class="grid grid-cols-3 gap-3 mt-2 text-sm">
<Card v-click title="One framework" icon="i-carbon-application">Sign-in, permissions, logging and deadlines handled once, for every request.</Card>
<Card v-click title="Typed interfaces" icon="i-carbon-api">A defined schema, not free-form JSON every caller reads differently.</Card>
<Card v-click title="Types that carry a rule" icon="i-carbon-data-check">A value that can only be built safely, so code that uses it needn't check again.</Card>
</div>

<div v-click>

<Activity minutes="3" kind="pairs">Name one invariant of your service or pipeline. Where is it checked: in one place, or in every handler or job?</Activity>

</div>

<!--
All three are from chapter 6 of Building Secure and Reliable Systems.

- Centralised responsibility: put common security and reliability work in a shared library or framework. The chapter's example is an RPC framework that enforces authentication, authorisation and logging, and propagates deadlines, so no handler can forget.
- Interfaces: prefer narrow, typed interfaces (gRPC, Thrift) to free-form JSON, which leaves more room for interpretation.
- Types: the chapter describes types such as SafeHtml and SafeSql, which can only be built through safe constructors, and a URL type that, once built, needn't be validated again downstream.

In the activity, "in every handler" is a common and useful answer: it's where a new endpoint forgets the check. Listen for teams already on a shared framework: they may be able to say "one place" with confidence.

TODO (maintainers): whether Acme has shared service frameworks or libraries that handle sign-in, permissions and logging for teams.
-->

---
layout: section
part: "Part 2 · Simple enough to review"
---

# Part 2

## Simple enough to review

<!--
About 10 minutes: writing for the reader, and a worked example on retries.
-->

---

# Written for the next reader

<v-clicks>

- **Code is read far more often than it's written:** write it for the reader, not the author
- **Be consistent,** and avoid surprising constructs
- **Let tools check the rules,** so reviews can look at the design
- **Keep changes small:** a review is often the first test of whether a change is understandable
- **Simpler designs** leave less to attack and less to go wrong

</v-clicks>

<!--
The first four are from Software Engineering at Google. Chapter 8 ("Style Guides and Rules"): "our code will be read far more frequently than it is written", so its rules "optimize for the reader of the code rather than the author"; "Be consistent"; "Avoid error-prone and surprising constructs"; and "we strongly prefer to automate enforcement with tooling". Chapter 9 ("Code Review"): "A code review is often the first test of whether a given change is understandable to a broader audience", and Google suggests keeping changes small (generally about 200 lines). That number is Google's: say so if you quote it.

The last is from chapter 1 of Building Secure and Reliable Systems: a simpler design reduces the attack surface and unexpected interactions, and speeds up response in an emergency.

Lead with velocity: small, readable changes get reviewed faster, and they're easier to roll back.
-->

---

# A worked example: the retry

```ts {1-3|5-8|all}
// Illustrative. A timeout, then a retry: the customer is charged twice.
await payments.charge({ policyId, amount })
// ...timeout... the client retries the same call

// With an idempotency key, the retry is safe: the second call returns the first result.
const key = `renewal-${policyId}-${renewalYear}`
await payments.charge({ policyId, amount, idempotencyKey: key })
// ...timeout... the retry sends the same key, and nothing is charged twice
```

<div v-click>

<Activity minutes="2" kind="pairs">Pick one write your service or pipeline does. What happens if it runs twice?</Activity>

</div>

<!--
A worked example. The code is illustrative: the payments call and its parameters aren't a real Acme API.

Chapter 6 of Building Secure and Reliable Systems uses the same case: a retried insert after a connection reset creates a duplicate record unless the server can recognise the retry, for example by a unique identifier. An idempotent operation gives the same result however many times it runs, so retries, which reliability depends on, can't do harm.

For data engineers: a backfill or a rerun of a failed job is a retry. "What happens if it runs twice?" is the same question: does it append duplicates, or overwrite the same partition?

In the activity, listen for writes that nobody has thought about retrying: queue consumers, webhooks, scheduled jobs.
-->

---
layout: section
part: "Part 3 · One culture"
---

# Part 3

## One culture

<!--
About 10 minutes: everyone's job with specialists as partners, and what a healthy culture looks like.
-->

---

# Everyone's job, with specialists

<div class="grid grid-cols-2 gap-6 mt-2 text-sm">
<div>

### Teams

<v-clicks>

- Own the design choices in their service
- Build on safe defaults and shared frameworks
- Ask early, before the design is fixed

</v-clicks>

</div>
<div>

### Bring in a specialist for

<v-clicks>

- A design review at the start
- A judgment call on risk before a launch
- Cryptography, and custom security infrastructure

</v-clicks>

</div>
</div>

<Placeholder v-click label="To add: how to reach Acme's security colleagues">

- TODO (maintainers): who teams contact for a security design review, and how to ask

</Placeholder>

<!--
From chapter 20 of Building Secure and Reliable Systems ("Understanding Roles and Responsibilities"): security and reliability "should be integrated into the lifecycle of systems; therefore, they're everyone's responsibility." Developers focus on what the system does; security engineers look at it as an attacker would, and the chapter says these roles should "work together rather than in isolation".

The chapter lists when specialists help: design reviews at the start of a project, audits, testing by someone independent, judgment calls on risk under launch pressure, and cryptography, which "should be left to experts".

This mirrors how department SREs work at Acme: they advise and, when asked, review. Security reviews can work the same way.

TODO (maintainers): who teams contact for a security design review at Acme, and how to ask.
-->

---

# What a healthy culture looks like

<div class="grid grid-cols-3 gap-3 mt-2 text-sm">
<Card title="Safe by default" icon="i-carbon-security">Built in from the start, not added at the end.</Card>
<Card title="Review" icon="i-carbon-view">Changes to code, config and access are reviewed, whoever makes them.</Card>
<Card title="Yes" icon="i-carbon-thumbs-up">Risks taken on purpose, with error budgets, not avoided.</Card>
<Card title="Failure will happen" icon="i-carbon-warning-alt">Drills, tabletops and blameless postmortems.</Card>
<Card title="Sustainable" icon="i-carbon-time">Repeatable processes, not heroics.</Card>
<Card title="Awareness" icon="i-carbon-education">Training that's short, practical and even fun.</Card>
</div>

<div v-click>

<Activity minutes="3" kind="room">Which of the six is strongest in how your team works? Which would help most if it were stronger?</Activity>

</div>

<!--
The six are from chapter 21 of Building Secure and Reliable Systems ("Building a Culture of Security and Reliability"): a culture of security and reliability by default, of review, of awareness, of yes, of inevitability and of sustainability. On review, the chapter says nobody should opt out of a review because they're senior.

"A culture of yes" is the one to stress: the chapter warns against a "culture of no", where teams avoid risk and stagnate, and points to error budgets as the way to take risks deliberately.

The chapter's advice on changing culture fits how Acme works: try a stricter control in your own team first (it calls this dogfooding), make new controls opt-in before they become the default, make safety nets such as emergency access "a last resort, not a convenient alternative", and keep controls easy to use.

The activity is about habits and systems, not people. Take answers from volunteers. If a team names "review" as weak, ask what would make reviews easier to ask for, rather than why they're skipped.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Recognise security and reliability work when people progress: it's invisible when it works |
| **Engineering managers** | Keep changes small and reviews quick, and ask for a security review early |
| **Software engineers** | Check your service's key rules in one place, and make writes safe to retry |
| **Data engineers** | Make every job safe to rerun, and keep data rules in the pipeline, not in each query |
| **SREs and platform engineers** | Build the safe defaults into shared frameworks, so every team gets them for free |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.

The leaders' line is from chapter 21 of Building Secure and Reliable Systems, which suggests aligning incentives so the people who improve security and reliability are recognised.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Pick one rule your service should always keep. Find every place it's checked, and write down whether one new endpoint or job could skip it.</Callout>

<QrCode deck="security-reliability/session-2" />

<!--
Finding the places is the task. If the answer is "one place", that's good news worth sharing. If it's "many", the next step is a ticket to centralise it. Department SREs can review the finding with the team, if asked.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Why check an invariant in one place?" icon="i-carbon-help"><div v-click class="text-muted">So nobody can forget it on a new path, and anyone can check it holds.</div></Card>
<Card title="2. What makes a retry safe?" icon="i-carbon-help"><div v-click class="text-muted">An idempotent operation, for example with an idempotency key: running it twice has the same effect as once.</div></Card>
<Card title="3. Name two moments to bring in a security specialist." icon="i-carbon-help"><div v-click class="text-muted">A design review at the start; a risk call before launch; anything with cryptography.</div></Card>
</div>

<!--
Ask, wait, reveal.
-->

---

# Further reading

<SreRef book="bsrs" ch="6" title="Design for Understandability" />

<SreRef book="bsrs" ch="20" title="Understanding Roles and Responsibilities" />

<SreRef book="bsrs" ch="21" title="Building a Culture of Security and Reliability" />

<SreRef book="swe-book" ch="8" title="Style Guides and Rules" />

<SreRef book="swe-book" ch="9" title="Code Review" />

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Understandable systems, shared culture

<!--
Likely questions:

- "We don't have a shared framework. Should we build one?" Not necessarily. Start by moving one rule into one place in your own service. Shared frameworks are a conversation with the platform team. TODO (maintainers): what Acme's platform already offers.
- "Is a security review a gate before launch?" Don't answer for Acme's security colleagues. Department SRE reviews are asked for, not imposed; either way, asking early is cheaper than asking late. TODO (maintainers): how security reviews work at Acme.
- "Doesn't all this slow us down?" Chapter 4 of Building Secure and Reliable Systems argues the opposite over time: skipping it speeds up the first release and slows down the ones after.
-->