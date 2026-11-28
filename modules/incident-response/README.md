# Managing incidents

The `incident-response` module of [SRE education](../../README.md), in the **Observe and respond** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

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

## Outline

### Session 1: Running an incident

**By the end, people can:**

- Decide when something is an incident, and declare it
- Name the incident roles and what each one does
- Keep an incident state document and communicate clearly
- Hand over command, and close an incident

**Hook (5 minutes):** Everyone is debugging, nobody is in charge

**Part 1 (10 minutes): Declaring an incident**

- What makes it an incident: Customer impact, a second team needed, or not fixed within an hour; Declare early: it's cheap to stand down; TODO (maintainers): Acme's incident severity levels and how to declare
- The cost of unmanaged incidents: Freelancing: people change things without telling anyone; Poor communication with stakeholders; Too much focus on the technical problem

**Part 2 (10 minutes): Incident roles**

- Incident commander: Holds the big picture and assigns work; Doesn't debug; Default role: whoever declares the incident, until they hand over
- Operations, communication and planning: Operations lead: the only person changing the system; Communications lead: updates stakeholders on a schedule; Planning: tracks follow-ups, handovers and long-running needs

**Part 3 (10 minutes): Communicating**

- The incident state document: A live document: summary, status, actions, who is doing what; One place everyone reads instead of asking; See the example in the SRE book's appendix
- Handover and closing: Hand over command explicitly: "you are now incident commander"; Close when the impact is over, then write the postmortem; TODO (maintainers): Acme's incident channel and tooling

**Try it this week:** Find your team's last incident. Who was incident commander? Was it written down?

**Reference:** [SRE book, ch. 14: Managing Incidents](https://sre.google/sre-book/managing-incidents/); [SRE book, ch. C: Example Incident State Document](https://sre.google/sre-book/incident-document/); [SRE workbook, ch. 9: Incident Response](https://sre.google/workbook/incident-response/)

### Session 2: Troubleshooting under pressure

**By the end, people can:**

- Use a systematic method to troubleshoot
- Put mitigation before root cause
- Avoid the common traps when debugging
- Use telemetry to test hypotheses quickly

**Hook (5 minutes):** The bug that wasn't

**Part 1 (10 minutes): A method**

- From report to cure: Problem report, triage, examine, diagnose, test and treat, cure; Form a hypothesis, then test it; Write down what you tried
- Asking the right questions: What changed? Recent deploys and config are the usual suspects; Where does it break: which component, which dependency?; What does "working" look like?

**Part 2 (10 minutes): Stop the bleeding first**

- Mitigate, then fix: Roll back, fail over, shed load, turn off the feature; Restore service before finding the root cause; Preserve evidence for later
- Emergency response: Test-induced, change-induced and process-induced emergencies; Keep calm; ask for help early; Keep a history of outages to learn from

**Part 3 (10 minutes): Traps**

- Common pitfalls: Looking at symptoms that aren't relevant; Correlation is not causation; Fixating on the first hypothesis
- Using telemetry: Traces, logs and metrics to narrow it down; Divide and bisect; TODO (maintainers): Acme's debugging tools: Datadog APM, logs

**Try it this week:** Pick a past incident and write down the hypotheses the team tested, in order. What would you do differently?

**Reference:** [SRE book, ch. 12: Effective Troubleshooting](https://sre.google/sre-book/effective-troubleshooting/); [SRE book, ch. 13: Emergency Response](https://sre.google/sre-book/emergency-response/)

### Session 3: Practising for incidents

**By the end, people can:**

- Explain why teams should practise incident response
- Run a "wheel of misfortune" role-play
- Plan a disaster recovery test
- Turn what an exercise finds into improvements

**Hook (5 minutes):** Fire drills

**Part 1 (10 minutes): Why practise**

- Practice builds calm: Incidents are rare for any one person; Practising makes roles and tools familiar; It finds gaps in playbooks before real incidents do
- Kinds of practice: Role-play: talking through a past incident; Game days: injecting real failures, carefully; Disaster recovery tests: losing a region or a dependency

**Part 2 (10 minutes): Wheel of misfortune**

- How it works: A game master replays a past incident; A volunteer responds, asking for data as they go; The team watches and learns
- Running one: Pick an incident with a good postmortem; Prepare the data and timeline; Debrief: what went well, what to fix

**Part 3 (10 minutes): Testing for real**

- Disaster recovery tests: Plan, announce, limit the blast radius; Have a way to stop the test; TODO (maintainers): Acme's rules for testing in production
- After the exercise: Write up what you learned; Fix the playbooks and tools; Schedule the next one

**Try it this week:** Choose a past incident and schedule a 30-minute wheel of misfortune with your team.

**Reference:** [SRE book, ch. 28: Accelerating SREs to On-Call and Beyond](https://sre.google/sre-book/accelerating-sre-on-call/); [SRE book, ch. 17: Testing for Reliability](https://sre.google/sre-book/testing-reliability/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
