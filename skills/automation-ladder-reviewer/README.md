# Automation ladder reviewer

Places each of a team's operational tasks on the automation ladder Google's SRE book describes (by
hand, a script kept outside the system, a generic tool, automation maintained with the system, or a
system that handles it itself) and suggests the next rung for each, with the safety it would need if
the automation itself goes wrong.

## How to use it

Ask Claude Code in plain words. For example:

- "Where does the bookings team's operational work sit on the automation ladder?"
- "Take toil-finder's results and suggest the next step for each task."
- "Our failover script misfired. Which of our other automations could do the same?"

Give it the tasks (or let `toil-finder` find them first); it places each on the ladder with evidence
and suggests the next rung, with its safety limits.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **GitHub MCP**: runbooks, scripts, workflows and code.
- The **Datadog MCP**: events showing manual actions.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A table of tasks with their rung today and the evidence, the next rung, the safety it needs and the
effort, plus any existing automation without safety limits.

Where they help, outputs also have a Mermaid diagram (a bar chart of tasks on each rung), ranked
next steps, and the documentation worth creating or updating. It reads the code and configuration as
well as logs and metrics, because telemetry doesn't show everything, and it never writes to any
tool: drafts stay in the conversation.

## Limits

- It places tasks it can find evidence for; the team knows tasks the tools don't show.
- It suggests; it never writes or runs automation.
- For finding and sizing toil, `toil-finder` comes first.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
