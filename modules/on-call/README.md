# Being on-call

The `on-call` module of [SRE education](../../README.md), in the **Observe and respond** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

On-call that is sustainable, safe and fair, and how to handle the interrupts that come with it.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Sustainable on-call](session-1.md) | 45 minutes | Describe what an on-call engineer is responsible for<br>Balance the quantity and quality of on-call work<br>Know the support available when things go wrong<br>Recognise and fix operational overload |
| 2 | [Interrupts, playbooks and handovers](session-2.md) | 45 minutes | Classify the interrupts on-call engineers face<br>Protect focus time while staying responsive<br>Write a playbook entry that helps at 3 a.m.<br>Hand over a shift without losing context |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: Sustainable on-call

**By the end, people can:**

- Describe what an on-call engineer is responsible for
- Balance the quantity and quality of on-call work
- Know the support available when things go wrong
- Recognise and fix operational overload

**Hook (5 minutes):** Your first page

**Part 1 (10 minutes): What on-call involves**

- The job: Respond within an agreed time, triage, mitigate, escalate; Primary and secondary roles; TODO (maintainers): Acme's on-call tooling and response times
- What on-call is not: Fixing everything alone; Working through the night without relief; A substitute for fixing the underlying problems

**Part 2 (10 minutes): Balanced on-call**

- Quantity: How much of an engineer's time on-call should take; Enough people in the rotation, across time zones if needed; Check the limits suggested in the SRE book against Acme's policy
- Quality: How many incidents a shift can handle well; Time to follow up: postmortems, fixes; TODO (maintainers): Acme's on-call compensation and rest policy

**Part 3 (10 minutes): Feeling safe**

- Support when it matters: Clear escalation paths; Incident management procedures; A blameless culture: mistakes are learning
- Operational overload: Signs: too many pages, no time for project work; Fixes: reduce alerts, hand work back, improve the service; Too little on-call is a risk too: skills fade

**Try it this week:** Count your team's pages per shift over the last month. Is the load sustainable?

**Reference:** [SRE book, ch. 11: Being On-Call](https://sre.google/sre-book/being-on-call/); [SRE workbook, ch. 8: On-Call](https://sre.google/workbook/on-call/)

### Session 2: Interrupts, playbooks and handovers

**By the end, people can:**

- Classify the interrupts on-call engineers face
- Protect focus time while staying responsive
- Write a playbook entry that helps at 3 a.m.
- Hand over a shift without losing context

**Hook (5 minutes):** Death by a thousand pings

**Part 1 (10 minutes): Kinds of interrupt**

- Pages, tickets and ongoing work: Pages: urgent, need a response in minutes; Tickets: requests with a deadline in days; Ongoing operational responsibilities: rollouts, flag flips
- The cost of interrupts: Context switching destroys focus; Flow state for project work versus responsiveness; Measure interrupts like any other load

**Part 2 (10 minutes): Managing them**

- One person takes the interrupts: A rotating "interrupt handler" protects the rest of the team; Clear the queue, don't start big projects; Hand over what's unfinished
- Reducing them: Fix the root cause of repeated tickets; Self-service for common requests; TODO (maintainers): Acme's ticketing and request channels

**Part 3 (10 minutes): Playbooks and handovers**

- Playbooks that help: Written for someone tired and unfamiliar; Steps, not essays: what to check, what to do, who to call; Linked from the alert itself
- Good handovers: What happened, what's ongoing, what to watch; A written handover note; Training new people: shadowing and reverse shadowing

**Try it this week:** Pick your noisiest alert. Does it link to a playbook? Would a new team member know what to do?

**Reference:** [SRE book, ch. 29: Dealing with Interrupts](https://sre.google/sre-book/dealing-with-interrupts/); [SRE book, ch. 28: Accelerating SREs to On-Call and Beyond](https://sre.google/sre-book/accelerating-sre-on-call/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
