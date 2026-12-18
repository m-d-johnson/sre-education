# Presenter guide: Releasing safely

For whoever delivers "Releasing safely". It has two 45-minute sessions, best run a week apart:

1. **Release engineering:** principles, the path from commit to production, and configuration
   as code.
2. **Canaries and progressive rollouts:** canaries, rolling back, feature flags, and launches.

Both are for software engineers and anyone who ships changes. Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in each
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself"
(slide 16).

## Before the module

- [ ] Fill the placeholders: CI/CD and deployment tooling (session 1, slide 9), Pulumi and
      configuration conventions (session 1, slide 12), and the launch process (session 2,
      slide 13). See the README.
- [ ] Read SRE book chapter 8 and workbook chapter 14 (session 1); workbook chapter 16, SRE
      book chapter 27 and appendix E (session 2).
- [ ] If you can, bring a real deploy pipeline to show, and its rollback time.

## Running the decks

Install once at the repository root, then from `modules/release-engineering`: `npm run dev:1`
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
| Questions (slide 17, further reading, is an appendix) | 18 | 6 |

## Session 1: Release engineering

- **Slide 4:** after the vote, ask who avoids Friday deploys. The answer is to make every deploy
  boring. The DORA research backs this: speed and stability go together.
- **Slide 6:** the callout is the message for autonomous teams: a paved road that's faster, not
  more gates.
- **Slide 10:** "we've never tried" a rollback is a common answer.
- **Slide 12:** keep the Pulumi claim narrow: SLOs and alerts, by default.
- **Slide 13:** "validate early" is the usual answer to the activity.

## Session 2: Canaries and progressive rollouts

- **Slide 4:** a narrow failure may not move the overall error rate. That's why canaries compare.
- **Slide 7:** the 10 to 30 minutes in the notes is a suggestion, not a Google figure.
- **Slide 9:** "expand, then contract" answers most migration worries.
- **Slide 10:** the show of hands on old flags: old flags are hidden branches nobody tests.
- **Slide 12:** department SREs can review a launch if asked. Don't promise capacity that doesn't
  exist.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Should we stop deploying on Fridays?" | Make every deploy boring instead. Ask what would make Friday safe. |
| "Our traffic is too low for a canary." | Canary by time: one instance, watched longer. |
| "Do we need a canary for every change?" | For risky ones. Small, well-tested changes can move faster. |
| "Who approves releases?" | The team, with the checks automation runs. |

## Things not to say

- Don't suggest new approval gates. The aim is faster, safer releases.
- Don't claim all infrastructure is managed with Pulumi.
- Don't present illustrative examples as real Ámbar incidents.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
