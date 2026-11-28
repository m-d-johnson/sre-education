# Practising SRE

The `practising-sre` module of [SRE education](../../README.md), in the **For specific roles** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by a domain SRE yet, and some slides wait on Acme facts: see
> [Before it's ready](#before-its-ready).

For the SREs and platform engineers who support every team: SRE as a practice, reviews, facilitation and influence.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [From DevOps to SRE](session-1.md) | 45 minutes | Explain what SRE adds to DevOps practice<br>Apply SLOs, error budgets and the toil cap to the platform team's own work<br>Set SLOs for the platform's own services<br>Describe the platform team's role in a company of autonomous teams |
| 2 | [Reviewing SLOs and readiness](session-2.md) | 45 minutes | Review a team's SLO constructively<br>Run a production readiness review as a conversation<br>Give advice that protects a team's velocity<br>Know when "good enough" is the right answer |
| 3 | [Facilitating learning](session-3.md) | 45 minutes | Facilitate a blameless postmortem<br>Run a wheel of misfortune<br>Coach people into incident roles<br>Spread what one team learns to others |
| 4 | [Influence and teaching](session-4.md) | 45 minutes | Influence teams without authority<br>Explain the reasoning behind a standard so teams can judge it<br>Handle pushback, and change a standard when it's right to<br>Present the sessions in this course |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run dev:3       # session 3, live preview
npm run dev:4       # session 4, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

Presenting? Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md).

## What's in each session

**Session 1** (17 slides): 1. From DevOps to SRE · 2. What you'll be able to do · 3. The next 45 minutes · 4. DevOps, SRE, or habit? · 5. Part 1 · 6. Principles become practices · 7. DevOps habits that mislead · 8. Part 2 · 9. Platform services have users too · 10. Practise what we preach · 11. Part 3 · 12. No enforcement, so the reasons must be good · 13. Our commitments, and what they ask of us · 14. Try it this week · 15. Check yourself · 16. Further reading · 17. Questions?

**Session 2** (17 slides): 1. Reviewing SLOs and readiness · 2. What you'll be able to do · 3. The next 45 minutes · 4. Reviewer or gatekeeper? · 5. Part 1 · 6. Spot the problems · 7. Feedback that helps · 8. Part 2 · 9. Running one · 10. An offer, not a gate · 11. Part 3 · 12. Acme's tools · 13. Staying consistent · 14. Try it this week · 15. Check yourself · 16. Further reading · 17. Questions?

**Session 3** (17 slides): 1. Facilitating learning · 2. What you'll be able to do · 3. The next 45 minutes · 4. The first minute of a postmortem · 5. Part 1 · 6. Before and during · 7. Questions that open people up · 8. Part 2 · 9. Wheel of misfortune · 10. Coaching incident roles · 11. Part 3 · 12. Across teams · 13. Is the learning working? · 14. Try it this week · 15. Check yourself · 16. Further reading · 17. Questions?

**Session 4** (17 slides): 1. Influence and teaching · 2. What you'll be able to do · 3. The next 45 minutes · 4. Nobody has to listen to us · 5. Part 1 · 6. Earning it · 7. Making the case · 8. Part 2 · 9. Explaining a standard · 10. Handling pushback · 11. Part 3 · 12. Before a session · 13. In the room · 14. Try it this week · 15. Check yourself · 16. Further reading · 17. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every part, "Try it this week" (slide 14) and a "Check yourself" retrieval quiz (slide 15).

## Before it's ready

- [ ] **First platform SLOs:** session 1, slides 10 and 16: which platform services get published
      SLOs first, and where they'll be shown.
- [ ] **Review checklists:** session 2, slide 12: Acme's shared checklists for SLO and readiness
      reviews.
- [ ] **Postmortem channels:** session 3, slide 12: where Acme publishes postmortems, and any
      existing reading or review sessions.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by a domain SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/practising-sre/*.md`.
