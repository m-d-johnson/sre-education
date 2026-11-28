# Releasing safely

The `release-engineering` module of [SRE education](../../README.md), in the **Build and run reliably** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by a domain SRE yet, and some slides wait on Acme facts: see
> [Before it's ready](#before-its-ready).

Building, configuring and rolling out changes so that releases are routine, not risky.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Release engineering](session-1.md) | 45 minutes | Name the principles of release engineering<br>Describe a reliable build and deploy pipeline<br>Treat configuration as carefully as code<br>Know Acme's release tooling |
| 2 | [Canaries and progressive rollouts](session-2.md) | 45 minutes | Explain what a canary release is and why it works<br>Choose what to compare, and for how long<br>Roll back quickly and safely<br>Prepare a launch with a checklist |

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

**Session 1** (18 slides): 1. Release engineering · 2. What you'll be able to do · 3. The next 45 minutes · 4. Big or small? · 5. Part 1 · 6. Self-service and high velocity · 7. Repeatable builds · 8. Part 2 · 9. From commit to production · 10. Making it boring · 11. Part 3 · 12. Configuration is code · 13. Designing configuration · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Canaries and progressive rollouts · 2. What you'll be able to do · 3. The next 45 minutes · 4. Who finds out first? · 5. Part 1 · 6. What a canary is · 7. Designing a canary · 8. Part 2 · 9. Rollback as a habit · 10. Feature flags · 11. Part 3 · 12. Reliable launches · 13. The launch checklist · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself" retrieval quiz (slide 16).

## Before it's ready

- [ ] **CI/CD:** session 1, slide 9: Acme's CI/CD and deployment tooling, and guides.
- [ ] **Pulumi and configuration conventions:** session 1, slide 12.
- [ ] **Launch process:** session 2, slide 13: Acme's launch process, if there is one.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by a domain SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/release-engineering/*.md`.
