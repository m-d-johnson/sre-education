# Changelog: page-hygiene-reviewer

## 1.4.1

2026-12-18. Examples use the fictional Ámbar Island Biopark (tour bookings, paddock gates, feeding
schedules) in place of the earlier ones; "Acme" is now "Ámbar". Same behaviour.

## 1.4.0

2026-11-29. Names the team's SRE, from the curriculum's `sre-assignments.json`, as someone the team
can ask to review with them: with the `sre-education` MCP server's `find_sre` tool if it's
connected, otherwise the curriculum site's API or `npm run sre`. Says so when the service isn't
listed, and never guesses a name. The SRE is named only under "Who to ask", never in findings or
examples. Describes Ámbar's Observability audit only as far as is confirmed.

A shorter description. The first step checks the MCP servers this skill needs, rather than always
Datadog and GitHub. Rules it stated twice are stated once: what a next step includes is in the
ground rules only, and the closing checklist keeps the checks specific to this skill. One rule for
Pulumi and the generators instead of two.

## 1.3.2

2026-11-28. Points to `production-meeting-prep` where it fits;
suggests `sre-skills-setup` when a server it needs isn't connected.

## 1.3.1

2026-11-28. Suggests `pulumi-drift-finder` for monitors outside Pulumi or changed by hand.

## 1.3.0

2026-11-28. Treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; specifies fixes for the
Ámbar AI skill or the Backstage SLO generator, with Pulumi only as the fallback, and the alert tiers
match the curriculum.

## 1.2.0

2026-11-28. Read-only now covers every connected tool, and no secrets are quoted; a
reachability check comes first and data is sampled from the top down; the documentation check comes
before the write-up; diagrams, next steps and documentation notes are included where they help, not
always; specifications go to the Ámbar AI skill or the Backstage SLO generator first, and the diagram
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
