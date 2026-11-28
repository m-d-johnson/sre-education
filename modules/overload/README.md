# Handling overload

The `overload` module of [SRE education](../../README.md), in the **Build and run reliably** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by a domain SRE yet, and some slides wait on Acme facts: see
> [Before it's ready](#before-its-ready).

Degrading gracefully under too much load, and stopping one failure from becoming many.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Graceful degradation](session-1.md) | 45 minutes | Recognise what overload looks like<br>Shed load and degrade gracefully<br>Retry safely, with backoff and budgets<br>Use timeouts and deadlines properly |
| 2 | [Cascading failures](session-2.md) | 45 minutes | Explain how one failure spreads to others<br>Identify the common causes of cascading failure<br>Design to prevent cascades<br>Respond when a cascade starts |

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

**Session 1** (18 slides): 1. Graceful degradation · 2. What you'll be able to do · 3. The next 45 minutes · 4. Traffic triples · 5. Part 1 · 6. Signs of overload · 7. Planning for it · 8. Part 2 · 9. Load shedding · 10. Graceful degradation · 11. Part 3 · 12. Retries · 13. Deadlines · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Cascading failures · 2. What you'll be able to do · 3. The next 45 minutes · 4. Dominoes · 5. Part 1 · 6. Positive feedback · 7. Common triggers · 8. Part 2 · 9. Design defences · 10. Testing · 11. Part 3 · 12. Immediate steps · 13. After the cascade · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself" retrieval quiz (slide 16).

## Before it's ready

- [ ] **Traffic peak example:** session 1, slide 4 (speaker notes): an Acme traffic peak, such
      as a busy renewal period, if there is one.
- [ ] **A cascade:** session 2, slide 13: an Acme incident that cascaded, if one can be shared.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by a domain SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/overload/*.md`.
