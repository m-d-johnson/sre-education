# Disaster recovery and resilience testing

The `disaster-recovery` module of [SRE education](../../README.md), in the **Design for resilience**
track. See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by an SRE yet, and some slides wait on Ámbar facts: see
> [Before it's ready](#before-its-ready).

Designing services to recover, proving restores work, and testing resilience with planned failures
and exercises. It uses the EU's Digital Operational Resilience Act
(DORA, [Regulation (EU) 2022/2554](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng)), which
applies to financial firms, as a published example of what a regulator asks of response, recovery
and resilience testing.

## Sessions

| # | Session | Length | By the end, people can |
| --- | --- | --- | --- |
| 1 | [Designing for recovery](session-1.md) | 45 minutes | Set recovery time and recovery point objectives for a service<br>Design a service so it can be brought back, with few dependencies on the way<br>Prove that restores work, with a restore drill<br>Say what DORA asks of response and recovery |
| 2 | [Testing resilience](session-2.md) | 45 minutes | Choose the right kind of resilience test for what you need to learn<br>Plan a failure test safely: hypothesis, blast radius, stop criteria<br>Run a disaster recovery exercise that tests people and plans, not just systems<br>Say what DORA's testing programme asks for, and how this practice provides it |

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

**Session 1** (18 slides): 1. Designing for recovery · 2. What you'll be able to do · 3. The next
45 minutes · 4. Restore day · 5. Part 1 · 6. Two numbers for every function · 7. What DORA asks of
recovery · 8. Part 2 · 9. What you're recovering from · 10. Design so it can come back · 11. Part 3
· 12. Layers of protection · 13. A restore drill · 14. What this means for you · 15. Try it this
week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Testing resilience · 2. What you'll be able to do · 3. The next 45
minutes · 4. Does failover work? · 5. Part 1 · 6. From talking to breaking · 7. What DORA asks of
testing · 8. Part 2 · 9. A failure test, planned · 10. What to inject · 11. Part 3 · 12. Exercises
that test people too · 13. Findings into fixes · 14. What this means for you · 15. Try it this week
· 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself"
retrieval quiz (slide 16).

## Before it's ready

- [ ] **Rules that apply to Ámbar:** session 1, slide 7, and session 2, slide 7: whether any
      regulation or contract sets recovery or testing requirements, who owns them, where recovery
      plans live, and how a team's own tests feed in. DORA is there as an example of what a
      regulator asks; it applies to financial firms in the EU.
- [ ] **Recovery objectives:** session 1, slide 6 (speaker notes): Ámbar's business impact
      analysis and any recovery objectives already set.
- [ ] **Emergency access:** session 1, slide 10 (speaker notes): how it works at Ámbar, if it can
      be described in a session.
- [ ] **Restores:** session 1, slide 13 (speaker notes): where teams can restore to, and Ámbar's
      backup tooling.
- [ ] **Failure injection:** session 2, slide 9 (speaker notes): Ámbar's tools for injecting
      faults, and the default for testing in production.
- [ ] **Cross-team exercises:** session 2, slide 12 (speaker notes): whether Ámbar runs one, who
      organises it, and how teams join.
- [ ] Have someone who owns DORA compliance check the slides' paraphrases of Articles 11, 12, 24
      and 25.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by an SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/disaster-recovery/*.md`.
