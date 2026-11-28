# Being on-call

The `on-call` module of [SRE education](../../README.md), in the **Observe and respond** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by a domain SRE yet, and some slides wait on Acme facts: see
> [Before it's ready](#before-its-ready).

On-call that is sustainable, safe and fair, and how to handle the interrupts that come with it.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Sustainable on-call](session-1.md) | 45 minutes | Describe what an on-call engineer is responsible for<br>Balance the quantity and quality of on-call work<br>Know the support available when things go wrong<br>Recognise and fix operational overload |
| 2 | [Interrupts, playbooks and handovers](session-2.md) | 45 minutes | Classify the interrupts on-call engineers face<br>Protect focus time while staying responsive<br>Write a playbook entry that helps at 3 a.m.<br>Hand over a shift without losing context |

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

**Session 1** (18 slides): 1. Sustainable on-call · 2. What you'll be able to do · 3. The next 45 minutes · 4. How many is too many? · 5. Part 1 · 6. The job · 7. What on-call is not · 8. Part 2 · 9. Quantity · 10. Quality · 11. Part 3 · 12. Support when it matters · 13. Operational overload · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Interrupts, playbooks and handovers · 2. What you'll be able to do · 3. The next 45 minutes · 4. Death by a thousand pings · 5. Part 1 · 6. Pages, tickets and ongoing work · 7. The cost of interrupts · 8. Part 2 · 9. One person takes the interrupts · 10. Reducing them · 11. Part 3 · 12. Playbooks that help · 13. Good handovers · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself" retrieval quiz (slide 16).

## Before it's ready

- [ ] **On-call tooling and response times:** session 1, slide 6.
- [ ] **Compensation and rest:** session 1, slide 10: Acme's on-call compensation and rest
      policy.
- [ ] **Request channels:** session 2, slide 10: Acme's ticketing and request channels.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by a domain SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/on-call/*.md`.
