# Presenter guide: Managing incidents

For whoever delivers "Managing incidents". It has three 45-minute sessions, best run a week
apart:

1. **Running an incident:** when to declare, the incident roles, the incident state document,
   handover and closing. On every engineer's path.
2. **Troubleshooting under pressure:** a method, mitigation first, common traps, telemetry.
3. **Practising for incidents:** why and how to rehearse: tabletops, wheels of misfortune,
   recovery tests.

Sessions 2 and 3 are part of the on-call add-on. Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in
each part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself" (slide 16).

## Before the module

- [ ] Fill the placeholders: Acme's severity levels and how to declare (session 1, slide 6),
      incident tooling (session 1, slide 13), debugging tools (session 2, slide 13), and rules
      for testing in production (session 3, slide 12). See the README.
- [ ] Read SRE book chapter 14 and appendix C (session 1), chapters 12 and 13 (session 2), and
      chapters 17 and 28 (session 3).
- [ ] If a recent incident can be shared, use it in place of the made-up scenarios, with the
      team's permission.

## Running the decks

Install once at the repository root, then from `modules/incident-response`: `npm run dev:1` to
`npm run dev:3`. Open presenter mode from the toolbar (bottom-left) for notes and the timer.

## Timing (every session)

| Segment | Slides | Minutes |
|---|---|---|
| Cover, objectives, plan and commitments | 1–3 | 1 |
| Hook: a prediction | 4 | 4 |
| Part 1 | 5–7 | 10 |
| Part 2 | 8–10 | 10 |
| Part 3 | 11–13 | 10 |
| What this means for you, Try it this week, Check yourself | 14–16 | 4 |
| Questions (slide 17, further reading, is an appendix) | 18 | 6 |

## Session 1: Running an incident

- **Slide 4:** take answers before revealing the three cards: freelancing, nobody in charge,
  nobody told.
- **Slide 6:** the callout matters most: declare early; standing down is cheap.
- **Slide 9:** "doesn't debug" is the counter-intuitive point. The callout explains why.
- **Slide 10:** in small incidents one person holds several roles; what matters is that each job
  is someone's.
- **Slide 13:** the handover practice feels awkward. That's the point.

## Session 2: Troubleshooting under pressure

- **Slide 4:** most pick the deploy, which is a good first guess. The lesson: test it, don't
  assume it.
- **Slide 6:** under pressure, people skip from "examine" to "fix". Write hypotheses down.
- **Slide 9:** mitigation before root cause is the biggest shift for many engineers.
- **Slide 12:** go first with your own example of a trap.
- **Slide 13:** the AI skill can query Datadog through the Datadog MCP; people still form and
  test hypotheses.

## Session 3: Practising for incidents

- **Slide 4:** in most rooms, few have practised. The fire-drill analogy does the work.
- **Slide 7:** most teams should start with a tabletop or a wheel of misfortune.
- **Slide 9:** say the callout every time: the volunteer isn't being tested.
- **Slide 10:** a four-minute tabletop with the whole room. There's no single right answer; the
  point is to have an order before it's real.
- **Slide 12:** "test the recovery" matters most: backups that don't restore are discovered in
  real outages.

## Questions you'll get

| Question | Suggested answer |
|---|---|
| "Isn't this overkill for small incidents?" | One person can hold several roles. Roles are jobs, not headcount. |
| "Who decides severity?" | The incident commander, using Acme's levels. |
| "What if rolling back is risky?" | Use another mitigation: a feature flag, failover or load shedding. Plan for irreversible changes before deploying. |
| "We don't have time for drills." | A 20-minute tabletop needs no preparation. Start there. |
| "Isn't testing in production dangerous?" | Done carelessly, yes. Start small, announce it, and have a stop button. |

## Things not to say

- Don't present the made-up scenarios as real Acme incidents.
- Don't talk about any real incident in a way that blames people.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
