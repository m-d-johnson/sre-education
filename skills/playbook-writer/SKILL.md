---
name: playbook-writer
description: Writes or reviews a playbook (runbook) for a paging alert, from the monitor's definition and history in the Datadog MCP and the service's code, dashboards and past incidents - short action steps for someone tired and new to the service, each with a check, a decision and a time limit, and linked from the alert. Use when someone asks for a playbook or runbook for an alert, wants to improve one, or a monitor pages without one. Read-only; it drafts, and the team reviews and publishes.
version: 1.1.0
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
- **Other tools:** check which other MCP servers and skills are connected, and use them where they
  add evidence or save the team work: a paging tool, a ticket tracker, chat, a documentation wiki,
  or the other skills in this collection. Say which you used. If one you'd need isn't connected, say
  what it would add.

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
- **Telemetry isn't the whole story.** Logs and metrics show what happened, not why, or what the
  system would do next time. Read the code and configuration too, through the GitHub MCP: the code
  and configuration around the failure (error handling, flags, rollback and failover), so each step
  reflects what the system really does. Say where the code and the data disagree.
- **Make suggestions actionable.** Wherever you suggest something, make it a next step someone can
  take: what to change, where (the file, monitor or document), who by role, roughly how big, and why
  it's worth it. Rank them. They're suggestions for the team to decide on.
- **Draw it in Mermaid.** Diagrams help people see a system quickly. Use Mermaid, which renders in
  GitHub and most wikis: about 12 nodes at most, plain-word labels, never colour alone to carry
  meaning, and one sentence describing each diagram for anyone who can't see it.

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
8. **Check the documentation:** where the team keeps playbooks, and the service's README and
   architecture notes the playbook links to. If something is missing, out of date or contradicts
   what you found, say so, and ask whether the team would like you to draft or update it, as a draft
   for them to review.

## Output

1. The playbook, in Markdown, following `templates/playbook.md`.
2. The suggested alert message, with the link to the playbook.
3. Gaps the team needs to fill (commands, contacts, policies not found).
4. For a review: a scored checklist and specific edits.

Every output also has:

- **A Mermaid diagram:** a flowchart of the playbook's decision path: check, decide, mitigate,
  escalate, with a one-sentence description.
- **Next steps,** ranked: what, where, who by role, and why. Advice, not orders.
- **Documentation** to create or update, with an offer to draft it.

## Before you hand it over

- [ ] Every step is an action with a check, a decision or a time limit.
- [ ] Every link, command and flag exists in the data; gaps are marked, not invented.
- [ ] Steps that change production are marked, with how to undo them.
- [ ] Escalation names roles and a time limit, not people.
- [ ] It fits on about one screen.
- [ ] Every suggestion is a ranked next step: what, where, who by role, and why.
- [ ] The code and configuration were read as well as the telemetry, and any disagreement is noted.
- [ ] Other connected MCP servers and skills were used where they helped, and named.
- [ ] There's a Mermaid diagram, with a one-sentence description.
- [ ] Missing or out-of-date documentation is named, with an offer to draft it.
