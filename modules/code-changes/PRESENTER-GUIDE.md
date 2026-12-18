# Presenter guide: Reliable code changes

For whoever delivers "Reliable code changes". It has two 45-minute sessions, best run a week
apart:

1. **Code review and tests:** what review does for reliability, tests you can trust, and test
   doubles and larger tests.
2. **Continuous integration and large-scale changes:** which tests run before and after merge,
   flaky tests, and landing one change across many services.

Both are for software engineers (it's on their learning path), tech leads who own a service (the
Service owner add-on), and SREs and platform engineers. Data engineers are welcome: the notes
give data examples. Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in each
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself"
(slide 16).

## Before the module

- [ ] Fill the gaps listed in the README's "Before it's ready", above all the test environments
      (session 1, slide 13) and how changes across services are run (session 2, slide 12).
- [ ] Read *Software Engineering at Google* chapters 9, 11 and 13 (session 1), and 22 and 23
      (session 2).
- [ ] Ask people to bring a laptop with their team's repository open: session 1, slide 7 and
      session 2, slide 6 use it.

## Running the decks

Install once at the repository root, then from `modules/code-changes`: `npm run dev:1` or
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
| Questions (slide 18; slide 17, further reading, isn't presented) | 18 | 6 |

## Session 1: Code review and tests

- **Slide 4:** the numbers are Google's, from one team in 2005. Draw out that tests made the team
  faster.
- **Slide 6:** pull the reliability thread through: comprehension and the record help whoever is
  on call.
- **Slide 7:** the changes are illustrative. The 200 lines is Google's guide, not a limit.
- **Slide 10:** the code is illustrative. The answers are in the notes: an interaction check, logic
  in the test, a weak assertion, and the price never checked.
- **Slide 12:** the order matters more than the definitions. Mention tested fakes of platform
  services for the SREs.
- **Slide 13:** don't go into canaries or chaos tests: other modules cover them.

## Session 2: Continuous integration and large-scale changes

- **Slide 4:** present the Beyoncé Rule as an agreement between teams, not as blame.
- **Slide 6:** listen for slow suites that block every change, and important checks that only
  run after deploy.
- **Slide 7:** the show of hands is about the team's system. If most say "rerun", ask what makes
  that sensible today.
- **Slide 10:** prompt for dependency upgrades, base images and schema changes. Don't name teams
  whose migrations stalled.
- **Slide 12:** the steps and tools are illustrative until Ámbar's are added.
- **Slide 13:** the behaviour people write down is the test they're missing.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Won't more tests slow us down?" | Slow tests do. Keep most tests small, and run the slow ones after merge. |
| "What coverage should we aim for?" | Ask whether each behaviour you'd hate to break has a test. Targets tend to become ceilings. |
| "Do we need two reviewers?" | Google usually uses one with the right knowledge. |
| "Why should we fix what the platform's change broke?" | The team that knows the behaviour writes the test that protects it from every future change. The platform team fixes its tool. |
| "We have hundreds of dependency pull requests." | Fast, trusted tests let most merge with a quick look. Look closely at the ones that fail. |

## Things not to say

- Don't present the illustrative changes, services, code or upgrade steps as Ámbar's.
- Don't present Google's numbers (80%, 200 lines, 0.15%, 24 hours) as Ámbar targets.
- Don't use the Beyoncé Rule to say whose fault an outage was.
- Don't suggest skipping or deleting a flaky test without deciding what replaces it.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
