# Presenter guide: Practising SRE

For whoever delivers "Practising SRE" to the SRE and platform team. It has four 45-minute
sessions, best run a week apart:

1. **From DevOps to SRE:** what SRE adds, SLOs for the platform itself, and earning trust.
2. **Reviewing SLOs and readiness:** reviews that help teams move faster and more safely.
3. **Facilitating learning:** postmortems, wheels of misfortune, coaching incident roles.
4. **Influence and teaching:** influence without authority, standards with reasons, and
   presenting this course.

## Tone: this team's work matters, and they need to hear it

Morale on the SRE and platform team has been low. This module is for them, and it should leave
them feeling that their work is **crucial and valued**, because it is: every team at Ámbar ships
through the platform they run, and they're who gets called when production is hardest.

- **Say it plainly, early, and once with real weight:** session 1, slide 7 ("Ámbar runs on this
  work") is built for it. Don't turn it into a pep talk, and don't repeat it so often it sounds
  hollow.
- **Show, don't just tell.** The practices in this module (platform SLOs, measured toil,
  published postmortems) make invisible work visible. That's the practical reason they matter
  to this team.
- **Treat their background as expertise,** never as a gap. DevOps and infrastructure experience
  is what SRE builds on.
- **Take their concerns about time and load seriously.** Write them down and pass them to
  whoever plans the team's work. Never promise changes nobody has agreed.

This module comes **first** in the rollout: the SREs and platform engineers go through it, and
then the rest of the curriculum, before teams are sent to them for help. Many of the audience
came from DevOps: treat them as experts learning an adjacent discipline, not as beginners.

Every session follows the template in [`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach):
a prediction to open, an activity in each part, "Try it this week" (slide 14) and a "Check
yourself" retrieval quiz (slide 15). Keep the activities even when short of time: cut talk
instead.

## Before the module

- [ ] Read workbook chapters 1, 18 and 20 (session 1), workbook chapter 2 and appendix A
      (session 2), SRE book chapters 15 and 28 (session 3), and workbook chapter 21 (session 4).
- [ ] Fill the `TODO (maintainers)` gaps that apply: the first platform services to get SLOs,
      the review checklists, and where postmortems are published. See the README.
- [ ] For session 3, prepare one simple alert for the mini wheel of misfortune (slide 10), with
      plausible answers to the questions people will ask.
- [ ] Book the four sessions about a week apart, and put the "Try it this week" tasks in the
      invitations.

## Running the decks

Install once at the repository root, then from `modules/practising-sre`: `npm run dev:1` to
`npm run dev:4`. Open presenter mode from the toolbar (bottom-left) for notes and the timer.

## Timing (every session)

| Segment | Slides | Minutes |
| --- | --- | --- |
| Cover, objectives, plan and commitments | 1–3 | 1 |
| Hook: a prediction or vote | 4 | 4 |
| Part 1 | 5–7 | 10 |
| Part 2 | 8–10 | 10 |
| Part 3 | 11–13 | 10 |
| Try it this week, Check yourself | 14–15 | 3 |
| Questions (slide 16, further reading, is an appendix) | 17 | 7 |

Each part has one activity of two or three minutes. That leaves about seven minutes of
presenting per part: keep to it.

## Session 1: From DevOps to SRE

- **Slide 3:** say that, for this room, "How we'll work with you" is a set of promises they keep.
- **Slide 4, DevOps, SRE, or habit?:** a fast vote, one card at a time. Don't debate answers;
  notice that everyone's practice is a mix, and that CPU paging is a habit.
- **Slide 7, "Ámbar runs on this work":** the most important slide for this audience. Say it
  sincerely, then run the activity: take two or three examples of unseen work, and thank
  people for them. "Who knew about it?" is usually "almost nobody": that's the case for Part 2.
- **Slide 9:** the deployment-pipeline SLO is illustrative. Walk good, valid and target slowly:
  it's the same method teams will use.
- **Slide 10:** publish our own SLOs before asking anyone else to: our own example is the
  strongest argument.
- **Slide 12:** trust earned this way lasts longer than any mandate.
- **Slide 13:** collect the answers about which commitment is hardest to keep, and what support
  the team needs: they're input for the platform team's planning, and the room should see them
  acted on.

## Session 2: Reviewing SLOs and readiness

- **Slide 2:** retrieval warm-up: "what's the most credible first step for a platform team?"
- **Slide 4:** if most pick comment B, invite anyone who picked A to say why: speed matters too.
- **Slide 6, spot the problems:** three minutes in pairs *before* revealing the right-hand list.
- **Slide 7:** the hardest habit is the last row: "good enough to start".
- **Slide 10:** a good rewrite gives the risk, the reason and an offer. Hear two pairs.
- **Slide 13:** collect everyone's "first question": the start of a shared review list.

## Session 3: Facilitating learning

- **Slide 4:** if everyone picks opening B, say so: A is what many meetings sound like.
  The evidence is Edmondson's work on psychological safety.
- **Slide 7:** if nobody shares a question that shut people down, share your own first.
- **Slide 9:** say the callout every time: the volunteer isn't being tested.
- **Slide 10, mini wheel:** read your prepared alert; answer questions for three minutes; ask
  which question got furthest (usually "what changed?").
- **Slide 13:** the warning is Goodhart's law: measures that become targets stop working.

## Session 4: Influence and teaching

- **Slide 4:** the numbers on the cards are made up. Here, data and peer stories win, and this
  room has both: the platform's data, and the trust of teams it has helped.
- **Slide 7:** push back on asks that aren't small.
- **Slide 10, role-play:** listen for responders who argue before asking. The best start with a
  question.
- **Slide 12:** cut talk, never the activities.
- **Slide 13:** the activity is an implementation intention: a session, a team and a date.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Are we expected to become Google-style SREs?" | No. We adopt the practices that help here, starting with SLOs, toil and postmortems. |
| "Who owns a service's SLO?" | The team. We advise and, when asked, review. |
| "What if a team ignores our review?" | That's their call. Note the risk, offer help, follow up later. |
| "What if a leader mandates SLOs?" | Thank them, and ask them to sponsor instead: time and backing, not a requirement. |
| "Can we change the slides?" | Yes: swap in examples and fix errors, and contribute improvements back. |

## Things not to say

- Don't present the illustrative examples (the pipeline SLO, the page counts) as real Ámbar
  figures.
- Don't describe reviews as approvals, or SRE as a team that can block a launch.
- Don't suggest anything will be enforced.
- Don't describe the team as "not real SREs", behind, or remedial, even as a joke. Their
  experience is the foundation this module builds on.
- Don't dismiss concerns about workload or recognition, and don't promise fixes that haven't
  been agreed.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again, without the answers.
