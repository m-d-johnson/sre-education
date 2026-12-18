# Reliability of AI features

The `ai-features` module of [SRE education](../../README.md), in the **Reliability by kind of
system** track. See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by an SRE yet, and some slides wait on Ámbar facts: see
> [Before it's ready](#before-its-ready).

Measuring, launching and running features built on AI models: quality as part of reliability,
the model as a dependency, evaluating changes before they ship, and degrading safely. Its main
source is chapter 20 of the second edition of Google's SRE book, "How SRE Supports AI". It's about
running AI features reliably; using AI to help with SRE work, such as incident triage, is a
different subject.

## Sessions

| # | Session | Length | By the end, people can |
| --- | --- | --- | --- |
| 1 | [Measuring an AI feature](session-1.md) | 45 minutes | Say how an AI feature fails in ways a status code doesn't show<br>Choose SLIs for an AI feature's availability, latency and quality<br>Treat a model as a dependency, with limits they can see |
| 2 | [Changing and running an AI feature](session-2.md) | 45 minutes | Treat a change to a model, a prompt or its data as a release, evaluated before it ships<br>Design fallbacks so an AI feature degrades instead of failing<br>Plan for capacity, cost and misuse before launch |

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

**Session 1** (18 slides): 1. Measuring an AI feature · 2. What you'll be able to do · 3. The next
45 minutes · 4. A fast, successful, wrong answer · 5. Part 1 · 6. Four things that change · 7.
Where an AI feature can fail · 8. Part 2 · 9. Three kinds of SLI · 10. Measuring quality · 11.
Part 3 · 12. A model is a dependency · 13. What to record on each call · 14. What this means for
you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Changing and running an AI feature · 2. What you'll be able to do ·
3. The next 45 minutes · 4. A one-line prompt change · 5. Part 1 · 6. What counts as a change ·
7. Evaluate, then release a little at a time · 8. Part 2 · 9. A ladder of fallbacks · 10. Limits
that protect everyone · 11. Part 3 · 12. Capacity and cost · 13. Misuse is a reliability risk ·
14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading ·
18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself"
retrieval quiz (slide 16).

## Before it's ready

- [ ] **Ámbar's AI features:** session 1, slide 10 (speaker notes): which AI features Ámbar runs
      and who owns each. The vet records assistant in both sessions is illustrative until then.
- [ ] **Models and providers:** session 1, slide 12: whether Ámbar calls hosted models, hosts its
      own, or both; which ones; their quotas and any contracted service levels.
- [ ] **Recording prompts and answers:** session 1, slide 13 (speaker notes): Ámbar's policy on
      recording prompts and answers in logs and traces, and how long they're kept.
- [ ] **SLO policy and generator:** session 1, slide 9 (speaker notes): whether the SLO policy says
      anything about AI features, and how the SLO generator would handle a quality SLI.
- [ ] **Quotas shared between features:** session 2, slide 10 (speaker notes).
- [ ] **Capacity and cost:** session 2, slide 12: how teams request more quota or capacity, and
      how AI costs are reported to them.
- [ ] **AI use policy:** session 2, slide 13 (speaker notes): Ámbar's policy on using AI models,
      including what data may be sent to a provider.
- [ ] **Evaluation sets:** session 2, slide 15 (speaker notes): any rules on storing real inputs
      for evaluation, and where teams keep the sets.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by an SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/ai-features/*.md`.
