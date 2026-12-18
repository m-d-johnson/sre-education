# AI for SRE

The `ai-for-sre` module of [SRE education](../../README.md), in the **Observe and respond**
track. See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by an SRE yet, and some slides wait on Ámbar facts: see
> [Before it's ready](#before-its-ready).

Using AI as a tool in on-call and incident work: where it helps (gathering evidence, suggesting
hypotheses, keeping the record, drafting the postmortem), how to check what it tells you, and how
much to trust it with production. Its source is chapter 21 of the SRE book's second edition, "How
AI Supports SRE", with Google's published accounts of how its SREs use AI and research on
automation bias. The decks are vendor-neutral: which AI tools Ámbar's teams may use, and with what
data and access, is left to the maintainers to add.

## Sessions

| # | Session | Length | By the end, people can |
| --- | --- | --- | --- |
| 1 | [AI in incident work](session-1.md) | 45 minutes | Say where AI helps in incident work, and which decisions stay with people<br>Check an AI's finding against the source data before acting on it<br>Review an AI-drafted postmortem for gaps, invented facts and blame |
| 2 | [How much to trust it](session-2.md) | 45 minutes | Explain automation bias, and why skilled people aren't immune to it<br>Place an AI task on a level of autonomy, and say what would earn the next level<br>Name the guardrails an AI agent needs before it changes production |

## Commands

Install once at the repository root (`npm ci`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one title and speaker notes per slide
```

Presenting? Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md).

## What's in each session

**Session 1** (18 slides): 1. AI in incident work · 2. What you'll be able to do · 3. The next 45
minutes · 4. The assistant is sure · 5. Part 1 · 6. Gathering evidence, faster · 7. Who decides
what · 8. Part 2 · 9. Plain-language questions, checkable answers · 10. Did the 14:02 deploy cause
it? · 11. Part 3 · 12. A draft is a start · 13. Review the draft · 14. What this means for you ·
15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. How much to trust it · 2. What you'll be able to do · 3. The next 45
minutes · 4. Right 49 times · 5. Part 1 · 6. Automation bias · 7. The ironies of automation · 8.
Part 2 · 9. From assisted to autonomous · 10. Place each task · 11. Part 3 · 12. Guardrails before
write access · 13. Keep your own skills ready · 14. What this means for you · 15. Try it this week
· 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself"
retrieval quiz (slide 16).

## Before it's ready

- [ ] **AI tools and data:** session 1, slide 9, slide 15 (speaker notes) and slide 18 (speaker
      notes): which AI tools teams may use with incident data beyond the Ámbar AI skill, and what
      data (above all personal data and customer details) may be sent to an AI provider.
- [ ] **AI access to production:** session 2, slide 10, and slide 15 (speaker notes): whether any
      AI tool can change production today, who approves its actions, and Ámbar's guidance on AI
      tools in production.
- [ ] **Chapter 21:** check both sessions against chapter 21 of the SRE book's second edition once
      someone on the team has read it. The decks cite it but don't quote it.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by an SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/ai-for-sre/*.md`.
