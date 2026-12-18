# Presenter guide: Reliability for leaders

For whoever delivers "Reliability for leaders": two 45-minute sessions for VPs, directors and
senior leaders, best run a week or two apart.

1. **Reliability as a business decision:** SLOs and error budgets, the decisions they enable,
   and sponsoring without mandating.
2. **What we ask of teams, and why:** incidents, postmortems, on-call, releases and launches.
   For each, what the platform and SRE teams suggest, the reason, and how leaders help. It ends
   with every ask on one page.

Leaders don't need the mechanics of setting up an SLO. They need to know what SLOs let them
decide, how to read the numbers, the ways leaders accidentally break them, and how to help them
spread without mandating them. In the rollout, session 1 comes **second**: after the SREs
are ready, and before the volunteer pilot teams start, so leaders can sponsor them.

Both sessions follow the template in [`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach). For
this audience, lean into discussion: senior people learn most from naming decisions and temptations
out loud, so protect the activities (session 1: slides 7, 10 and 13; session 2: slides 7, 10 and
12).

## Before the session

- [ ] Fill the placeholder on slide 13: what the platform team asks of leaders, and offers
      their teams in return. See the README.
- [ ] If any team already has an SLO, consider replacing the illustrative report on slide 7 with
      real numbers. Ask the team first.
- [ ] Session 2: fill the placeholders on Ámbar's incident process (slide 6) and on-call policy
      (slide 9). See the README.
- [ ] Read SRE book chapters 3 and 4, and the workbook's example error budget policy (session 1);
      chapters 1, 8, 11, 14 and 15 (session 2).

## Running the deck

Install once at the repository root, then from `modules/reliability-for-leaders`: `npm run dev:1` or
`npm run dev:2`. Open presenter mode from the toolbar (bottom-left) for notes and the timer.

## Timing (both sessions)

| Segment | Slides | Minutes |
| --- | --- | --- |
| Cover, objectives, plan and commitments | 1–3 | 1 |
| Hook: a prediction | 4 | 4 |
| Part 1 | 5–7 | 10 |
| Part 2 | 8–10 | 10 |
| Part 3 | 11–13 | 10 |
| Try it this week, Check yourself | 14–15 | 3 |
| Questions (slide 16, further reading, is an appendix) | 17 | 7 |

## Session 1: Reliability as a business decision

- **Slide 4:** make people write their answer before you reveal the three cards. Writing first is
  what makes the comparison land.
- **Slide 6:** the line to land is "agreed before anything broke".
- **Slide 7, reading an SLO report:** the worked example. Payments (budget spent) is the right first
  pick. Draw out the live map: 99% of its budget unspent is speed the team isn't using.
- **Slide 9:** the second card matters most here. SLOs are mainly permission to go faster.
- **Slide 10, what not to do:** it can be the most valuable discussion of the session. Let it run.
- **Slide 12:** the four questions are the practical takeaway. Suggest leaders copy them.
- **Slide 13:** the activity names a pilot team: follow up on it.

## Session 2: What we ask of teams, and why

- **Slide 4:** if most guess lower than 70%, say so. The figure is Google's (SRE book chapter 1). It
  frames the session: changing safely, and recovering fast.
- **Slide 6:** the third column is for leaders. The most helpful thing a senior person does in
  an incident is support the process: read the updates, and ask the commander what they need.
- **Slide 7:** the activity is reflective. Keep it about what was said, and don't name anyone.
- **Slide 9:** Google's on-call numbers are a reference, not Ámbar policy.
- **Slide 10:** "I don't know" is a useful answer to the activity: pages per shift is one number
  from the paging tool.
- **Slide 12:** the DORA research is the evidence against adding release gates.
- **Slide 13, all the asks:** don't read it. Ask which row would make the biggest difference,
  take two answers, and send the slide in the follow-up email.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "How do I compare reliability across teams?" | Compare whether each team has an SLO it trusts and acts on, not the numbers. |
| "Should I set a target for my area?" | No. Help teams set their own, and ask how they chose them. |
| "What will this cost?" | We aim for an afternoon per team for a first SLO, plus a conversation about the policy. The tools draft most of it. TODO (maintainers): confirm how long this takes once a pilot team has done it. |
| "Can SLOs go in team OKRs?" | Having an SLO the team uses can be a goal; hitting a particular number shouldn't be. |
| "What if a team doesn't want to?" | That's their call. Ask what would make it useful to them, and share pilot teams' results. |
| "Isn't declaring every small issue noisy?" | Standing down is cheap. A missed escalation isn't. |
| "How do we hold people accountable without blame?" | Teams own the actions and see them through. Blameless is about the investigation, not about whether things get fixed. |
| "Shouldn't risky changes need approval?" | Make them smaller and reversible. A second pair of eyes for changes that can't be undone; not a gate on every change. |

## Things not to say

- Don't present the illustrative report (slide 7) as real Ámbar data.
- Don't suggest leaders mandate SLOs, set targets, or use them to judge teams or people.
- Don't present Google's figures (70% of outages from changes, on-call limits) as Ámbar's.
- Don't suggest approval gates on releases, or blame after incidents, even in passing.

## After the session

- [ ] Session 1: send the four questions from slide 12. Session 2: send "All the asks"
      (slide 13). Both: the further-reading links.
- [ ] Follow up on the pilot teams leaders named.
- [ ] A week later, send the three "Check yourself" questions again.
