# Reliable code changes

The `code-changes` module of [SRE education](../../README.md), in the **Change safely** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by an SRE yet, and some slides wait on Ámbar facts: see
> [Before it's ready](#before-its-ready).

Code review, testing, continuous integration and large-scale changes as reliability practices:
the first and cheapest places a problem can be caught. It draws mainly on *Software Engineering
at Google*, with the SRE book and *Building Secure and Reliable Systems* on testing. It stops at
the merge: builds, rollouts, canaries and rollback are in [Releasing safely](../release-engineering/).

## Sessions

| # | Session | Length | By the end, people can |
| --- | --- | --- | --- |
| 1 | [Code review and tests](session-1.md) | 45 minutes | Say what code review does for reliability, beyond finding bugs<br>Write tests that fail when behaviour breaks, and only then<br>Choose real dependencies, fakes, mocks or larger tests for the risk you're testing |
| 2 | [Continuous integration and large-scale changes](session-2.md) | 45 minutes | Decide which tests run before a change merges, and which run after<br>Keep flaky tests from wearing away trust in the build<br>Plan, or receive, a change across many services so it lands safely |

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

**Session 1** (18 slides): 1. Code review and tests · 2. What you'll be able to do · 3. The next
45 minutes · 4. Rolled back · 5. Part 1 · 6. What review does · 7. A change that's easy to review
· 8. Part 2 · 9. What to test · 10. Signs of a test you can't trust · 11. Part 3 · 12. Real, fake
or mock? · 13. What unit tests can't see · 14. What this means for you · 15. Try it this week ·
16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Continuous integration and large-scale changes · 2. What you'll be
able to do · 3. The next 45 minutes · 4. Whose test was it? · 5. Part 1 · 6. Before merge, and
after · 7. Flaky tests · 8. Part 2 · 9. One change, many services · 10. How Google makes them safe
· 11. Part 3 · 12. A worked example: a shared library upgrade · 13. Both sides of the change ·
14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading ·
18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself"
retrieval quiz (slide 16).

## Before it's ready

- [ ] **Code review conventions:** session 1, slide 7 (speaker notes): any conventions shared
      across Ámbar's teams (how many approvals, code owners, review time), if there are any.
- [ ] **Test environments:** session 1, slide 13: the environments teams can run integration and
      load tests in, and how to get one.
- [ ] **CI:** session 2, slide 6 (speaker notes): Ámbar's CI system, and whether teams can run tests
      after merge as well as before.
- [ ] **Changes across services:** session 2, slides 12 and 13: the tools Ámbar uses for changes
      across many services or repositories, and how teams are told about them, if there's a
      shared way.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by an SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/code-changes/*.md`.
