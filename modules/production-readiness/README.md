# Production readiness

The `production-readiness` module of [SRE education](../../README.md), in the **Build and run reliably** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by a domain SRE yet, and some slides wait on Acme facts: see
> [Before it's ready](#before-its-ready).

What "ready for production" means, and how to review a service against it.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [What production-ready means](session-1.md) | 45 minutes | Explain the purpose of a production readiness review (PRR)<br>Name the areas a review covers<br>Use best practices for production services<br>Know how SREs engage with teams at Acme |
| 2 | [Running a readiness review](session-2.md) | 45 minutes | Prepare a service for a readiness review<br>Run the review as a constructive conversation<br>Turn findings into a prioritised plan<br>Repeat the review as the service changes |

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

**Session 1** (18 slides): 1. What production-ready means · 2. What you'll be able to do · 3. The next 45 minutes · 4. Would you carry the pager? · 5. Part 1 · 6. The purpose · 7. How SREs engage · 8. Part 2 · 9. Design and dependencies · 10. Operations · 11. Part 3 · 12. A checklist from Google · 13. Acme's checklist · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Running a readiness review · 2. What you'll be able to do · 3. The next 45 minutes · 4. Your weakest area · 5. Part 1 · 6. Preparation · 7. Scope · 8. Part 2 · 9. Running it · 10. Workshop · 11. Part 3 · 12. The plan · 13. Keep it current · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself" retrieval quiz (slide 16).

## Before it's ready

- [ ] **SRE engagement model:** session 1, slide 7: how domain SREs engage with teams, and who
      they are.
- [ ] **Readiness checklist:** session 1, slide 13: Acme's production readiness checklist, if
      there is one, and who signs it off.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by a domain SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/production-readiness/*.md`.
