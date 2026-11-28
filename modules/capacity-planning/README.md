# Capacity planning

The `capacity-planning` module of [SRE education](../../README.md), in the **Build and run reliably** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

Forecasting demand, provisioning for it, and designing systems with real numbers.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Planning for demand](session-1.md) | 45 minutes | Forecast organic and inorganic demand<br>Provision with headroom for failures and peaks<br>Use load tests to check capacity<br>Plan capacity for launches and campaigns |
| 2 | [Designing for scale](session-2.md) | 45 minutes | Explain non-abstract large system design (NALSD)<br>Estimate resources with back-of-the-envelope numbers<br>Iterate a design from basic to scalable<br>Use estimates to compare designs |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: Planning for demand

**By the end, people can:**

- Forecast organic and inorganic demand
- Provision with headroom for failures and peaks
- Use load tests to check capacity
- Plan capacity for launches and campaigns

**Hook (5 minutes):** Black Friday, insurance edition

**Part 1 (10 minutes): Forecasting**

- Two kinds of demand: Organic: natural growth; Inorganic: launches, campaigns, partners, comparison sites; Forecast both, with a long enough horizon
- Where the numbers come from: Traffic history and business plans; Ask product and marketing about events; Review forecasts against reality

**Part 2 (10 minutes): Provisioning**

- Headroom: Plan for peak load, plus failures: N+2 as a rule of thumb; Autoscaling helps, within limits; Dependencies need capacity too
- Cost: Spare capacity costs money; Balance cost against risk, using the SLO; TODO (maintainers): Acme's cloud cost and capacity owners

**Part 3 (10 minutes): Testing capacity**

- Load testing: Test to the breaking point, not only to the forecast; Test in a production-like environment; Repeat after big changes
- Launches: Capacity is part of the launch checklist; Gradual rollouts protect capacity; Link to the Releasing safely module

**Try it this week:** Find your service's busiest hour last month. How close to its limit was it?

**Reference:** [SRE book, ch. 1: Introduction](https://sre.google/sre-book/introduction/); [SRE workbook, ch. 11: Managing Load](https://sre.google/workbook/managing-load/)

### Session 2: Designing for scale

**By the end, people can:**

- Explain non-abstract large system design (NALSD)
- Estimate resources with back-of-the-envelope numbers
- Iterate a design from basic to scalable
- Use estimates to compare designs

**Hook (5 minutes):** Napkin maths

**Part 1 (10 minutes): The method**

- Non-abstract design: Design with real numbers, not boxes and arrows; Is it possible? Can it be done better?; Is it feasible within budget? Is it resilient?
- Useful numbers: Latency of common operations; Throughput of disks, networks and databases; Keep the numbers rough but explicit

**Part 2 (10 minutes): A worked example**

- Start simple: One machine: what are its limits?; Where does it break first?; TODO (maintainers): pick an Acme-like example
- Scale it: Shard, replicate, cache; Recalculate after each change; Check against SLOs and cost

**Part 3 (10 minutes): Exercise**

- Your turn: Small groups design one system with real numbers; 15 minutes, then compare; Facilitator notes: TODO
- Debrief: Which assumptions mattered most?; Where did the designs differ?; How would you test the estimates?

**Try it this week:** Write down the three numbers that limit your service's capacity, and how you know them.

**Reference:** [SRE workbook, ch. 12: Introducing Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
