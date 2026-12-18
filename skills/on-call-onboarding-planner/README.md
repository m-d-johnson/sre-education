# On-call onboarding planner

Plans how someone new joins an on-call rotation, following the ramp-up Google's SRE book describes:
learn, shadow, practise, reverse shadow, then on call with a secondary. The reading list comes from
what pages the rotation, so the new person studies the alerts they're most likely to meet.

## How to use it

Ask Claude Code in plain words. For example:

- "Sam joins the bookings rotation next month. Plan their onboarding."
- "Write a standard four-week on-call onboarding plan for the paddock systems team."
- "Which playbooks should someone new to the payments rotation read first?"

It builds the plan, the reading list and an access checklist. The person and the team decide the
pace together.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: monitors that page the rotation, dashboards, SLOs and incidents.
- The **GitHub MCP**: READMEs, architecture notes, playbooks and postmortems.
- Optionally, your paging tool's MCP, for the schedule.
- Optionally, the `sre-education` MCP server (or the curriculum site's API), to name your SRE as
  someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A plan by stage with milestones, a reading list ranked by how often each alert fires, an access
checklist, and the documentation gaps worth fixing before the new person starts.

Where they help, outputs also have a Mermaid diagram (a Gantt chart of the ramp-up's stages), ranked
next steps, and the documentation worth creating or updating. It reads the code and configuration as
well as logs and metrics, because telemetry doesn't show everything, and it never writes to any
tool: drafts stay in the conversation.

## Limits

- It plans; it never assesses the person or says when they're ready.
- It never requests or grants access.
- It follows your on-call policy once you have one; until then it marks the gaps.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
