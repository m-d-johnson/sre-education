# AGENTS.md: the ai-features module

Read the repository's [`AGENTS.md`](../../AGENTS.md) first: its rules, writing style and Slidev
gotchas apply here too.

- **Status: draft.** Every session is written. The remaining `<Placeholder>` boxes and
  `TODO (maintainers)` notes wait on Ámbar facts: see the README's "Before it's ready" list.
- **Track: Reliability by kind of system.** Part of the Service owner add-on.
- **Slide numbers:** `PRESENTER-GUIDE.md` and the README refer to slides by number. Keep them in
  step if you add, remove or reorder slides.
- **Keep the template:** cover, objectives, plan, hook, three parts (a `section` slide with
  `part:` and two content slides each), what this means for you, try it this week, check yourself,
  further reading, questions. If a part needs more, cut something else: each session is 45 minutes.
- **Scope:** running features built on AI models reliably. Using AI to help with SRE work
  (incident triage, postmortems, querying telemetry) belongs to the AI for SRE module; point
  there rather than teach it here.
- **Provider-neutral.** Don't name a model, provider or AI vendor on a slide until the maintainers
  confirm which Ámbar uses. The vet records assistant is illustrative.
- **The second edition isn't free.** Chapter 20 of the SRE book's second edition (O'Reilly, 2026)
  is the main source, cited as `<SreRef book="sre-book-2e" ch="20" …>`. Paraphrase it, quote it
  only briefly, and never copy or adapt its figures or tables. What the decks attribute to it is
  limited to the topics its section headings name (SLOs in AI systems, AI reliability,
  observability and capacity, launching an AI feature, qualifying models, evaluating AI
  workflows, accelerator capacity, security and compliance): check the chapter itself before
  attributing anything more specific.
- **Where the facts come from:**
  - Session 1: SRE book second edition chapter 20 (above); Workbook chapter 2 (choosing SLIs);
    Sculley and others, "Hidden Technical Debt in Machine Learning Systems" (NeurIPS 2015), on
    models depending on their data; OpenTelemetry's semantic conventions for generative AI (in
    development: provider, model requested and returned, token usage, finish reasons; recording
    content is opt-in and may hold sensitive data); *Building Secure and Reliable Systems*
    chapter 15 (what to log, protecting logs).
  - Session 2: SRE book second edition chapter 20 (above); Workbook chapter 16 (canarying); SRE
    book chapters 21 (criticality, dropping the least critical work first) and 22 (retries and
    cascading failures); *Building Secure and Reliable Systems* chapter 5 (least privilege); the
    OWASP Top 10 for LLM Applications (prompt injection, excessive agency, sensitive information
    disclosure, unbounded consumption), named by topic because the numbering changes between
    editions.
- **Overlap:** Service level objectives teaches SLIs and SLOs; session 1 adds the quality SLI.
  Dependencies and journey SLOs covers a dependency's effect on availability; session 2's
  fallbacks point there. Handling overload covers retries, deadlines and criticality; session 2,
  slide 10 applies them to model calls. Releasing safely covers canaries; session 2, slide 7 adds
  the evaluation step. Debugging with traces covers spans; session 1, slide 13 says what to put on
  a model call's span.
- **`TODO (maintainers)` marks facts** about your organisation that you don't have yet. Never fill
  them with guesses.
- Update `README.md` and `PRESENTER-GUIDE.md` when you change a session.
