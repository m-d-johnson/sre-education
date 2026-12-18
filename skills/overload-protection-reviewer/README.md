# Overload protection reviewer

Reviews how a service protects itself when more work arrives than it can handle: rate limits, load
shedding, bounded queues, deadlines, retry budgets, client-side throttling and graceful degradation.
It reads them in the code, checks them against how the service behaved at past peaks, and says what
would happen at twice today's peak.

## How to use it

Ask Claude Code in plain words. For example:

- "Would booking-api cope with twice its usual Monday peak?"
- "Claims slowed to a crawl last week under load. What protects it, and what's missing?"
- "Review the overload protection on the pricing service before the campaign."

It lists each defence as present, partial or absent with the file and line, explains what would
happen at the limit, and ranks what to add.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **GitHub MCP**: the service's code and configuration.
- The **Datadog MCP**: traffic, latency, errors, saturation and past incidents.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A table of the service's defences with evidence, a step-by-step account of twice today's peak,
ranked recommendations, and a brief for a load test to prove them.

Where they help, outputs also have a Mermaid diagram (a flowchart of a request's path through the
service's defences, with the gaps named), ranked next steps, and the documentation worth creating or
updating. It reads the code and configuration as well as logs and metrics, because telemetry doesn't
show everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- It reads defences from code and past behaviour: only a load test proves them, and it never runs
  one.
- Settings made outside the code (in a gateway or a console) may be missed; it says where it
  couldn't look.
- It looks at the service's own defences; what dependencies would do is
  `dependency-cascade-mapper`'s job.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
