# Capacity planning

The `capacity-planning` module of [SRE education](../../README.md), in the **Build and run reliably** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by a domain SRE yet, and some slides wait on Acme facts: see
> [Before it's ready](#before-its-ready).

Forecasting demand, provisioning for it, and designing systems with real numbers.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Planning for demand](session-1.md) | 45 minutes | Forecast organic and inorganic demand<br>Provision with headroom for failures and peaks<br>Use load tests to check capacity<br>Plan capacity for launches and campaigns |
| 2 | [Designing for scale](session-2.md) | 45 minutes | Explain non-abstract large system design (NALSD)<br>Estimate resources with back-of-the-envelope numbers<br>Iterate a design from basic to scalable<br>Use estimates to compare designs |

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

**Session 1** (18 slides): 1. Planning for demand · 2. What you'll be able to do · 3. The next 45 minutes · 4. When is your peak? · 5. Part 1 · 6. Two kinds of demand · 7. Where the numbers come from · 8. Part 2 · 9. Headroom · 10. Cost · 11. Part 3 · 12. Load testing · 13. Launches and campaigns · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Designing for scale · 2. What you'll be able to do · 3. The next 45 minutes · 4. Napkin maths · 5. Part 1 · 6. Non-abstract design · 7. Useful numbers · 8. Part 2 · 9. Start simple · 10. Scale it · 11. Part 3 · 12. Design with numbers · 13. Debrief · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself" retrieval quiz (slide 16).

## Before it's ready

- [ ] **Peaks:** session 1, slide 4 (speaker notes): Acme's seasonal and campaign peaks.
- [ ] **Cost owners:** session 1, slide 10: who owns cloud cost and capacity at Acme.
- [ ] **Design example:** session 2, slides 9 and 12: an Acme-like system, with real numbers if
      they can be shared.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by a domain SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/capacity-planning/*.md`.
