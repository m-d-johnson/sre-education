# Changelog: toil-finder

## 1.2.0

2026-11-28. After a review: read-only now covers every connected tool, and no secrets are quoted; a
reachability check comes first and data is sampled from the top down; the documentation check comes
before the write-up; diagrams, next steps and documentation notes are included where they help, not
always; alert resolutions only where events record them.

## 1.1.0

2026-11-28. Reads the code and configuration as well as logs and metrics; makes every suggestion a
ranked, actionable next step; uses the other MCP servers and skills you have connected; draws a
Mermaid diagram (a quadrant chart of the toil items by hours a week and
growth); and offers to create or update the documentation it finds missing or out of date.

## 1.0.0

2026-11-28. First version: repeated manual work from GitHub and Datadog, sized and ranked by
hours and growth, classified against the six properties of toil, with the next step for each.
