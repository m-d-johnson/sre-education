# Backup and restore auditor

Audits whether a service's data could be restored. For each datastore it compares the stated
recovery point and recovery time with what the code and backup metrics show, finds when a restore
was last tested, and suggests the drill that would prove the riskiest gap.

## How to use it

Ask Claude Code in plain words. For example:

- "Could we restore the veterinary records database? When did anyone last try?"
- "Audit booking-api's backups before the readiness review."
- "We moved claims to a new database. Is it backed up the way the old one was?"

It reads the infrastructure code and the backup metrics, and marks every figure as stated,
configured or proven. The drill it suggests goes to `game-day-planner`.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **GitHub MCP**: infrastructure code, restore scripts and drill write-ups.
- The **Datadog MCP**: backup-job metrics and datastore sizes.
- Optionally, your cloud provider's MCP, for backup inventories.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A table per datastore of backups, retention, recovery point and time (stated, configured or proven)
and the last tested restore, the gaps ranked by data at risk, and a brief for the first restore
drill.

Where they help, outputs also have a Mermaid diagram (a flowchart of the restore path for the
riskiest datastore (from the backup to a working service), with each step's estimated time in its
label), ranked next steps, and the documentation worth creating or updating. It reads the code and
configuration as well as logs and metrics, because telemetry doesn't show everything, and it never
writes to any tool: drafts stay in the conversation.

## Limits

- It can't see cloud consoles without a cloud MCP: settings made by hand outside the code may be
  missed, and it says so.
- Recovery times are estimates until a restore is timed.
- It never runs a backup, a restore or an export.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
