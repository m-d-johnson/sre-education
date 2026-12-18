# Presenter guide: Being on-call

For whoever delivers "Being on-call". It has two 45-minute sessions, best run a week apart:

1. **Sustainable on-call:** what the job involves, the quantity and quality of on-call, support,
   and operational overload.
2. **Interrupts, playbooks and handovers:** kinds of interrupt, one person taking them,
   playbooks that help at 3 a.m., and good handovers.

Both are part of the on-call add-on path, for anyone who is or will be on call, and their managers.
Every session follows the template in [`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a
prediction to open, an activity in each part, "What this means for you" (slide 14), "Try it this
week" (slide 15) and "Check yourself" (slide 16).

## Before the module

- [ ] Fill the placeholders: on-call tooling and response times (session 1, slide 6),
      compensation and rest (session 1, slide 10), and ticketing and request channels
      (session 2, slide 10). See the README.
- [ ] Read SRE book chapter 11 and workbook chapter 8 (session 1); chapters 29, 28 and 1
      (session 2).
- [ ] If you can, bring each team's pages per shift from the paging tool.

## Running the decks

Install once at the repository root, then from `modules/on-call`: `npm run dev:1` or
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

## Session 1: Sustainable on-call

- **Slide 4:** if people guess higher than 2, explain the 6 hours per incident. Then invite a
  volunteer to talk about their first page.
- **Slide 6:** escalating is part of the job, not a failure.
- **Slide 9:** these are Google's numbers. Your team may be smaller: measure the load, and act
  if it grows.
- **Slide 12:** stress makes people hasty; support lets them slow down and think.
- **Slide 13:** too little on-call is a risk too. Point to Managing incidents, session 3.

## Session 2: Interrupts, playbooks and handovers

- **Slide 4:** give people a minute to count from their chat history. Ask whether anyone's count
  was higher than their guess.
- **Slide 6:** ask which kind took most time. If it's tickets or ongoing duties, point out that
  they're less visible than pages.
- **Slide 9:** the interrupt handler is the core idea. If someone says "people message me
  directly", suggest a team channel or a pinned note.
- **Slide 12:** the worked example is illustrative. Every step is an action with a decision.
- **Slide 13:** make sure reverse shadowing isn't skipped: the new person leads, with an expert
  watching.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Our team is too small for a rotation of 8." | That's fine: 8 is Google's number. Measure the load, keep it low, and consider sharing a rotation with a related team. |
| "Should developers be on call for their own services?" | At Ámbar, teams own their services. The aim is to make that sustainable. |
| "People still message me directly." | Point them to the handler, kindly, every time. It takes a few weeks to stick. |
| "Can the Ámbar AI skill write playbooks?" | It can draft one from an alert and past incidents. AI drafts; you decide. |

## Things not to say

- Don't present Google's limits (25%, 8 people, 2 incidents per shift) as Ámbar policy.
- Don't promise compensation, rest or staffing changes. Those are for Ámbar's policy.
- Don't make heroics sound admirable: the aim is on-call nobody dreads.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
