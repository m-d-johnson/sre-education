# Practising SRE

The `practising-sre` module of [SRE education](../../README.md), in the **For specific roles** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

For the SREs and platform engineers who support every team: SRE as a practice, reviews, facilitation and influence.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [From DevOps to SRE](session-1.md) | 45 minutes | Explain what SRE adds to DevOps practice<br>Apply SLOs, error budgets and the toil cap to the platform team's own work<br>Set SLOs for the platform's own services<br>Describe the platform team's role in a company of autonomous teams |
| 2 | [Reviewing SLOs and readiness](session-2.md) | 45 minutes | Review a team's SLO constructively<br>Run a production readiness review as a conversation<br>Give advice that protects a team's velocity<br>Know when "good enough" is the right answer |
| 3 | [Facilitating learning](session-3.md) | 45 minutes | Facilitate a blameless postmortem<br>Run a wheel of misfortune<br>Coach people into incident roles<br>Spread what one team learns to others |
| 4 | [Influence and teaching](session-4.md) | 45 minutes | Influence teams without authority<br>Explain the reasoning behind a standard so teams can judge it<br>Handle pushback, and change a standard when it's right to<br>Present the sessions in this course |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run dev:3       # session 3, live preview
npm run dev:4       # session 4, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: From DevOps to SRE

**By the end, people can:**

- Explain what SRE adds to DevOps practice
- Apply SLOs, error budgets and the toil cap to the platform team's own work
- Set SLOs for the platform's own services
- Describe the platform team's role in a company of autonomous teams

**Hook (5 minutes):** Same tools, different questions

**Part 1 (10 minutes): What SRE adds**

- SRE implements DevOps: From principles to specific practices; SLOs and error budgets as the agreement with teams; A cap on toil, so there's time to improve things
- DevOps habits that mislead: Alerting on causes instead of symptoms; Heroics instead of fixing the system; Automation without an owner

**Part 2 (10 minutes): SRE for the platform itself**

- Our own SLOs: Platform services have users too: deployment, clusters, observability; Publish their SLOs and error budgets for every team to see; TODO (maintainers): which platform services get SLOs first
- Our own toil: Measure the platform team's toil; Tickets are a product signal: what should be self-service?; Reduce the toil we create for other teams too

**Part 3 (10 minutes): Earning trust**

- Autonomous teams: Teams choose how they work: adoption follows usefulness; Paved roads that are easier than the alternatives; No enforcement: the reasons have to be good
- Our commitments: Keep teams shipping fast, and remove friction; Explain the reasoning behind every standard; Change a standard that doesn't work, or explain why not

**Try it this week:** Draft one SLO for a platform service your team runs, and share it with a team that depends on it.

**Reference:** [SRE workbook, ch. 1: How SRE Relates to DevOps](https://sre.google/workbook/how-sre-relates/); [SRE workbook, ch. 20: SRE Team Lifecycles](https://sre.google/workbook/team-lifecycles/); [SRE workbook, ch. 18: SRE Engagement Model](https://sre.google/workbook/engagement-model/)

### Session 2: Reviewing SLOs and readiness

**By the end, people can:**

- Review a team's SLO constructively
- Run a production readiness review as a conversation
- Give advice that protects a team's velocity
- Know when "good enough" is the right answer

**Hook (5 minutes):** Reviewer or gatekeeper?

**Part 1 (10 minutes): Reviewing an SLO**

- What to look for: An SLI that measures what users feel; Clear good and valid events; A target backed by data, with alerts and a policy
- Giving feedback: Questions, not verdicts; The most important point first; Good enough now beats perfect later

**Part 2 (10 minutes): Readiness reviews**

- Running one: Walk the checklist, focused on risks to users; The team owns the plan that comes out of it; Write findings with their reasons
- An offer, not a gate: Teams ask for reviews; we don't impose them; Findings are advice, ranked by risk; Follow up to help, not to police

**Part 3 (10 minutes): Your toolkit**

- Acme's tools: The Acme AI skill, the Datadog MCP and the Backstage SLO generator; Pulumi as the default for SLOs and alerts, and why; TODO (maintainers): shared review checklists
- Staying consistent: Review each other's reviews; Keep a shared list of common questions; Feed patterns back into the paved road

**Try it this week:** Review one team's SLO with them this week, and ask what would have made it easier.

**Reference:** [SRE workbook, ch. 2: Implementing SLOs](https://sre.google/workbook/implementing-slos/); [SRE workbook, ch. A: Example SLO Document](https://sre.google/workbook/slo-document/); [SRE book, ch. 32: The Evolving SRE Engagement Model](https://sre.google/sre-book/evolving-sre-engagement-model/)

### Session 3: Facilitating learning

**By the end, people can:**

- Facilitate a blameless postmortem
- Run a wheel of misfortune
- Coach people into incident roles
- Spread what one team learns to others

**Hook (5 minutes):** The room after an outage

**Part 1 (10 minutes): Facilitating postmortems**

- Before and during: Set a blameless tone from the first minute; Timeline first, then contributing factors; Make it safe to say "I did this"
- Action items: Owned, dated and ranked; A mix of prevent, detect and mitigate; Follow up to help, not to police

**Part 2 (10 minutes): Practice sessions**

- Wheel of misfortune: Prepare from a real postmortem; The game master's role; Debrief: what to change in playbooks and tools
- Coaching incident roles: Shadowing, then reverse shadowing; Practising incident command; Clean handovers

**Part 3 (10 minutes): Sharing learning**

- Across teams: Postmortem reading clubs; Trends across incidents; TODO (maintainers): Acme's channels for sharing
- Measuring improvement: Repeat incidents; Time to mitigate; Action items completed

**Try it this week:** Pick a recent incident and run a 30-minute wheel of misfortune with the team that handled it.

**Reference:** [SRE book, ch. 15: Postmortem Culture: Learning from Failure](https://sre.google/sre-book/postmortem-culture/); [SRE book, ch. 28: Accelerating SREs to On-Call and Beyond](https://sre.google/sre-book/accelerating-sre-on-call/); [SRE workbook, ch. 9: Incident Response](https://sre.google/workbook/incident-response/)

### Session 4: Influence and teaching

**By the end, people can:**

- Influence teams without authority
- Explain the reasoning behind a standard so teams can judge it
- Handle pushback, and change a standard when it's right to
- Present the sessions in this course

**Hook (5 minutes):** Nobody has to listen to us

**Part 1 (10 minutes): Influence without authority**

- Earning it: Be useful first: remove friction; Show our own SLOs and error budgets; Keep commitments, and say when we can't
- Making the case: Use data from the team's own services; Their goals, not ours; Costs as well as benefits

**Part 2 (10 minutes): Standards with reasons**

- Explaining a standard: The problem it solves; What it costs teams; When it's fine to leave it, and what they then own
- Handling pushback: Listen: they may be right; Change the standard, or explain why not; Write the decision down where teams can find it

**Part 3 (10 minutes): Presenting this course**

- Before a session: Dry run and time it; Swap in examples from the audience's services; Know the domain SREs in the room
- In the room: Ask before telling; Say the commitments in your own words; Collect friction, and follow up

**Try it this week:** Pick one platform standard. Write down the problem it solves, what it costs teams, and when it's fine to leave it. Share it.

**Reference:** [SRE workbook, ch. 21: Organizational Change Management in SRE](https://sre.google/workbook/organizational-change/); [SRE book, ch. 31: Communication and Collaboration in SRE](https://sre.google/sre-book/communication-and-collaboration/); [SRE workbook, ch. 19: SRE: Reaching Beyond Your Walls](https://sre.google/workbook/reaching-beyond/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
