# Presenter guide: Dependencies and journey SLOs

For whoever delivers "Dependencies and journey SLOs". It has two 45-minute sessions, best run a
week apart:

1. **Availability across dependencies:** how critical dependencies limit availability, the extra
   nine, making dependencies non-critical, third parties and their SLAs, and how a dependency's
   outage counts against your budget.
2. **SLOs for critical user journeys:** why a journey needs its own SLI, defining one, where to
   measure it, and owning it across teams.

Both are for software engineers, data engineers and SREs who own services, and their managers.
The room should already know what an SLO and an error budget are (the Service level objectives
module). Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in each
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself"
(slide 16).

## Before the module

- [ ] Fill what you can of the gaps in the README's "Before it's ready" list. Above all, a real
      journey's dependencies (session 1, slide 10) make the module land.
- [ ] Read "The Calculus of Service Availability" (ACM Queue, 2017) and workbook chapter 2's
      "Modeling dependencies" (session 1); workbook chapters 2 and 3 (session 2).
- [ ] Have a calculator, or the answers, ready for the arithmetic in session 1 (slides 4 and 7).

## Running the decks

Install once at the repository root, then from `modules/dependencies-journeys`: `npm run dev:1`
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

## Session 1: Availability across dependencies

- **Slide 4:** take the vote before revealing. Turn the answer into minutes: 99.9% over 30 days
  is about 43 minutes; 99.5% is about 216.
- **Slide 6:** multiplying is a simplification (independent failures, every request needs every
  dependency). Say so if asked; it's enough to see the shape.
- **Slide 7:** the 53, 26 and 27 minutes are Google's worked example, not Ámbar figures. The
  activity's answer: three dependencies could use about 130 minutes, three times the budget.
- **Slide 10:** reveal one row at a time. Whether manual entry is acceptable is a product
  decision.
- **Slide 13:** both answers to the vote can be right. Steer towards "what would make the next
  outage cost less?"

## Session 2: SLOs for critical user journeys

- **Slide 4:** the answer is "we can't tell". Accept "it's lower" as good reasoning from session
  1, then show why nobody knows.
- **Slide 6:** Ámbar's approach is confirmed: one microservice's SLO first, journeys next. Don't
  present a journey SLO as a team's first SLO.
- **Slide 10:** synthetic tests can't run from inside Ámbar's Kubernetes clusters yet. Don't
  promise a date.
- **Slide 12:** a journey SLO is an agreement between autonomous teams, not something set over
  them.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Can we ask another Ámbar team for an extra nine?" | Yes, with their SLO in front of you. It costs them a lot; making the call non-critical is often cheaper. |
| "Do retries make a dependency non-critical?" | They help with short failures, not long ones, and add load when it's struggling. See Handling overload. |
| "Should we page on the journey SLO?" | Not at first. Watch it for a few weeks, then decide with the teams. |
| "Do we still need service SLOs?" | Yes. The journey says users are failing; the services say where. |
| "Who pays for the journey's probes or dashboards?" | TODO (maintainers): how cross-team work like this is agreed at Ámbar. |

## Things not to say

- Don't present the illustrative services, dependencies or numbers as Ámbar's.
- Don't present Google's figures (the extra nine, the worked example) as Ámbar standards.
- Don't name a real third-party provider as unreliable.
- Don't say a team "must" have a journey SLO, or that another team will set one for them.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
