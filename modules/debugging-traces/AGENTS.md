# AGENTS.md: the debugging-traces module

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
- **Vendor-neutral.** The decks teach tracing with OpenTelemetry's concepts. Ámbar's tracing tool
  (Datadog APM, if confirmed) appears only in `<Placeholder>` boxes and `TODO (maintainers)` notes
  until the maintainers say how teams use it. Don't describe a vendor's screens or features.
- **Where the facts come from:**
  - Session 1: SRE book chapter 12 (tracing requests through the stack, Dapper) and chapter 6
    (latency histograms); OpenTelemetry's documentation on opentelemetry.io: "Traces" (spans,
    root and child spans, attributes at creation, events, status, span kinds, links),
    "Instrumentation" (zero-code and code-based), "Context propagation" (W3C Trace Context),
    "Semantic conventions", "Sampling" (head and tail, when to sample), "What is
    OpenTelemetry?" (vendor- and tool-agnostic, not a back end) and the observability primer;
    *Building Secure and Reliable Systems* chapter 15 (a policy on what to log, protecting
    metadata).
  - Session 2: Workbook chapter 4, "Sources of Monitoring Data" (metrics against logs, the
    entity ID that isn't practical as a metric label); SRE book chapter 12 (what, where and why;
    the hypothetico-deductive method; negative results; making troubleshooting easier; a request
    ID across components); *Building Secure and Reliable Systems* chapter 15 (writing down
    observations and theories, knowing what's normal, observability isn't understanding, logging
    policy, protecting logs and metadata, budgeting for logs, securing debugging access);
    OpenTelemetry's logging specification (trace and span IDs in log records) and metrics data
    model (exemplars).
- **Overlap:** Managing incidents, session 2, teaches troubleshooting under pressure and has one
  slide on traces, metrics and logs; this module goes deeper on the telemetry and leaves
  mitigation and incident roles there. Monitoring and alerting covers burn-rate alerts; this
  module starts after the page. Handling overload covers retries and deadlines; slide 7 of
  session 1 only points at them.
- **`TODO (maintainers)` marks facts** about your organisation that you don't have yet. Never fill
  them with guesses.
- Update `README.md` and `PRESENTER-GUIDE.md` when you change a session.
