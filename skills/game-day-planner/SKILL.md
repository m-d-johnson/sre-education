---
name: game-day-planner
description: Plans a safe game day or recovery test for a service - a real, controlled failure such as losing an instance, slowing a dependency, failing over or restoring from backup - with a hypothesis, the smallest useful blast radius, who to tell, a stop button with agreed stop criteria, what to measure in Datadog, and a write-up template, based on the service's real architecture from the Datadog and GitHub MCP servers. Use when a team wants to run a game day, chaos experiment, failover test or restore drill. It plans; it never injects a failure.
version: 1.0.0
---

# Game day planner

A game day tests a system for real: a controlled failure, at a planned time, with everyone
ready. It finds what tabletops can't (backups that don't restore, failovers that don't fail
over) and builds confidence. It's also the riskiest kind of practice, so the plan matters most.
This skill writes the plan; people run it.

## When to use it

- A team wants to test a failure or a recovery for real: an instance lost, a dependency slowed,
  a zone or region failover, a restore from backup.
- After a tabletop or wheel of misfortune shows a recovery path nobody has tried.
- To schedule regular restore drills (Reliability for data pipelines, session 2).

Not for: role-play without real failures (use `wheel-of-misfortune`), or production changes
outside a planned exercise.

## What it needs

- **Required:** the service and the failure or recovery to test.
- **Asked for if missing:** the environment (start outside production if one is realistic
  enough), the date and time, and who will take part (by role).
- **MCP servers:** Datadog (architecture from the service map, SLOs, dashboards and monitors to
  watch, normal traffic patterns to pick a quiet time) and GitHub (infrastructure code, failover
  and restore procedures, feature flags and the tools available to inject or stop the failure).
- **Acme's rules for testing in production,** and who to involve. Ask; if unknown, plan outside
  production and mark the gap.

## Ground rules

- **Plan only.** Never inject a failure, change configuration, scale, fail over or restore. The
  plan says who does what.
- **Smallest useful blast radius:** one instance before many, a test environment before
  production, a small share of traffic before all of it.
- **A stop button, decided in advance:** who can press it, the exact stop criteria (for example
  the SLO burn rate or an error rate), and how to undo every step.
- **Tell people first:** everyone who could be affected knows when and what.
- **Test the recovery, not only the failure.** Can you actually restore, and how long does it
  take?
- **Blameless:** findings are about the system. No names in the write-up.
- **Don't invent Acme facts:** rules for testing in production, approval or notification
  channels. Leave marked gaps.

## Steps

1. **State the hypothesis:** "If {failure} happens, {service} will {expected behaviour}, and
   users will see {impact}, for at most {time}."
2. **Choose the scope:** environment, blast radius and duration, starting small, with a reason
   for each choice.
3. **Design the steps:** how the failure is introduced (with the tool or command to use, from
   the repository, or a marked gap), how long it runs, and how it's undone.
4. **Set the stop criteria and owner:** metric thresholds from the service's SLOs and dashboards,
   and a time limit.
5. **Choose what to watch:** dashboards and monitors in Datadog, what each should show if the
   hypothesis holds, and what would disprove it.
6. **Plan the people:** roles (facilitator, operator, observer, communications), who to notify
   and when, and a quiet time chosen from traffic history.
7. **Write the pre-flight checklist:** backups verified, rollback ready, people told, stop owner
   present, dashboards open.
8. **Write the write-up template:** hypothesis, what happened, what was learned, recovery time,
   and actions.

## Output

A Markdown game day plan:

1. Summary: what's being tested, the hypothesis, when, where, and the blast radius.
2. Scope and why it's the smallest useful one.
3. Steps, each with how to undo it.
4. Stop criteria, the stop owner, and the time limit.
5. What to watch, and what would confirm or disprove the hypothesis.
6. People: roles, who to notify and when.
7. Pre-flight checklist.
8. Write-up template.
9. Gaps: Acme rules and tools to confirm.
10. Further reading: SRE book chapter 17; Managing incidents, session 3.

## Before you hand it over

- [ ] There's a clear hypothesis, and a way to disprove it.
- [ ] Every step has an undo, and there's a stop owner with exact stop criteria.
- [ ] The blast radius is the smallest that still teaches something, with reasons.
- [ ] Recovery is tested, not just failure.
- [ ] Nothing was injected or changed; Acme rules not found are marked as gaps.
