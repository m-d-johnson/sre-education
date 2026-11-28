# What SRE is

The `sre-foundations` module of [SRE education](../../README.md), in the **Foundations** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

What site reliability engineering is, where it came from, and why "100% reliable" is the wrong goal.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [SRE in a nutshell](session-1.md) | 45 minutes | Explain what SRE is, and the problem it was invented to solve<br>Name the core tenets of SRE and how they fit together<br>Explain how SRE relates to DevOps<br>Know how SRE works at Acme, and who to ask for help |
| 2 | [Embracing risk](session-2.md) | 45 minutes | Explain why 100% reliability is the wrong target<br>Measure availability by time and by requests<br>Decide how much risk a service can tolerate<br>Explain how an error budget aligns developers and SREs |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: SRE in a nutshell

**By the end, people can:**

- Explain what SRE is, and the problem it was invented to solve
- Name the core tenets of SRE and how they fit together
- Explain how SRE relates to DevOps
- Know how SRE works at Acme, and who to ask for help

**Hook (5 minutes):** Who keeps production running?

**Part 1 (10 minutes): Where SRE came from**

- Operations as a software problem: Google started SRE by asking software engineers to run production; Treat operational work as something to engineer away, not to staff up for; Why ops work tends to grow linearly with the service, unless engineered down
- The 50% rule: SREs cap operational work at about half their time; The rest goes on engineering that makes the service more reliable or cheaper to run; What happens when the cap is breached: work goes back to the development team

**Part 2 (10 minutes): The core tenets**

- Reliability is a feature, with a budget: SLOs define "reliable enough"; Error budgets balance shipping speed against reliability; Embracing risk: 100% is the wrong target (session 2)
- Measure, respond, learn: Monitoring that pages on symptoms users feel; Emergency response and incident management; Blameless postmortems, change management and capacity planning

**Part 3 (10 minutes): SRE and DevOps, and SRE at Acme**

- SRE implements DevOps: DevOps is a set of principles; SRE is one concrete way to practise them; Shared ownership, gradual change, measurement, automation; You don't need an "SRE" job title to use SRE practices
- How SRE works at Acme: TODO (maintainers): the domain SRE model, and who each team's SRE is; TODO (maintainers): Acme's SRE policies on the Acme wiki; Where this curriculum fits: the modules that follow

**Try it this week:** List the operational work your team did last week. Which of it could a computer have done?

**Reference:** [SRE book, ch. 1: Introduction](https://sre.google/sre-book/introduction/); [SRE workbook, ch. 1: How SRE Relates to DevOps](https://sre.google/workbook/how-sre-relates/)

### Session 2: Embracing risk

**By the end, people can:**

- Explain why 100% reliability is the wrong target
- Measure availability by time and by requests
- Decide how much risk a service can tolerate
- Explain how an error budget aligns developers and SREs

**Hook (5 minutes):** How reliable should a service be?

**Part 1 (10 minutes): The cost of reliability**

- Each nine costs more: Redundant capacity, slower change, more process; Opportunity cost: features not built; Users can't tell the difference beyond a point: their own network is less reliable
- Measuring risk: Time-based availability: uptime ÷ (uptime + downtime); Request-based availability: successful requests ÷ total requests; Why request-based suits services spread over many machines

**Part 2 (10 minutes): Risk tolerance**

- Consumer-facing services: What level of availability do users need?; Does the type of failure matter: total outage versus slowness?; What does it cost: revenue, trust, support calls?
- Infrastructure services: Different clients need different things: low latency versus high throughput; Offer different classes of service rather than one target; TODO (maintainers): an Acme example of an internal service with several clients

**Part 3 (10 minutes): Error budgets**

- Forming an error budget: Agree a target, measure it, compare: the budget is what's left; Releases continue while there's budget left; When the budget is spent, the focus moves to reliability
- Why it works: A shared, objective rule instead of an argument; Development teams self-regulate their risk; Next: the Service level objectives module turns this into practice

**Try it this week:** Pick one of your services. Which failure would users notice first: errors, slowness, or stale data?

**Reference:** [SRE book, ch. 3: Embracing Risk](https://sre.google/sre-book/embracing-risk/); [SRE book, ch. A: Availability Table](https://sre.google/sre-book/availability-table/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
