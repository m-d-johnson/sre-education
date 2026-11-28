# Presenter guide: Monitoring and alerting

For whoever delivers "Monitoring and alerting". It has two 45-minute sessions, best run a few
days to a week apart:

1. **What to monitor:** what monitoring is for, the four golden signals, symptoms versus causes,
   black-box and white-box monitoring.
2. **Alerts that matter:** what a good page is, alerting on SLO burn rate, cutting the noise.

Audience: software and data engineers and their managers. It's on the software engineers' path,
after the Service level objectives module, but stands alone: session 2 explains burn rate from
scratch.

Every session follows the template in [`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach):
a prediction to open, an activity in each part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check
yourself" (slide 16).

## Before the module

- [ ] Fill the placeholders: Acme's Datadog standards (session 1, slides 7 and 16) and page
      volume data if any team tracks it (session 2, slide 7). See the README.
- [ ] Read SRE book chapter 6 (session 1), and SRE book chapter 10 and workbook chapter 5
      (session 2).
- [ ] Optional, and powerful: replace the illustrative dashboard (session 1, slide 4) or alerts
      (session 2, slide 4) with real ones from a team in the room, with their permission.

## Running the decks

Install once at the repository root, then from `modules/monitoring-alerting`: `npm run dev:1`
and `npm run dev:2`. Open presenter mode from the toolbar (bottom-left) for notes and the timer.

## Timing (both sessions)

| Segment | Slides | Minutes |
|---|---|---|
| Cover, objectives, plan and commitments | 1–3 | 1 |
| Hook: a prediction | 4 | 4 |
| Part 1 | 5–7 | 10 |
| Part 2 | 8–10 | 10 |
| Part 3 | 11–13 | 10 |
| What this means for you, Try it this week, Check yourself | 14–16 | 4 |
| Questions (slide 17, further reading, is an appendix) | 18 | 6 |

## Session 1: What to monitor

- **Slide 4:** vote before revealing. Three red or amber panels, and everything users feel is
  fine: red isn't broken.
- **Slide 6:** the four jobs are a test for every metric and dashboard.
- **Slide 7:** it's fine, even good, if pairs find metrics with no job.
- **Slide 9:** draw out "a fast error isn't a success" and "averages hide pain".
- **Slide 10:** the interesting rows are Traffic (a drop is a signal) and Errors (a 200 with no
  price is a failure).
- **Slide 13:** keep stating the synthetic-test limit, without a date. The activity's answer is
  black-box monitoring, or load balancer metrics: the crashed service can't report anything.

## Session 2: Alerts that matter

- **Slide 2:** retrieval warm-up: "CPU at 95%, errors and latency normal: page?" (No.)
- **Slide 4:** vote on each alert. Expect disagreement on the last one; the answer depends on
  whether it repeats.
- **Slide 6:** the callout about "acknowledge and ignore" lands well. Say it plainly.
- **Slide 7:** ask pairs for their ratio of actionable pages, not the details.
- **Slide 9:** 14.4× means an hour uses 2% of a 30-day budget.
- **Slide 10:** work the prediction through: 20× for 10 minutes averages 3.3× over the hour (no
  page; under 0.5% of the budget); continuing, it pages at about 43 minutes.
- **Slide 13:** each "alert that should move down a level" is a small, real improvement.

## Questions you'll get

| Question | Suggested answer |
|---|---|
| "Should we delete our CPU alerts?" | Not straight away. Move them to dashboards once burn-rate alerts are trusted. |
| "Won't we miss things if we delete alerts?" | Not if burn-rate alerts cover what users feel. The causes stay on dashboards. |
| "What if we don't have an SLO yet?" | Start one (the SLO module). Until then, page only on clear user-facing symptoms. |
| "What about logs?" | White-box monitoring: great for debugging, slower and costlier for alerting. |
| "Can we use synthetic tests?" | Not from inside Acme's Kubernetes clusters yet. The SREs are working on it; no date. |

## Things not to say

- Don't present the illustrative dashboard, alerts or numbers as real Acme data.
- Don't promise a date for in-cluster synthetic tests.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
