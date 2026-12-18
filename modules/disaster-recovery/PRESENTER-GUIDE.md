# Presenter guide: Disaster recovery and resilience testing

For whoever delivers "Disaster recovery and resilience testing". It has two 45-minute sessions, best
run a week apart:

1. **Designing for recovery:** recovery objectives, designing a service so it can come back, and
   restore drills.
2. **Testing resilience:** a ladder of tests, planning a failure test, and disaster recovery
   exercises across teams.

Both are for engineers and tech leads who own a service (the Service owner add-on), data
engineers, and SREs and platform engineers. Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in each
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself"
(slide 16).

## Before the module

- [ ] Fill the gaps listed in the README's "Before it's ready", above all which rules apply to
      Ámbar (session 1, slide 7; session 2, slide 7).
- [ ] Read *Building Secure and Reliable Systems* chapter 9 and SRE book chapter 26 (session 1);
      *Building Secure and Reliable Systems* chapters 8 and 16, and SRE book chapter 17
      (session 2).
- [ ] Read Articles 11, 12, 24 and 25 of the
      [regulation](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng), so you can answer from the
      text, and know who owns any such rules at your organisation for questions you can't.
- [ ] If you can, bring one real restore time or failover test result from an Ámbar service.

## Running the decks

Install once at the repository root, then from `modules/disaster-recovery`: `npm run dev:1` or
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

## Session 1: Designing for recovery

- **Slide 2:** say that DORA here is the EU regulation, not the DORA research other modules cite.
- **Slide 4:** with nightly backups, "nothing lost" isn't possible. Thank anyone who says "we don't
  know": it's the honest answer for an untried restore.
- **Slide 6:** the functions and numbers are illustrative. The gap between "want" and "get today"
  is the point of the activity.
- **Slide 7:** present the regulation as asking for evidence the team's own practice produces.
  Don't interpret it beyond the cards.
- **Slide 10:** listen for circular dependencies, and for "one person who knows how".
- **Slide 13:** keep the restore-time guess; "Try it this week" checks it.

## Session 2: Testing resilience

- **Slide 4:** open with a recall question from session 1 before the vote.
- **Slide 6:** Managing incidents (session 3) covers tabletops; this session climbs further.
- **Slide 7:** tests a team already runs, written up, are the kind of evidence the testing
  programme needs.
- **Slide 9:** the booking service is illustrative. The hypothesis is the part people skip.
- **Slide 12:** Google's DiRT runs at a scale Ámbar doesn't need. Borrow the shape.
- **Slide 13:** the findings are about systems and plans. There's no single right answer: listen
  for reasons.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Our managed database backs itself up. Aren't we covered?" | The backups probably exist. Whether a restore works and how long it takes are unknown until you try. |
| "Does our test count for DORA?" | It can be evidence, if it's written up and its findings tracked. Whether any such rules apply at Ámbar is still to add. |
| "Isn't testing in production reckless?" | Start in a test environment, with stop criteria and an off switch. Without testing, the first test is the outage. |
| "Is this chaos engineering?" | Failure injection is its core. The plan matters more than the name. |
| "Who sets our recovery objectives?" | The team, with its product manager, from what a loss costs. |

## Things not to say

- Don't present the illustrative functions, numbers or services as Ámbar's.
- Don't say what DORA requires of a particular team or service: that's for whoever owns the
  programme, where it applies. Don't imply it applies to Ámbar.
- Don't confuse the EU regulation with the DORA research on software delivery.
- Don't present Google's DiRT or chaos-testing scale as something Ámbar should match.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
