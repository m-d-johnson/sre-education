# Skill ideas

Proposed skills, not yet written, ranked by how much they'd help a team. Each would follow the
promises in the [skills index](README.md#what-every-skill-promises): read-only on every tool, no
secrets, a reachability check first, the code read as well as the telemetry, ranked next steps,
a Mermaid diagram where it helps, and documentation gaps named.

To build one: create `skills/<name>/` with `SKILL.md`, `README.md` and `CHANGELOG.md` (copy the
shape of an existing skill), add it to the index with `scripts/add-skill-to-index.mjs`, add a row
to "Which skill do I need?", and run `npm run check`. Then delete its entry here.

```mermaid
flowchart LR
  B["Before<br/>backup-restore-auditor"] --> O["On call<br/>slo-alert-tester<br/>handover-brief<br/>stakeholder-comms-drafter"]
  O --> A["After<br/>action-item-tracker"]
  A --> G["Ongoing<br/>slo-review-facilitator"]
```

*Where each proposed skill would sit in a service's life, alongside the existing 16.*

| Rank | Skill | Stage | Size | The problem it solves |
| --- | --- | --- | --- | --- |
| 1 | `slo-alert-tester` | On call | Medium | Teams can't tell whether a burn-rate alert would have fired when it mattered |
| 2 | `handover-brief` | On call | Small | The incoming on-call starts their shift without context |
| 3 | `action-item-tracker` | After | Medium | Postmortem actions quietly drop |
| 4 | `stakeholder-comms-drafter` | On call | Small | Engineers write unclear updates for customers and the business during incidents |
| 5 | `slo-review-facilitator` | Ongoing | Medium | SLO targets go stale and nobody revisits them |
| 6 | `backup-restore-auditor` | Before | Large | Backups aren't proven until someone restores one |

## 1. slo-alert-tester

- **For:** a team that has SLOs and burn-rate alerts and wants to know they work.
- **Reads:** Datadog SLO history, monitor definitions and incidents; the alerts' Pulumi in GitHub.
- **Steps:** replay the last 90 days of the SLI against the current thresholds and any proposed
  ones; list the incidents the alerts would have missed, the pages that needed no action, and
  the time to detect each incident.
- **Output:** a table of incidents against alerts, and a Mermaid `gantt` timeline of incidents
  against alert firings. Changes to thresholds go to the Acme AI skill or the Backstage SLO
  generator as a specification.
- **Limits:** metric granularity limits the replay; deleted monitors can't be replayed.

## 2. handover-brief

- **For:** whoever is starting an on-call shift, and whoever is ending one.
- **Reads:** the last shift's pages, open incidents, recent deploys, the error budget state and
  muted monitors from Datadog; recent merges from GitHub; the schedule, if a paging tool is
  connected.
- **Output:** a one-screen brief (what's open, what changed, what to watch) and a small flowchart
  from each open thread to its next check.
- **Limits:** roles, never names; no per-person figures for small rotations.

## 3. action-item-tracker

- **For:** teams and managers who want postmortem actions to land.
- **Reads:** postmortems and their actions in GitHub or a ticket tracker; Datadog, for incidents
  that repeat.
- **Steps:** match each action to merged changes; flag the open, the stale, and the ones that
  landed but regressed.
- **Output:** a list by status, and a Mermaid state diagram of how many actions are in each.
- **Limits:** matching actions to changes is fuzzy, so mark each match as inferred. It would take
  over step 5 of `incident-pattern-analyst`, which would then suggest it.

## 4. stakeholder-comms-drafter

- **For:** incident commanders and communications leads.
- **Reads:** the incident state (from `incident-commander-copilot` or pasted), impact metrics from
  Datadog, and a status-page tool if one is connected (read-only).
- **Output:** plain-language updates for each audience (customers, the business, leaders) and a
  timeline diagram for the closing update.
- **Limits:** never publishes; no speculation about the cause; uses the organisation's update
  cadence and channels once they're known (`TODO.md` lists them as still to add).

## 5. slo-review-facilitator

- **For:** a team and its product manager, every quarter or so.
- **Reads:** 90 days of SLI data and incidents from Datadog, user reports from a ticket tracker if
  connected, and the SLO definitions in GitHub.
- **Steps:** find incidents users felt that the SLO missed, and budget burned that users didn't
  feel; propose an agenda and questions.
- **Output:** questions for the review, and a Mermaid `quadrantChart` of user pain against budget
  burned.
- **Limits:** facilitates; any redesign goes to the organisation's SLI/SLO designer.

## 6. backup-restore-auditor

- **For:** teams that own data, before a launch or a readiness review.
- **Reads:** infrastructure code for backup configuration and retention; Datadog metrics for
  backup jobs; write-ups of past restore drills.
- **Output:** a table per datastore of the recovery point and time stated against what the
  evidence shows, with the last tested restore, and a flowchart of the restore path.
- **Limits:** can't see cloud consoles without a cloud MCP server; never runs a restore; hands
  drills to `game-day-planner`.
