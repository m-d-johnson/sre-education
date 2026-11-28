# Skill ideas

Proposed skills, not yet written. The six proposed after the first review are now in the
[index](README.md); this one came from the second.

## pulumi-drift-finder

- **For:** teams and SREs keeping to the default that every SLO and alert ends up in Pulumi.
- **Stage:** Ongoing. **Size:** medium.
- **Reads:** Datadog (live SLOs and monitors, with their tags and creators' roles left out) and
  GitHub (the Pulumi that defines them).
- **Steps:** match each live SLO and monitor to its Pulumi definition; list prototypes left behind
  in Datadog (no Pulumi), definitions in Pulumi that aren't live, and differences between the two
  (a threshold changed by hand).
- **Output:** a table of each object and its state (managed, prototype, drifted, missing), and a
  bar chart of counts by state. Moves into Pulumi go to the Acme AI skill as a specification.
- **Limits:** read-only; never deletes a prototype or edits a monitor. Matching relies on names
  and tags, so it marks uncertain matches.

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
