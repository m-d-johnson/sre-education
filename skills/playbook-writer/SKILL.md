---
name: playbook-writer
description: Writes or reviews a playbook (runbook) for a paging alert, from the monitor's definition and history in the Datadog MCP and the service's code, dashboards and past incidents - short action steps for someone tired and new to the service, each with a check, a decision and a time limit, and linked from the alert. Use when someone asks for a playbook or runbook for an alert, wants to improve one, or a monitor pages without one. Read-only; it drafts, and the team reviews and publishes.
version: 1.0.0
---

# Playbook writer

A good playbook is written for someone tired, at 3 a.m., who has never seen this service fail.
It's steps, not essays: what to check, what to do, who to call. Google found that playbooks make
repair roughly three times faster. This skill drafts one from what the alert and the service
really do, or reviews an existing one against the same standard.

## When to use it

- A paging monitor has no playbook (`page-hygiene-reviewer` lists them).
- A playbook exists but nobody trusts it, or it failed in a recent incident.
- After a postmortem whose actions include "write or update the playbook".

Not for: handling a live incident (use `incident-commander-copilot`).

## What it needs

- **Required:** the monitor (its name, ID or link), or the service and the alert in words.
- **Helpful:** the existing playbook, if any, and where the team keeps playbooks.
- **MCP servers:** Datadog (the monitor's query, thresholds, message and history; the service's
  dashboards; related incidents) and GitHub (the service's code and configuration, its feature
  flags, deploy and rollback process, and existing runbooks).

## Ground rules

- **Read-only.** Don't edit the monitor, the repository or a wiki. Write a draft, and offer the
  change to the alert message (to link the playbook) as a draft too.
- **Only real actions.** Every command, dashboard, flag or link must exist in the data you read.
  If a step needs something you can't find (a rollback command, a contact), leave a clearly
  marked gap: never invent one.
- **Safe first.** Order steps from safe checks to mitigations; mark any step that changes
  production, and say how to undo it.
- **Roles, not names.** "The secondary", "the owning team's channel", not people.
- **No secrets or customer data** in the playbook.

## Steps

1. **Understand the alert:** what it measures, its threshold and window, what users experience
   when it fires, and how often it has fired (and recovered by itself) in the last 90 days.
2. **Learn from history:** past incidents and alerts from this monitor, what caused them, and
   what fixed them.
3. **Find the levers:** dashboards that show the problem, recent deploys, feature flags, the
   rollback process, failover or traffic controls, and the dependencies that commonly cause it.
4. **Write the steps** with `templates/playbook.md`:
   - **Check the impact** (is it real, how big, is it growing?), with the dashboard link.
   - **Ask what changed,** with where to look (deploys, flags, config, traffic).
   - **Mitigate:** the safest effective action first (roll back, turn off a flag, fail over,
     shed load), each with how to do it, how to verify it worked, and how to undo it.
   - **Escalate:** when ("not improving after 15 minutes"), and to whom, by role.
   - **After:** what to record, and when to declare an incident or write a postmortem.
5. **Keep it short:** one screen if possible; detail goes in linked pages.
6. **Draft the alert message change** that links the playbook.
7. **When reviewing an existing playbook,** score it against the same steps, and list what's
   missing, out of date (links or commands that no longer exist) or too long.

## Output

1. The playbook, in Markdown, following `templates/playbook.md`.
2. The suggested alert message, with the link to the playbook.
3. Gaps the team needs to fill (commands, contacts, policies not found).
4. For a review: a scored checklist and specific edits.

## Before you hand it over

- [ ] Every step is an action with a check, a decision or a time limit.
- [ ] Every link, command and flag exists in the data; gaps are marked, not invented.
- [ ] Steps that change production are marked, with how to undo them.
- [ ] Escalation names roles and a time limit, not people.
- [ ] It fits on about one screen.
