# AGENTS.md: the code-changes module

Read the repository's [`AGENTS.md`](../../AGENTS.md) first: its rules, writing style and Slidev
gotchas apply here too.

- **Status: draft.** Every session is written. The remaining `<Placeholder>` boxes and
  `TODO (maintainers)` notes wait on Ámbar facts: see the README's "Before it's ready" list.
- **Track: Change safely.** On the software engineers' learning path (both sessions) and in the
  Service owner add-on.
- **Slide numbers:** `PRESENTER-GUIDE.md` and the README refer to slides by number. Keep them in
  step if you add, remove or reorder slides.
- **Keep the template:** cover, objectives, plan, hook, three parts (a `section` slide with
  `part:` and two content slides each), what this means for you, try it this week, check yourself,
  further reading, questions. If a part needs more, cut something else: each session is 45 minutes.
- **Where the facts come from:**
  - Session 1: *Software Engineering at Google* chapter 9 (the benefits of review, three
    approvals, small changes of about 200 lines, change descriptions, one reviewer, 24-hour
    feedback), chapter 11 (the Google Web Server story, test size and scope, the 80/15/5 mix, the
    Beyoncé Rule, flakiness at 1% and Google's 0.15%, coverage), chapter 12 (unchanging tests,
    public APIs, state over interactions, behaviours over methods, no logic in tests), chapter 13
    (real, fake, stub, mock, fidelity, fakes owned by the real implementation's team) and chapter
    14 (why larger tests exist, configuration as Google's top cause of major outages); SRE book
    chapter 17 (testing demonstrates equivalence when changes occur).
  - Session 2: *Software Engineering at Google* chapter 23 (presubmit and post-submit, hermetic
    tests, shifting left, flaky tests erode confidence), chapter 11 (the Beyoncé Rule and
    infrastructure changes), chapter 22 (the definition of a large-scale change, the kinds, why
    atomic changes fail at scale, the four phases, Rosie, flaky tests and throughput, cleanup);
    *Building Secure and Reliable Systems* chapter 13 (fix flaky tests as they arise).
- **Overlap:** builds, the deploy pipeline, canaries, rollback and feature flags are in Releasing
  safely (SRE book 8, *Software Engineering at Google* 24 is only pointed to). Writing changes for
  the reader (*Software Engineering at Google* 8 and 9) is in Security and reliability as one
  discipline, session 2: this module's review slide is about what the review gives the team.
  Disaster recovery and chaos tests (chapter 14) are in Disaster recovery and resilience testing.
- **The Beyoncé Rule is about the system, not blame.** Present it as the agreement that lets one
  team change many services, never as a way to say whose fault an outage was.
- **`TODO (maintainers)` marks facts** about your organisation that you don't have yet. Never fill
  them with guesses.
- Update `README.md` and `PRESENTER-GUIDE.md` when you change a session.
