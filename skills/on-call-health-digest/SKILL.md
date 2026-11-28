---
name: on-call-health-digest
description: Summarises how sustainable a team's on-call is over a period, using page and incident data from the Datadog MCP (and a paging tool's MCP if connected) - pages per shift, night and weekend pages, repeat causes, incidents per shift, and the trend - against the sustainable levels Google's SRE book describes, and names the few alerts causing most of the load. Use when a manager, SRE lead or team asks how on-call is going, whether the load is sustainable, or for a monthly on-call review. Reports on systems and rotations, never on individuals.
version: 1.0.0
---

# On-call health digest

Tired people make worse decisions, and they leave. On-call load can be measured, and the fixes
are usually a few noisy alerts and a few repeat causes. This skill measures the load, shows the
trend, and points at what would help most.

## When to use it

- A monthly or quarterly on-call review, for a team or for an SRE lead across teams.
- A manager asks whether a rotation is sustainable (Being on-call, session 1).
- Before and after alert clean-up, to show the difference.

Not for: judging individuals. This skill never reports on a person.

## What it needs

- **Required:** the team, rotation or services, and the period (default: the last 30 days, with
  the 30 before for the trend).
- **Helpful:** the rotation's shape (how many people, shift length, time zones), if the paging
  tool doesn't say. Ask; don't guess.
- **MCP servers:** Datadog (monitors that page, alert history, incidents) and, if connected, the
  paging tool's MCP (pages, acknowledgements, escalations, schedules). Without the paging tool,
  work from alert history and say so.

## Ground rules

- **Systems and rotations, never individuals.** Don't name who was paged, rank people, or report
  any person's response times. Aggregate by rotation or service.
- **Read-only.** Change nothing in the paging tool or in Datadog.
- **Google's numbers are a reference, not Acme policy.** Google caps on-call at about a quarter
  of an engineer's time and aims for at most two incidents per 12-hour shift. Say so when you use
  them.
- **Don't invent Acme facts:** on-call policy, compensation or rest rules. Ask, or leave a gap.
- **Show the evidence** behind every number.

## Steps

1. **Scope:** team or rotation, period, and the rotation's shape.
2. **Count the load** for the period and the one before:
   - pages in total, per shift and per week;
   - night pages (outside working hours) and weekend pages;
   - incidents, and incidents per shift;
   - the time from page to recovery, as a distribution (never by person).
3. **Find the concentration:** the five monitors with the most pages, their share of the total,
   and how many of their pages recovered by themselves.
4. **Find repeat causes:** the same monitor or failure paging again and again.
5. **Compare with the reference:** incidents per shift against Google's "at most two per
   12-hour shift", and an estimate of the share of time on-call takes, with the assumptions.
6. **Write the digest:** the headline trend, what's driving it, and the two or three fixes that
   would help most (usually from `page-hygiene-reviewer` or `postmortem-drafter` follow-ups).
7. **Write a leaders' line,** if asked: one sentence on the trend, and the one question worth
   asking the team.

## Output

A Markdown digest, short enough to read in two minutes:

1. Headline: the trend in one sentence, with the key number.
2. Load: pages, night and weekend pages, incidents per shift, this period against the last.
3. What's driving it: the top five monitors and repeat causes.
4. Against the reference: incidents per shift, estimated share of time, with assumptions.
5. What would help most: two or three fixes, with the pages each would remove.
6. Optional leaders' line.
7. Further reading: SRE book chapter 11; Being on-call, sessions 1 and 2.

## Before you hand it over

- [ ] No names, no per-person numbers, no rankings of people.
- [ ] Every number has a source, and the period is stated.
- [ ] Google's reference levels are labelled as Google's.
- [ ] The fixes are specific monitors or causes, with the pages they'd remove.
- [ ] Missing data (for example, no paging tool) is stated.
