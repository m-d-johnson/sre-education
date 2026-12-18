# Presenter guide: What SRE is

For anyone delivering the "What SRE is" module. It has two 45-minute sessions, best run a few
days to a week apart:

1. **SRE in a nutshell** (`session-1.md`): what SRE is, where it came from, its core tenets, how
   it relates to DevOps, and how it works at Ámbar.
2. **Embracing risk** (`session-2.md`): why 100% is the wrong target, how to measure
   availability, risk tolerance, and error budgets.

This is the first module of the curriculum, so many people in the room will be new to SRE. You
don't need to be an SRE to present it. Before your first delivery, read this guide, read
chapters 1 and 3 of the SRE book (linked on each session's "Further reading" slide), and do one
dry run. Check [the open items](README.md#before-its-ready): some slides still carry
placeholders.

## What the module is for

**Audience:** software engineers and engineering managers who don't know SRE.

**By the end of the module, people should:**

1. Be able to say what SRE is, in a sentence, and why it exists.
2. Know the 50% rule and the core tenets, and that each has a module later on.
3. See SRE as practices any team can use, not a job title, and know who helps at Ámbar.
4. Accept that 100% is the wrong target, and explain an error budget to a colleague.

**The sentence to land in session 1:** SRE treats running a service as an engineering problem,
not a staffing problem.

**The sentence to land in session 2:** the right target is the lowest one users are happy with;
the rest is budget to spend.

## Before the session

- [ ] Find out who's coming. Note anyone who has been on-call: their stories make session 1's
      hook and session 2's vote land.
- [ ] Know the **department's SRE** for each department in the room, and name them on session 1's
      "How SRE works at Ámbar" slide (13).
- [ ] For session 2, have one real service in mind for the "Try it this week" exercise, and
      check you can find its last-30-days availability in Datadog.
- [ ] Have the further-reading links ready to paste into the meeting chat.

## Running the decks

Install once at the repository root, then from `modules/sre-foundations`:

```bash
npm install          # at the repository root, first time only
npm run dev:1        # session 1, live preview
npm run dev:2        # session 2
```

Open presenter mode from the toolbar (bottom-left) for notes, the next slide and the
45-minute countdown. Most slides reveal content one click at a time.

## Session 1: SRE in a nutshell

| Segment | Slides | Minutes |
| --- | --- | --- |
| Cover, objectives, plan | 1–3 | 1 |
| Hook: Who keeps production running? | 4 | 4 |
| Part 1: Where SRE came from | 5–7 | 10 |
| Part 2: The core tenets | 8–10 | 10 |
| Part 3: SRE and DevOps, and SRE at Ámbar | 11–13 | 10 |
| What this means for you, Try it this week, Check yourself | 14–16 | 4 |
| Questions (slide 17, further reading, is an appendix) | 18 | 6 |

- **Slide 4, the hook:** ask "who is responsible for production reliability here?" before you
  click. Then reveal developers versus operations, and the wall. Don't resolve it yet: the
  session does.
- **Slide 6, operations as a software problem:** make clear that operations work that grows
  with the service is a design problem. Keep the history short.
- **Slide 7, the 50% rule:** the most important slide in Part 1. Stress that any team can apply
  the cap to its own operational work.
- **Slide 9:** don't explain SLOs in depth. Say "session 2 and the SLO module cover this".
- **Slide 10, the tenets table:** say the two numbers out loud: playbooks cut repair time
  roughly threefold, and about 70% of outages come from changes. Both are from chapter 1 of the
  SRE book.
- **Slide 12, SRE and DevOps:** say the callout clearly: any team can use these practices,
  whatever its job titles.
- **Slide 13, SRE at Ámbar:** name the department SREs. Repeat the two Ámbar defaults people will hear
  again, with their reasons: your team owns its service, and everything ends up in Pulumi (for
  review and history). They're defaults with reasoning, not rules that will be enforced.
- **Activities:** pairs on slide 6 (does operational work grow with the service?), solo on
  slide 10 (the tenet the team does least well; take a show of hands), the whole room on slide
  12 (which rows the team already does). Two minutes each.
- **Slide 16, Check yourself:** ask each question and wait for answers before revealing.

## Session 2: Embracing risk

| Segment | Slides | Minutes |
| --- | --- | --- |
| Cover, objectives, plan | 1–3 | 1 |
| Hook: How reliable should our booking service be? | 4 | 4 |
| Part 1: The cost of reliability | 5–7 | 10 |
| Part 2: Risk tolerance | 8–10 | 10 |
| Part 3: Error budgets | 11–13 | 10 |
| What this means for you, Try it this week, Check yourself | 14–16 | 4 |
| Questions (slide 17, further reading, is an appendix) | 18 | 6 |

- **Slide 4, the vote:** take a show of hands before explaining anything, and note the result.
  You come back to it on slides 6 and 13, whatever the room picked.
- **Slide 6, each nine costs more:** use the phone example. Then go back to the vote:
  99.99% allows 4 minutes 19 seconds a month.
- **Slide 7, measuring risk:** request-based availability is the form the SLO module uses
  (good events ÷ valid events). Make the link.
- **Slides 9 and 10:** the Ámbar examples are **illustrative**. If someone has a real example
  from their own team, use theirs.
- **Slide 13, why it works:** close the loop on session 1's wall. The error budget is the shared
  rule that ends the argument.
- **Slide 15:** recommend the Service level objectives module next.
- **Sums:** slide 7 asks how many of 1 million requests may fail at 99.9% (1,000); slide 12
  asks for the weekly budget at 99.9% and 2 million requests (2,000). Let people work them out.
- **Slide 9, activity:** which failure would users of their service mind most? Listen for
  slowness, stale data or wrong data, as well as errors.
- **Slide 16, Check yourself:** ask each question and wait for answers before revealing.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Is SRE just ops with a new name?" | No. The 50% rule and error budgets change what the team works on and how decisions are made. |
| "Do we need SREs to do SRE?" | No. The practices work in any team. Department SREs help. |
| "How is SRE different from platform engineering?" | Platform teams build shared tools; SRE is about running services reliably. They overlap. |
| "Won't a lower target make us lazy?" | The target is what users need. The budget is spent deliberately, and teams that blow it slow down. |
| "Who decides the target?" | The team and product, with advice from the department's SRE, following the SLO policy on the Ámbar wiki. |
| "What about outages that aren't our fault?" | Users feel them anyway, so they spend budget. Design for them: retries, caching, fallbacks. |
| "Where do the 70% and threefold numbers come from?" | Chapter 1 of the SRE book. They're Google's experience, not Ámbar's. |

If you don't know an answer, say so and follow up. Send SLO questions to the department's SRE.

## Things not to say

- Don't present the illustrative Ámbar examples (session 2, slides 9 and 10) as real figures.
- Don't present Google's numbers (70% of outages, threefold repair time) as Ámbar's.
- Don't suggest SRE is a team that takes services off developers' hands.

## After the session

- [ ] Send the further-reading links and the exercise.
- [ ] After session 2, point people to the Service level objectives module.
