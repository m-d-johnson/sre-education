---
name: page-hygiene-reviewer
description: Reviews the monitors that page a team and the pages they actually sent, using the Datadog MCP, and finds the noise - pages that needed no action, alerts on causes such as CPU rather than symptoms users feel, duplicates, flapping, and pages with no playbook - then drafts burn-rate replacements as Pulumi for review. Use when a team asks why on-call is noisy, wants to cut pages, or is reviewing its alerting. Read-only; it never mutes, deletes or changes a monitor.
version: 1.1.0
---

# Page hygiene reviewer

Every page should be urgent, actionable and about users. Most noisy rotations get most of their
pages from a few monitors. This skill finds them, says why each is noisy, and drafts what to do
instead, so the team can fix the worst first.

It complements Acme's Observability audit: that checks instrumentation and coverage; this checks
the quality of the pages people receive.

## When to use it

- A team says on-call is noisy, or a manager asks how to reduce pages.
- Monthly or quarterly alert reviews (the Monitoring and alerting module suggests one).
- After setting up an SLO, to retire the cause-based alerts its burn-rate alerts replace.

Not for: designing SLOs from scratch (use Acme's SLI/SLO designer), or a single incident.

## What it needs

- **Required:** the team or services to review (Datadog `team` or `service` tags).
- **Asked for if missing:** the period (default: the last 30 days).
- **MCP servers:** Datadog (monitors, their alert history and notification targets, SLOs, and
  incidents or events). If pages go through a separate paging tool with its own MCP, use it for
  acknowledgements and the time to resolve; otherwise use the monitors' alert history and say so.
- **For drafts:** the repository where the team's monitors live as Pulumi, so drafts match its
  style. If unknown, write drafts in a neutral style and say they need adapting.
- **Other tools:** check which other MCP servers and skills are connected, and use them where they
  add evidence or save the team work: a paging tool, a ticket tracker, chat, a documentation wiki,
  or the other skills in this collection. Say which you used. If one you'd need isn't connected, say
  what it would add.

## Ground rules

- **Read-only.** Never mute, delete, resolve or edit a monitor. Changes are drafts for review.
- **About monitors, not people.** Report on alerts and services; never on who was paged or how
  quickly a person responded.
- **Show the evidence:** for each finding, the monitor, the number of pages, and examples.
- **Be careful with "no action needed".** Judge it from data (auto-resolved within minutes, no
  related deploy, incident or change), call it "likely", and let the team confirm.
- **Keep the default.** Drafted monitors are Pulumi, the expected default, for review, history
  and easy recreation. Code is illustrative until the team reviews it.
- **Don't invent Acme facts:** paging policies or escalation rules. Ask, or leave a gap.
- **Telemetry isn't the whole story.** Logs and metrics show what happened, not why, or what the
  system would do next time. Read the code and configuration too, through the GitHub MCP: the
  monitors' definitions in Pulumi and the code paths they watch, to see why each alert fires and
  whether the fix belongs in the alert or in the service. Say where the code and the data disagree.
- **Make suggestions actionable.** Wherever you suggest something, make it a next step someone can
  take: what to change, where (the file, monitor or document), who by role, roughly how big, and why
  it's worth it. Rank them. They're suggestions for the team to decide on.
- **Draw it in Mermaid.** Diagrams help people see a system quickly. Use Mermaid, which renders in
  GitHub and most wikis: about 12 nodes at most, plain-word labels, never colour alone to carry
  meaning, and one sentence describing each diagram for anyone who can't see it.

## Steps

1. **Scope.** Confirm the team or services and the period.
2. **List the paging monitors.** Those whose notifications reach a paging target. Note for each:
   type, query, thresholds, whether it links a playbook, and its tags.
3. **Count the pages.** For each monitor in the period: how many times it alerted, at what hours
   (working hours or night), how long until it recovered, and how many recovered by themselves.
4. **Classify each paging monitor** (a monitor can have several findings):
   - **Likely no action needed:** mostly recovers by itself within minutes.
   - **Cause, not symptom:** alerts on CPU, memory, restarts or queue depth instead of what
     users feel. Suggest keeping it as a dashboard or a ticket.
   - **Duplicate:** fires alongside another monitor for the same failure; keep the one closest
     to the user.
   - **Flapping:** alerts and recovers repeatedly; suggest a longer window or hysteresis.
   - **No playbook:** the alert message doesn't link one.
   - **Should be a ticket:** real but not urgent (slow budget burn, capacity trends).
   - **Covered by an SLO:** an SLO with burn-rate alerts already watches the same thing.
5. **Rank** by the pain removed: pages per month, night pages first.
6. **Draft fixes** for the top five: a burn-rate alert on the relevant SLO (fast burn pages, slow
   burn tickets), a changed threshold or window, a move to a ticket, or a playbook outline. As
   Pulumi, matching the team's style if known, and labelled illustrative.
7. **Summarise** what the team would gain: pages per month before and after, if they adopted the
   top fixes.
8. **Check the documentation:** playbooks for paging monitors: list the monitors with none, and
   offer to draft them with `playbook-writer`. If something is missing, out of date or contradicts
   what you found, say so, and ask whether the team would like you to draft or update it, as a draft
   for them to review.

## Output

A Markdown report:

1. Summary: monitors reviewed, pages in the period, the share from the top five monitors, and
   the estimated reduction.
2. Top findings, ranked: monitor, pages (and at night), findings, evidence, suggested fix.
3. All paging monitors in a table, with their findings.
4. Draft changes: Pulumi snippets (illustrative) and playbook outlines, for review.
5. What wasn't checked, and why (for example, no paging-tool data).
6. Further reading: SRE workbook "Alerting on SLOs"; Monitoring and alerting, session 2.

Every output also has:

- **A Mermaid diagram:** a flowchart from each of the noisiest monitors to its finding and suggested
  fix, with a one-sentence description.
- **Next steps,** ranked: what, where, who by role, and why. Advice, not orders.
- **Documentation** to create or update, with an offer to draft it.

## Before you hand it over

- [ ] Every finding names the monitor and shows the numbers behind it.
- [ ] "No action needed" is marked as likely, for the team to confirm.
- [ ] Nothing about individuals: no names, no response times by person.
- [ ] Draft changes are Pulumi, labelled illustrative, and nothing was changed in Datadog.
- [ ] The top fixes are ranked by pages removed, night pages first.
- [ ] Every suggestion is a ranked next step: what, where, who by role, and why.
- [ ] The code and configuration were read as well as the telemetry, and any disagreement is noted.
- [ ] Other connected MCP servers and skills were used where they helped, and named.
- [ ] There's a Mermaid diagram, with a one-sentence description.
- [ ] Missing or out-of-date documentation is named, with an offer to draft it.
