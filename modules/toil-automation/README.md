# Toil and automation

The `toil-automation` module of [SRE education](../../README.md), in the **Foundations** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Both sessions are written and checked in a browser. They haven't been
> dry-run or reviewed by a domain SRE yet, and a few slides wait on Acme facts: see
> [Before it's ready](#before-its-ready).

Recognising toil, measuring it, and automating it away without building something worse.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Recognising toil](session-1.md) | 45 minutes | Define toil, and tell it apart from other operational work<br>Measure how much toil a team does<br>Explain why too much toil hurts teams and services<br>Choose which toil to tackle first |
| 2 | [Automating it away](session-2.md) | 45 minutes | Explain what automation is worth beyond saving time<br>Place a task on the scale from manual to autonomous<br>Recognise when automation is a bad idea<br>Keep systems simple as they are automated |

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

**Session 1** (18 slides): 1. Recognising toil · 2. What you'll be able to do · 3. The next 45 minutes · 4. Groundhog day · 5. Part 1 · 6. The definition · 7. What isn't toil · 8. Part 2 · 9. Finding it · 10. Sizing it · 11. Part 3 · 12. The cost of toil · 13. Keeping it in check · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Automating it away · 2. What you'll be able to do · 3. The next 45 minutes · 4. The script that ran everything · 5. Part 1 · 6. What automation buys · 7. What automation costs · 8. Part 2 · 9. From manual to autonomous · 10. Where Acme stands · 11. Part 3 · 12. Boring is good · 13. Simplicity as a habit · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

The objectives, hook and exercise for each session are on its slides 2, 4 and 14.

## Before it's ready

- [ ] **Acme data sources:** session 1, slide 9: where teams can find ticket and page data.
- [ ] **Acme automation examples:** session 2, slide 10: an example at each step of the scale,
      and the shared tools teams should build on. Confirm whether Pulumi is the standard for all
      infrastructure, or only some (the slide only claims Datadog SLOs and alerts).
- [ ] **Acme links** on both "Further reading" slides.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by a domain SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/toil-automation/*.md`.
