# Reliability for leaders

The `reliability-for-leaders` module of [SRE education](../../README.md), in the **For specific roles** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

For VPs, directors and senior managers: reliability as a business decision, and how to sponsor it without mandating it.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Reliability as a business decision](session-1.md) | 45 minutes | Explain SLOs and error budgets in business terms<br>Use SLO data to make trade-offs between features and reliability<br>Sponsor reliability work without mandating it<br>Know what the platform and SRE teams will, and won't, ask of teams |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: Reliability as a business decision

**By the end, people can:**

- Explain SLOs and error budgets in business terms
- Use SLO data to make trade-offs between features and reliability
- Sponsor reliability work without mandating it
- Know what the platform and SRE teams will, and won't, ask of teams

**Hook (5 minutes):** Is reliability getting better or worse?

**Part 1 (10 minutes): Reliability as a number**

- From opinion to number: SLOs turn "is it reliable enough?" into a number teams agree in advance; Error budgets make the trade-off with speed explicit; 100% is the wrong target: each extra nine costs more, and users stop noticing
- Reading an SLO report: Target, current level, and budget left; Healthy: most SLOs met, with budget spent on change, not saved; Red isn't a failure grade: it's a signal to prioritise

**Part 2 (10 minutes): Decisions it enables**

- Better prioritisation: Reliability work funded with evidence, not anecdotes; Teams agree error budget policies with their product managers; Fewer, better pages: a lower cost of on-call
- What not to do: Don't rank teams by their SLOs; Don't set targets from the top; Don't use SLOs in performance reviews: targets get set too low to be useful

**Part 3 (10 minutes): Sponsoring, not mandating**

- How practices spread here: Teams are autonomous: adoption follows usefulness; Volunteer teams go first, then share their results; Ask questions rather than issue mandates: "how would we know if this got worse?"
- What we ask of leaders: Make room in plans for one SLO per team; Back blameless postmortems in public; TODO (maintainers): the specific asks, and what the platform team offers in return

**Try it this week:** In your next team review, ask: which service matters most to customers, and how would we know if it got worse?

**Reference:** [SRE book, ch. 3: Embracing Risk](https://sre.google/sre-book/embracing-risk/); [SRE book, ch. 4: Service Level Objectives](https://sre.google/sre-book/service-level-objectives/); [SRE workbook, ch. 21: Organizational Change Management in SRE](https://sre.google/workbook/organizational-change/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
