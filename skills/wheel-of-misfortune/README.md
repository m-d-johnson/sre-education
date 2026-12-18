# Wheel of misfortune designer

Designs an incident role-play for the team that owns a service, from that service's real
deploys, dependencies, monitors and past incidents. You get a facilitator pack: the opening
page, what to reveal when people ask, injects, what good looks like, and a debrief.

A wheel of misfortune tests the playbooks and tools, not the volunteer. Running one is the
"Try it this week" task in Managing incidents, session 3.

## How to use it

Ask Claude Code, naming the service. For example:

- "Design a wheel of misfortune for booking-api."
- "We've got 45 minutes on Thursday for people new to on-call. Build a practice incident for
  the pricing service, ideally around a slow dependency."
- "Turn our last real incident on paddock-gate-api into a wheel of misfortune."

It shows you three candidate failures with the evidence for each, and recommends one. Pick one
(or say "just pick"), and it writes the pack. Ask it to save the pack to a file.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**, to read the service's APM data, service map, monitors, SLOs, events and
  dashboards.
- The **GitHub MCP**, to read recent pull requests and the repository's playbooks. Without it,
  the scenario is based on Datadog alone, and says so.
- Optionally, the `sre-education` MCP server (or the curriculum site's API), to name your SRE as
  someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A Markdown facilitator pack (see [`templates/facilitator-pack.md`](templates/facilitator-pack.md)):

1. A summary, and the evidence the scenario is based on.
2. A participant brief you can share beforehand, with no spoilers.
3. For the facilitator: ground truth, opening page, reveal table, injects, mitigation paths,
   what good looks like, and a timebox.
4. A debrief: questions, the gaps to look for, and an actions table.

Where they help, outputs also have a Mermaid diagram (a flowchart of the scenario (the opening page,
the reveals and the mitigation paths), in the facilitator-only section because it gives the scenario
away), ranked next steps, and the documentation worth creating or updating. It reads the code and
configuration as well as logs and metrics, because telemetry doesn't show everything, and it never
writes to any tool: drafts stay in the conversation.

## Limits

- It reads only. It never triggers alerts, injects failures or changes anything.
- Numbers are illustrative, shaped like the real ones, so the pack can be shared.
- It leaves gaps for Ámbar facts it can't find (severity levels, channels), rather than guessing.
- No names: it won't use commit authors or past responders.
- A facilitator still has to run it, and should read the pack through first.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
