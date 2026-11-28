# Production readiness

The `production-readiness` module of [SRE education](../../README.md), in the **Build and run reliably** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

What "ready for production" means, and how to review a service against it.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [What production-ready means](session-1.md) | 45 minutes | Explain the purpose of a production readiness review (PRR)<br>Name the areas a review covers<br>Use best practices for production services<br>Know how SREs engage with teams at Acme |
| 2 | [Running a readiness review](session-2.md) | 45 minutes | Prepare a service for a readiness review<br>Run the review as a constructive conversation<br>Turn findings into a prioritised plan<br>Repeat the review as the service changes |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: What production-ready means

**By the end, people can:**

- Explain the purpose of a production readiness review (PRR)
- Name the areas a review covers
- Use best practices for production services
- Know how SREs engage with teams at Acme

**Hook (5 minutes):** Would you be on-call for it?

**Part 1 (10 minutes): Why review readiness**

- The purpose: Find risks before users do; Agree what "supported" means; Spread good practice between teams
- How SREs engage: From advice, through reviews, to shared ownership; Engage early: design, not the week before launch; TODO (maintainers): Acme's SRE engagement model

**Part 2 (10 minutes): What a review covers**

- Design and dependencies: Architecture and failure modes; Dependencies and their SLOs; Capacity and scaling
- Operations: SLOs, monitoring and alerting; On-call, playbooks and incident response; Release, rollback and configuration

**Part 3 (10 minutes): Best practices**

- A checklist: Walk through the SRE book's best practices for production services; Fail sanely; progressive rollouts; define SLOs; Minimise dependencies; plan capacity
- Acme's checklist: TODO (maintainers): Acme's production readiness checklist, if there is one; Links to the other modules in this curriculum; Who signs it off

**Try it this week:** Score one of your services against the checklist areas. Which area is weakest?

**Reference:** [SRE book, ch. 32: The Evolving SRE Engagement Model](https://sre.google/sre-book/evolving-sre-engagement-model/); [SRE book, ch. B: A Collection of Best Practices for Production Services](https://sre.google/sre-book/service-best-practices/); [SRE workbook, ch. 18: SRE Engagement Model](https://sre.google/workbook/engagement-model/)

### Session 2: Running a readiness review

**By the end, people can:**

- Prepare a service for a readiness review
- Run the review as a constructive conversation
- Turn findings into a prioritised plan
- Repeat the review as the service changes

**Hook (5 minutes):** Workshop

**Part 1 (10 minutes): Before the review**

- Preparation: Gather the architecture, SLOs, dashboards and playbooks; Invite the right people: owners, a domain SRE, product; Share the checklist in advance
- Scope: One service, one hour; Focus on what would hurt users most; Agree the outcome you want

**Part 2 (10 minutes): The review**

- Running it: Walk the checklist area by area; Ask "what happens when…?" questions; Write findings down, without blame
- Workshop: In groups, review a service from the room; 15 minutes, then share the top three findings; Facilitator notes: TODO

**Part 3 (10 minutes): After the review**

- The plan: Prioritise findings by risk to users; Owners and dates for each; Track them like postmortem actions
- Keep it current: Review again after big changes; Make readiness part of the launch process; Share what you learn

**Try it this week:** Book a readiness review for one of your services with your domain SRE.

**Reference:** [SRE book, ch. 32: The Evolving SRE Engagement Model](https://sre.google/sre-book/evolving-sre-engagement-model/); [SRE book, ch. 27: Reliable Product Launches at Scale](https://sre.google/sre-book/reliable-product-launches/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
