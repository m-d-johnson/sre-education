# Simplicity finder

Finds what a service carries but no longer needs: feature flags fully on for months, endpoints
nobody calls, configuration nothing reads, duplicate code paths, unowned scripts and unused
dependencies. Each comes with the evidence it's safe to remove, ranked by how much simpler the
service would be.

## How to use it

Ask Claude Code in plain words. For example:

- "What could booking-api remove?"
- "Find feature flags in paddock-gate-api that have been fully on for months."
- "Before we hand over the pricing service, what's dead weight?"

It lists candidates with evidence, marks the ones to check first (seasonal or emergency paths), and
ranks what to remove.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **GitHub MCP**: code, flags, configuration, scripts and dependencies.
- The **Datadog MCP**: traffic per endpoint.
- Optionally, your feature flag service's MCP.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A ranked list of removal candidates, each with its location, evidence and what removing it saves,
and questions for anything that might be seasonal.

Where they help, outputs also have a Mermaid diagram (a bar chart of candidates by kind), ranked
next steps, and the documentation worth creating or updating. It reads the code and configuration as
well as logs and metrics, because telemetry doesn't show everything, and it never writes to any
tool: drafts stay in the conversation.

## Limits

- "No traffic" covers only the period read: yearly and emergency paths can look unused, so it asks.
- Flags managed outside the code need a flag service's MCP to be judged fully.
- It never removes or changes anything.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
