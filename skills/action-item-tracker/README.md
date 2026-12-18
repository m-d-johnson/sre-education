# Action item tracker

Follows postmortem action items to the end. It matches each action to the change that did it, and
flags the ones that are open, stale, quietly dropped, or done but since undone, with Datadog showing
whether the same failure came back.

## How to use it

Ask Claude Code in plain words. For example:

- "Which of the bookings team's postmortem actions from the last two quarters are still open?"
- "Claims had the same database incident twice. Did last time's actions land?"
- "Prepare the action review for Thursday's postmortem meeting."

It lists every action with its status and the evidence, marks the matches it inferred for your team
to confirm, and suggests what to look at first.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **GitHub MCP**: postmortems, their action issues, and the changes that reference them.
- The **Datadog MCP**: incidents, to see whether a failure came back.
- Optionally, your ticket tracker's MCP, if actions live there.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A table of every action with its status (done, likely done, open, stale, dropped or regressed) and
the evidence, the actions that didn't hold, and questions for your team.

Where they help, outputs also have a Mermaid diagram (a state diagram (Mermaid `stateDiagram-v2`) of
how actions move from open to done, dropped or regressed, with the count in each state), ranked next
steps, and the documentation worth creating or updating. It reads the code and configuration as well
as logs and metrics, because telemetry doesn't show everything, and it never writes to any tool:
drafts stay in the conversation.

## Limits

- Matching an action to a change is inference where nothing links them: it says so.
- It reports on actions, never on who owned them.
- It never closes, reopens or comments on an issue.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
