# AGENTS.md: the disaster-recovery module

Read the repository's [`AGENTS.md`](../../AGENTS.md) first: its rules, writing style and Slidev
gotchas apply here too.

- **Status: draft.** Every session is written. The remaining `<Placeholder>` boxes and
  `TODO (maintainers)` notes wait on Ámbar facts: see the README's "Before it's ready" list.
- **Track: Design for resilience.** Part of the Service owner add-on.
- **Slide numbers:** `PRESENTER-GUIDE.md` and the README refer to slides by number. Keep them in
  step if you add, remove or reorder slides.
- **Keep the template:** cover, objectives, plan, hook, three parts (a `section` slide with
  `part:` and two content slides each), what this means for you, try it this week, check yourself,
  further reading, questions. If a part needs more, cut something else: each session is 45 minutes.
- **Where the facts come from:**
  - Session 1: *Building Secure and Reliable Systems* chapter 9 (the four kinds of failure,
    intended state, dependencies on recovery, the emergency path as the normal path, emergency
    access) and chapter 18 (recovering after an attack: backups may hold the attacker's changes);
    SRE book chapter 26 (restores not backups, the layers of protection, replication isn't a
    backup) and chapter 17's epigraph.
  - Session 2: *Building Secure and Reliable Systems* chapter 16 (audits, tabletops, tests in
    production, DiRT examples), chapter 8 (stepping up a fault, a reliable off switch) and
    chapter 17 (taking command); SRE book chapter 17; *Software Engineering at Google* chapter 14
    (DiRT, and Google's chaos testing).
- **DORA is the EU regulation,** Regulation (EU) 2022/2554, not the DORA research on software
  delivery that other modules cite. Say so when it first comes up. The slides paraphrase
  Articles 2, 11, 12, 24, 25 and 26 of the official text on EUR-Lex; check any change against that
  text, and don't interpret it beyond what it says. DORA applies to financial firms in the EU, so the
  decks use it as an example of what a regulator asks. Which rules apply to Ámbar is an Ámbar fact:
  leave it as `TODO (maintainers)` until the maintainers provide it.
- **Overlap:** Managing incidents (session 3) introduces game days and recovery tests, and
  Reliability for data pipelines (session 2) covers restore drills for data. This module goes
  further on both; it shouldn't repeat their activities.
- **`TODO (maintainers)` marks facts** about your organisation that you don't have yet. Never fill
  them with guesses.
- Update `README.md` and `PRESENTER-GUIDE.md` when you change a session.
