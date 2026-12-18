# The SRE education curriculum

A framework for teaching site reliability engineering (SRE) across Ámbar's engineering organisation:
VPs and senior leaders, engineering managers, software engineers, data engineers, and the SREs and
platform engineers who support them. It is organised into **tracks** (the SRE fundamentals first,
then broad categories), each made of **modules**, each made of **45-minute sessions**. There are 22
modules and 46 sessions: about 34 and a half hours in all.

## The reference methodology: Google SRE

The curriculum follows the practices in Google's two free SRE books, which are the most widely
used reference for SRE:

- [*Site Reliability Engineering*](https://sre.google/sre-book/table-of-contents/) (the "SRE
  book"): the principles and the practices behind them.
- [*The Site Reliability Workbook*](https://sre.google/workbook/table-of-contents/) (the
  "workbook"): how to put them into practice, with worked examples.

Two more of Google's free books cover what those two leave out, and decks draw on them too:

- [*Building Secure and Reliable Systems*](https://google.github.io/building-secure-and-reliable-systems/raw/toc.html)
  (`bsrs`): designing for security and reliability together, from least privilege and
  recovery to crisis management.
- [*Software Engineering at Google*](https://abseil.io/resources/swe-book/html/toc.html)
  (`swe-book`): the engineering practices around the code, such as testing, code review,
  dependency management, large-scale changes and continuous delivery.

Google published a [second edition of the SRE book](https://www.oreilly.com/library/view/site-reliability-engineering/9798341607675/)
in 2026 (`sre-book-2e`). It isn't free online, so decks cite the first edition where it covers a
topic, and the second edition, by chapter number, only for what's new in it, such as the
reliability of AI features and AI for SRE. Decks paraphrase it and quote it only briefly.

Every session cites the chapters it draws on, on its "Further reading" slide (the `<SreRef>`
component). Ámbar's own tools, policies and people sit on top of that: where Ámbar does
something differently from Google, the slide says so. Ámbar facts come from the maintainers;
outlines mark the gaps as `TODO (maintainers)`.

## Audiences and tone

Teams at Ámbar are unusually autonomous, and practices spread because they're useful, not
because they're enforced. The material is written to persuade:

- **Velocity first.** The aim is to keep teams shipping fast and to remove friction. Every
  session says so early, in "How we'll work with you" (the theme's `<OurCommitments>`).
- **Defaults with reasons.** Every standard comes with the problem it solves and what it costs.
  Nothing is presented as a rule that will be enforced, and teams can leave the paved road
  knowing what they then own.
- **Invitations, not mandates.** Volunteer teams go first. Error budget policies are each team's
  own agreement with its product manager.
- **Every role is addressed.** Leaders, managers, software and data engineers each have a path
  (below). The SREs, many of whom came from DevOps, learn the methodology first, in
  "Practising SRE", before teams are sent to them for help.
- **The platform goes first.** Platform and SRE teams publish their own SLOs and toil, and hold
  themselves to what they recommend.

## How sessions teach

Each session is built on a few well-evidenced findings from education and cognitive psychology.
They are why the template looks the way it does, and every written session should use them.

| Principle | The evidence, in short | What it looks like on the slides |
| --- | --- | --- |
| **Retrieval practice** | Recalling something strengthens memory far more than re-reading it (the "testing effect": Roediger and Karpicke, 2006). | A **"Check yourself"** slide near the end: three questions, answers revealed on click. Sessions after the first open by asking the room to recall the last one. |
| **Prediction and generation** | Guessing before you're told, even wrongly, makes the answer stick better (the generation effect; pretesting). | Hooks ask the room to **vote or predict** before anything is explained. `<Activity kind="predict">`. |
| **Worked examples** | Novices learn faster from studying a worked solution than from solving problems unaided (Sweller's worked-example effect). | Each idea comes with **one concrete, worked example**, then the room applies it to their own service. |
| **Manage cognitive load** | Working memory is small. Extra detail, split attention and dense slides crowd out learning (cognitive load theory; Mayer's multimedia principles). | **One idea per slide**, revealed a step at a time; words and a simple visual together; nothing decorative. |
| **Active learning** | Short activities beat lecture for learning and retention (Freeman et al., 2014). | A **2–4 minute activity** in each of the three parts (`<Activity>`): pairs, sorting, spotting the problem. |
| **Relevance for adult learners** | Adults learn best from problems they recognise and can use straight away (andragogy; problem-centred learning). | Hooks start from **their** pain; examples come from **Ámbar's** kind of systems; every session ends with a task on their own service. |
| **Implementation intentions** | Specific "when X, I will Y" plans make people markedly more likely to act than general good intentions (a medium-to-large effect across 94 studies: Gollwitzer and Sheeran, 2006). | **"Try it this week"** is one specific, small task, phrased as when and what. |
| **Spacing** | Learning spread over time lasts longer than the same learning massed together (the spacing effect). | Modules are several sessions **days apart**, each recapping the last; the follow-up email repeats the "Check yourself" questions a week later. |
| **Psychological safety** | People only volunteer mistakes and questions when it feels safe (Edmondson, 1999). | Activities ask about **systems and habits, not people**; presenters go first with their own examples. |

## The 45-minute session

Every session is a standalone Slidev deck built on the same template, so audiences always know
where they are and presenters can plan to the minute.

| Segment | Minutes | Slides |
| --- | --- | --- |
| Cover, objectives, and the plan with "How we'll work with you" | 1 | 3 |
| Hook: a question, prediction or story that gets the room talking | 4 | 1 |
| Part 1 | 10 | 3: a section slide and two content slides, one with an activity |
| Part 2 | 10 | 3 |
| Part 3 | 10 | 3 |
| **What this means for you**, Try it this week, and **Check yourself** | 4 | 3 |
| Questions | 6 | 1, next to a further-reading slide that isn't presented |
| **Total** | **45** | **about 18** |

Rules of thumb:

- **Three or four objectives per session,** each something a person can do afterwards.
- **One idea per slide.** If a part needs more than about three slides, split the session.
- **At least one activity per part** of two minutes or more, and a prediction in the hook.
- **"What this means for you" has one line per role** (leaders, managers, software engineers,
  data engineers, SREs), tied to the session, so everyone leaves knowing what it means for their
  job. Modules for a single role (Reliability for leaders, Practising SRE) don't need one.
- **"Check yourself" asks, it doesn't tell:** questions on screen, answers on the next click.
- **Every session ends with an exercise** small enough to do in under an hour, on the person's
  own service.
- **Sessions stand alone** but are designed to be delivered in order. A session can recap the
  one before it in a slide, never more.

## Tracks and modules

The first track, **Fundamentals**, is the basics of SRE: where to start. The other five are
broad categories, to take as a team needs them. The track names and descriptions live in
`TRACKS` in `scripts/lib.mjs`, which the site, the API (`curriculum/tracks`) and `llms.txt` read;
a module's track is `"track"` under `"sreEducation"` in its `package.json`.

### Fundamentals

**Start here.** The basics of Google's SRE methodology that everything else builds on: risk
and error budgets, SLOs, monitoring and alerting, toil, and learning from failure. Ten sessions,
7.5 hours. Each role's learning path below takes them at the depth its job needs.

| Module | Sessions (45 minutes each) | Total | Google SRE chapters | Status |
| --- | --- | --- | --- | --- |
| [What SRE is](modules/sre-foundations/) | 1. SRE in a nutshell<br>2. Embracing risk | 90 min | SRE book 1, Workbook 1, SRE book 3, SRE book A | draft |
| [Service level objectives](modules/sli-slo/) | 1. What they are, and why<br>2. How to set one up | 90 min | SRE book 4, Workbook 2, Workbook 5 | draft |
| [Monitoring and alerting](modules/monitoring-alerting/) | 1. What to monitor<br>2. Alerts that matter | 90 min | SRE book 6, Workbook 4, SRE book 10, Workbook 5 | draft |
| [Toil and automation](modules/toil-automation/) | 1. Recognising toil<br>2. Automating it away | 90 min | SRE book 5, Workbook 6, SRE book 7, SRE book 9, Workbook 7 | draft |
| [Postmortems](modules/postmortems/) | 1. Blameless postmortems<br>2. From postmortem to change | 90 min | SRE book 15, SRE book D, Workbook 10, SRE book 16, Workbook C | draft |

### Observe and respond

Being ready when users are hurting: on-call, managing incidents, debugging with traces, and using
AI in incident work.

| Module | Sessions (45 minutes each) | Total | Google SRE chapters | Status |
| --- | --- | --- | --- | --- |
| [Being on-call](modules/on-call/) | 1. Sustainable on-call<br>2. Interrupts, playbooks and handovers | 90 min | SRE book 11, Workbook 8, SRE book 29, SRE book 28 | draft |
| [Managing incidents](modules/incident-response/) | 1. Running an incident<br>2. Troubleshooting under pressure<br>3. Practising for incidents | 135 min | SRE book 14, SRE book C, Workbook 9, SRE book 12, SRE book 13, SRE book 28, SRE book 17 | draft |
| [Debugging with traces](modules/debugging-traces/) | 1. Following a request<br>2. From alert to root cause | 90 min | SRE book 12, SRE book 6, Workbook 4, BSRS 15; OpenTelemetry documentation | draft |
| [AI for SRE](modules/ai-for-sre/) | 1. AI in incident work<br>2. How much to trust it | 90 min | SRE book 2nd edition 21, SRE book 12, SRE book 15, SRE book 7, BSRS 5; Google's accounts of AI in SRE; research on automation bias | draft |

### Change safely

Shipping changes without hurting users: code review, testing and large-scale changes, releases,
rollouts and production readiness.

| Module | Sessions (45 minutes each) | Total | Google SRE chapters | Status |
| --- | --- | --- | --- | --- |
| [Releasing safely](modules/release-engineering/) | 1. Release engineering<br>2. Canaries and progressive rollouts | 90 min | SRE book 8, Workbook 14, Workbook 16, SRE book 27, SRE book E | draft |
| [Production readiness](modules/production-readiness/) | 1. What production-ready means<br>2. Running a readiness review | 90 min | SRE book 32, SRE book B, Workbook 18, SRE book 27 | draft |
| [Reliable code changes](modules/code-changes/) | 1. Code review and tests<br>2. Continuous integration and large-scale changes | 90 min | SWE at Google 9, SWE at Google 11, SWE at Google 12, SWE at Google 13, SWE at Google 14, SRE book 17, SWE at Google 23, SWE at Google 22, BSRS 13 | draft |

### Design for resilience

Systems that degrade gracefully, grow with demand, recover and resist attack: overload, cascading
failures, capacity, availability across dependencies and user journeys, disaster recovery and
resilience testing, and security and reliability as one discipline.

| Module | Sessions (45 minutes each) | Total | Google SRE chapters | Status |
| --- | --- | --- | --- | --- |
| [Handling overload](modules/overload/) | 1. Graceful degradation<br>2. Cascading failures | 90 min | SRE book 21, Workbook 11, SRE book 22, Workbook 17 | draft |
| [Capacity planning](modules/capacity-planning/) | 1. Planning for demand<br>2. Designing for scale | 90 min | SRE book 1, Workbook 11, Workbook 12 | draft |
| [Dependencies and journey SLOs](modules/dependencies-journeys/) | 1. Availability across dependencies<br>2. SLOs for critical user journeys | 90 min | SRE book 3, Workbook 2, Workbook 3, BSRS 8, SWE at Google 21, SRE book 22; Treynor et al., "The Calculus of Service Availability" (2017) | draft |
| [Disaster recovery and resilience testing](modules/disaster-recovery/) | 1. Designing for recovery<br>2. Testing resilience | 90 min | BSRS 9, BSRS 18, SRE book 26, BSRS 16, BSRS 8, SRE book 17, SWE at Google 14, BSRS 17; EU Regulation 2022/2554 (DORA) | draft |
| [Security and reliability as one discipline](modules/security-reliability/) | 1. Least privilege and blast radius<br>2. Understandable systems, shared culture | 90 min | BSRS 1, BSRS 4, BSRS 5, BSRS 8, BSRS 6, BSRS 20, BSRS 21, SWE at Google 8, SWE at Google 9 | draft |

### Reliability by kind of system

The practices applied to systems that aren't request and response services, such as data
pipelines and features built on AI models.

| Module | Sessions (45 minutes each) | Total | Google SRE chapters | Status |
| --- | --- | --- | --- | --- |
| [Reliability for data pipelines](modules/data-pipelines/) | 1. SLIs for data<br>2. Running pipelines reliably | 90 min | SRE book 25, Workbook 13, SRE book 26 | draft |
| [Reliability of AI features](modules/ai-features/) | 1. Measuring an AI feature<br>2. Changing and running an AI feature | 90 min | SRE book 2nd edition 20, Workbook 2, Workbook 16, SRE book 21, SRE book 22, BSRS 5, BSRS 15; OWASP Top 10 for LLM Applications | draft |

### Roles and ways of working

For leaders, for SREs and platform engineers, and for working with the platform.

| Module | Sessions (45 minutes each) | Total | Google SRE chapters | Status |
| --- | --- | --- | --- | --- |
| [Reliability for leaders](modules/reliability-for-leaders/) | 1. Reliability as a business decision<br>2. What we ask of teams, and why | 90 min | SRE book 3, SRE book 4, Workbook 21, SRE book 1, SRE book 14, SRE book 15, SRE book 11, SRE book 8 | draft |
| [Practising SRE](modules/practising-sre/) | 1. From DevOps to SRE<br>2. Reviewing SLOs and readiness<br>3. Facilitating learning<br>4. Influence and teaching | 180 min | Workbook 1, Workbook 20, Workbook 18, Workbook 2, Workbook A, SRE book 32, SRE book 15, SRE book 28, Workbook 9, Workbook 21, SRE book 31, Workbook 19 | draft |
| [Working with the platform](modules/working-with-platform/) | 1. Paved roads | 45 min | SRE book 32, Workbook 18 | draft |

### Beyond the SRE core: your organisation's own modules

The tracks above teach Google's SRE methodology. An organisation can add modules outside it, such
as secure coding, its cloud platform or its incident tooling, on the same template and theme.
Create one with `npm run new-module -- <name> --title "…" --track "<your track>"`: any track not
listed above appears on the site after the curriculum, under "Beyond the SRE core". Add a table
for each such track here, in the same format, and add the modules to the learning paths below.

## Learning paths

The material serves very different roles. Each role has a path: start at the top and work down.
The site's "Show what's for" menu filters to a path, from [`audiences.json`](audiences.json),
which lists each role's sessions and AI skills; keep the two in step.

| Role | Path | Sessions |
| --- | --- | --- |
| **VPs, directors and senior leaders** | Reliability for leaders (both sessions) · What SRE is (session 2, Embracing risk) · Working with the platform | 4 |
| **Engineering managers** | What SRE is · Service level objectives · Working with the platform · Reliability for leaders · Being on-call (session 1) · Toil and automation (session 1) · Postmortems (session 2) · Production readiness (session 1) | 11 |
| **Software engineers** | What SRE is · Service level objectives · Working with the platform · Monitoring and alerting · Managing incidents (session 1) · Postmortems (session 1) · Releasing safely (session 1) · Reliable code changes | 12 |
| **Data engineers** | What SRE is · Working with the platform · Service level objectives (session 1) · Reliability for data pipelines · Managing incidents (session 1) · Postmortems (session 1) · Releasing safely (session 1) | 9 |
| **SRE managers** | Practising SRE · Reliability for leaders · What SRE is · Service level objectives · Being on-call · Toil and automation · Postmortems · Production readiness · Capacity planning (session 1) · Working with the platform | 20 |
| **SREs and platform engineers** | Practising SRE first, then every other module. They go through the material before the teams they support | 46 |

### What each path covers

Every role hears why each practice matters, at the depth its job needs. "Overview" means the
reason and the role's part in it, from Reliability for leaders session 2. "Add-on" means the
On-call or Service owner add-on below covers it for those who need it.

| Topic | Leaders | Managers | Software engineers | Data engineers | SREs |
| --- | --- | --- | --- | --- | --- |
| SLOs and error budgets | Yes | Yes | Yes | Yes, for data | Yes |
| Monitoring and alerting | Overview | Overview | Yes | Yes, for data | Yes |
| Managing incidents | Overview | Overview | Yes | Yes | Yes |
| Debugging with traces | | | Add-on | Add-on | Yes |
| AI in incident work | | | Add-on | Add-on | Yes |
| Postmortems | Overview | Yes | Yes | Yes | Yes |
| Being on-call | Overview | Yes | Add-on | Add-on | Yes |
| Releasing safely | Overview | Overview | Yes | Yes | Yes |
| Code review, testing and large-scale changes | | | Yes | Add-on | Yes |
| Toil and automation | Overview | Yes | Add-on | Add-on | Yes |
| Overload and capacity | Overview | Overview | Add-on | Add-on | Yes |
| Dependencies and journey SLOs | | Add-on | Add-on | Add-on | Yes |
| Production readiness | Overview | Yes | Add-on | Add-on | Yes |
| Disaster recovery and resilience testing | | | Add-on | Add-on | Yes |
| Security and reliability | | | Add-on | Add-on | Yes |
| Data integrity | | | | Yes | Yes |
| Reliability of AI features | | | Add-on | Add-on | Yes |

Two add-ons, for any role:

| Add-on | For | Modules | Sessions |
| --- | --- | --- | --- |
| **On-call** | Anyone joining an on-call rotation | Being on-call · Managing incidents (sessions 2 and 3) · Debugging with traces · AI for SRE | 8 |
| **Service owner** | Tech leads and engineers who own a service | Toil and automation · Releasing safely · Reliable code changes · Handling overload · Capacity planning · Dependencies and journey SLOs · Disaster recovery and resilience testing · Security and reliability as one discipline · Reliability of AI features · Production readiness | 20 |

### Rolling it out

1. **SREs and platform engineers first.** Their dry runs are their training, and teams shouldn't
   be sent to them for help before they're ready.
2. **Leaders next.** Ask them to sponsor the work, not to mandate it.
3. **Two or three volunteer pilot teams,** with help from their department's SRE. Present their results
   with them: a peer saying "this helped us" persuades more than any slide.
4. **Then everyone else,** with the pilots' story and the platform's own SLOs as evidence.

## Module status

| Status | Meaning |
| --- | --- |
| `placeholder` | An outline: objectives, hook, parts and slide titles, with `<Placeholder>` boxes for content |
| `draft` | Content written and checked in a browser; not yet dry-run or reviewed |
| `ready` | Dry-run, timed, reviewed by an SRE, with a presenter guide |

A module's status is in its `package.json` (`"sreEducation": { "status": … }`) and on the
site's index page.

## Turning a placeholder into a module

1. Agree the outline with an SRE: objectives, hook, parts and exercise.
2. Write it, as "Writing a module from a placeholder" in [`AGENTS.md`](AGENTS.md#writing-a-module-from-a-placeholder)
   describes: the sessions, the presenter guide and the README. Its status is then `draft`.
3. Collect the Ámbar facts each `TODO (maintainers)` asks for.
4. Dry-run each session with a small audience and time it. Fix anything over 45 minutes.
5. Have an SRE review it, then set the status to `ready`.
