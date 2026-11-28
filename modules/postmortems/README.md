# Postmortems

The `postmortems` module of [SRE education](../../README.md), in the **Observe and respond** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by a domain SRE yet, and some slides wait on Acme facts: see
> [Before it's ready](#before-its-ready).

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

Presenting? Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md).

## What's in each session

**Session 1** (18 slides): 1. Blameless postmortems · 2. What you'll be able to do · 3. The next 45 minutes · 4. What caused it? · 5. Part 1 · 6. When to write one · 7. What they're for · 8. Part 2 · 9. Blameless, not careless · 10. Language matters · 11. Part 3 · 12. The sections · 13. What makes one useful · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. From postmortem to change · 2. What you'll be able to do · 3. The next 45 minutes · 4. The action item graveyard · 5. Part 1 · 6. Good action items · 7. Tracking them · 8. Part 2 · 9. Spreading the word · 10. Recognising good postmortems · 11. Part 3 · 12. Tracking outages · 13. What patterns show · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself" retrieval quiz (slide 16).

## Before it's ready

- [ ] **Triggers and template:** session 1, slide 6: Acme's postmortem triggers (any
      thresholds) and template.
- [ ] **Action tracking:** session 2, slide 7: where Acme teams track postmortem action items.
- [ ] **Publishing and sharing:** session 2, slide 9: where postmortems are published, and any
      existing reading or review sessions (in the speaker notes).
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by a domain SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/postmortems/*.md`.
