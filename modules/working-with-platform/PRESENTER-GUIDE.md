# Presenter guide: Working with the platform

For whoever delivers "Working with the platform": one 45-minute session, **Paved roads**, for
every role. It's where the platform team explains itself: what it offers, why its defaults exist,
and how teams can shape it.

Ideally someone from the platform team presents it, with an engineer from a product team
co-presenting the "you said, we did" examples on slide 12. A peer's story persuades more than
anything the platform team says about itself.

The session follows the template in [`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a
vote to open, an activity in each part, "What this means for you" (slide 14), "Try it this week"
(slide 15) and "Check yourself" (slide 16).

## Before the session

- [ ] **Fill the placeholders.** This session depends on Ámbar facts more than any other: the
      platform services and how to reach the team (slide 7), "you said, we did" examples and the
      feedback channel (slide 12), where to send friction (slide 15), and the Ámbar links
      (slide 17). See the README.
- [ ] Bring a way to write down what the room says: the answers to slides 4, 10 and 13 are the
      platform team's backlog.
- [ ] Read SRE book chapter 32 and workbook chapter 18 on how SRE teams engage with others.

## Running the deck

Install once at the repository root, then from `modules/working-with-platform`: `npm run dev:1`.
Open presenter mode from the toolbar (bottom-left) for notes and the timer.

## Timing

| Segment | Slides | Minutes |
| --- | --- | --- |
| Cover, objectives, plan and commitments | 1–3 | 1 |
| Hook: The last time you needed something | 4 | 4 |
| Part 1: What the platform offers | 5–7 | 10 |
| Part 2: Why the defaults exist | 8–10 | 10 |
| Part 3: Shaping the platform | 11–13 | 10 |
| What this means for you, Try it this week, Check yourself | 14–16 | 4 |
| Questions (slide 17, further reading, is an appendix) | 18 | 6 |

## Slide notes

- **Slide 4:** hands up for each card, then ask the room to guess which got most. Thank anyone
  who says "built our own" or "gave up": that's the most useful answer in the room.
- **Slide 6:** the worked example is the SLO paved road from the SLO module. Each step is work a
  team would do itself off the road.
- **Slide 7:** one line per tool (the notes have them). The pairs activity surfaces what people
  didn't know existed: a discovery problem worth fixing.
- **Slide 9:** every default has a problem, a cost and a way out. The callout is a promise: a
  default with no convincing reason should change.
- **Slide 10:** leaving the road is legitimate, as long as the team does it knowingly. Note the
  workarounds people share.
- **Slide 12:** real "you said, we did" stories are the most persuasive part of the session.
- **Slide 13:** write down which commitment each team cares about most.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Is the paved road mandatory?" | No. It's the easiest route, with reasons. You can leave it, knowing what you then own. |
| "What if the platform is what slows us down?" | Tell us, with an example. That's exactly what we want to hear. |
| "Who decides the defaults?" | The platform team, with your feedback. Each comes with its reasons, and can change. |
| "How quickly will you act on feedback?" | Be honest: say what the team can commit to, and report back either way. |

## Things not to say

- Don't promise changes or timelines the platform team hasn't agreed.
- Don't describe any default as required, or suggest anything will be enforced.

## After the session

- [ ] Send the feedback channel and the further-reading links.
- [ ] Share what the room said, and what the platform team will do about it: the first "you
      said, we did".
- [ ] A week later, send the three "Check yourself" questions again.
