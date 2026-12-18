# Presenter guide: Handling overload

For whoever delivers "Handling overload". It has two 45-minute sessions, best run a week apart:

1. **Graceful degradation:** what overload looks like, load shedding, degraded modes, retries
   and deadlines.
2. **Cascading failures:** how cascades start, design defences, testing, and responding.

Both are for software engineers who build and run services. Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in each
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself"
(slide 16).

## Before the module

- [ ] Fill the gaps: an Ámbar traffic peak example (session 1, slide 4 notes) and an Ámbar incident
      that cascaded, if one can be shared (session 2, slide 13). See the README.
- [ ] Read SRE book chapter 21 and workbook chapter 11 (session 1); SRE book chapter 22 and
      workbook chapter 17 (session 2).
- [ ] If you can, find one real service's load-test results or limits to show.

## Running the decks

Install once at the repository root, then from `modules/overload`: `npm run dev:1` or
`npm run dev:2`. Open presenter mode from the toolbar (bottom-left) for notes and the timer.

## Timing (every session)

| Segment | Slides | Minutes |
| --- | --- | --- |
| Cover, objectives, plan and commitments | 1–3 | 1 |
| Hook: a prediction | 4 | 4 |
| Part 1 | 5–7 | 10 |
| Part 2 | 8–10 | 10 |
| Part 3 | 11–13 | 10 |
| What this means for you, Try it this week, Check yourself | 14–16 | 4 |
| Questions (slide 17, further reading, is an appendix) | 18 | 6 |

## Session 1: Graceful degradation

- **Slide 4:** many pick "a third get errors", which is what we'd want, but it only happens
  with limits.
- **Slide 6:** latency is the early warning.
- **Slide 9:** rejecting cheaply beats failing slowly.
- **Slide 12:** let people work out 4 × 4 × 4 before revealing 64. The retry figures are
  Google's.
- **Slide 13:** many HTTP clients have no timeout by default. Expect surprise.

## Session 2: Cascading failures

- **Slide 4:** the services are illustrative. The idea to leave with: a slow dependency can do
  more harm than one that's down.
- **Slide 7:** recovery storms may surprise people: coming back can cause the next outage.
- **Slide 9:** bulkheads would have saved Pricing in the opening example.
- **Slide 12:** health checks that restart busy servers make cascades worse.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Can't we just autoscale?" | It helps, but takes minutes and has limits. Shedding protects you meanwhile. |
| "What timeout should we use?" | Shorter than your caller's, based on the dependency's real latency. |
| "Does our service mesh do this?" | It can. Check timeouts and retries are set, and not added at several layers. |
| "How do we load test safely?" | In a separate environment first, announced. Department SREs can help plan it. |

## Things not to say

- Don't present the illustrative services as real Ámbar architecture.
- Don't present Google's figures (retry budgets) as Ámbar standards.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
