# Managing incidents

The `incident-response` module of [SRE education](../../README.md), in the **Observe and respond** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by a domain SRE yet, and some slides wait on Acme facts: see
> [Before it's ready](#before-its-ready).

Running an incident, troubleshooting under pressure, and practising before it is real.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Running an incident](session-1.md) | 45 minutes | Decide when something is an incident, and declare it<br>Name the incident roles and what each one does<br>Keep an incident state document and communicate clearly<br>Hand over command, and close an incident |
| 2 | [Troubleshooting under pressure](session-2.md) | 45 minutes | Use a systematic method to troubleshoot<br>Put mitigation before root cause<br>Avoid the common traps when debugging<br>Use telemetry to test hypotheses quickly |
| 3 | [Practising for incidents](session-3.md) | 45 minutes | Explain why teams should practise incident response<br>Run a "wheel of misfortune" role-play<br>Plan a disaster recovery test<br>Turn what an exercise finds into improvements |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run dev:3       # session 3, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

Presenting? Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md).

## What's in each session

**Session 1** (18 slides): 1. Running an incident · 2. What you'll be able to do · 3. The next 45 minutes · 4. Everyone's debugging, nobody's in charge · 5. Part 1 · 6. When to declare · 7. The cost of unmanaged incidents · 8. Part 2 · 9. The incident commander · 10. The other roles · 11. Part 3 · 12. The incident state document · 13. Handover and closing · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 2** (18 slides): 1. Troubleshooting under pressure · 2. What you'll be able to do · 3. The next 45 minutes · 4. The deploy that didn't do it · 5. Part 1 · 6. From report to fix · 7. Questions that narrow it down · 8. Part 2 · 9. Mitigate, then fix · 10. When it's urgent · 11. Part 3 · 12. Common traps · 13. Using telemetry · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

**Session 3** (18 slides): 1. Practising for incidents · 2. What you'll be able to do · 3. The next 45 minutes · 4. Fire drills · 5. Part 1 · 6. Practice builds calm · 7. Kinds of practice · 8. Part 2 · 9. How it works · 10. A tabletop, now · 11. Part 3 · 12. Recovery tests, safely · 13. After the exercise · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself" retrieval quiz (slide 16).

## Before it's ready

- [ ] **Declaring incidents:** session 1, slide 6: Acme's severity levels (names and criteria)
      and how to declare an incident.
- [ ] **Incident tooling:** session 1, slide 13: Acme's incident channel, tooling and document
      template.
- [ ] **Debugging tools:** session 2, slide 13: Datadog APM, logs, deploy history and guides.
- [ ] **Testing in production:** session 3, slide 12: Acme's rules, and who to involve.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by a domain SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/incident-response/*.md`.
