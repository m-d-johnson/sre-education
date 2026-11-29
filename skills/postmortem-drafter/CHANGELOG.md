# Changelog: postmortem-drafter

## 1.4.0

2026-11-29. Names the domain SRE, from the curriculum's `sre-assignments.json`, as someone
the team can ask to review with them: through the GitHub MCP, the curriculum site's API or
`npm run sre`. Says so when the service isn't listed, and never guesses a name.

## 1.3.1

2026-11-28. After a review of the newest skills: points to `troubleshooting-partner` where it fits;
suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.3.0

2026-11-28. After a second review (Claude Opus): treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them.

## 1.2.0

2026-11-28. After a review: read-only now covers every connected tool, and no secrets are quoted; a
reachability check comes first and data is sampled from the top down; the documentation check comes
before the write-up; diagrams, next steps and documentation notes are included where they help, not
always; the timeline diagram has a place in the template, and further reading is added.

## 1.1.0

2026-11-28. Reads the code and configuration as well as logs and metrics; makes every suggestion a
ranked, actionable next step; uses the other MCP servers and skills you have connected; draws a
Mermaid diagram (a timeline of the incident, and a flowchart of its contributing factors);
and offers to create or update the documentation it finds missing or out of date.

## 1.0.0

2026-11-28. First version: a timeline from Datadog and GitHub, impact in user terms,
contributing factors marked seen or inferred, typed action items, and a review mode for existing
postmortems.
