# Presenter guide: Production readiness

For whoever delivers "Production readiness". It has two 45-minute sessions, best run a week
apart:

1. **What production-ready means:** why teams review readiness, how SREs engage, the six areas a
   review covers, and best practices.
2. **Running a readiness review:** a workshop. People prepare, run and follow up a review on a
   service from the room.

Both suit software engineers, engineering managers and SREs. Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in each
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself"
(slide 16).

## Before the module

- [ ] Fill the placeholders: Ámbar's SRE engagement model and department SREs (session 1, slide 7),
      and Ámbar's readiness checklist, if there is one (session 1, slide 13). See the README.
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
| --- | --- | --- | --- |
| Cover, objectives, plan and commitments | 1–3 | 1 | 1 |
| Hook: a prediction | 4 | 4 | 4 |
| Part 1 | 5–7 | 10 | 8 |
| Part 2 | 8–10 | 10 | 14 |
| Part 3 | 11–13 | 10 | 8 |
| What this means for you, Try it this week, Check yourself | 14–16 | 4 | 4 |
| Questions (slide 17, further reading, is an appendix) | 18 | 6 | 6 |

## Session 1: What production-ready means

- **Slide 4:** write down the worries from people who voted "worries" or "no". You'll map them
  onto the areas on slides 9 and 10.
- **Slide 6:** the callout matters: a review is a conversation, not an exam.
- **Slide 7:** department SREs know how production really behaves, and their time is limited: say
  so with respect. The methodology is new here, for everyone. Don't promise review capacity.
- **Slide 12:** each card links to a module in this curriculum.
- **Slide 13:** the self-score starts this week's task.

## Session 2: Running a readiness review

- **Slide 4:** people write their prediction down. They check it in the workshop.
- **Slide 6:** gathering material often finds the first gaps.
- **Slide 9:** "what happens when…?" questions are the core skill.
- **Slide 10:** ten minutes in threes. Call time at 5 minutes. Encourage curious questions, and
  steer criticism back to the system. If a group stalls, ask: "what happens when your biggest
  dependency is down?"
- **Slide 12:** the third card is how the platform team helps: common gaps become shared fixes.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Is a review required before launch?" | At Ámbar, teams decide. A review is an offer, and usually saves time later. |
| "Who does the review?" | The team, with its department's SRE if it asks. |
| "Our service is already live. Too late?" | No: review it now. Most risks are still worth finding. |
| "We found too much. Where do we start?" | With the finding that would hurt users most. |

## Things not to say

- Don't describe the review as a gate or a sign-off unless Ámbar's process says so.
- Don't promise that department SREs can review every service: their time is limited, and the
  methodology is still new here.
- Don't criticise a service from the room in front of others: findings are about systems.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
