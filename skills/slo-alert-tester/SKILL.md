---
name: slo-alert-tester
description: Tests a service's SLO burn-rate alerts against its own history from the Datadog MCP - replays the last 90 days of the SLI against the current thresholds, and any proposed ones, to show which incidents the alerts would have caught, how fast, which they'd have missed, and which pages would have needed no action. Use when a team has set up SLO alerts and wants to know they work, is tuning burn-rate thresholds, or an incident wasn't caught by its alerts. Read-only; threshold changes go to the Acme AI skill or the Backstage SLO generator as a specification.
version: 1.0.0
---

# SLO alert tester

A burn-rate alert is a promise: when users start to hurt, someone will know in minutes. Most teams
never check that promise until an incident slips past. This skill replays the service's real history
against its alerts, so the team can see what they would have caught, how fast, and what they'd have
missed, before the next incident does it for them.

## When to use it

- A team has set up SLOs and burn-rate alerts and wants to know they work.
- An incident wasn't caught by the alerts, or was caught late.
- Tuning thresholds or windows: comparing the current alerts with proposed ones.
- Before retiring the cause-based alerts that the burn-rate alerts are meant to replace.

Not for: designing SLOs (use Acme's SLI/SLO designer), or reviewing a team's other monitors (use
`page-hygiene-reviewer`).

## What it needs

- **Required:** the service, or the SLO by name or ID.
- **Asked for if missing:** the period (default: the last 90 days), and any proposed thresholds to
  compare.
- **MCP servers:** Datadog (the SLO, its SLI metrics at the finest resolution kept, the burn-rate
  monitors and their alert history, incidents and events) and GitHub (the monitors' and SLO's
  Pulumi, for the thresholds as written).
- **Other tools:** check which other MCP servers and skills are connected (a paging tool, a ticket
  tracker, chat, a documentation wiki, or the other skills here) and use them where they add
  evidence. Say which you used, and what a missing one would have added.

## Ground rules

- **Replay, don't trigger.** Work only from history: never create, test-fire or change a monitor.
- **Say how fine the data is.** A replay is only as good as the metric's resolution: if Datadog
  keeps one-minute points for 15 days and coarser points after, say so, and how it limits the
  result.
- **Users' pain is the measure.** An incident is "caught" when an alert fires while users are still
  affected, not when it fires at all.
- **Read-only, everywhere.** Read from every connected server; never write to one: no comments,
  tickets, messages, wiki edits, or changes to monitors, code or configuration. Drafts go in the
  conversation, or in a local file if the person asks, for people to review and publish.
- **No secrets or personal data.** Never quote tokens, passwords, keys or connection strings from
  code, configuration or logs; summarise logs; leave out customer data and people's names.
- **Read the code, not only the telemetry.** Logs and metrics show what happened, not why, or what
  the system would do next time. Read the code and configuration too, through the GitHub MCP: the
  burn-rate monitors and the SLO as defined in Pulumi (windows, thresholds, the SLI's good and valid
  events), to replay what is really deployed rather than what the dashboard suggests. Say where the
  code and the data disagree.
- **Keep the data manageable.** Start from totals and the top few items, and fetch detail only for
  what ranks highest. Say what you sampled and what you left out.
- **Suggestions are next steps.** Where you suggest something, say what to change, where (the file,
  monitor or document), who by role, roughly how big, and why, ranked. They're for the team to
  decide on.
- **A Mermaid diagram where it helps.** About 12 nodes at most, plain-word labels, never colour
  alone to carry meaning, and one sentence describing it for anyone who can't see it.
- **Use the organisation's generators.** Proposed threshold changes go to the Acme AI skill or the
  Backstage SLO generator as a specification (the SLI, target, windows and burn-rate thresholds);
  draft Pulumi yourself only if neither is available, labelled illustrative.

## Steps

**First, check what you can reach.** Confirm the Datadog and GitHub MCP servers respond, and see
which other servers are connected. If one this skill needs is missing, say what you can't do without
it, then stop or carry on with what you have, marking each assumption.

1. **Scope:** the service, its SLOs, the period, and any proposed thresholds to compare.
2. **Read the alerts as deployed:** each burn-rate monitor's windows and thresholds, from Pulumi and
   from Datadog; note any difference.
3. **Rebuild the SLI over the period** from its good and valid events, at the finest resolution
   available, and compute the burn rate for each alert's windows.
4. **Replay:** for each alert, the times it would have fired with the current thresholds and with
   each proposed set. Check them against the times it really fired.
5. **Match against what users felt:**
   - incidents and their start and end times, from Datadog incidents or postmortems;
   - for each, whether an alert would have fired, and how long after the first user impact;
   - firings with no incident and no clear user impact (likely no action needed);
   - incidents with user impact that no alert would have caught, and why (too slow a window, too
     high a threshold, an SLI that doesn't see that failure).
6. **Check the documentation:** the SLO's own document and the alerts' playbooks: does each alert
   link a playbook, and does the SLO document say what the alerts are for? Note what's missing or
   out of date, for the output.
7. **Recommend** changes, ranked by the user impact they would catch: a threshold, a window, a
   missing alert, or an SLI that needs to see another failure.

## Output

A Markdown report:

1. Summary: incidents caught, missed and caught late; firings that needed no action; the one change
   that would help most.
2. The alerts as deployed, and any difference between Pulumi and Datadog.
3. A table of incidents: start of user impact, when each alert would have fired, and the delay.
4. Firings with no user impact, and incidents no alert would have caught, with the reason for each.
5. Current against proposed thresholds, if any were given.
6. Recommendations, as a specification for the Acme AI skill or the Backstage SLO generator.
7. How fine the data was, and what that limits.
8. Further reading: SRE workbook chapter 5 (Alerting on SLOs); Service level objectives, session 2;
   Monitoring and alerting, session 2.

Where they add something, also:

- **A Mermaid diagram:** a Gantt chart (Mermaid `gantt`) of the period, with incidents and alert
  firings as separate rows, so the gaps and delays show.
- **Next steps,** ranked: what, where, who by role, roughly how big, and why.
- **Documentation** to create or update, with an offer to draft it here.

## Before you hand it over

- [ ] Every "caught" or "missed" is matched to user impact, with times and sources.
- [ ] The data's resolution and its effect on the replay are stated.
- [ ] Nothing was created, test-fired or changed in Datadog.
- [ ] Proposed changes are a specification for the organisation's generators.
- [ ] Nothing was written to any connected tool, and no secrets or personal data are quoted.
- [ ] Suggestions are ranked next steps; the code was read where it matters; any diagram is
      described; documentation gaps are named.
