# Stakeholder comms drafter

Drafts plain-language incident updates for customers, support, the business and leaders, from the
incident's state and its measured impact. Each says what's affected, what to do meanwhile and when
the next update comes, without jargon, blame or guesses about the cause.

## How to use it

Ask Claude Code in plain words. For example:

- "Draft a customer update for the booking outage: we know it's the pricing service, not why."
- "Write an update for support and one for leaders, from the incident state."
- "The incident's over. Draft the closing summary."

Give it the incident state (or use `incident-commander-copilot`) and say who the updates are for. It
drafts each one; you check and send them.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: the impact metrics.
- Optionally, your status page tool's MCP, to read the last published update.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

One short draft per audience, and a closing summary at the end, each ready for a person to check and
send.

Where they help, outputs also have a Mermaid diagram (a timeline of the
incident's key moments, for the closing summary only), ranked next steps, and the documentation
worth creating or updating. It reads the code and configuration as well as logs and metrics, because
telemetry doesn't show everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- It never publishes or sends anything.
- It says only what's confirmed: no causes or fix times until the responders have them.
- It uses your organisation's cadence and channels once you tell it; until then, defaults, labelled
  as such.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
