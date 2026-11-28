# Presenter guide: Production readiness

For whoever delivers "Production readiness". It has two 45-minute sessions, best run a week
apart:

1. **What production-ready means:** why teams review readiness, how SREs engage, the six areas a
   review covers, and best practices.
2. **Running a readiness review:** a workshop. People prepare, run and follow up a review on a
   service from the room.

Both suit software engineers, engineering managers and SREs. Every session follows the template
in [`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity
in each part, "Try it this week" (slide 14) and "Check yourself" (slide 15).

## Before the module

- [ ] Fill the placeholders: Acme's SRE engagement model and domain SREs (session 1, slide 7),
      and Acme's readiness checklist, if there is one (session 1, slide 13). See the README.
- [ ] Read SRE book chapter 32 and appendix B, and workbook chapter 18 (session 1); SRE book
      chapters 32 and 27 (session 2).
- [ ] A few days before session 2, ask everyone to bring a service their team owns: its
      architecture, SLOs and dashboards.
- [ ] For session 2, plan groups of three, and pair anyone without a service with someone who has
      one.

## Running the decks

Install once at the repository root, then from `modules/production-readiness`: `npm run dev:1`
or `npm run dev:2`. Open presenter mode from the toolbar (bottom-left) for notes and the timer.

## Timing

Session 1 uses the usual timing. Session 2 gives Part 2 more time, for the workshop.

| Segment | Slides | Session 1 | Session 2 |
|---|---|---|---|
| Cover, objectives, plan and commitments | 1–3 | 1 | 1 |
| Hook: a prediction | 4 | 4 | 4 |
| Part 1 | 5–7 | 10 | 8 |
| Part 2 | 8–10 | 10 | 14 |
| Part 3 | 11–13 | 10 | 8 |
| Try it this week, Check yourself | 14–15 | 3 | 3 |
| Questions (slide 16, further reading, is an appendix) | 17 | 7 | 7 |

## Session 1: What production-ready means

- **Slide 4:** write down the worries from people who voted "worries" or "no". You'll map them
  onto the areas on slides 9 and 10.
- **Slide 6:** the callout matters: a review is a conversation, not an exam.
- **Slide 7:** be candid that the SRE practice is new. Don't promise review capacity.
- **Slide 12:** each card links to a module in this curriculum.
- **Slide 13:** the self-score starts this week's task.

## Session 2: Running a readiness review

- **Slide 4:** people write their prediction down. They check it in the workshop.
- **Slide 6:** gathering material often finds the first gaps.
- **Slide 9:** "what happens when…?" questions are the core skill.
- **Slide 10:** ten minutes in threes. Call time at 5 minutes. Listen for curiosity, not
  criticism. If a group stalls, ask: "what happens when your biggest dependency is down?"
- **Slide 12:** the third card is how the platform team helps: common gaps become shared fixes.

## Questions you'll get

| Question | Suggested answer |
|---|---|
| "Is a review required before launch?" | At Acme, teams decide. A review is an offer, and usually saves time later. |
| "Who does the review?" | The team, with its domain SRE if it asks. |
| "Our service is already live. Too late?" | No: review it now. Most risks are still worth finding. |
| "We found too much. Where do we start?" | With the finding that would hurt users most. |

## Things not to say

- Don't describe the review as a gate or a sign-off unless Acme's process says so.
- Don't promise that domain SREs can review every service: the practice is still being built.
- Don't criticise a service from the room in front of others: findings are about systems.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
