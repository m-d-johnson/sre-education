# Presenter guide: Reliability for data pipelines

For whoever delivers "Reliability for data pipelines". It has two 45-minute sessions, best run a
week apart:

1. **SLIs for data:** why request-based SLIs don't fit pipelines; freshness, completeness,
   correctness and coverage; targets for batch and streaming.
2. **Running pipelines reliably:** alerting on data, bad data and backfills, and data integrity.

Both are for data engineers, and anyone who runs a pipeline. Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in each
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself"
(slide 16).

## Before the module

- [ ] Fill the placeholders: Ámbar's main data consumers (session 1, slide 6), Ámbar's data
      platform (session 1, slide 13), and the backup and restore policy for data (session 2,
      slide 13). See the README.
- [ ] Replace the illustrative SLI examples (session 1, slides 9, 10 and 12) with Ámbar pipelines.
- [ ] Find out whether the Ámbar AI skill and the Backstage SLO generator support data SLOs.
- [ ] Read SRE book chapters 25 and 26, and workbook chapter 13.
- [ ] Ideally, co-present with a data engineer who runs a real Ámbar pipeline.

## Running the decks

Install once at the repository root, then from `modules/data-pipelines`: `npm run dev:1` or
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

## Session 1: SLIs for data

- **Slide 4:** ask "how would you know your pipeline's output is wrong?" before revealing.
- **Slide 7:** "measure the output, not the job" is the one idea to leave with.
- **Slide 10:** the sort's answers are freshness, correctness, coverage.
- **Slide 12:** stress matching the target to how users read the data.
- **Slide 13:** start with freshness and completeness: they're cheap to measure.

## Session 2: Running pipelines reliably

- **Slide 4:** ask who has had a backfill go wrong. Let one person tell the story.
- **Slide 6:** the third row, alerting on retries that worked, is the commonest noise.
- **Slide 9:** ask consumers whether stale or wrong is worse for them. Answers vary.
- **Slide 10:** idempotence is the most important property of a reliable pipeline.
- **Slide 13:** the restore-time guess sets up "Try it this week".

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Our data is used by dozens of teams." | Start with the consumer that complains most, or matters most. |
| "Correctness is too expensive to check fully." | Check what's cheap every run, and sample the rest. |
| "Our jobs append rows. How do we make them idempotent?" | Write each run to its own partition and overwrite it, or deduplicate on a key. |
| "Do restore tests need production data?" | Restore a copy into a scratch location. |

## Things not to say

- Don't present the illustrative examples as real Ámbar pipelines.
- Don't imply every table needs an SLO. Start with what users read.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
