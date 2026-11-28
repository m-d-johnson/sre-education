# Toil and automation

The `toil-automation` module of [SRE education](../../README.md), in the **Foundations** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

Recognising toil, measuring it, and automating it away without building something worse.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Recognising toil](session-1.md) | 45 minutes | Define toil, and tell it apart from other operational work<br>Measure how much toil a team does<br>Explain why too much toil hurts teams and services<br>Choose which toil to tackle first |
| 2 | [Automating it away](session-2.md) | 45 minutes | Explain what automation is worth beyond saving time<br>Place a task on the scale from manual to autonomous<br>Recognise when automation is a bad idea<br>Keep systems simple as they are automated |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: Recognising toil

**By the end, people can:**

- Define toil, and tell it apart from other operational work
- Measure how much toil a team does
- Explain why too much toil hurts teams and services
- Choose which toil to tackle first

**Hook (5 minutes):** Groundhog day

**Part 1 (10 minutes): What toil is**

- The definition: Manual, repetitive, automatable, tactical; No enduring value; Grows linearly as the service grows
- What isn't toil: Overhead: meetings, planning, HR; Grungy engineering work that has lasting value; Toil isn't "work I dislike"

**Part 2 (10 minutes): Measuring toil**

- Finding it: Tickets, pages and interrupts as data sources; Asking the team: a short survey or a week of logging; TODO (maintainers): where Acme teams can find ticket and page data
- Sizing it: Estimate hours per week, and how it grows with traffic or customers; Track it over time, like any other metric; Use the numbers to prioritise

**Part 3 (10 minutes): Why it matters**

- The cost of toil: Slower progress: engineering time gets squeezed out; Low morale and career stagnation; Toil invites more toil, and more mistakes
- Keeping it in check: A cap on operational work (about 50% in SRE); Tackle the toil that grows fastest, or hurts most, first; Next session: automating it away

**Try it this week:** Log your team's toil for one week: task, time taken, how often it recurs.

**Reference:** [SRE book, ch. 5: Eliminating Toil](https://sre.google/sre-book/eliminating-toil/); [SRE workbook, ch. 6: Eliminating Toil](https://sre.google/workbook/eliminating-toil/)

### Session 2: Automating it away

**By the end, people can:**

- Explain what automation is worth beyond saving time
- Place a task on the scale from manual to autonomous
- Recognise when automation is a bad idea
- Keep systems simple as they are automated

**Hook (5 minutes):** The script that ran the world

**Part 1 (10 minutes): Why automate**

- What automation buys: Consistency: computers don't skip steps; A platform others can build on; Faster repairs and time saved
- The cost: Automation is software: it needs tests, owners and maintenance; Badly automated work fails faster and wider; Estimate the payback before you start

**Part 2 (10 minutes): How far to go**

- From manual to autonomous: Manual, then documented, then scripted, then run by the system itself; Each step reduces toil and risk; Aim for systems that don't need the automation at all
- Where Acme stands: TODO (maintainers): examples of Acme automation at each level; Infrastructure as code: Pulumi as the default; The AI skill as a helper, not a replacement for ownership

**Part 3 (10 minutes): Keeping it simple**

- Boring is good: Essential versus accidental complexity; Remove code and features nobody needs; Small, simple releases
- Simplicity as a habit: Review designs for complexity; Measure complexity: time to onboard, number of moving parts; Prefer deleting to automating

**Try it this week:** Take the biggest item from your toil log. Where is it on the manual-to-autonomous scale, and what is the next step?

**Reference:** [SRE book, ch. 7: The Evolution of Automation at Google](https://sre.google/sre-book/automation-at-google/); [SRE book, ch. 9: Simplicity](https://sre.google/sre-book/simplicity/); [SRE workbook, ch. 7: Simplicity](https://sre.google/workbook/simplicity/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
