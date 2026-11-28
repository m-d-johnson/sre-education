# Presenter guide: Toil and automation

For anyone delivering the "Toil and automation" module. It has two 45-minute sessions, best run
about a week apart, so people can keep a toil log in between:

1. **Recognising toil** (`session-1.md`): what toil is, how to measure it, why too much of it
   hurts, and what to tackle first.
2. **Automating it away** (`session-2.md`): what automation is worth, the scale from manual to
   autonomous, when not to automate, and keeping systems simple.

You don't need to be an SRE to present it. Before your first delivery, read this guide, read
chapter 5 of the SRE book and chapter 6 of the workbook (for session 1) and chapters 7 and 9 of
the SRE book (for session 2), and do one dry run. Check
[the open items](README.md#before-its-ready): some slides still carry placeholders.

## What the module is for

**Audience:** software engineers and engineering managers. It follows "What SRE is" in the
Foundations track, but doesn't depend on it.

**By the end of the module, people should:**

1. Recognise toil in their own team's work, and measure it.
2. Make the case for reducing it, with numbers.
3. Choose the right fix, in order: stop it, self-serve it, engineer it out, then automate.
4. Treat automation as software: owned, tested and limited in how much it can break.

**The sentence to land in session 1:** toil is work that leaves the service no better than
before, and grows as the service grows.

**The sentence to land in session 2:** simplify first, automate second, and treat the
automation as software.

## Before the session

- [ ] For session 1, think of one or two real examples of toil from teams in the room. They make
      the hook land better than the illustrative ones.
- [ ] Between the sessions, remind people to keep the toil log.
- [ ] For session 2, ask one person in advance if you can use their toil log for the exercise.
- [ ] Have the further-reading links ready to paste into the meeting chat.

## Running the decks

Install once at the repository root, then from `modules/toil-automation`:

```bash
npm install          # at the repository root, first time only
npm run dev:1        # session 1, live preview
npm run dev:2        # session 2
```

Open presenter mode from the toolbar (bottom-left) for notes, the next slide and the
45-minute countdown.

## Session 1: Recognising toil

| Segment | Slides | Minutes |
|---|---|---|
| Cover, objectives, plan | 1–3 | 1 |
| Hook: Groundhog day | 4 | 4 |
| Part 1: What toil is | 5–7 | 10 |
| Part 2: Measuring toil | 8–10 | 10 |
| Part 3: Why it matters | 11–13 | 10 |
| What this means for you, Try it this week, Check yourself | 14–16 | 4 |
| Questions (slide 17, further reading, is an appendix) | 18 | 6 |

- **Slide 4, the hook:** ask the question and wait before clicking. Write down two or three of
  the room's answers: you test them against the definition on slide 6.
- **Slide 6, the definition:** six properties from chapter 5 of the SRE book. Toil is a matter
  of degree: the more boxes a task ticks, the more it's toil. Stress the last one: work that
  grows with the service.
- **Slide 7, what isn't toil:** the test on the callout is the thing to remember. Say that a
  little toil is fine.
- **Slide 10, sizing it:** the numbers are illustrative. The point is the last column: toil that
  grows is the toil to fix first.
- **Slide 13, keeping it in check:** the 50% cap and Google's figure of around a third are
  reference points, not Acme targets. The right-hand list is in order: automation comes last.
- **Activities:** a percentage guess on slide 4; sorting three tasks on slide 7 (toil,
  overhead, lasting value: the migration is the one people argue about); sizing one task of
  their own on slide 10; the cost their team feels most on slide 12.
- **Slide 16, Check yourself:** ask each question and wait for answers before revealing.

## Session 2: Automating it away

| Segment | Slides | Minutes |
|---|---|---|
| Cover, objectives, plan | 1–3 | 1 |
| Hook: The script that ran everything | 4 | 4 |
| Part 1: Why automate | 5–7 | 10 |
| Part 2: How far to go | 8–10 | 10 |
| Part 3: Keeping it simple | 11–13 | 10 |
| What this means for you, Try it this week, Check yourself | 14–16 | 4 |
| Questions (slide 17, further reading, is an appendix) | 18 | 6 |

- **Slide 4, the hook:** it's a composite story, not a real incident; say so if asked. Ask who
  has a script like this. The point isn't that the script was wrong, but that nobody treated it
  as software.
- **Slide 6, what automation buys:** most people stop at "saves time". Consistency and the
  platform effect are usually bigger.
- **Slide 7, what automation costs:** tell the decommissioning story from chapter 7 of the SRE
  book briefly, and draw the lesson: automation needs limits on how much it can change at once.
- **Slide 9, the scale:** the database-failover example is the SRE book's. Ask "which step is
  your biggest toil on?"
- **Slide 10, Acme:** only claim what the slide says until the placeholders are filled.
- **Slide 13, simplicity measures:** ask which measure their service scores worst on. Training
  time usually gets a laugh.
- **Activities:** predictions of how the script's story ends on slide 4; the payback sum on
  slide 7 (about 32 weeks, before maintenance); placing their biggest toil item on the scale on
  slide 10; the complexity measure their service scores worst on, on slide 13.
- **Slide 16, Check yourself:** ask each question and wait for answers before revealing.

## Questions you'll get

| Question | Suggested answer |
|---|---|
| "Isn't on-call toil?" | The repetitive parts are. Investigating a new kind of failure isn't. |
| "Is writing a script toil?" | No: it removes future work. Running it by hand every week is. |
| "We don't have time to reduce toil." | Use the toil log: hours a week and the growth trend. Toil that grows takes more time next year. |
| "My manager wants features, not toil reduction." | Show the numbers, and the cost to the team on session 1, slide 12. Toil reduction frees time for features. |
| "Should we build or buy a tool?" | Prefer existing and shared tools. Build only what's specific to your system, and give it an owner. |
| "Can the AI skill automate this?" | It can draft the code. The team still owns, reviews and maintains it. |

If you don't know an answer, say so and follow up.

## Things not to say

- Don't present Google's numbers (the 50% cap, about a third of time on toil) as Acme targets.
- Don't present the illustrative examples (session 1, slides 4 and 10; session 2, slide 4) as
  real Acme figures or incidents.
- Don't suggest automation is always the answer: stopping the work or simplifying come first.

## After the session

- [ ] After session 1, send the toil log template and the further-reading links.
- [ ] After session 2, suggest "Monitoring and alerting" as the next module.
