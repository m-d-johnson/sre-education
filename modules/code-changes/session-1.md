---
theme: sre-education
title: "Reliable code changes: Code review and tests"
module: "Reliable code changes"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Code review and tests

How review and automated tests catch problems before users do, so a team can keep changing its service quickly.

<!--
Session goal: by the end, people can say what code review does for reliability beyond finding bugs, write tests that fail only when behaviour breaks, and choose between real dependencies, fakes and mocks, and larger tests, for the risk in front of them.

Who it's for: software engineers (this module is on their learning path), tech leads who own a service (the Service owner add-on), and SREs and platform engineers. Data engineers are welcome: every idea here applies to pipeline code too, and the notes give data examples.

This session is about the code before it merges. Releasing safely covers what happens after: builds, rollouts, canaries and rollback.
-->

---

# What you'll be able to do

<v-clicks>

- Say what code review does for reliability, beyond finding bugs
- Write tests that fail when behaviour breaks, and only then
- Choose real dependencies, fakes, mocks or larger tests for the risk you're testing

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".

Say early that none of this is new to the engineers in the room. What's new is looking at review and tests as reliability practices: the first, cheapest places a problem can be caught, long before an alert or an incident.
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Rolled back | 5 |
| Part 1 · Review as a reliability practice | 10 |
| Part 2 · Tests you can trust | 10 |
| Part 3 · Doubles and larger tests | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": department SREs can look at a service's tests or review habits with the team, if asked. The aim is faster, safer changes, not a new gate.
-->

---

# Rolled back

<Activity minutes="3" kind="predict" title="Predict">In 2005, Google's web server team found a problem with its production pushes. At one point, what share contained bugs that hurt users and had to be rolled back?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="About 10%" icon="i-carbon-help" tone="muted" />
<Card title="About 40%" icon="i-carbon-help" tone="muted" />
<Card title="More than 80%" icon="i-carbon-help" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">More than 80%. Within a year of asking every change to include tests, emergency pushes halved, while the number of changes reached a record.</div>

<!--
Take a vote, then reveal.

From chapter 11 of Software Engineering at Google ("Testing Overview"). The Google Web Server (GWS) team serves Google Search. As the project grew, releases became slower and buggier: at one point, "more than 80% of production pushes contained user-affecting bugs that had to be rolled back". The tech lead introduced a policy of engineer-driven automated testing: all new code changes included tests, and the tests ran continuously. "Within a year of instituting this policy, the number of emergency pushes dropped by half", even though the team was shipping more changes per quarter than ever.

These are Google's numbers, from one team, years ago. Don't present them as typical. The point to draw out: tests made the team faster, not slower.

Say what the session will do: look at review and tests as the first places a problem can be caught, and at how to make each one worth the time it takes.
-->

---
layout: section
part: "Part 1 · Review as a reliability practice"
---

# Part 1

## Review as a reliability practice

<!--
About 10 minutes: what review is for, and a change that's easy to review.
-->

---

# What review does

<div class="grid grid-cols-3 gap-3 mt-2 text-sm">
<Card v-click title="Correctness" icon="i-carbon-checkmark-outline">Another person checks the change does what was intended.</Card>
<Card v-click title="Comprehension" icon="i-carbon-view">The first test of whether someone else can understand it.</Card>
<Card v-click title="Consistency" icon="i-carbon-rule">Code that follows the team's patterns is easier to maintain and debug.</Card>
<Card v-click title="Knowledge sharing" icon="i-carbon-education">More people know how the service works, including whoever is on call.</Card>
<Card v-click title="Shared ownership" icon="i-carbon-group">The code belongs to the team, not to one person.</Card>
<Card v-click title="A record" icon="i-carbon-document">Each change, and the reason for it, can be found later.</Card>
</div>

<Callout v-click kind="tip" title="Let tools check what they can">Formatting, lint and tests run before a person looks, so the reviewer can think about behaviour and design.</Callout>

<!--
All six are the benefits listed in chapter 9 of Software Engineering at Google ("Code Review"). The chapter calls knowledge sharing "One of the most important, but underrated, benefits of code review", and says code review "acts as a historical record". Its summary also says "Automation is critical for scaling the process."

Draw the reliability thread through them:

- Correctness catches problems at the cheapest point: before the change reaches anyone.
- Comprehension and knowledge sharing pay off at 3am. The person debugging an incident is often not the person who wrote the change.
- The record is what an incident responder reads when they ask "what changed?"

At Google, each change needs an "LGTM" from another engineer, approval from a code owner, and approval for "readability" (language style). You don't need all three: the point is what each check protects.

Security and reliability as one discipline (session 2) covers writing changes for the reader. This slide is about what the review itself gives the team.
-->

---

# A change that's easy to review

<div class="grid grid-cols-2 gap-5 mt-2 text-sm">
<Card title="Hard to review" icon="i-carbon-warning-alt" tone="warn">"Bug fix". 900 lines across the booking API, a schema migration and a dependency bump. Four reviewers, none sure what they own.</Card>
<Card title="Easy to review" icon="i-carbon-checkmark-outline" tone="ok">"Round group discounts at the end, not per ticket, so totals match the receipt." 120 lines and a test. One reviewer who knows the pricing code.</Card>
</div>

<div v-click>

<Activity minutes="3" kind="pairs">Open your team's last merged change. If it caused an incident tonight, would the description tell the person on call what it was meant to do?</Activity>

</div>

<!--
A worked example. The changes are illustrative.

The left card breaks three of the practices in chapter 9 of Software Engineering at Google:

- Small changes: Google suggests "Small" changes "should generally be limited to about 200 lines of code". That number is Google's guide, not a limit: say so if you quote it.
- Good descriptions: "A description of "Bug fix" is not helpful to a reviewer or a future code archeologist."
- Few reviewers: "Most code reviews at Google are reviewed by precisely one reviewer". More reviewers often means each assumes another has looked.

The right card's change is also easier to roll back: it's one idea, and nothing else rides with it.

Google expects feedback on a review "within 24 (working) hours". Mention it only as Google's expectation. A change that waits days for review tends to grow, which makes the next review harder.

In the activity, pairs look at a real change on a laptop. Listen for descriptions that say what changed but not why. A data example works the same way: a change to a pipeline's transformation, with a description that says which tables and dashboards it affects.

TODO (maintainers): Ámbar's code review conventions, if any are shared across teams (how many approvals, code owners, review time).
-->

---
layout: section
part: "Part 2 · Tests you can trust"
---

# Part 2

## Tests you can trust

<!--
About 10 minutes: what to test, and what makes a test worth trusting.
-->

---

# What to test

<div class="grid grid-cols-2 gap-6 mt-2 text-sm">
<div>

### By scope (Google's suggested mix)

<v-clicks>

- **About 80% narrow:** one small part of the code
- **About 15% medium:** a few components together
- **About 5% end to end:** the whole system

</v-clicks>

</div>
<div>

### By size

<v-clicks>

- **Small:** one process, no network or disk
- **Medium:** one machine
- **Large:** anywhere

</v-clicks>

</div>
</div>

<Callout v-click kind="key" title="The Beyoncé Rule">Test everything you don't want to break: "If you liked it, then you shoulda put a test on it."</Callout>

<!--
From chapter 11 of Software Engineering at Google ("Testing Overview").

Scope is how much code a test exercises. Google suggests a mix of "around 80% of our tests being narrow-scoped unit tests", 15% medium-scoped integration tests and 5% end-to-end tests. It's a guide for a balanced suite, not a target: a data pipeline might lean more on medium tests that run a transformation over a small, known dataset.

Size is about resources: small tests run in a single process, medium tests on a single machine, large tests anywhere. Smaller tests are faster and more deterministic, which is why most should be small.

The Beyoncé Rule is Google's name for "test everything that you don't want to break". The chapter applies it to performance, security and how a system handles failure, as well as correctness. Session 2 comes back to it: it's what makes changes by other teams safe to land in your code.
-->

---

# Signs of a test you can't trust

<div class="grid grid-cols-2 gap-5 mt-2 text-sm">
<div>

<v-clicks>

- **It fails when nothing broke:** it tests private methods or calls, not behaviour
- **It fails at random:** Google reports that as flakiness nears 1%, tests begin to lose their value
- **Nobody can tell why it failed:** logic in the test, an unclear message
- **High coverage, weak checks:** a line ran, but nothing checked the result

</v-clicks>

</div>
<div v-click>

```ts
// Illustrative. Spot the problems.
test('booking', async () => {
  const spy = mock(pricing.lookup)
  const b = await bookingService.build(input)
  expect(spy).toHaveBeenCalledTimes(3)
  for (const line of b.lines)
    if (line.extra) expect(line.total).toBeTruthy()
})
```

<Activity minutes="3" kind="pairs">What would make this test fail when nothing is broken? What would it miss?</Activity>

</div>
</div>

<!--
From chapters 11 and 12 of Software Engineering at Google.

- Chapter 12 ("Unit Testing"): "the ideal test is unchanging". Test via public APIs, "Test state, not interactions", and "rather than writing a test for each method, write a test for each behavior."
- Chapter 11: as you approach "1% flakiness, the tests begin to lose value". Google's own rate "hovers around 0.15%", which at its scale still means thousands of flaky results a day. When tests are flaky, "engineers will lose trust and begin to find workarounds".
- Chapter 12: "stick to straight-line code over clever logic" in tests, and write clear failure messages.
- Chapter 11 on coverage: it "only measures that a line was invoked, not what happened as a result". And when a coverage target is set, engineers tend to treat it as a ceiling, not a floor.

The code is illustrative. Answers to listen for: it checks that lookup was called three times (an interaction), so it fails if someone adds caching, though nothing broke. It has a loop and an if in the test. It checks the total is "truthy", not that it's correct. It never checks the booking's price, the behaviour users care about.

For data engineers: a test that compares a transformation's output with expected rows is a state test; one that checks which functions were called is an interaction test.
-->

---
layout: section
part: "Part 3 · Doubles and larger tests"
---

# Part 3

## Doubles and larger tests

<!--
About 10 minutes: what to put in place of a dependency, and what only larger tests catch.
-->

---

# Real, fake or mock?

<div class="grid grid-cols-4 gap-3 mt-2 text-sm">
<Card v-click eyebrow="First choice" title="The real thing" icon="i-carbon-checkmark-outline">When it's fast and deterministic enough.</Card>
<Card v-click eyebrow="Next" title="A fake" icon="i-carbon-copy">A lightweight working version, such as an in-memory store.</Card>
<Card v-click eyebrow="Sparingly" title="A stub" icon="i-carbon-edit">Returns canned answers. Quick, but leaks details into the test.</Card>
<Card v-click eyebrow="When needed" title="A mock" icon="i-carbon-data-check">Checks the calls made. Can't tell you the result is right.</Card>
</div>

<Callout v-click kind="key" title="Fidelity">A double is only as good as how closely it behaves like the real thing. The team that owns the real service is best placed to own its fake.</Callout>

<!--
From chapter 13 of Software Engineering at Google ("Test Doubles"). The order is the chapter's:

- "our first choice for tests is to use the real implementations of the system under test's dependencies".
- "If using a real implementation is not feasible within a test, the best option is often to use a fake in its place."
- Stubbing "can be a quick and simple technique to apply, it has limitations": it "leaks implementation details of your code into your test."
- Interaction testing (mocks) "should be avoided when possible": it "can't tell you that the system under test is working properly".

Fidelity "refers to how closely the behavior of a test double resembles the behavior of the real implementation". The chapter suggests that "the team that owns the real implementation should write and maintain a fake", and that a fake should have its own tests against the real API.

Google's experience is the reason for the order: an earlier overuse of mocks gave tests that "required constant effort to maintain while rarely finding bugs".

For SREs and platform engineers: a fake of a platform service, owned and tested by the platform team, is a paved road that saves every team from writing its own mock.
-->

---

# What unit tests can't see

<div class="grid grid-cols-2 gap-5 mt-2 text-sm">
<div>

<v-clicks>

- **A double that disagrees** with the real dependency
- **Configuration:** Google says configuration changes are the number one cause of its major outages
- **Load:** behaviour that only appears under volume
- **The unexpected:** cases nobody thought to write down

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="solo">Name one risk in your service that its unit tests can't see. Which larger test would catch it: integration, configuration, load or a probe in production?</Activity>

<Placeholder label="To add: Ámbar's test environments">

- TODO (maintainers): the environments teams can run larger tests in

</Placeholder>

</div>
</div>

<!--
From chapter 14 of Software Engineering at Google ("Larger Testing"): "The primary reason larger tests exist is to address fidelity." It lists what unit tests miss: unfaithful doubles, configuration issues, problems under load, and unanticipated behaviours, since "Unit tests are limited by the imagination of the engineer writing them." The chapter also says "At Google, configuration changes are the number one reason for our major outages." That's Google's finding: say so.

The chapter's types of larger tests include functional tests of interacting services, load and stress tests, deployment configuration tests, A/B diff tests, probers and canary analysis, and disaster recovery tests. Releasing safely covers canaries; Disaster recovery and resilience testing covers disaster recovery and chaos tests. Don't go into either here.

In the activity, ask people to write the risk down, then take two or three answers from volunteers in different roles. Data engineers often name schema changes upstream or a much larger daily volume: both are good answers.

The chapter warns that larger tests need "Extra effort" to keep them from slowing developers down. Session 2 covers where they run in the pipeline.

TODO (maintainers): which environments Ámbar teams can use for integration and load tests, and how to get one.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Tests and review are how teams keep shipping fast: count them as delivery work, not overhead |
| **Engineering managers** | Make review a daily habit, and protect time to fix flaky tests before people stop trusting them |
| **Software engineers** | Test behaviours through public APIs, and prefer real dependencies or fakes to mocks |
| **Data engineers** | Test transformations on small known datasets, and check the output, not the calls |
| **SREs and platform engineers** | Offer tested fakes of platform services, and review for what the person on call will need |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Pick the one behaviour of your service you'd least like to break. Break it on purpose in a local branch, and check that a test fails with a message that says why. If none does, write that test.</Callout>

<QrCode deck="code-changes/session-1" />

<!--
This is the Beyoncé Rule applied to one behaviour. For a booking service, it might be the price; for a pipeline, that a day's data isn't loaded twice. Throw the branch away afterwards. Department SREs can look at the result with the team, if asked.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Name two things code review does for reliability, other than finding bugs." icon="i-carbon-help"><div v-click class="text-muted">Any two: comprehension, knowledge sharing (including for whoever is on call), consistency, shared ownership, a record of why each change was made.</div></Card>
<Card title="2. Why does a test that checks calls, not results, make changes harder?" icon="i-carbon-help"><div v-click class="text-muted">It fails when the code changes but the behaviour doesn't, and it can't show the result is right.</div></Card>
<Card title="3. What can a larger test catch that a unit test can't?" icon="i-carbon-help"><div v-click class="text-muted">A double that disagrees with the real thing, configuration problems, behaviour under load, and the unexpected.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="swe-book" ch="9" title="Code Review" />

<SreRef book="swe-book" ch="11" title="Testing Overview" />

<SreRef book="swe-book" ch="12" title="Unit Testing" />

<SreRef book="swe-book" ch="13" title="Test Doubles" />

<SreRef book="swe-book" ch="14" title="Larger Testing" />

<SreRef book="sre-book" ch="17" slug="testing-reliability" title="Testing for Reliability" />

<!--
An appendix: share it in the follow-up email. Chapter 17 of the SRE book covers testing from the reliability side: "Testing is the mechanism you use to demonstrate specific areas of equivalence when changes occur."
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Code review and tests

<!--
Likely questions:

- "Won't more tests slow us down?" Google's web server team shipped more changes, not fewer, once every change came with tests. Slow tests do slow teams down: keep most tests small, and session 2 covers which tests to run when.
- "What coverage should we aim for?" Chapter 11 is wary of coverage targets, which teams tend to treat as a ceiling. Ask instead whether each behaviour you'd hate to break has a test.
- "Do we need two reviewers?" Google usually uses one, with the right knowledge. One reviewer who owns the area is often better than several who each assume someone else looked.
- "Can AI review our code?" It can help, like any automated check. The team still owns the change: AI drafts, you decide.
-->
