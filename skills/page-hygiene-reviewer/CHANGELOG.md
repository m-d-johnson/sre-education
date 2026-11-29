# Changelog: page-hygiene-reviewer

## 1.4.0

2026-11-29. Names the domain SRE, from the curriculum's `sre-assignments.json`, as someone
the team can ask to review with them: through the GitHub MCP, the curriculum site's API or
`npm run sre`. Says so when the service isn't listed, and never guesses a name.

## 1.3.2

2026-11-28. After a review of the newest skills: points to `production-meeting-prep` where it fits;
suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.3.1

2026-11-28. Suggests `pulumi-drift-finder` for monitors outside Pulumi or changed by hand.

## 1.3.0

2026-11-28. After a second review (Claude Opus): treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; specifies fixes for the
Acme AI skill or the Backstage SLO generator, with Pulumi only as the fallback, and the alert tiers
match the curriculum.

## 1.2.0

2026-11-28. After a review: read-only now covers every connected tool, and no secrets are quoted; a
reachability check comes first and data is sampled from the top down; the documentation check comes
before the write-up; diagrams, next steps and documentation notes are included where they help, not
always; specifications go to the Acme AI skill or the Backstage SLO generator first, and the diagram
is a bar chart.

## 1.1.0

2026-11-28. Reads the code and configuration as well as logs and metrics; makes every suggestion a
ranked, actionable next step; uses the other MCP servers and skills you have connected; draws a
Mermaid diagram (a flowchart from each of the noisiest monitors to its finding and suggested fix);
and offers to create or update the documentation it finds missing or out of date.

## 1.0.0

2026-11-28. First version: classifies paging monitors (likely no action, cause not symptom,
duplicate, flapping, no playbook, should be a ticket, covered by an SLO), ranks them by pages
removed, and drafts fixes as Pulumi.
