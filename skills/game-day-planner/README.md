# Game day planner

Plans a safe game day or recovery test: a real, controlled failure (an instance lost, a
dependency slowed, a failover, a restore from backup). You get a hypothesis, the smallest useful
blast radius, a stop button with agreed criteria, what to watch, who to tell, a pre-flight
checklist and a write-up template. It plans; people run it.

The Managing incidents module (session 3) explains why recovery tests matter: backups that don't
restore are usually discovered in real outages.

## How to use it

Ask Claude Code, naming the service and what to test. For example:

- "Plan a restore drill for the veterinary records database, in staging."
- "We want to test what happens to booking-api when the pricing service is slow. Plan a game day."
- "Plan a zone failover test for paddock-gate-api, with the smallest blast radius that still tells us
  something."

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: the service map, SLOs, dashboards, monitors and traffic patterns.
- The **GitHub MCP**: infrastructure code, failover and restore procedures, and tools for
  injecting failures.
- Ámbar's rules for testing in production, if there are any: it asks, and plans outside
  production if not.
- Optionally, the `sre-education` MCP server (or the curriculum site's API), to name your SRE as
  someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A Markdown game day plan: hypothesis, scope, steps with undo, stop criteria and owner, what to
watch, people and notifications, a pre-flight checklist, a write-up template, and gaps to confirm.

Where they help, outputs also have a Mermaid diagram (a flowchart of the game day: its steps, the
checks between them and the stop points), ranked next steps, and the documentation worth creating or
updating. It reads the code and configuration as well as logs and metrics, because telemetry doesn't
show everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- It never injects a failure or changes anything.
- Commands it can't find in your repository are left as gaps, never invented.
- Check the plan with everyone who could be affected before running it.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
