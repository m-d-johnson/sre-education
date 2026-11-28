# Handling overload

The `overload` module of [SRE education](../../README.md), in the **Build and run reliably** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

Degrading gracefully under too much load, and stopping one failure from becoming many.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Graceful degradation](session-1.md) | 45 minutes | Recognise what overload looks like<br>Shed load and degrade gracefully<br>Retry safely, with backoff and budgets<br>Use timeouts and deadlines properly |
| 2 | [Cascading failures](session-2.md) | 45 minutes | Explain how one failure spreads to others<br>Identify the common causes of cascading failure<br>Design to prevent cascades<br>Respond when a cascade starts |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: Graceful degradation

**By the end, people can:**

- Recognise what overload looks like
- Shed load and degrade gracefully
- Retry safely, with backoff and budgets
- Use timeouts and deadlines properly

**Hook (5 minutes):** The quote rush

**Part 1 (10 minutes): What overload looks like**

- Signs of overload: Latency climbs, then errors follow; Queues grow; memory and threads run out; Measure capacity in useful work, not requests per second
- Planning for it: Know your limits from load tests; Per-customer limits and quotas; Prefer rejecting some requests to failing all of them

**Part 2 (10 minutes): Shedding and degrading**

- Load shedding: Reject early, cheaply, with a clear error; Prioritise important requests; Client-side throttling
- Graceful degradation: Serve a cheaper or partial answer; Turn off non-essential features under load; Test that the degraded mode works

**Part 3 (10 minutes): Retries done right**

- Retries: Exponential backoff with jitter; Retry budgets limit the extra load; Retry at one layer only
- Deadlines: Set timeouts on every call; Pass deadlines down the call chain; Don't work on requests whose caller has given up

**Try it this week:** Check one outbound call in your service: does it have a timeout, a retry limit and backoff?

**Reference:** [SRE book, ch. 21: Handling Overload](https://sre.google/sre-book/handling-overload/); [SRE workbook, ch. 11: Managing Load](https://sre.google/workbook/managing-load/)

### Session 2: Cascading failures

**By the end, people can:**

- Explain how one failure spreads to others
- Identify the common causes of cascading failure
- Design to prevent cascades
- Respond when a cascade starts

**Hook (5 minutes):** Dominoes

**Part 1 (10 minutes): How cascades start**

- Positive feedback: Overload causes failures, failures shift load, more overload; Resource exhaustion: CPU, memory, threads, file descriptors; Slow is often worse than down
- Common triggers: A bad deploy or config change; A dependency slowing down; Traffic spikes, and recovery storms after an outage

**Part 2 (10 minutes): Preventing cascades**

- Design defences: Load shedding, limits and circuit breakers; Timeouts and deadlines everywhere; Bulkheads: isolate resources
- Testing: Load test to the breaking point; Know how the service fails; Test the recovery, not only the failure

**Part 3 (10 minutes): Responding**

- Immediate steps: Add capacity, if it helps; Stop health checks killing healthy servers; Drop traffic, then let it back in gradually
- Recovering from overload: Recognise overload in a team or a system; Restore service, then reduce the load for good; TODO (maintainers): an Acme incident that cascaded, if one can be shared

**Try it this week:** Draw your service's dependencies. For each one, what happens to you if it becomes slow?

**Reference:** [SRE book, ch. 22: Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/); [SRE workbook, ch. 17: Identifying and Recovering from Overload](https://sre.google/workbook/overload/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
