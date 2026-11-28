---
name: on-call-health-digest
description: Summarises how sustainable a team's on-call is over a period, using page and incident data from the Datadog MCP (and a paging tool's MCP if connected) - pages per shift, night and weekend pages, repeat causes, incidents per shift, and the trend - against the sustainable levels Google's SRE book describes, and names the few alerts causing most of the load. Use when a manager, SRE lead or team asks how on-call is going, whether the load is sustainable, or for a monthly on-call review. Reports on systems and rotations, never on individuals.
version: 1.1.0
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
- **Other tools:** check which other MCP servers and skills are connected, and use them where they
  add evidence or save the team work: a paging tool, a ticket tracker, chat, a documentation wiki,
  or the other skills in this collection. Say which you used. If one you'd need isn't connected, say
  what it would add.

## Ground rules

- **Systems and rotations, never individuals.** Don't name who was paged, rank people, or report
  any person's response times. Aggregate by rotation or service.
- **Read-only.** Change nothing in the paging tool or in Datadog.
- **Google's numbers are a reference, not Acme policy.** Google caps on-call at about a quarter
  of an engineer's time and aims for at most two incidents per 12-hour shift. Say so when you use
  them.
- **Don't invent Acme facts:** on-call policy, compensation or rest rules. Ask, or leave a gap.
- **Show the evidence** behind every number.
- **Telemetry isn't the whole story.** Logs and metrics show what happened, not why, or what the
  system would do next time. Read the code and configuration too, through the GitHub MCP: the
  definitions of the monitors behind the top pages, and recent changes to them, to see whether the
  fix belongs in the alert or in the service. Say where the code and the data disagree.
- **Make suggestions actionable.** Wherever you suggest something, make it a next step someone can
  take: what to change, where (the file, monitor or document), who by role, roughly how big, and why
  it's worth it. Rank them. They're suggestions for the team to decide on.
- **Draw it in Mermaid.** Diagrams help people see a system quickly. Use Mermaid, which renders in
  GitHub and most wikis: about 12 nodes at most, plain-word labels, never colour alone to carry
  meaning, and one sentence describing each diagram for anyone who can't see it.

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
8. **Check the documentation:** the rotation's handover notes, and playbooks for the noisiest
   alerts. If something is missing, out of date or contradicts what you found, say so, and ask
   whether the team would like you to draft or update it, as a draft for them to review.

## Output

A Markdown digest, short enough to read in two minutes:

1. Headline: the trend in one sentence, with the key number.
2. Load: pages, night and weekend pages, incidents per shift, this period against the last.
3. What's driving it: the top five monitors and repeat causes.
4. Against the reference: incidents per shift, estimated share of time, with assumptions.
5. What would help most: two or three fixes, with the pages each would remove.
6. Optional leaders' line.
7. Further reading: SRE book chapter 11; Being on-call, sessions 1 and 2.

Every output also has:

- **A Mermaid diagram:** a pie chart of the period's pages, by monitor or by cause, with a
  one-sentence description.
- **Next steps,** ranked: what, where, who by role, and why. Advice, not orders.
- **Documentation** to create or update, with an offer to draft it.

## Before you hand it over

- [ ] No names, no per-person numbers, no rankings of people.
- [ ] Every number has a source, and the period is stated.
- [ ] Google's reference levels are labelled as Google's.
- [ ] The fixes are specific monitors or causes, with the pages they'd remove.
- [ ] Missing data (for example, no paging tool) is stated.
- [ ] Every suggestion is a ranked next step: what, where, who by role, and why.
- [ ] The code and configuration were read as well as the telemetry, and any disagreement is noted.
- [ ] Other connected MCP servers and skills were used where they helped, and named.
- [ ] There's a Mermaid diagram, with a one-sentence description.
- [ ] Missing or out-of-date documentation is named, with an offer to draft it.
