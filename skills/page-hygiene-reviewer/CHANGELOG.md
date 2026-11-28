# Changelog: page-hygiene-reviewer

## 1.1.0

2026-11-28. Reads the code and configuration as well as logs and metrics; makes every suggestion a
ranked, actionable next step; uses the other MCP servers and skills you have connected; draws a
Mermaid diagram (a flowchart from each of the noisiest monitors to its finding and suggested fix);
and offers to create or update the documentation it finds missing or out of date.

## 1.0.0

2026-11-28. First version: classifies paging monitors (likely no action, cause not symptom,
duplicate, flapping, no playbook, should be a ticket, covered by an SLO), ranks them by pages
removed, and drafts fixes as Pulumi.
