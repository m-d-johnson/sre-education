# Error budget policy drafter

Helps a team and its product manager draft their own error budget policy: what they'll do as the
budget is spent, who decides, what counts as an exception, and when they'll review it. It reads the
team's SLO history and incidents, offers the choices with their trade-offs and Google's example
policy as one option, and records what the team decides.

## How to use it

Ask Claude Code in plain words. For example:

- "Help the bookings team draft an error budget policy with its product manager."
- "We've had our policy for a quarter. Did it work? What should we change?"
- "What would Google's example policy have meant for paddock-gate-api last quarter?"

It prepares the conversation: the history, the choices and a draft with each decision left as a
question. After the conversation, it records what you agreed.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: SLOs, budget history and incidents.
- The **GitHub MCP**: postmortems, release history and any existing policy.
- The organisation's SLO policy (its link, or a wiki MCP).
- Optionally, the `sre-education` MCP server (or the curriculum site's API), to name your SRE as
  someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A draft policy with thresholds, responses, exceptions and a review date, each choice backed by what
your own history says, and a list of what to set up once it's agreed.

Where they help, outputs also have a Mermaid diagram (a flowchart from each budget level to the
agreed response), ranked next steps, and the documentation worth creating or updating. It reads the
code and configuration as well as logs and metrics, because telemetry doesn't show everything, and
it never writes to any tool: drafts stay in the conversation.

## Limits

- It never decides for the team: the policy is the team's agreement with its product manager.
- It needs the organisation's SLO policy to compare against: it asks for it.
- It drafts; it doesn't set up alerts or release checks (it lists them).

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
