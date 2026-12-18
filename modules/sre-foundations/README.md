# What SRE is

The `sre-foundations` module of [SRE education](../../README.md), in the **Fundamentals** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Both sessions are written and checked in a browser. They haven't been
> dry-run or reviewed by an SRE yet, and a few slides wait on Ámbar facts: see
> [Before it's ready](#before-its-ready).

What site reliability engineering is, where it came from, and why "100% reliable" is the wrong goal.

## Sessions

| # | Session | Length | By the end, people can |
| --- | --- | --- | --- |
| 1 | [SRE in a nutshell](session-1.md) | 45 minutes | Explain what SRE is, and the problem it was invented to solve<br>Name the core tenets of SRE and how they fit together<br>Explain how SRE relates to DevOps<br>Know how SRE works at Ámbar, and who to ask for help |
| 2 | [Embracing risk](session-2.md) | 45 minutes | Explain why 100% reliability is the wrong target<br>Measure availability by time and by requests<br>Decide how much risk a service can tolerate<br>Explain how an error budget aligns developers and SREs |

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

**Session 1** (18 slides): 1. SRE in a nutshell · 2. What you'll be able to do · 3. The next 45
minutes · 4. Who keeps production running? · 5. Part 1 · 6. Operations as a software problem · 7.
The 50% rule · 8. Part 2 · 9. Reliability is a feature, with a budget · 10. Measure, respond, change
safely · 11. Part 3 · 12. SRE implements DevOps · 13. How SRE works at Ámbar · 14. What this means
for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Embracing risk · 2. What you'll be able to do · 3. The next 45 minutes
· 4. How reliable should our booking service be? · 5. Part 1 · 6. Each nine costs more, and buys less
· 7. Measuring risk · 8. Part 2 · 9. Services our customers use · 10. Services other teams use · 11.
Part 3 · 12. Forming an error budget · 13. Why it works · 14. What this means for you · 15. Try it
this week · 16. Check yourself · 17. Further reading · 18. Questions?

The objectives, hook and exercise for each session are on its slides 2, 4 and 15.

## Before it's ready

- [ ] **Department SREs:** session 1, slide 13: the list of departments and their SREs, and the channel
      to ask in. Check the description of how SREs work with teams matches Ámbar's model.
- [ ] **A real internal service** with callers that need different things: session 2, slide 10
      (the pricing example is illustrative).
- [ ] **Ámbar links** on both "Further reading" slides: the department's SRE list and the SLO policy
      on the Ámbar wiki.
- [ ] Check the illustrative Ámbar examples in session 2, slide 9, still match how Ámbar works.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by an SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/sre-foundations/*.md`.
