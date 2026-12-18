---
theme: sre-education
title: "Security and reliability as one discipline: Least privilege and blast radius"
module: "Security and reliability as one discipline"
session: "Session 1 of 2"
routerMode: hash
transition: slide-left
mdc: true
duration: 45min
timer: countdown
layout: cover
---

# Least privilege and blast radius

Why security and reliability are one discipline, and how to keep any one mistake or attack small.

<!--
Session goal: by the end, people can say why security and reliability share their failures and their fixes, cut the access their service and its pipeline hold to what they need, and keep one failure or one stolen credential from spreading.

Who it's for: software engineers and tech leads who own a service (the Service owner add-on), data engineers, and SREs and platform engineers. Engineering managers are welcome: access and reviews take team time.
-->

---

# What you'll be able to do

<v-clicks>

- Say where security and reliability share failures and fixes, and where they pull apart
- Cut the access a service and its pipeline hold to what they need
- Limit the blast radius of a mistake or a stolen credential, with compartments

</v-clicks>

<!--
Read the objectives out. Come back to them in "Check yourself".

Say early that this isn't a security training course. It's about design choices that make services harder to break, by accident or on purpose, and easier to recover. Security colleagues are partners in it, and session 2 covers when to bring them in.
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| One credential, two threats | 5 |
| Part 1 · One discipline | 10 |
| Part 2 · Least privilege | 10 |
| Part 3 · Limiting the blast radius | 10 |
| What this means for you, try it this week, and check yourself | 4 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
Point at "How we'll work with you": department SREs can look at a service's access with the team, if asked.
-->

---

# One credential, two threats

<Activity minutes="3" kind="predict" title="Predict">A deploy pipeline's credential can delete every production database. Over the next year, which is more likely to use that power?</Activity>

<div class="grid grid-cols-3 gap-3 mt-4 text-sm">
<Card title="An attacker who steals it" icon="i-carbon-security" tone="muted" />
<Card title="A mistake: a bad script or a wrong command" icon="i-carbon-warning-alt" tone="muted" />
<Card title="It doesn't matter: the fix is the same" icon="i-carbon-help" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">Whoever pulls the trigger, a credential that can do less does less damage.</div>

<!--
Take a vote, then reveal.

There's no data in the room to settle the first two, and that's fine. The third option is the point: chapter 5 of Building Secure and Reliable Systems says "Unnecessary privilege leads to a growing surface area for possible mistakes, bugs, or compromise", and that when you accidentally issue a command to delete all the data, "the fewer permissions you have, the better!"

Say what the session will do: look at why security and reliability so often need the same design, then at two ways to keep damage small, least privilege and compartments.
-->

---
layout: section
part: "Part 1 · One discipline"
---

# Part 1

## One discipline

<!--
About 10 minutes: what the two share, and where they pull apart.
-->

---

# Same damage, different causes

<div class="grid grid-cols-2 gap-6 mt-2 text-sm">
<Card title="Reliability assumes" icon="i-carbon-warning-alt">Some things will go wrong at some point: disks, deploys, people.</Card>
<Card title="Security assumes" icon="i-carbon-security">An adversary could be trying to make things go wrong at any point.</Card>
</div>

<v-clicks>

- **Both are invisible when they work,** so both are easy to under-fund
- **Simplicity helps both:** fewer surprising interactions, a smaller attack surface, faster response
- **Both are hard to add later:** skipping them speeds up the first release and slows every one after

</v-clicks>

<!--
From chapter 1 of Building Secure and Reliable Systems ("The Intersection of Security and Reliability"). The two cards paraphrase it: designing for reliability assumes some things will go wrong at some point; designing for security assumes an adversary could be trying to make things go wrong at any point.

The last bullet is from chapter 4 ("Design Tradeoffs"): it's usually hard to bolt security and reliability onto an existing system, and deferring them "usually slows you down significantly" later. Say this in terms of velocity: the reason to design for both early is to keep shipping fast later.

The same chapter calls reliability "primarily an emergent property of the design of your system", and security the same: no single "security module" makes a service secure. That's why this is a design session.
-->

---

# Where they pull apart

<div class="text-sm">

| Choice | The reliable instinct | The secure instinct |
|---|---|---|
| **A lock loses power** | Fail open, so people can leave | Fail closed, so nobody gets in |
| **Redundancy** | More copies, more paths | Each copy is something more to attack |
| **An incident** | Many people, many eyes | Few people, need to know |

</div>

<div v-click>

<Activity minutes="3" kind="pairs">Your service's sign-in or permissions check is down. Should requests fail open or fail closed? Does the answer change for reading the live map and changing a payment?</Activity>

</div>

<!--
The three tensions are from chapter 1 of Building Secure and Reliable Systems. Its example is an electronic lock designed to stay open when the power fails, so people can get out safely: good for safety, bad for security. Redundancy increases reliability and also the attack surface. For a security incident the chapter suggests involving "the smallest number of people who can fix the problem effectively", the opposite of a reliability incident.

None of these has one right answer. The point is to decide on purpose, per function, with both views in the room.

In the activity, listen for answers that differ by function: failing open on reading public information and closed on changing money is a reasonable split. If a pair says "we've never decided", that's the useful finding: today it's whatever the code happens to do.
-->

---
layout: section
part: "Part 2 · Least privilege"
---

# Part 2

## Least privilege

<!--
About 10 minutes: the techniques, and a worked example.
-->

---

# The least access that does the job

<div class="grid grid-cols-3 gap-3 mt-2 text-sm">
<Card v-click title="Sort access by risk" icon="i-carbon-rule">Reading public data and deleting customer data don't need the same protection.</Card>
<Card v-click title="Small, narrow APIs" icon="i-carbon-api">An endpoint that does one thing well, not a shell that does anything.</Card>
<Card v-click title="Access for a while" icon="i-carbon-time">Granted for a task or an on-call shift, then gone.</Card>
<Card v-click title="A second person" icon="i-carbon-group">For the riskiest actions, someone with context who can say no.</Card>
<Card v-click title="People act through tools" icon="i-carbon-tool-box">Changes go through automation that checks and logs them.</Card>
<Card v-click title="Easy to use" icon="i-carbon-thumbs-up">A path that's hard to use gets worked around.</Card>
</div>

<!--
All six are from chapter 5 of Building Secure and Reliable Systems ("Design for Least Privilege"). Least privilege means granting "the minimum amount of access needed to accomplish a task", to people and to systems.

- Sort by risk: "You shouldn't protect all access to the same degree."
- Small APIs: the chapter adapts the Unix maxim to "Make each API endpoint do one thing well."
- Temporary access, such as for an on-call shift, reduces standing privilege.
- Multi-party authorisation: a second person approves sensitive actions. It catches mistakes as well as bad actors, but only if the approver has context and can say no.
- Google's aim is "Zero Touch": people act on production through automation and approval systems, not directly.
- Usability: the chapter warns that approval paths that are hard to use lead engineers to develop "potentially dangerous behaviors". A control people route around protects nothing.

Present these as a menu, not a checklist: which ones fit depends on the risk.

TODO (maintainers): how access to production works at Ámbar today: who can access what, and whether temporary access or a second approver exists for risky actions.
-->

---

# A worked example: pushing config

<div class="grid grid-cols-2 gap-5 mt-2 text-sm">
<Card title="A shell on every server" icon="i-carbon-terminal" tone="danger">The pipeline signs in and runs any command. A stolen key, or a bug in a script, reaches every server.</Card>
<Card title="One narrow endpoint" icon="i-carbon-api" tone="ok">The pipeline can send one config file, which is checked and logged. A stolen key can push config, and nothing else.</Card>
</div>

<div v-click>

<Activity minutes="3" kind="pairs">List the credentials your service and its pipeline hold. For the most powerful one: what can it do that the service never needs?</Activity>

</div>

<!--
A worked example, adapted from chapter 5 of Building Secure and Reliable Systems ("Working Example: Configuration Distribution"). The chapter compares ways to push web server config. Over a full shell, "A compromise of the automation's credentials is equivalent to a compromise of all of the web servers." A narrow command "presents a very small API to the caller".

Both halves are about reliability too: a script with a bug can only do what its credential allows.

In the activity, prompt pairs to think about the pipeline as well as the running service, and about data jobs: a pipeline that can write to every dataset, or a job that runs as an administrator. Listen for "we don't know what it can do": finding out is "Try it this week".

TODO (maintainers): how Ámbar manages credentials and secrets, and where a team can see what its service's roles can do.
-->

---
layout: section
part: "Part 3 · Limiting the blast radius"
---

# Part 3

## Limiting the blast radius

<!--
About 10 minutes: compartments, and a worked example.
-->

---

# Compartments

<div class="grid grid-cols-3 gap-4 mt-2 text-sm">
<Card v-click title="By role" icon="i-carbon-user-role">Each job runs as its own identity, even jobs one team owns.</Card>
<Card v-click title="By location" icon="i-carbon-location">Credentials for one environment or region don't work in another.</Card>
<Card v-click title="By time" icon="i-carbon-time">Credentials expire and rotate, so a stolen one stops working.</Card>
</div>

<Callout v-click kind="warn" title="Two costs">Too many compartments add complexity. And rotation that fails can cause the outage itself: test it like any other change.</Callout>

<!--
From the section "Controlling the Blast Radius" in chapter 8 of Building Secure and Reliable Systems: "Controlling the blast radius means compartmentalizing the impact of an event", like watertight compartments in a ship. Compartments also help responders: they can isolate or replace one part without taking everything down.

- Role separation: "different jobs should typically be run as different roles", even when one team owns them, so a compromised job can only act as itself.
- Location separation: an attack or a failure in one place doesn't spread to the next. Google doesn't treat physical location as a source of trust.
- Time separation: rotating and expiring credentials means an attacker has to keep coming back, which gives defenders more chances to notice.

The callout is from the same section: the chapter warns that expiry based on wall-clock time can cause outages if rotation fails, and that too many fine-grained compartments add complexity and coordination costs.

The same chapter's material on failure domains and degradation is covered in Handling overload and in Disaster recovery and resilience testing; this slide is only about compartments.
-->

---

# A worked example: the booking service

<div class="text-sm">

| Today (illustrative) | One step smaller |
|---|---|
| The API and the nightly job share one identity | Each runs as its own, with only its own permissions |
| One credential works in test and production | One per environment |
| A key that never expires | Short-lived credentials, issued per deploy or per run |

</div>

<div v-click>

<Activity minutes="3" kind="solo">If your service's most powerful credential leaked today, what could it reach? Which one row above would shrink that most?</Activity>

</div>

<!--
A worked example. The service and its set-up are illustrative, not Ámbar's.

Walk down the rows: each one is a separate, small change. None of them needs a big project, and each shrinks what a mistake or a stolen credential can reach.

In the activity, ask people to write the answer down rather than share it: the details of what a leaked credential could reach shouldn't go round the room. Then ask for a show of hands on which row they picked.

The Pulumi default helps here: identities and permissions written as code can be reviewed and recreated like everything else.

TODO (maintainers): whether Ámbar's environments are separate accounts or projects, and how short-lived credentials are issued, if they are.
-->

---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Fund security and reliability work as one, and ask what one stolen credential could reach |
| **Engineering managers** | Make room for small access fixes in the backlog: each is a short task that shrinks risk |
| **Software engineers** | Give each job its own identity, and remove one permission your service never uses |
| **Data engineers** | Scope pipeline credentials to the datasets each job reads and writes, not the whole warehouse |
| **SREs and platform engineers** | Make the narrow, short-lived option the easiest one the platform offers |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">List the credentials your service and its pipeline hold. For the most powerful one, find one permission it never uses, and remove it, or open a ticket to remove it.</Callout>

<QrCode deck="security-reliability/session-1" />

<!--
One permission is enough. The list is the useful part: most teams haven't written it down. Department SREs can look at it with the team, if asked.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. How does least privilege help reliability, not just security?" icon="i-carbon-help"><div v-click class="text-muted">A mistake or a bug can only do what its credential allows.</div></Card>
<Card title="2. What are the three ways to separate compartments?" icon="i-carbon-help"><div v-click class="text-muted">By role, by location and by time.</div></Card>
<Card title="3. Why can a control that's hard to use make things less safe?" icon="i-carbon-help"><div v-click class="text-muted">People work around it, and the workaround has no protection at all.</div></Card>
</div>

<!--
Ask, wait, reveal. Send the questions again a week later, before session 2.
-->

---

# Further reading

<SreRef book="bsrs" ch="1" title="The Intersection of Security and Reliability" />

<SreRef book="bsrs" ch="4" title="Design Tradeoffs" />

<SreRef book="bsrs" ch="5" title="Design for Least Privilege" />

<SreRef book="bsrs" ch="8" title="Design for Resilience" />

<!--
An appendix: share it in the follow-up email. Chapter 8's section "Controlling the Blast Radius" is the part this session uses.
-->

---
layout: end
---

# Questions?

Session 1 of 2 · Least privilege and blast radius

<!--
Likely questions:

- "Isn't this the security team's job?" They set policy and help with the hard parts. The design choices in a service, such as what its identities can do, are the team's. Session 2 covers when to bring specialists in.
- "Won't approvals slow us down?" Only for the riskiest actions, and only if the approval path is easy to use. Chapter 5 is clear that a path people route around makes things worse.
- "What about emergency access?" It bypasses the normal controls, so it should be a last resort, audited, and tested. Disaster recovery and resilience testing covers testing it. TODO (maintainers): how emergency access works at Ámbar, if it can be described.
-->