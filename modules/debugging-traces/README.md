# Debugging with traces

The `debugging-traces` module of [SRE education](../../README.md), in the **Observe and respond**
track. See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by an SRE yet, and some slides wait on Ámbar facts: see
> [Before it's ready](#before-its-ready).

Following one request across services with distributed tracing and OpenTelemetry, and going from
an SLO alert to a root cause. It picks up where [Monitoring and alerting](../monitoring-alerting/)
stops: that module covers what to measure and when to page, this one how to find out why. The
decks are vendor-neutral; which tracing tool Ámbar uses is left to the maintainers to add.

## Sessions

| # | Session | Length | By the end, people can |
| --- | --- | --- | --- |
| 1 | [Following a request](session-1.md) | 45 minutes | Read a trace: its spans, their parents, and where the time went<br>Say what OpenTelemetry standardises, and where trace context gets lost<br>Choose span attributes and sampling that will answer tomorrow's questions |
| 2 | [From alert to root cause](session-2.md) | 45 minutes | Say why some questions need traces or logs, not metrics<br>Go from an SLO alert to the failing requests, and what they share<br>Build in the telemetry the next investigation needs, and protect it |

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

**Session 1** (18 slides): 1. Following a request · 2. What you'll be able to do · 3. The next 45
minutes · 4. Five green dashboards · 5. Part 1 · 6. Traces, spans and context · 7. Reading a trace
· 8. Part 2 · 9. One standard for telemetry · 10. Where context gets lost · 11. Part 3 · 12. What
to put on a span · 13. Sampling: keep what you'll need · 14. What this means for you · 15. Try it
this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. From alert to root cause · 2. What you'll be able to do · 3. The
next 45 minutes · 4. Two per cent of bookings · 5. Part 1 · 6. Which requests, not how many · 7.
What do the failing requests share? · 8. Part 2 · 9. A path from page to cause · 10. The
reseller bookings · 11. Part 3 · 12. Build it in before you need it · 13. Telemetry needs
care too · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further
reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself"
retrieval quiz (slide 16).

## Before it's ready

- [ ] **Instrumentation and tracing tool:** session 1, slide 9, and slide 15 (speaker notes);
      session 2, slide 18 (speaker notes): whether Ámbar's services use OpenTelemetry, a vendor's
      agent or both, which tool teams open to see traces (Datadog APM, if that's it), and how a
      team finds its service's traces.
- [ ] **Sampling and retention:** session 1, slide 13: what share of traces is kept, whether
      errors and slow traces are always kept, and for how long.
- [ ] **What may be recorded:** session 1, slide 12 (speaker notes); session 2, slide 13 and
      slide 18 (speaker notes): Ámbar's policy on what may go into logs and traces, especially
      personal data, who can read them, and retention.
- [ ] **From alert to trace:** session 2, slide 9: whether Ámbar's SLO alerts and dashboards link
      to example traces.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by an SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/debugging-traces/*.md`.
