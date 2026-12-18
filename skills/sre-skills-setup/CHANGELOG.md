# Changelog: sre-skills-setup

## 1.2.2

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.2.1

2026-11-29. A shorter description that names the tools. Its rule on reading the existing
configuration first has its own heading; the diagram rule matches the other skills; next steps are
described once.

## 1.2.0

2026-11-28. Checked against Datadog's current MCP set-up guide: OAuth is the recommended sign-in,
with Datadog's own plugin the simplest; a personal or service access token, with only the scopes
needed and an expiry date, only where OAuth can't be completed; API and application keys are no
longer recommended, with how to move off them; write tools are left out at the endpoint with
omit_tools; the site list is Datadog's own (including EU1 and UK1); and the claim that OAuth offers
a read-only choice is gone, since the guide doesn't say so.

## 1.1.0

2026-11-28. Checks each deny rule matches a real tool, covers
GitHub's newer write tools, uses the server names the person configured, adds Codex configuration
for GitHub and tokens, and explains how teams share the marketplace.

## 1.0.0

2026-11-28. First version: installs the skills for Claude Code, Copilot in VS Code, Codex or
ChatGPT; connects Datadog (the /v1/mcp endpoint) and GitHub read-only; never sees a token; blocks
the servers' write tools; checks each connection; and offers a set-up note for the team.
