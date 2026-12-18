# AGENTS.md: the ai-for-sre module

Read the repository's [`AGENTS.md`](../../AGENTS.md) first: its rules, writing style and Slidev
gotchas apply here too.

- **Status: draft.** Every session is written. The remaining `<Placeholder>` boxes and
  `TODO (maintainers)` notes wait on Ámbar facts: see the README's "Before it's ready" list.
- **Track: Observe and respond.** Part of the On-call add-on.
- **Slide numbers:** `PRESENTER-GUIDE.md` and the README refer to slides by number. Keep them in
  step if you add, remove or reorder slides.
- **Keep the template:** cover, objectives, plan, hook, three parts (a `section` slide with
  `part:` and two content slides each), what this means for you, try it this week, check yourself,
  further reading, questions. If a part needs more, cut something else: each session is 45 minutes.
- **Vendor-neutral.** The decks teach the practice for any AI assistant. The only Ámbar tool named
  is the confirmed one (the Ámbar AI skill, which reads Datadog through the Datadog MCP). Which
  other AI tools teams may use, what data may be sent to them, and what access any AI tool has
  to production are `TODO (maintainers)`. Don't name or recommend an AI product.
- **Copyright.** The second edition of the SRE book isn't free. Its chapter 21 ("How AI Supports
  SRE") is cited by number (`<SreRef book="sre-book-2e" ch="21">`), and the decks name only its
  section headings, from O'Reilly's public table of contents. Nobody writing these decks had read
  the chapter: check them against it when someone has, and paraphrase, never copy. Redraw any
  figure rather than adapting one.
- **Google's numbers are Google's.** The 10% and 44% reductions in time to mitigate are Google's
  own reports, at Google's scale, with no published method. Keep them attributed.
- **Where the facts come from:**
  - Both sessions: Google's accounts of AI in its SRE work: "AI in SRE: How Google is Engineering
    the Future of Reliable Operations" on sre.google (Papapanagiotou, Malesevic, Heiser and
    Meshenberg: AI Alert read-only with links to source data, Incident Hypothesis's 10% from an
    A/B test, investigation dashboards' 44%, autonomy levels L0 to L4, progressive authorisation,
    agent identity, dry runs, rate limits and "Red Button" endpoints, risks including blast
    radius, prompt injection and drift); "How Google SRE is using agentic AI to improve
    operations" on the Google Cloud blog (Malesevic and Heiser, May 2026: drafted postmortems,
    strong agent identity, explaining actions, backup options and continuity plans for AI
    failure); "How Google SREs Use Gemini CLI to Solve Real-World Outages" on the Google Cloud
    blog (Carlesso and Medrano Llamas, January 2026, a simulated outage: mitigation first, the
    engineer authorises changes and reviews the fix, typed tools via MCP marked by impact, an
    audit trail, "Copilot, Not Autopilot").
  - Session 1: SRE book chapter 12 (correlation and causation, testing hypotheses) and chapter 15
    (the blameless definition, review questions such as "Was the root cause sufficiently deep?").
  - Session 2: Parasuraman and Manzey, *Human Factors* 52(3), 2010
    (doi:10.1177/0018720810376055: omission and commission errors, in experts too, resistant to
    practice and instructions); Bainbridge, "Ironies of Automation", *Automatica* 19(6), 1983
    (doi:10.1016/0005-1098(83)90046-8); SRE book chapter 7 ("force multiplier, not a panacea",
    the decommissioning incident and rate limiting); *Building Secure and Reliable Systems*
    chapter 5 (least privilege).
- **Overlap:** Reliability of AI features covers running AI features reliably (SLIs for
  non-deterministic outputs, providers, launches); this module covers AI as a tool for on-call and
  incident work. Managing incidents covers roles and mitigation; Postmortems covers writing and
  reviewing them; Toil and automation covers the automation ladder in general.
- **`TODO (maintainers)` marks facts** about your organisation that you don't have yet. Never fill
  them with guesses.
- Update `README.md` and `PRESENTER-GUIDE.md` when you change a session.
