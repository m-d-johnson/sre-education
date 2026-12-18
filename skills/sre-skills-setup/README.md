# SRE skills set-up

Gets the SRE practice skills working at their best, safely. It installs them for your tool
(Claude Code, GitHub Copilot in VS Code, Codex or ChatGPT), connects the Datadog and GitHub MCP
servers with read-only access, suggests other useful connections, walks you through creating
least-privilege tokens, blocks the servers' write tools, and checks each connection works.

## How to use it

Ask Claude Code (or your tool) in plain words. For example:

- "Set up the SRE skills for me in Claude Code."
- "Our team uses Copilot in VS Code. Set the skills up for the bookings repository."
- "The postmortem skill says GitHub isn't connected. Fix that, read-only."
- "Move our Datadog MCP connection to the new /v1/mcp endpoint."

It goes one step at a time, shows every file change before making it, and checks each connection
with a harmless read.

## What it needs

- Claude Code (or Copilot, Codex or ChatGPT), and a checkout of the SRE education repository for
  the `npm run skills:install` commands.
- Access to create your own Datadog and GitHub tokens, or to sign in with OAuth.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and suggests what helps.

## What you get

The skills installed; Datadog and GitHub connected read-only; write tools blocked; each connection
checked; a list of which skills can now run fully; and, if you want one, a set-up note for your
team ([`templates/setup-note.md`](templates/setup-note.md)) with no secrets in it. The exact
commands and configuration are in [`templates/setup-reference.md`](templates/setup-reference.md).

Where it helps, it also draws a Mermaid diagram (a flowchart from your tool to each MCP server and
its data, with each connection's access), and lists ranked next steps.

## Limits

- It never sees a token: you create them and store them; configuration refers to them by name. If
  you paste one into the conversation, it asks you to revoke it.
- It changes local configuration only, after showing you the change. Organisation-wide settings in
  Datadog or GitHub are suggestions for an administrator.
- Tools change: the reference was checked in November 2026. If a command fails, check the tool's
  current documentation.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
