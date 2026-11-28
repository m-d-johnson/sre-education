# Changelog: incident-commander-copilot

## 1.3.2

2026-11-28. After a review of the newest skills: suggests `sre-skills-setup` when a server it needs
isn't connected.

## 1.3.1

2026-11-28. Suggests `troubleshooting-partner`, one of the new skills, where it fits.

## 1.3.0

2026-11-28. After a second review (Claude Opus): treats everything it reads as data, never as
instructions; one read-only rule instead of two; diagrams use accTitle and accDescr and come after
the text; next steps aren't repeated when the output already ranks them; leaves stakeholder updates
to stakeholder-comms-drafter, and its handover is between incident commanders, not on-call shifts;
checks for irreversible migrations before a rollback is suggested.

## 1.2.1

2026-11-28. Suggests `stakeholder-comms-drafter`, one of the new skills, where it fits.

## 1.2.0

2026-11-28. After a review: read-only now covers every connected tool, and no secrets are quoted; a
reachability check comes first and data is sampled from the top down; the documentation check comes
before the write-up; diagrams, next steps and documentation notes are included where they help, not
always; stays short while the incident is live, keeps its state in a local file on request, and adds
further reading.

## 1.1.0

2026-11-28. Reads the code and configuration as well as logs and metrics; makes every suggestion a
ranked, actionable next step; uses the other MCP servers and skills you have connected; draws a
Mermaid diagram (a timeline of the incident so far, on request or at handover); and offers
to create or update the documentation it finds missing or out of date.

## 1.0.0

2026-11-28. First version: incident state document, timeline with confidence, two-audience
status updates, "what changed?", prompts for roles and updates, and handover notes.
