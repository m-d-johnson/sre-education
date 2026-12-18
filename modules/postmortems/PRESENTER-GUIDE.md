# Presenter guide: Postmortems

For whoever delivers "Postmortems". It has two 45-minute sessions, best run a week apart:

1. **Blameless postmortems:** when to write one, what "blameless" means, and the sections of a
   good postmortem. On every engineer's path.
2. **From postmortem to change:** action items that get done, sharing the learning, and patterns
   across incidents. On the engineering managers' path.

Every session follows the template in [`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a
prediction to open, an activity in each part, "What this means for you" (slide 14), "Try it this
week" (slide 15) and "Check yourself" (slide 16).

The Practising SRE module (session 3) covers *facilitating* a postmortem meeting, for SREs. This
module is about writing and using postmortems, for everyone.

## Before the module

- [ ] Fill the placeholders: Ámbar's postmortem triggers and template (session 1, slide 6), and
      where teams track action items (session 2, slide 7). See the README.
- [ ] Read SRE book chapter 15 and appendix D, and workbook chapter 10 (session 1); workbook
      chapter 10, SRE book chapter 16 and workbook appendix C (session 2).
- [ ] If a real Ámbar postmortem can be shared, with the team's permission, bring it for the
      activities on session 1 slides 10 and 13.

## Running the decks

Install once at the repository root, then from `modules/postmortems`: `npm run dev:1` or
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

## Session 1: Blameless postmortems

- **Slide 4:** take the vote before revealing. If people pick "the engineer", ask what would
  stop the next person making the same mistake.
- **Slide 6:** "monitoring missed it" is the trigger people forget.
- **Slide 9:** the team still owns the actions, even in a blameless postmortem.
- **Slide 10:** the rewrite activity is the heart of the session. Take two or three rewrites
  and praise the ones that lead to a system fix.
- **Slide 12:** point out "what went well" and "where we got lucky": the sections people skip.

## Session 2: From postmortem to change

- **Slide 4:** if many answer "I don't know", say so: untracked actions mostly don't happen.
- **Slide 6:** the worked example is illustrative. Stress the mix: prevent, detect, mitigate.
- **Slide 7:** "consciously dropped" is legitimate. Decide it openly, so it isn't simply forgotten.
- **Slide 10:** note the room's answers for whoever runs postmortem sharing.
- **Slide 13:** the two-thirds figure is Google's data, not Ámbar's. Link it to Releasing safely.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "What if someone really was careless?" | Ask what made carelessness easy and costly. If the same mistake is possible tomorrow, the system hasn't been fixed. |
| "Isn't this a lot of writing?" | A small incident's postmortem is a page. The template helps. |
| "We have too many actions to do them all." | Rank them, do the top ones, and consciously drop the rest. |
| "Who checks that actions get done?" | The team, in its normal backlog reviews. Leaders help by asking. |

## Things not to say

- Don't present the made-up scenarios as real Ámbar incidents.
- Don't talk about any real incident in a way that blames people, even as a joke.
- Don't present Google's figures as Ámbar's.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
