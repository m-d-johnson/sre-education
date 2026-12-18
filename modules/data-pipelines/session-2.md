---
theme: sre-education
title: "Reliability for data pipelines: Running pipelines reliably"
module: "Reliability for data pipelines"
session: "Session 2 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Running pipelines reliably

Alerting on data, handling bad data and backfills, and protecting data integrity.

<!--
Session goal: by the end, data engineers can alert on data SLOs without noise, handle late, missing and bad data, plan backfills safely, and protect data integrity with tested restores.
-->

---

# What you'll be able to do

<v-clicks>

- Alert on data SLOs without noise
- Handle late, missing and bad data
- Plan backfills and reprocessing safely
- Protect data integrity with tested restores

</v-clicks>

<!--
Retrieval warm-up from session 1: "name the four data SLIs." (Freshness, completeness, correctness, coverage.)
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| The 2 a.m. backfill | 5 |
| Part 1 · Alerting on data | 10 |
| Part 2 · When data goes wrong | 10 |
| Part 3 · Data integrity | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you" briefly, then move on.
-->

---

# The 2 a.m. backfill

<Activity minutes="3" kind="predict" title="Predict">After a 6-hour outage, the team reruns every missed hour at once. What happens next?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="It catches up quickly" icon="i-carbon-checkmark-outline" tone="muted" />
<Card title="The warehouse slows for everyone" icon="i-carbon-warning-alt" tone="muted" />
<Card title="Duplicate rows appear" icon="i-carbon-copy" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">Often both of the last two.</div>

<!--
Take a vote, then ask: "who has had a backfill go wrong?" Most data engineers have a story. The scenario is made up.

Then say that the recovery itself can cause the next incident. Six hours of reruns at once compete with normal work, and if the jobs aren't safe to run twice, they duplicate data. Part 2 covers both.
-->

---
layout: section
part: "Part 1 · Alerting on data"
---

# Part 1

## Alerting on data

<!--
About 10 minutes: what to page on, and how to cut the noise.
-->

---

# What to page on

<div class="text-sm">

| Situation | Page | Ticket | Nothing |
|---|---|---|---|
| <span v-click="1">Freshness SLO burning fast: users will notice today</span> | <span v-click="1">✓</span> | | |
| <span v-click="2">Completeness slipping slowly over a week</span> | | <span v-click="2">✓</span> | |
| <span v-click="3">A job failed, retried and succeeded on time</span> | | | <span v-click="3">✓</span> |

</div>

<Callout v-click="4" kind="key">Page when users will notice soon. Everything else can wait for working hours.</Callout>

<!--
The same rule as for services: page on fast burn of the SLO, ticket slow burn, and don't involve a person for things that fixed themselves.

The third row is worth checking first: alerting on every failed attempt, even when the retry worked, pages people for problems that fixed themselves.
-->

---

# Cutting the noise

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Alert once" icon="i-carbon-notification">An upstream failure shows up at every stage. Alert where it starts.</Card>
<Card v-click title="Group by dataset" icon="i-carbon-data-base">Users see tables, not tasks. Alert on what they see.</Card>
<Card v-click title="Review regularly" icon="i-carbon-renew">Delete alerts nobody acts on.</Card>
</div>

<Activity v-click minutes="2" kind="pairs">Your noisiest pipeline alert: page, ticket, or delete?</Activity>

<!--
Pipelines are chains, so one upstream failure can fire an alert at every stage. Alert on the first, and suppress the downstream ones that follow from it.

In the activity, ask pairs whether they found an alert that should become a ticket or be deleted. Each one is a small, real improvement.
-->

---
layout: section
part: "Part 2 · When data goes wrong"
---

# Part 2

## When data goes wrong

<!--
About 10 minutes: bad data, and reruns that don't make things worse.
-->

---

# Late, missing and bad data

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Check on arrival" icon="i-carbon-search">Validate inputs before you process them.</Card>
<Card v-click title="Quarantine, don't publish" icon="i-carbon-locked">Hold bad data back. Stale is often better than wrong.</Card>
<Card v-click title="Tell consumers" icon="i-carbon-chat">What's affected, and when it will be fixed.</Card>
</div>

<Callout v-click kind="tip">Ask consumers in advance: stale or wrong, which is worse for you?</Callout>

<!--
Checking on arrival catches problems before they spread to every downstream table.

Quarantine is the data version of a rollback: publish yesterday's good data rather than today's bad data. For most consumers, stale is better than wrong, but not all: ask them.

Telling consumers early saves them from building on bad data.
-->

---

# Backfills and reprocessing

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Idempotent jobs:** safe to run twice, with the same result
- **Limit reruns:** a few at a time
- **Back off retries** after an outage, so they don't pile up

</v-clicks>

</div>
<div v-click>

<Activity minutes="3" kind="pairs">Is your main pipeline safe to run twice for the same day? How do you know?</Activity>

</div>
</div>

<!--
Idempotence is the most important property for reliable pipelines: if every job can safely run twice, reruns and retries become boring. Overwriting a partition is idempotent; appending rows usually isn't.

Limiting reruns protects shared systems, like the warehouse, from the backfill in the opening story. Chapter 25 of the SRE book describes how pipelines that all start at once ("thundering herds") overload shared resources.
-->

---
layout: section
part: "Part 3 · Data integrity"
---

# Part 3

## Data integrity

<!--
About 10 minutes: what you read is what you wrote, and practising recovery.
-->

---

# What you read is what you wrote

<div class="grid grid-cols-3 gap-4 mt-2">
<Card v-click title="Soft deletion" icon="i-carbon-trash-can">Undo mistakes within days.</Card>
<Card v-click title="Backups" icon="i-carbon-data-backup">Recover from bigger losses.</Card>
<Card v-click title="Replication" icon="i-carbon-copy">Survive losing a copy.</Card>
</div>

<Callout v-click kind="key">Nobody needs backups. <b>Everyone needs restores.</b></Callout>

<!--
These three layers are "defence in depth" from chapter 26 of the SRE book: each catches what the others miss. Soft deletion catches the most common loss, people deleting the wrong thing, fastest.

The callout paraphrases the chapter: what people want is their data back, and until you've tried a restore you don't know you can get it.
-->

---

# Practising recovery

<div class="grid grid-cols-2 gap-6 mt-2">
<div>

<v-clicks>

- **Restore drills** on a schedule
- **Measure the time** a restore takes
- **Compare it** with how long users can wait

</v-clicks>

<Placeholder v-click label="To add: Ámbar's backup policy">

- TODO (maintainers): Ámbar's backup and restore policy for data

</Placeholder>

</div>
<div v-click>

<Activity minutes="2" kind="solo">If your main dataset vanished now, how long would a restore take? Write your guess.</Activity>

</div>
</div>

<!--
A drill tells you whether the restore works and how long it takes. Otherwise, you find out at the worst moment.

The activity is a guess on purpose: the gap between the guess and the real answer is what this week's task finds.

TODO (maintainers): Ámbar's backup and restore policy for data.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Tested restores protect data; backups alone don't |
| **Engineering managers** | Book a restore drill, and measure how long it takes |
| **Software engineers** | Upstream changes can break pipelines: tell data teams before you change a feed |
| **Data engineers** | Make jobs idempotent, and quarantine bad data instead of publishing it |
| **SREs and platform engineers** | Make backups, restores and rerun limits part of the data platform |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Find out when your pipeline's data was last restored from a backup. If never, book a restore test, into a scratch location.</Callout>

<QrCode deck="data-pipelines/session-2" />

<!--
A restore into a scratch location is safe and teaches a lot. Department SREs can help plan it, if asked.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. A job failed, retried and finished on time. Page someone?" icon="i-carbon-help"><div v-click class="text-muted">No. Users weren't affected. Page when users will notice soon.</div></Card>
<Card title="2. What makes a backfill safe?" icon="i-carbon-help"><div v-click class="text-muted">Idempotent jobs, and limits on how many reruns happen at once.</div></Card>
<Card title="3. Why test restores, not just backups?" icon="i-carbon-help"><div v-click class="text-muted">A backup that won't restore is useless, and you need to know how long a restore takes.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later.
-->

---

# Further reading

<SreRef book="sre-book" ch="26" slug="data-integrity" title="Data Integrity: What You Read Is What You Wrote" />

<SreRef book="sre-book" ch="25" slug="data-processing-pipelines" title="Data Processing Pipelines" />

<SreRef book="workbook" ch="13" slug="data-processing" title="Data Processing Pipelines" />

<!--
An appendix: share it in the follow-up email.
-->

---
layout: end
---

# Questions?

Session 2 of 2 · Running pipelines reliably

<!--
Likely questions:

- "Our jobs append rows. How do we make them idempotent?" Write each run to its own partition and overwrite it, or deduplicate on a key.
- "Who should be paged for data?" The team that owns the pipeline, for its own SLOs. Upstream teams for their own.
- "Do restore tests need production data?" Restore a copy into a scratch location: it tests the real thing without risk.
-->
