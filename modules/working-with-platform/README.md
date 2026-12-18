# Working with the platform

The `working-with-platform` module of [SRE education](../../README.md), in the **Roles and ways of
working** track. See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by an SRE yet, and some slides wait on Ámbar facts: see
> [Before it's ready](#before-its-ready).

What the platform and SRE teams offer, why each default exists, and how your feedback shapes it.

## Sessions

| # | Session | Length | By the end, people can |
| --- | --- | --- | --- |
| 1 | [Paved roads](session-1.md) | 45 minutes | Describe what the platform team offers, and how to get help<br>Explain why each platform default exists, and what it saves you<br>Leave the paved road knowingly, when your team needs to<br>Give feedback that changes the platform |

## Commands

Install once at the repository root (`npm ci`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

Presenting? Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md).

## What's in each session

**Session 1** (18 slides): 1. Paved roads · 2. What you'll be able to do · 3. The next 45 minutes
· 4. The last time you needed something · 5. Part 1 · 6. Paved roads, not rules · 7. What's on offer
today · 8. Part 2 · 9. Every default has a reason · 10. Leaving the paved road · 11. Part 3 · 12.
Your feedback changes it · 13. Hold us to it · 14. What this means for you · 15. Try it this week
· 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself"
retrieval quiz (slide 16).

## Before it's ready

- [ ] **Platform services and how to reach the team:** slide 7: the services teams use (for
      example CI/CD, clusters, observability), office hours and channels.
- [ ] **You said, we did:** slide 12: two or three real examples of feedback that changed the
      platform, and where to send feedback (also slide 15).
- [ ] **Ámbar links:** slide 17: the service catalogue, documentation and the SLO policy.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by an SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/working-with-platform/*.md`.
