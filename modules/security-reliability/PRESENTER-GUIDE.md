# Presenter guide: Security and reliability as one discipline

For whoever delivers "Security and reliability as one discipline". It has two 45-minute sessions,
best run a week apart:

1. **Least privilege and blast radius:** why security and reliability are one discipline, least
   privilege, and compartments.
2. **Understandable systems, shared culture:** invariants and safe defaults, changes simple
   enough to review, and a culture shared with security specialists.

Both are for engineers and tech leads who own a service (the Service owner add-on), data
engineers, and SREs and platform engineers. Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in each
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself"
(slide 16).

## Before the module

- [ ] Fill the gaps listed in the README's "Before it's ready", above all how production access
      works (session 1, slide 9) and who to contact for a security review (session 2, slide 12).
- [ ] Read *Building Secure and Reliable Systems* chapters 1, 5 and the "Controlling the Blast
      Radius" section of chapter 8 (session 1); chapters 6 and 21, and *Software Engineering at
      Google* chapter 9 (session 2).
- [ ] If you can, invite a security colleague to co-present or take questions in session 2.

## Running the decks

Install once at the repository root, then from `modules/security-reliability`: `npm run dev:1`
or `npm run dev:2`. Open presenter mode from the toolbar (bottom-left) for notes and the timer.

## Timing (every session)

| Segment | Slides | Minutes |
| --- | --- | --- |
| Cover, objectives, plan and commitments | 1–3 | 1 |
| Hook: a prediction | 4 | 4 |
| Part 1 | 5–7 | 10 |
| Part 2 | 8–10 | 10 |
| Part 3 | 11–13 | 10 |
| What this means for you, Try it this week, Check yourself | 14–16 | 4 |
| Questions (slide 18; slide 17, further reading, isn't presented) | 18 | 6 |

## Session 1: Least privilege and blast radius

- **Slide 2:** say it isn't a security training course: it's about design choices.
- **Slide 4:** the third option is the point. Don't argue the first two.
- **Slide 7:** there's no one right answer to fail open or closed. Listen for answers that differ
  by function, and for "we've never decided".
- **Slide 9:** a menu, not a checklist. Stress the last card: controls people route around
  protect nothing.
- **Slide 10:** prompt for pipelines and data jobs as well as the running service.
- **Slide 13:** the service is illustrative. Ask people to write their answer down rather than
  share what a leaked credential could reach.

## Session 2: Understandable systems, shared culture

- **Slide 4:** open with a recall question from session 1 before the vote.
- **Slide 6:** give data engineers their own invariant ("every row has a valid customer ID").
- **Slide 7:** "in every handler" is a common, useful answer.
- **Slide 10:** the code is illustrative. For data engineers, a rerun or a backfill is a retry.
- **Slide 12:** specialists are partners. Don't describe Ámbar's security review process until it's
  been added.
- **Slide 13:** stress "a culture of yes". The activity is about habits, not people.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Isn't this the security team's job?" | They set policy and help with the hard parts. The design choices in a service are the team's. |
| "Won't approvals slow us down?" | Only for the riskiest actions, and only if the approval path is easy to use. |
| "What about emergency access?" | A last resort, audited and tested. Disaster recovery and resilience testing covers testing it. |
| "We don't have a shared framework. Should we build one?" | Start by moving one rule into one place in your own service. |
| "Doesn't all this slow us down?" | Over time, the opposite: skipping it speeds up the first release and slows down the rest. |

## Things not to say

- Don't present the illustrative services, credentials or code as Ámbar's.
- Don't describe Ámbar's access controls, secrets management or security review process until the
  maintainers have provided them.
- Don't frame security colleagues as a gate, or teams as the weak link.
- Don't ask anyone to share, in the room, what one of their credentials could reach.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
