# Presenter guide: Capacity planning

For whoever delivers "Capacity planning". It has two 45-minute sessions, best run a week apart:

1. **Planning for demand:** organic and inorganic demand, headroom and cost, load tests, and
   launches.
2. **Designing for scale:** non-abstract large system design (NALSD), useful numbers, a worked
   example, and a short group exercise.

Session 1 suits software engineers and engineering managers; session 2 suits engineers and SREs who
design services. Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in each
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself"
(slide 16).

## Before the module

- [ ] Fill the gaps: Ámbar's peaks (session 1, slide 4 notes), cloud cost and capacity owners
      (session 1, slide 10), and an Ámbar-like design example (session 2, slides 9 and 12). See
      the README.
- [ ] Read SRE book chapter 1 (the capacity planning section) and workbook chapter 11
      (session 1); workbook chapter 12 (session 2).
- [ ] For session 2, bring paper and pens: the group exercise is easier on paper.
- [ ] Check the worked example's arithmetic yourself, so you can answer questions on it.

## Running the decks

Install once at the repository root, then from `modules/capacity-planning`: `npm run dev:1` or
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

## Session 1: Planning for demand

- **Slide 4:** if people guess their peak, that's fine: finding out is the week's task.
- **Slide 6:** inorganic demand causes the outages. Ask who would tell the team about a campaign.
- **Slide 9:** N+2 is Google's rule of thumb, not an Ámbar standard.
- **Slide 10:** the SLO decides how much risk the spare capacity buys down.
- **Slide 13:** the campaign scenario is illustrative.

## Session 2: Designing for scale

- **Slide 4:** write down three guesses. Come back to them after slide 9.
- **Slide 7:** the figures are approximate, widely published orders of magnitude; they don't come
  from the SRE books. "A day is about 100,000 seconds" is the most useful.
- **Slide 9:** walk through the working line by line. All numbers are illustrative.
- **Slide 12:** six minutes in groups of three or four. The answers are in the notes.
- **Slide 13:** the main lesson is finding which numbers you don't know.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "We autoscale. Do we need to plan?" | Yes: autoscaling has limits, takes minutes, and doesn't scale dependencies. |
| "How far ahead should we forecast?" | As long as it takes to get more capacity, plus a margin. |
| "Isn't NALSD overkill for a small service?" | The maths takes ten minutes, and catches designs that can't work. |
| "Where do we get real numbers?" | Traces and metrics in Datadog, and load tests. |

## Things not to say

- Don't present the illustrative numbers as Ámbar's traffic or costs.
- Don't present N+2 as an Ámbar standard.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
