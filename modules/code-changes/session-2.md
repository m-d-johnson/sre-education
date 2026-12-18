---
theme: sre-education
title: "Reliable code changes: Continuous integration and large-scale changes"
module: "Reliable code changes"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Continuous integration and large-scale changes

Running the right tests at the right time, and landing one change across many services without breaking them.

<!--
Session goal: by the end, people can decide which tests run before a change merges and which after, keep flaky tests from eroding trust, and plan or receive a change that spans many services so that it lands safely.

Who it's for: software engineers (this module is on their learning path), tech leads who own a service (the Service owner add-on), and SREs and platform engineers, who often run the changes that span many services. Data engineers are welcome: shared libraries and schema changes cross pipelines too.

Session 1 covered review and tests. Releasing safely covers the build and deploy pipeline after a change merges; this session stops at the merge.
-->

---

# What you'll be able to do

<v-clicks>

- Decide which tests run before a change merges, and which run after
- Keep flaky tests from wearing away trust in the build
- Plan, or receive, a change across many services so it lands safely

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Whose test was it? | 5 |
| Part 1 · Continuous integration | 10 |
| Part 2 · Large-scale changes | 10 |
| Part 3 · Landing one here | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": when the platform or SRE team needs to change many services at once, the aim is to make that cheap for every team, with small changes each team can review quickly.
-->

---

# Whose test was it?

<Activity minutes="3" kind="predict" title="Predict">A platform team upgrades a shared library in every service. Your service's tests all pass, the change merges, and a behaviour your users rely on breaks. What would have stopped it?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="More review by the platform team" icon="i-carbon-view" tone="muted" />
<Card title="A test in your service for that behaviour" icon="i-carbon-task" tone="muted" />
<Card title="Not upgrading at all" icon="i-carbon-pause" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">Google's answer is the test. A team changing a hundred services can't know what each one relies on. The service's own tests can.</div>

<!--
Take a vote, then reveal. The scenario is illustrative.

From chapter 11 of Software Engineering at Google: the Beyoncé Rule from session 1, "If you liked it, then you shoulda put a test on it". The chapter says infrastructure teams that change code across the codebase rely on it. If their change passes every test and still breaks a product, the product's team is "on the hook for fixing it and adding the additional tests."

Say it about the system, not about blame: this is the agreement that makes it possible to change many services at once. The platform team can't review a hundred services' behaviour; each service's tests can check it in minutes. Not upgrading isn't free either: old libraries collect security fixes and bugs that someone has to take on later.

Say what the session will do: first, how continuous integration runs those tests; then how large changes across many services work; then what that looks like here.
-->

---
layout: section
part: "Part 1 · Continuous integration"
---

# Part 1

## Continuous integration

<!--
About 10 minutes: which tests run when, and flaky tests.
-->

---

# Before merge, and after

<div class="grid grid-cols-2 gap-5 mt-2 text-sm">
<Card v-click title="Before merge" icon="i-carbon-time" tone="accent">Fast, reliable tests only: the author waits for them. Hermetic, so they depend on nothing outside the test.</Card>
<Card v-click title="After merge" icon="i-carbon-renew">Slower, broader tests: larger tests, load, end to end. Some instability is acceptable, if someone acts on a failure.</Card>
</div>

<div v-click>

<Activity minutes="3" kind="pairs">List your service's test suites. Which run before merge today? Is there one you'd move, either way?</Activity>

</div>

<!--
From chapter 23 of Software Engineering at Google ("Continuous Integration"). Continuous integration is "a software development practice where members of a team integrate their work frequently". Its summary: "CI should optimize quicker, more reliable tests on presubmit and slower, less deterministic tests on post-submit." For presubmit (before merge), the chapter suggests "only fast, reliable ones". "On post-submit, you can accept longer times and some instability, as long as you have proper mechanisms to deal with it."

A hermetic test runs against a test environment that is "entirely self-contained": no shared staging database, no call to a real third party. That's what makes it fast and repeatable.

The reason for running anything before merge is cost: the chapter says the cost of a bug "grows almost exponentially the later it is caught", which is why people call it "shifting left on testing".

In the activity, listen for slow end-to-end suites that block every change (candidates to move after merge), and for important checks that only run after deploy (candidates to move earlier, if they can be made fast). For data engineers: a test of a transformation on a small fixture belongs before merge; a full backfill comparison belongs after.

TODO (maintainers): Ámbar's CI system, and whether teams can run tests after merge as well as before.
-->

---

# Flaky tests

<div class="grid grid-cols-2 gap-5 mt-2 text-sm">
<div>

<v-clicks>

- **A flaky test erodes trust** like a broken one: people start to rerun, then to ignore
- **At scale it adds up:** Google reports a rate of about 0.15%, which still means thousands of flaky results a day
- **Fix them as they appear,** or replace them with a test that's deterministic
- **A failure after merge** needs an owner who acts on it, or it's noise

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="room">Show of hands: when a test fails on your change, is your first move to read the failure, or to rerun it?</Activity>

</div>
</div>

<!--
Chapter 23 of Software Engineering at Google: flaky tests "erode confidence similar to a broken test". Chapter 11 gives Google's rate: "our flaky rate hovers around 0.15%, which implies thousands of flakes every day", and warns that as a suite approaches 1% flakiness, its tests "begin to lose value". Chapter 13 of Building Secure and Reliable Systems ("Testing Code") says simply: "Try to fix flaky tests as they arise."

The reliability point: a team that reruns by habit will rerun past a real failure one day.

The activity is about habits in the team's system, not about any person: if most hands say "rerun", ask what makes rerunning the sensible choice today. That's the flakiness to fix.

Keep the advice to fixing or replacing. Skipping or deleting a test removes the protection it gave: if a test has to go, decide what replaces it.
-->

---
layout: section
part: "Part 2 · Large-scale changes"
---

# Part 2

## Large-scale changes

<!--
About 10 minutes: what a large-scale change is, and how Google makes them safe.
-->

---

# One change, many services

<div class="grid grid-cols-2 gap-6 mt-2 text-sm">
<div>

**A large-scale change** is a set of related changes that can't practically be made as one.

<v-clicks>

- Replacing a deprecated library or API
- Upgrading a compiler, runtime or base image
- Moving everyone from an old system to a new one
- Cleaning up a pattern that keeps causing bugs

</v-clicks>

</div>
<div v-click>

<Callout kind="key" title="Why it matters for reliability">If changing every service is expensive, old versions stay: with their bugs, their security fixes not applied, and their operational knowledge fading.</Callout>

</div>
</div>

<!--
From chapter 22 of Software Engineering at Google ("Large-Scale Changes"): "an LSC is any set of changes that are logically related but cannot practically be submitted as a single atomic unit." The four kinds of change are the chapter's examples.

One change can't touch everything at once: version control and review scale badly with the size of a change, and "As the number of files in a change increases, the probability of encountering a merge conflict also grows". At Ámbar, with a repository per service, it can't be one change at all.

The chapter's summary: "An LSC process makes it possible to rethink the immutability of certain technical decisions." In other words, a choice that would be too expensive to undo across every service becomes something you can change.

The callout is the reliability case. Ask SREs and platform engineers in the room whether they can think of a migration that stalled with a few services left behind. Don't name teams.
-->

---

# How Google makes them safe

<div class="grid grid-cols-4 gap-3 mt-2 text-sm">
<Card v-click eyebrow="1" title="Agree it" icon="i-carbon-document">A short proposal: why, and what it changes.</Card>
<Card v-click eyebrow="2" title="Generate it" icon="i-carbon-bot">Made by a tool, not by hand.</Card>
<Card v-click eyebrow="3" title="Split it" icon="i-carbon-flow">Small pieces by owner, each tested and reviewed on its own.</Card>
<Card v-click eyebrow="4" title="Clean up" icon="i-carbon-clean">Stop new uses of the old thing.</Card>
</div>

<div v-click>

<Activity minutes="3" kind="pairs">Think of the last change that touched many services or pipelines here. Which of the four steps went well, and which was missing?</Activity>

</div>

<!--
From chapter 22 of Software Engineering at Google. Its process has four phases:

1. Authorization: "We ask potential authors to fill out a brief document explaining the reason for a proposed change". A small group reviews it.
2. Change creation: "The change generation process should be as automated as possible".
3. Sharding and submitting: Google's tool, Rosie, "takes a large change and shards it based upon project boundaries and ownership rules". Each shard is tested, reviewed by its owners, and submitted on its own. Reviewers who see many near-identical shards need to look closely only at the anomalous ones.
4. Cleanup: "it's important to have a system that prevents additional introductions of the symbol or system" being removed, or the migration never ends.

Tests are what make step 3 work: the chapter notes that "flaky tests can seriously affect the throughput of an LSC system", because each flaky failure stops a shard. That links back to part 1.

The chapter also says "Making LSCs means making a habit of making LSCs": the tools and trust only build up if teams do them regularly.

In the activity, prompt pairs to think about dependency upgrades, a base image change, a move to a new logging or metrics library, or a schema change across pipelines. Listen for "it was done by hand" (step 2) and "we're still not finished" (step 4).
-->

---
layout: section
part: "Part 3 · Landing one here"
---

# Part 3

## Landing one here

<!--
About 10 minutes: a worked example, and what each side can do.
-->

---

# A worked example: a shared library upgrade

<div class="text-sm">

| Step (illustrative) | What makes it land smoothly |
|---|---|
| A proposal explains why, and what changes for each service | Teams know why before a change arrives |
| A tool opens one small change in each service's repository | Each team reviews only its own, in minutes |
| Each change runs that service's own tests before merge | The service's tests decide, not the platform team's guess |
| A failure goes back to the platform team with the log | A fix in the tool fixes every service at once |
| A check stops new uses of the old version | The migration finishes |

</div>

<Placeholder v-click label="To add: how Ámbar runs changes across services">

- TODO (maintainers): the tools Ámbar uses for changes across services or repositories, if any

</Placeholder>

<!--
A worked example. The library, the steps and the tooling are illustrative, not Ámbar's. It follows the four phases from chapter 22 of Software Engineering at Google, mapped to services that each have their own repository.

Walk down the rows. The third row is where session 1 comes back: if a service's tests check the behaviours it cares about, the change can merge with confidence. If they don't, either the team spends time checking by hand, or the change merges with nobody having checked it.

Dependency update tools that open one change per repository work the same way: the same steps apply, and the same reliance on each service's tests.

TODO (maintainers): how Ámbar runs changes across many services or repositories today, if there's a shared way (tools, who opens them, how teams are told).
-->

---

# Both sides of the change

<div class="grid grid-cols-2 gap-5 mt-2 text-sm">
<Card title="Making the change" icon="i-carbon-tool-box">Small changes per service, made by a tool. A description that says why. Look at the failures first. Finish the cleanup.</Card>
<Card title="Receiving the change" icon="i-carbon-task">Tests on the behaviours you rely on. Review within a day or two. Say early if your service needs something different.</Card>
</div>

<div v-click>

<Activity minutes="3" kind="solo">If an upgrade change arrived on your service today, would its tests tell you whether it's safe to merge? Write down the one behaviour you'd check by hand.</Activity>

</div>

<!--
The left card summarises chapter 22 of Software Engineering at Google for whoever runs the change: usually the platform or SRE team, sometimes a product team that owns a shared library. The right card is what makes that possible for the teams receiving it.

The point to draw out is that it's an agreement between teams, with velocity on both sides. The more each service's tests cover, the more of the platform's changes it can take with a quick review, and the less time anyone spends checking by hand.

In the activity, the behaviour people write down is the test they're missing. It's also a good candidate for "Try it this week" if they didn't do session 1's.

Review time: Google expects review feedback within a working day (chapter 9). At Ámbar, say what works for the team. A change that waits weeks gets conflicts, and someone has to redo it.

TODO (maintainers): if Ámbar has an agreed way for platform teams to tell service teams about changes across services, link it here.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Changes across every service are how old risk gets retired: fund the tooling, and expect them often |
| **Engineering managers** | Give upgrade changes a quick review slot, and count flaky tests as work to fix, not noise |
| **Software engineers** | Keep before-merge tests fast and hermetic, and test the behaviours you need others not to break |
| **Data engineers** | Put a small fixture test of each transformation before merge, so shared changes can check it |
| **SREs and platform engineers** | Run changes across services as small, tool-made changes per owner, and finish the cleanup |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Find your service's flakiest test: the one most often rerun. Read its last few failures, and either fix the cause or open a ticket that names it.</Callout>

<QrCode deck="code-changes/session-2" />

<!--
CI history usually shows which tests are rerun most. One test is enough. Department SREs can look at it with the team, if asked.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. Which tests belong before merge, and which after?" icon="i-carbon-help"><div v-click class="text-muted">Before: fast, reliable, hermetic tests. After: slower, broader ones, with someone who acts on a failure.</div></Card>
<Card title="2. Why do flaky tests matter for reliability?" icon="i-carbon-help"><div v-click class="text-muted">They teach people to rerun and ignore failures, so a real failure gets ignored too.</div></Card>
<Card title="3. What lets a change across many services land safely?" icon="i-carbon-help"><div v-click class="text-muted">Small changes per owner, each checked by that service's own tests, then cleanup so the old thing isn't used again.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="swe-book" ch="22" title="Large-Scale Changes" />

<SreRef book="swe-book" ch="23" title="Continuous Integration" />

<SreRef book="swe-book" ch="11" title="Testing Overview" />

<SreRef book="bsrs" ch="13" title="Testing Code" />

<SreRef book="sre-book" ch="17" slug="testing-reliability" title="Testing for Reliability" />

<!--
An appendix: share it in the follow-up email. Chapter 13 of Building Secure and Reliable Systems adds static analysis and fuzzing, which fit in the before-merge checks. Chapter 24 of Software Engineering at Google ("Continuous Delivery") goes on to releasing, which Releasing safely covers.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Continuous integration and large-scale changes

<!--
Likely questions:

- "Why should our team fix something the platform's change broke?" It isn't about fault. The team that knows the behaviour is best placed to write the test that protects it, from every future change, not only this one. The platform team still fixes its tool, and should say why a change is coming.
- "We have hundreds of dependency update pull requests. What do we do?" Fast, trusted tests before merge let most of them merge with a quick look. Group them where the tool allows, and look closely at the ones that fail.
- "What about database or data schema changes across services?" They follow the same steps, with an extra one: both versions have to work together while the change rolls out. Releasing safely and Reliability for data pipelines cover the rollout side.
-->
