# Skill ideas

Proposed skills, not yet written. There are none waiting at the moment: the six proposed after
the last review (`slo-alert-tester`, `handover-brief`, `action-item-tracker`,
`stakeholder-comms-drafter`, `slo-review-facilitator` and `backup-restore-auditor`) are now in
the [index](README.md).

## Proposing one

Add a section here with:

- **For:** who it helps, and the problem it solves.
- **Stage:** Before, On call, After, Practice or Ongoing.
- **Reads:** which MCP servers and data (Datadog, GitHub, and any others).
- **Steps** and **output**, including the Mermaid diagram that fits it.
- **Limits:** what it can't see, and what it must never do.
- **Size:** small, medium or large.

Check it doesn't duplicate an existing skill or the organisation's own tools. Every skill keeps
the promises in the [index](README.md#what-every-skill-promises).

## Building one

Create `skills/<name>/` with `SKILL.md`, `README.md` and `CHANGELOG.md` (copy the shape of an
existing skill), add it to the index with `scripts/add-skill-to-index.mjs`, add a row to "Which
skill do I need?", run `npm run check`, and delete its section here.
