# Dependencies and journey SLOs

The `dependencies-journeys` module of [SRE education](../../README.md), in the **Design for
resilience** track. See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by an SRE yet, and some slides wait on Ámbar facts: see
> [Before it's ready](#before-its-ready).

Availability across dependencies and third parties, and SLOs for journeys that span several
services. It builds on the [Service level objectives](../sli-slo/) module: a team's first SLO
covers one service, and this module is the step after.

## Sessions

| # | Session | Length | By the end, people can |
| --- | --- | --- | --- |
| 1 | [Availability across dependencies](session-1.md) | 45 minutes | Work out how dependencies limit your service's availability<br>Make more of your dependencies non-critical<br>Measure a third party from your own side<br>Decide in advance how a dependency's outage counts against your budget |
| 2 | [SLOs for critical user journeys](session-2.md) | 45 minutes | Explain why a journey needs its own SLI, on top of each service's<br>Define a journey SLI: its steps, success, and which attempts count<br>Choose where to measure a journey, and know what each way misses<br>Agree with the other teams on a journey how to own its SLO |

## Commands

Install once at the repository root (`npm ci`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one title and speaker notes per slide
```

Presenting? Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md).

## What's in each session

**Session 1** (18 slides): 1. Availability across dependencies · 2. What you'll be able to do · 3.
The next 45 minutes · 4. Five dependencies · 5. Part 1 · 6. Availability multiplies · 7. The extra
nine · 8. Part 2 · 9. Ways to make a dependency non-critical · 10. A booking, one dependency at a
time · 11. Part 3 · 12. What a provider's SLA tells you · 13. When a dependency spends your budget
· 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading ·
18. Questions?

**Session 2** (18 slides): 1. SLOs for critical user journeys · 2. What you'll be able to do · 3.
The next 45 minutes · 4. Every service is green · 5. Part 1 · 6. A journey is what the user came
to do · 7. What services' SLOs miss · 8. Part 2 · 9. Three decisions, one example · 10. Where to
measure it · 11. Part 3 · 12. Who owns a journey? · 13. When the journey misses · 14. What this
means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself"
retrieval quiz (slide 16).

## Before it's ready

- [ ] **A real journey's dependencies:** session 1, slide 10: replace the illustrative booking
      dependencies with a real Ámbar journey's, if one can be shared.
- [ ] **Measuring third parties:** session 1, slide 12 (notes): how teams measure outbound calls
      to third parties in Datadog, if there's a standard way.
- [ ] **Platform SLOs:** session 1, slide 18 (notes): which platform services have published SLOs.
- [ ] **Ámbar's critical user journeys:** session 2, slide 6 (notes): the agreed list, if there is
      one. Only "booking a tour" is confirmed; the others are illustrative.
- [ ] **A real journey SLI:** session 2, slide 9: to replace the illustrative "book a tour"
      example and its 10 seconds.
- [ ] **Synthetic probes from outside the clusters:** session 2, slide 10 (notes): whether
      they're an option for journeys today.
- [ ] **Journey ownership:** session 2, slide 12 (placeholder): how Ámbar's teams agree ownership
      of a journey that crosses several teams.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by an SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/dependencies-journeys/*.md`.
