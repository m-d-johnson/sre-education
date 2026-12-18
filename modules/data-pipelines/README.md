# Reliability for data pipelines

The `data-pipelines` module of [SRE education](../../README.md), in the **Reliability by kind of
system** track. See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by an SRE yet, and some slides wait on Ámbar facts: see
> [Before it's ready](#before-its-ready).

SLIs, SLOs and operations for data engineers: freshness, completeness and correctness, and keeping
data safe.

## Sessions

| # | Session | Length | By the end, people can |
| --- | --- | --- | --- |
| 1 | [SLIs for data](session-1.md) | 45 minutes | Explain why request-based SLIs don't fit data pipelines<br>Define freshness, completeness, correctness and coverage SLIs<br>Choose SLIs for a pipeline from what its users need<br>Set targets for batch and streaming pipelines |
| 2 | [Running pipelines reliably](session-2.md) | 45 minutes | Alert on data SLOs without noise<br>Handle late, missing and bad data<br>Plan backfills and reprocessing safely<br>Protect data integrity with tested restores |

## Commands

Install once at the repository root (`npm ci`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

Presenting? Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md).

## What's in each session

**Session 1** (18 slides): 1. SLIs for data · 2. What you'll be able to do · 3. The next 45 minutes
· 4. Every job is green · 5. Part 1 · 6. Your users are downstream · 7. Why errors and latency don't
fit · 8. Part 2 · 9. Freshness and completeness · 10. Correctness and coverage · 11. Part 3 · 12.
Batch and streaming · 13. Starting small · 14. What this means for you · 15. Try it this week · 16.
Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Running pipelines reliably · 2. What you'll be able to do · 3. The
next 45 minutes · 4. The 2 a.m. backfill · 5. Part 1 · 6. What to page on · 7. Cutting the noise
· 8. Part 2 · 9. Late, missing and bad data · 10. Backfills and reprocessing · 11. Part 3 · 12. What
you read is what you wrote · 13. Practising recovery · 14. What this means for you · 15. Try it this
week · 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself"
retrieval quiz (slide 16).

## Before it's ready

- [ ] **Data consumers:** session 1, slide 6: Ámbar's main data consumers.
- [ ] **Data platform:** session 1, slide 13: warehouse, orchestrator, where pipeline metrics
      live, and whether the AI skill and SLO generator support data SLOs.
- [ ] **Illustrative examples:** session 1, slides 9, 10 and 12: replace with Ámbar pipelines.
- [ ] **Backup and restore policy:** session 2, slide 13: Ámbar's policy for data.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by an SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/data-pipelines/*.md`.
