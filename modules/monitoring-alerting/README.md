# Monitoring and alerting

The `monitoring-alerting` module of [SRE education](../../README.md), in the **Observe and respond** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by a domain SRE yet, and some slides wait on Acme facts: see
> [Before it's ready](#before-its-ready).

What to measure, and how to page people only when users are hurting.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [What to monitor](session-1.md) | 45 minutes | Explain what monitoring is for<br>Use the four golden signals to monitor a service<br>Tell symptoms from causes, and black-box from white-box monitoring<br>Design a dashboard that answers a question |
| 2 | [Alerts that matter](session-2.md) | 45 minutes | Say what makes a page worth waking up for<br>Alert on SLO burn rate instead of causes<br>Cut noisy alerts without losing coverage<br>Route each alert to a page, a ticket or a dashboard |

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

**Session 1** (18 slides): 1. What to monitor · 2. What you'll be able to do · 3. The next 45 minutes · 4. Is it broken, or just red? · 5. Part 1 · 6. Four jobs for monitoring · 7. Good monitoring is simple · 8. Part 2 · 9. The four golden signals · 10. Worked example: a quote service · 11. Part 3 · 12. Symptoms versus causes · 13. Black-box and white-box · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Alerts that matter · 2. What you'll be able to do · 3. The next 45 minutes · 4. The 3 a.m. test · 5. Part 1 · 6. A good page · 7. The cost of noise · 8. Part 2 · 9. Burn rate · 10. Two windows · 11. Part 3 · 12. Review every page · 13. Pages, tickets and dashboards · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself" retrieval quiz (slide 16).

## Before it's ready

- [ ] **Monitoring standards:** session 1, slides 7 and 16: what every Acme service is expected
      to have in Datadog (dashboards, monitors, tags), with links.
- [ ] **Page volume (optional):** session 2, slide 7: page volume and the share that needed
      action, for teams that track it.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by a domain SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/monitoring-alerting/*.md`.
