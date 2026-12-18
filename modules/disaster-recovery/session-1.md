---
theme: sre-education
title: "Disaster recovery and resilience testing: Designing for recovery"
module: "Disaster recovery and resilience testing"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Designing for recovery

Recovery objectives, services that can come back, and restores you've proved.

<!--
Session goal: by the end, people can set recovery objectives for a service, design it so it can be brought back, prove its restores work, and say what the EU's Digital Operational Resilience Act asks of recovery.

Who it's for: software engineers and tech leads who own a service (the Service owner add-on), data engineers, and SREs and platform engineers. Managers are welcome: the recovery objectives are agreed with product.
-->

---

# What you'll be able to do

<v-clicks>

- Set recovery time and recovery point objectives for a service
- Design a service so it can be brought back, with few dependencies on the way
- Prove that restores work, with a restore drill
- Say what DORA asks of response and recovery

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".

DORA here is the EU regulation, the Digital Operational Resilience Act. Say early that it isn't the DORA research on software delivery that other modules mention: same name, different thing. It applies to financial firms in the EU, so it may not apply to your organisation at all. It's here because it writes down, clearly and publicly, what a regulator expects of recovery, and the practices in this module meet it.
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Restore day | 5 |
| Part 1 · Recovery objectives | 10 |
| Part 2 · Designing for recovery | 10 |
| Part 3 · Restores, not backups | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": department SREs can help plan a first restore drill, if asked.
-->

---

# Restore day

<Activity minutes="3" kind="predict" title="Predict">At 09:00 a script deletes your service's main database. Backups run every night. When can customers use the service again, and what have they lost?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="Within the hour, nothing lost" icon="i-carbon-checkmark-outline" tone="muted" />
<Card title="By lunchtime, everything since last night lost" icon="i-carbon-time" tone="muted" />
<Card title="We don't know" icon="i-carbon-help" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">With nightly backups, everything since last night is at risk. How long the restore takes, only a test tells you.</div>

<!--
Take a vote, then reveal.

"Nothing lost" isn't possible with nightly backups alone: anything written since the last backup is gone, unless there's another copy (soft deletion, a log, point-in-time recovery). The second option is the best case. If anyone picks the third, thank them: it's the honest answer for a restore nobody has tried.

Chapter 17 of the SRE book opens with "If you haven't tried it, assume it's broken." This session is about getting from "we don't know" to a number you've measured.
-->

---
layout: section
part: "Part 1 · Recovery objectives"
---

# Part 1

## Recovery objectives

<!--
About 10 minutes: the two numbers, and what DORA asks.
-->

---

# Two numbers for every function

<div class="text-sm">

| Function (illustrative) | If it's lost | Recovery point: data you can lose | Recovery time: until it's back |
|---|---|---|---|
| Buying a ticket | Lost sales, and visitors unsure what they bought | None | 1 hour |
| Saved baskets | Visitors choose their tours again | 1 hour | 1 day |
| Marketing reports | A report is late | 1 day | 3 days |

</div>

<div v-click>

<Activity minutes="3" kind="pairs">For your service's main datastore: what recovery point and time would you want? What would you get today, honestly?</Activity>

</div>

<!--
The rows and numbers are illustrative: they show that functions differ, not what Ámbar's are.

Recovery point objective (RPO): how much data you can afford to lose, measured in time. Recovery time objective (RTO): how long until the function works again. Set them per function, from what the loss costs customers and the business, with your product manager. A tighter objective costs more: more frequent backups, standby capacity, more testing.

In the activity, the gap between "want" and "get today" is the point. If pairs can't say what they'd get today, that's the most useful answer: it's what a restore drill finds out.

TODO (maintainers): Ámbar's business impact analysis, if there is one, and any recovery objectives already set for Ámbar's functions.
-->

---

# What DORA asks of recovery

<div class="grid grid-cols-3 gap-4 mt-2 text-sm">
<Card v-click title="Plans that are tested" icon="i-carbon-document" eyebrow="Article 11">Response and recovery plans, tested at least yearly and after big changes, including switching over to standby capacity.</Card>
<Card v-click title="Restores that are tested" icon="i-carbon-renew" eyebrow="Article 12">Backup policies, restore procedures tested periodically, and restores onto systems kept apart from the source.</Card>
<Card v-click title="Objectives per function" icon="i-carbon-time" eyebrow="Article 12">Recovery time and point objectives for each function, set by how critical it is.</Card>
</div>

<Placeholder v-click label="To add: the rules that apply to Ámbar">

- TODO (maintainers): whether any regulation or contract sets recovery requirements for Ámbar, who owns them, and where recovery plans live

</Placeholder>

<!--
DORA is Regulation (EU) 2022/2554, the Digital Operational Resilience Act. It has applied since 17 January 2025, to financial entities in the EU, such as banks, payment and investment firms, and insurers (Article 2(1)). A dinosaur park isn't one of them: the slide uses DORA as a published example of what a regulator asks of recovery. If your organisation is in scope, its DORA programme says what applies to you.

The cards paraphrase the regulation. Article 11(6): test the ICT business continuity plans and the response and recovery plans at least yearly and after substantive changes to systems supporting critical or important functions; entities other than microenterprises include cyber-attack and switchover scenarios. Article 12(2): test backup, restoration and recovery procedures periodically. Article 12(3): restore onto systems physically and logically segregated from the source. Article 12(6): set recovery time and recovery point objectives for each function, taking into account whether it's critical or important.

How to say it: the regulation asks for evidence that recovery works. The practices in this module produce that evidence as they go. Don't present the slide as compliance work imposed on teams; present it as the same thing good engineering wants, written down.

Don't interpret the regulation beyond the cards. Questions about what counts as a "critical or important function" in an organisation that's in scope go to whoever owns its DORA programme.

TODO (maintainers): whether any regulation or contract sets recovery requirements for Ámbar; who owns them; which services support critical functions; and where recovery plans are kept.
-->

---
layout: section
part: "Part 2 · Designing for recovery"
---

# Part 2

## Designing for recovery

<!--
About 10 minutes: what you're recovering from, and designing a service so it can come back.
-->

---

# What you're recovering from

<div class="grid grid-cols-4 gap-3 mt-2 text-sm">
<Card v-click title="Random" icon="i-carbon-chip">A disk fails, a zone goes down.</Card>
<Card v-click title="Accidental" icon="i-carbon-trash-can">A table is dropped, a bad config is pushed.</Card>
<Card v-click title="Software" icon="i-carbon-debug">A bug corrupts data slowly, for weeks.</Card>
<Card v-click title="Malicious" icon="i-carbon-security">Ransomware, or a stolen credential.</Card>
</div>

<Callout v-click kind="warn" title="After an attack">Backups may hold the attacker's changes, and the attacker may be watching the recovery. Plan this one with your security colleagues.</Callout>

<!--
The four kinds are from chapter 9 of Building Secure and Reliable Systems. Each needs a different recovery: a failed zone needs failover; a slow corruption needs a backup from before it started, which may be older than you keep; an attack needs a known clean state.

The callout is from chapter 18 of the same book: an in-place restore of a backup that isn't old enough can bring the compromise back, and an attacker can react to what responders do. That's why DORA asks for restores onto separate systems.

Ask the room which of the four their recovery plan covers today. If it covers only the first, that's the gap to note.
-->

---

# Design so it can come back

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Know the intended state:** infrastructure and config as code, so you can rebuild from it
- **Few dependencies on the way back:** the restore shouldn't need what's down
- **The emergency path is the normal one, faster:** a path you use every day works on the bad day
- **Emergency access that's tested:** credentials that work when sign-in doesn't

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="pairs">List what your recovery needs: the pipeline, the container registry, secrets, sign-in, a person. Which could be down at the same time as your service?</Activity>

</div>
</div>

<!--
All four are from chapter 9 of Building Secure and Reliable Systems.

Intended state: if the system is described in code, rebuilding it is running that code. If it was built by hand, rebuilding is archaeology.

Dependencies: the chapter warns that restoring from scratch exercises a chain of dependencies, and can reveal circular ones: the restore tool runs on the platform you're restoring, or the secrets store needs the database that's gone.

The emergency path: Google suggests the emergency push system should be the regular push system turned up to maximum speed. A separate emergency process that's never used tends not to work.

Emergency access: break-glass credentials, tested. The chapter notes it's often people, not technology, that make break-glass tools fail: nobody remembers where they are.

In the activity, listen for circular dependencies and for "a person": one person who knows how is a dependency too.

TODO (maintainers): how emergency access works at Ámbar, if it can be described in a session.
-->

---
layout: section
part: "Part 3 · Restores, not backups"
---

# Part 3

## Restores, not backups

<!--
About 10 minutes: layers of protection, and a restore drill.
-->

---

# Layers of protection

<blockquote>No one really wants to make backups; what people really want are restores.</blockquote>
<div class="text-sm text-subtle text-right">SRE book, chapter 26</div>

<div class="grid grid-cols-3 gap-4 mt-3 text-sm">
<Card v-click title="Soft deletion" icon="i-carbon-undo">Undo for the common mistake, quickly.</Card>
<Card v-click title="Backups" icon="i-carbon-data-backup">For what soft deletion misses. Kept apart, and protected like the original.</Card>
<Card v-click title="Validation" icon="i-carbon-data-check">Find corruption early, before it's in every backup.</Card>
</div>

<Callout v-click kind="tip">Replication isn't a backup: a delete or a corruption replicates too.</Callout>

<!--
The layers are from chapter 26 of the SRE book ("Data Integrity"): soft deletion first, then backups and their recovery methods, then early detection by validating data out of band. Replication helps with some failures, such as losing a machine, but copies mistakes as faithfully as data.

"Protected like the original" is from chapter 9 of Building Secure and Reliable Systems: backups need the same integrity protection as primary storage, or they become the easiest way in.

The data pipelines module covers restores for datasets. This applies to every datastore a service owns: databases, object storage, queues that hold state, and configuration.
-->

---

# A restore drill

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

1. **Pick one datastore:** the one users would miss most
2. **Restore the latest backup** somewhere separate
3. **Time it,** from "start" to "the service can read it"
4. **Check the data:** counts, known records, the app's own reads
5. **Compare** with the recovery point and time; write down the gaps

</v-clicks>

</div>
<div v-click>

<Activity minutes="2" kind="solo">How long would a full restore of your main datastore take? Write your guess. You'll compare it with the real number.</Activity>

</div>
</div>

<!--
A worked example of a drill. Restoring into a separate environment is safe for production and matches what DORA asks (Article 12(3)). Checking the data matters: a restore that finishes but holds the wrong data isn't a recovery. Article 12(7) asks for checks and reconciliations after an incident for the same reason.

Two AI skills help, if teams use them: backup-restore-auditor finds which datastore to test first and when it was last restored; game-day-planner writes the drill's plan. People run the drill.

The guess in the activity is a hypothesis. Keep it: "Try it this week" is how to check it.

TODO (maintainers): where teams can restore to (a scratch account or environment), and Ámbar's backup tooling.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Ask for recovery objectives for each critical function, and when a test last met them |
| **Engineering managers** | Agree recovery objectives with your product manager, and make time for a restore drill |
| **Software engineers** | List what your recovery depends on, and remove one dependency on what could be down |
| **Data engineers** | Restore a dataset into a scratch location, and check it with your own validation queries |
| **SREs and platform engineers** | Keep the platform's recovery path short on dependencies, and run first drills with teams |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Find when your service's main datastore was last restored, and how long it took. If nobody knows, book a restore drill into a separate environment.</Callout>

<QrCode deck="disaster-recovery/session-1" />

<!--
Finding out and booking a date is the task. The drill itself can come later. Department SREs can help plan the first one, if asked.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What's the difference between the recovery point and the recovery time?" icon="i-carbon-help"><div v-click class="text-muted">The point is how much data you can lose. The time is how long until it works again.</div></Card>
<Card title="2. Why isn't replication a backup?" icon="i-carbon-help"><div v-click class="text-muted">A delete or a corruption is copied to the replica too.</div></Card>
<Card title="3. Why restore into a separate environment?" icon="i-carbon-help"><div v-click class="text-muted">It can't harm production, and after an attack the source may not be trustworthy.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="bsrs" ch="9" title="Design for Recovery" />

<SreRef book="sre-book" ch="26" slug="data-integrity" title="Data Integrity: What You Read Is What You Wrote" />

<SreRef book="bsrs" ch="18" title="Recovery and Aftermath" />

<div class="mt-4 text-sm">

[Regulation (EU) 2022/2554, the Digital Operational Resilience Act, on EUR-Lex](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng): Articles 11 and 12.

</div>

<!--
An appendix: share it in the follow-up email. The regulation's official text is on EUR-Lex; the articles cited in this session are 11 (response and recovery) and 12 (backup, restoration and recovery).
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Designing for recovery

<!--
Likely questions:

- "We're on a managed database with automatic backups. Aren't we covered?" The backups probably exist. Whether a restore works, how long it takes and what it loses are still unknown until you try one.
- "Who sets our recovery objectives?" The team, with its product manager, from what a loss costs. Where a regulation such as DORA applies, whoever owns that programme will want to see them. TODO (maintainers): whether that applies at Ámbar, and who it is.
- "Isn't this the security team's job?" Recovery from an attack needs them. Recovery from a dropped table or a failed zone is the service owner's, and the design choices are yours.
-->
