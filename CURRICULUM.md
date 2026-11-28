# The SRE education curriculum

A framework for teaching site reliability engineering (SRE) to Acme's software engineers and
engineering managers. It is organised into **tracks**, each made of **modules**, each made of
**45-minute sessions**. There are 11 modules and 23 sessions: about
17 hours in all.

## The reference methodology: Google SRE

The curriculum follows the practices in Google's two free SRE books, which are the most widely
used reference for SRE:

- [*Site Reliability Engineering*](https://sre.google/sre-book/table-of-contents/) (the "SRE
  book"): the principles and the practices behind them.
- [*The Site Reliability Workbook*](https://sre.google/workbook/table-of-contents/) (the
  "workbook"): how to put them into practice, with worked examples.

Every session cites the chapters it draws on, on its "Further reading" slide (the `<SreRef>`
component). Acme's own tools, policies and people sit on top of that: where Acme does
something differently from Google, the slide says so. Acme facts come from the maintainers;
outlines mark the gaps as `TODO (maintainers)`.

## The 45-minute session

Every session is a standalone Slidev deck built on the same template, so audiences always know
where they are and presenters can plan to the minute.

| Segment | Minutes | Slides |
|---|---|---|
| Cover, objectives and plan | 1 | 3 |
| Hook: a question or story that gets the room talking | 4 | 1 |
| Part 1 | 10 | 3: a section slide and two content slides |
| Part 2 | 10 | 3 |
| Part 3 | 10 | 3 |
| Try it this week, and recap | 3 | 2 |
| Questions | 7 | 1, plus further reading as an appendix |
| **Total** | **45** | **about 17** |

Rules of thumb:

- **Three or four objectives per session,** each something a person can do afterwards.
- **One idea per slide.** If a part needs more than about three slides, split the session.
- **Every session ends with an exercise** small enough to do in under an hour, on the person's
  own service.
- **Sessions stand alone** but are designed to be delivered in order. A session can recap the
  one before it in a slide, never more.

## Tracks and modules

### Foundations

What SRE is, and the ideas everything else builds on: risk, SLOs and toil.

| Module | Sessions (45 minutes each) | Total | Google SRE chapters | Status |
|---|---|---|---|---|
| [What SRE is](modules/sre-foundations/) | 1. SRE in a nutshell<br>2. Embracing risk | 90 min | SRE book 1, Workbook 1, SRE book 3, SRE book A | placeholder |
| [Service level objectives](modules/sli-slo/) | 1. What they are, and why<br>2. How to set one up | 90 min | SRE book 4, Workbook 2, Workbook 5 | draft |
| [Toil and automation](modules/toil-automation/) | 1. Recognising toil<br>2. Automating it away | 90 min | SRE book 5, Workbook 6, SRE book 7, SRE book 9, Workbook 7 | placeholder |
### Observe and respond

Knowing when users are hurting, and what to do about it: monitoring, on-call, incidents and postmortems.

| Module | Sessions (45 minutes each) | Total | Google SRE chapters | Status |
|---|---|---|---|---|
| [Monitoring and alerting](modules/monitoring-alerting/) | 1. What to monitor<br>2. Alerts that matter | 90 min | SRE book 6, Workbook 4, SRE book 10, Workbook 5 | placeholder |
| [Being on-call](modules/on-call/) | 1. Sustainable on-call<br>2. Interrupts, playbooks and handovers | 90 min | SRE book 11, Workbook 8, SRE book 29, SRE book 28 | placeholder |
| [Managing incidents](modules/incident-response/) | 1. Running an incident<br>2. Troubleshooting under pressure<br>3. Practising for incidents | 135 min | SRE book 14, SRE book C, Workbook 9, SRE book 12, SRE book 13, SRE book 28, SRE book 17 | placeholder |
| [Postmortems](modules/postmortems/) | 1. Blameless postmortems<br>2. From postmortem to change | 90 min | SRE book 15, SRE book D, Workbook 10, SRE book 16, Workbook C | placeholder |
### Build and run reliably

Changing and growing services without hurting users: releases, overload, capacity and production readiness.

| Module | Sessions (45 minutes each) | Total | Google SRE chapters | Status |
|---|---|---|---|---|
| [Releasing safely](modules/release-engineering/) | 1. Release engineering<br>2. Canaries and progressive rollouts | 90 min | SRE book 8, Workbook 14, Workbook 16, SRE book 27, SRE book E | placeholder |
| [Handling overload](modules/overload/) | 1. Graceful degradation<br>2. Cascading failures | 90 min | SRE book 21, Workbook 11, SRE book 22, Workbook 17 | placeholder |
| [Capacity planning](modules/capacity-planning/) | 1. Planning for demand<br>2. Designing for scale | 90 min | SRE book 1, Workbook 11, Workbook 12 | placeholder |
| [Production readiness](modules/production-readiness/) | 1. What production-ready means<br>2. Running a readiness review | 90 min | SRE book 32, SRE book B, Workbook 18, SRE book 27 | placeholder |

## Learning paths

Not everyone needs every module. Suggested paths:

| Path | For | Modules | Sessions |
|---|---|---|---|
| **Core** | Every engineer and engineering manager | What SRE is, Service level objectives, Monitoring and alerting, Managing incidents (session 1), Postmortems (session 1) | 8 |
| **On-call** | Anyone joining an on-call rotation | Core, plus Being on-call and the rest of Managing incidents | 12 |
| **Service owner** | Tech leads and engineers who own a service | Core, plus Toil and automation, Releasing safely, Handling overload, Capacity planning, Production readiness | 18 |
| **Manager** | Engineering managers | Core, plus Toil and automation (session 1), Postmortems (session 2), Production readiness (session 1) | 11 |

## Module status

| Status | Meaning |
|---|---|
| `placeholder` | An outline: objectives, hook, parts and slide titles, with `<Placeholder>` boxes for content |
| `draft` | Content written and checked in a browser; not yet dry-run or reviewed |
| `ready` | Dry-run, timed, reviewed by a domain SRE, with a presenter guide |

A module's status is in its `package.json` (`"sreEducation": { "status": … }`) and on the
site's index page.

## Turning a placeholder into a module

1. Agree the outline with a domain SRE: objectives, hook, parts and exercise.
2. Collect the Acme facts each `TODO (maintainers)` asks for.
3. Write the slides and speaker notes. Replace every `<Placeholder>`.
4. Write the presenter guide. Model it on the SLO module's.
5. Dry-run each session with a small audience and time it. Fix anything over 45 minutes.
6. Set the status to `ready`.
