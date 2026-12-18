# Presenter guide: AI for SRE

For whoever delivers "AI for SRE". It has two 45-minute sessions, best run a week apart:

1. **AI in incident work:** where AI helps during and after an incident, how to check what an
   assistant tells you about your telemetry, and how to review an AI-drafted postmortem.
2. **How much to trust it:** automation bias and the ironies of automation, levels of autonomy,
   the guardrails an AI agent needs before it changes production, and keeping people's own
   skills ready.

Both are for anyone joining an on-call rotation (the On-call add-on), and SREs and platform
engineers. Managing incidents (session 1) and Postmortems are the natural modules before it. Every
session follows the template in [`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a
prediction to open, an activity in each part, "What this means for you" (slide 14), "Try it this
week" (slide 15) and "Check yourself" (slide 16).

## Before the module

- [ ] Fill the gaps listed in the README's "Before it's ready", above all which AI tools teams
      may use with incident data (session 1, slide 9) and what access AI tools have to production
      (session 2, slide 10).
- [ ] Read Google's page "AI in SRE: How Google is Engineering the Future of Reliable Operations"
      on sre.google (both sessions), SRE book chapters 12 and 15 (session 1), and chapter 7 and
      Bainbridge's "Ironies of Automation" (session 2). Read chapter 21 of the second edition if
      you have it.
- [ ] If you can, try the Ámbar AI skill on one of your own service's alerts before session 1, so
      you can answer "what does it look like here?" from experience.

## Running the decks

Install once at the repository root, then from `modules/ai-for-sre`: `npm run dev:1` or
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

## Session 1: AI in incident work

- **Slide 2:** say the session is about any AI assistant, not one product.
- **Slide 4:** there's no single right card. A rollback can be the right first move; the point is
  knowing what it rests on. Asking the assistant again isn't new evidence.
- **Slide 6:** the 10% and 44% figures are Google's, at Google's scale. Say so.
- **Slide 7:** listen for reasons ("it only reads", "it can be undone"): session 2 builds on them.
  Keep the activity about steps, not about anyone's part in a past incident.
- **Slide 9:** keep it vendor-neutral until the list of tools and the data policy are added.
- **Slide 10:** give pairs the full three minutes before revealing. The assistant's sentence was
  true; the question it answered and the data it chose were the problem.
- **Slide 13:** take one problem from each of several pairs. The invented figure is the one AI
  makes more likely.

## Session 2: How much to trust it

- **Slide 4:** open with session 1's recall question first. The third card is the point: the fix
  is in the workflow, not in telling people to be careful.
- **Slide 6:** say plainly that everyone is subject to automation bias. Nobody is being singled
  out.
- **Slide 7:** if people say they couldn't do an automated task by hand, that's a question for
  the team, not a failing.
- **Slide 9:** the levels are Google's. Ámbar's teams can use the questions without the labels.
- **Slide 10:** there's no single right answer. The speaker notes have one reasoned answer per
  task to compare with the room's. Don't say what Ámbar allows until the placeholder is filled.
- **Slide 13:** give the other view too: Google's page argues against preserving manual skills
  for their own sake.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Will AI replace on-call?" | Google describes AI taking on more of the investigation and some mitigations, with people approving changes for higher-risk services. Session 2 covers how a tool earns more. |
| "Which AI tool should we use?" | Name only the confirmed one (the Ámbar AI skill, with the Datadog MCP). Don't recommend a product. |
| "Can I paste logs into a chatbot?" | Not until you know what data may leave Ámbar: it's a TODO on session 1, slide 9. Logs often hold personal data. |
| "Isn't checking everything slower?" | Opening the linked source usually takes less time than gathering it yourself. |
| "Who's accountable when an agent breaks something?" | The team that owns the service owns its tools' actions, and the postmortem stays blameless: what did the system allow? |

## Things not to say

- Don't present Google's figures, levels or tools as Ámbar's, or promise Ámbar will see the same
  gains.
- Don't name or recommend an AI product beyond the confirmed Ámbar AI skill.
- Don't say what AI tools may do in Ámbar's production until the maintainers have said.
- Don't quote or summarise chapter 21 of the second edition beyond its section headings unless
  you've read it.
- Don't suggest that people who trust a tool are careless: automation bias affects everyone.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
