# Reliability for leaders

The `reliability-for-leaders` module of [SRE education](../../README.md), in the **For specific roles** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by a domain SRE yet, and some slides wait on Acme facts: see
> [Before it's ready](#before-its-ready).

For VPs, directors and senior managers: reliability as a business decision, and how to sponsor it without mandating it.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Reliability as a business decision](session-1.md) | 45 minutes | Explain SLOs and error budgets in business terms<br>Use SLO data to make trade-offs between features and reliability<br>Sponsor reliability work without mandating it<br>Know what the platform and SRE teams will, and won't, ask of teams |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

Presenting? Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md).

## What's in each session

**Session 1** (17 slides): 1. Reliability as a business decision · 2. What you'll be able to do · 3. The next 45 minutes · 4. Is reliability getting better or worse? · 5. Part 1 · 6. From opinion to number · 7. Reading an SLO report · 8. Part 2 · 9. Better decisions · 10. What not to do · 11. Part 3 · 12. Questions beat mandates · 13. What we ask of you · 14. Try it this week · 15. Check yourself · 16. Further reading · 17. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every part, "Try it this week" (slide 14) and a "Check yourself" retrieval quiz (slide 15).

## Before it's ready

- [ ] **What we ask of leaders:** slide 13: what the platform team asks of leaders, and offers
      their teams in return.
- [ ] **Real numbers (optional):** slide 7: replace the illustrative SLO report with real data
      from teams that agree.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by a domain SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/reliability-for-leaders/*.md`.
