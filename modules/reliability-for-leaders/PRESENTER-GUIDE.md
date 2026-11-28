# Presenter guide: Reliability for leaders

For whoever delivers "Reliability for leaders": one 45-minute session, **Reliability as a
business decision**, for VPs, directors and senior managers.

Leaders don't need the mechanics of setting up an SLO. They need to know what SLOs let them
decide, how to read the numbers, the ways leaders accidentally break them, and how to help them
spread without mandating them. In the rollout, this session comes **second**: after the SREs
are ready, and before the volunteer pilot teams start, so leaders can sponsor them.

The session follows the template in [`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach).
For this audience, lean into discussion: senior people learn most from naming decisions and
temptations out loud, so protect the activities on slides 7, 10 and 13.

## Before the session

- [ ] Fill the placeholder on slide 13: what the platform team asks of leaders, and offers
      their teams in return. See the README.
- [ ] If any team already has an SLO, consider replacing the illustrative report on slide 7 with
      real numbers. Ask the team first.
- [ ] Read SRE book chapters 3 and 4, and the workbook's example error budget policy.

## Running the deck

Install once at the repository root, then from `modules/reliability-for-leaders`:
`npm run dev:1`. Open presenter mode from the toolbar (bottom-left) for notes and the timer.

## Timing

| Segment | Slides | Minutes |
|---|---|---|
| Cover, objectives, plan and commitments | 1–3 | 1 |
| Hook: Is reliability getting better or worse? | 4 | 4 |
| Part 1: Reliability as a number | 5–7 | 10 |
| Part 2: The decisions it enables | 8–10 | 10 |
| Part 3: Sponsoring, not mandating | 11–13 | 10 |
| Try it this week, Check yourself | 14–15 | 3 |
| Questions (slide 16, further reading, is an appendix) | 17 | 7 |

## Slide notes

- **Slide 4:** make people write their answer before you reveal the three cards. Writing first is
  what makes the comparison land.
- **Slide 6:** the line to land is "agreed before anything broke".
- **Slide 7, reading an SLO report:** the worked example. Most pick Payments (budget spent). Draw
  out Documents: 99% of its budget unspent is speed the team isn't using.
- **Slide 9:** the second card matters most here. SLOs are mainly permission to go faster.
- **Slide 10, what not to do:** often the most valuable discussion of the session. Let it run.
- **Slide 12:** the four questions are the practical takeaway. Suggest leaders copy them.
- **Slide 13:** the activity names a pilot team: follow up on it.

## Questions you'll get

| Question | Suggested answer |
|---|---|
| "How do I compare reliability across teams?" | Compare whether each team has an SLO it trusts and acts on, not the numbers. |
| "Should I set a target for my area?" | No. Help teams set their own, and ask how they chose them. |
| "What will this cost?" | An afternoon per team for a first SLO, plus a conversation about the policy. The tools draft most of it. |
| "Can SLOs go in team OKRs?" | Having an SLO the team uses can be a goal; hitting a particular number shouldn't be. |
| "What if a team doesn't want to?" | That's their call. Ask what would make it useful to them, and share pilot teams' results. |

## Things not to say

- Don't present the illustrative report (slide 7) as real Acme data.
- Don't suggest leaders mandate SLOs, set targets, or use them to judge teams or people.

## After the session

- [ ] Send the four questions from slide 12, and the further-reading links.
- [ ] Follow up on the pilot teams leaders named.
- [ ] A week later, send the three "Check yourself" questions again.
