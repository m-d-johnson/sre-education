# Postmortems

The `postmortems` module of [SRE education](../../README.md), in the **Observe and respond** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

Learning from failure without blame, and turning what you learn into change.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Blameless postmortems](session-1.md) | 45 minutes | Decide when a postmortem is needed<br>Explain what "blameless" means, and why it matters<br>Write the sections of a good postmortem<br>Review a postmortem constructively |
| 2 | [From postmortem to change](session-2.md) | 45 minutes | Write action items that get done<br>Track action items to completion<br>Share what was learned beyond the team<br>Spot patterns across many incidents |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: Blameless postmortems

**By the end, people can:**

- Decide when a postmortem is needed
- Explain what "blameless" means, and why it matters
- Write the sections of a good postmortem
- Review a postmortem constructively

**Hook (5 minutes):** Who broke production?

**Part 1 (10 minutes): When and why**

- Triggers: User-visible impact over a threshold, data loss, manual intervention; Anyone can ask for one; TODO (maintainers): Acme's postmortem triggers and template
- Why write them: Learn so it doesn't happen again; Share knowledge across teams; A record for trends

**Part 2 (10 minutes): Blameless culture**

- Blameless, not careless: Assume people acted reasonably with what they knew; Fix systems and processes, not people; Blame makes people hide problems
- Language matters: "The deploy tool allowed…" rather than "Sam deployed…"; Focus on contributing factors, not a single root cause; Leaders model the behaviour

**Part 3 (10 minutes): Anatomy of a postmortem**

- The sections: Summary and impact; Timeline; Contributing factors, what went well, where we got lucky; Action items
- An example: Walk through the example postmortem in the SRE book's appendix; What makes it useful to someone who wasn't there; Review it with peers before publishing

**Try it this week:** Read your team's last postmortem. Is any sentence about a person rather than a system?

**Reference:** [SRE book, ch. 15: Postmortem Culture: Learning from Failure](https://sre.google/sre-book/postmortem-culture/); [SRE book, ch. D: Example Postmortem](https://sre.google/sre-book/example-postmortem/); [SRE workbook, ch. 10: Postmortem Culture: Learning from Failure](https://sre.google/workbook/postmortem-culture/)

### Session 2: From postmortem to change

**By the end, people can:**

- Write action items that get done
- Track action items to completion
- Share what was learned beyond the team
- Spot patterns across many incidents

**Hook (5 minutes):** The action item graveyard

**Part 1 (10 minutes): Action items that get done**

- Good action items: Specific, owned and dated; Prevent, detect or mitigate: a mix of all three; Prioritised against other work
- Tracking them: In the team's normal backlog, not a separate document; Reviewed until done; TODO (maintainers): where Acme tracks postmortem actions

**Part 2 (10 minutes): Sharing the learning**

- Spreading the word: Postmortem reading clubs; A newsletter or a regular review; Make postmortems easy to find
- Recognising good postmortems: Celebrate learning, not only fixing; Thank people who write them; Leadership attention signals value

**Part 3 (10 minutes): Learning across incidents**

- Tracking outages: Tag incidents consistently: cause, service, detection; Look for repeated contributing factors; Feed trends into planning
- What analysis shows: Common triggers: changes and configuration; Use the trends to choose reliability work; Link to error budgets: what spent the budget?

**Try it this week:** List your team's open postmortem actions. Close, re-prioritise or delete each one.

**Reference:** [SRE workbook, ch. 10: Postmortem Culture: Learning from Failure](https://sre.google/workbook/postmortem-culture/); [SRE book, ch. 16: Tracking Outages](https://sre.google/sre-book/tracking-outages/); [SRE workbook, ch. C: Results of Postmortem Analysis](https://sre.google/workbook/postmortem-analysis/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
