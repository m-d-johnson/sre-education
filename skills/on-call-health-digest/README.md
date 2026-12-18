# On-call health digest

How sustainable is a team's on-call? This skill counts pages per shift, night and weekend pages,
incidents per shift and repeat causes, shows the trend, compares it with the levels Google's SRE
book describes, and names the few alerts causing most of the load. It reports on rotations and
systems, never on people.

The Being on-call module explains why it matters.

## How to use it

Ask Claude Code, naming the team or rotation. For example:

- "How was the bookings team's on-call last month?"
- "Is the platform rotation's load sustainable? Compare this quarter with last."
- "Give me a one-line on-call summary for each team in the containment department, for the leadership
  review."

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: monitors, alert history and incidents.
- Optionally, your paging tool's MCP, for schedules, acknowledgements and escalations.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A two-minute Markdown digest: the headline trend, the load against last period, what's driving
it, the comparison with Google's reference levels, and the two or three fixes that would help
most. Optionally, one line for leaders.

Where they help, outputs also have a Mermaid diagram (a bar chart of pages
per week over the period, so the trend shows at a glance), ranked next steps, and the documentation
worth creating or updating. It reads the code and configuration as well as logs and metrics, because
telemetry doesn't show everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- Never about individuals: no names, rankings or per-person times.
- Google's levels are a reference, not Ámbar policy.
- Without the paging tool, it works from alert history and says so.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
