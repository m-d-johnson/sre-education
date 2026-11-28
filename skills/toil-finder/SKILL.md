---
name: toil-finder
description: Finds a team's toil - manual, repetitive operational work that grows with the service - in GitHub (repeated manual pull requests, scripts run by hand, issues and requests that recur) and Datadog (alerts that are fixed the same way each time, manual restarts and actions in events), then builds a toil log ranked by hours and growth, and suggests the next step for each item, from "stop doing it" to automation. Use when a team asks where its time goes, wants to measure or reduce toil, or is planning automation work. Read-only.
version: 1.1.0
---

# Toil finder

Toil is work tied to running a service that's manual, repetitive, automatable, reactive, with no
lasting value, and that grows as the service grows. It's often invisible, because each piece is
small. This skill finds the pieces, sizes them, and suggests what to do, in the order the Toil
and automation module teaches: stop it, let people serve themselves, engineer it out, then
automate.

## When to use it

- A team wants to know where its operational time goes, or to start a toil log.
- Planning automation or platform work, and choosing what to tackle first.
- After "Recognising toil" (Toil and automation, session 1), as a head start on its task.

Not for: alert noise on its own (use `page-hygiene-reviewer`), or individual productivity.

## What it needs

- **Required:** the team or its repositories and services, and the period (default: the last 90
  days).
- **Helpful:** where the team receives requests (a ticket queue or a channel, if it has an MCP
  connected), and a rough number of people on the team, to express hours as a share of time.
- **MCP servers:** GitHub (pull requests and issues, scripts in repositories, commit patterns)
  and Datadog (alerts and the actions that resolved them, events for manual restarts, scaling or
  deploys).
- **Other tools:** check which other MCP servers and skills are connected, and use them where they
  add evidence or save the team work: a paging tool, a ticket tracker, chat, a documentation wiki,
  or the other skills in this collection. Say which you used. If one you'd need isn't connected, say
  what it would add.

## Ground rules

- **About work, never about people.** Don't report who does the toil or how much each person
  does. Aggregate by kind of task.
- **Read-only.** Change nothing; suggestions only.
- **Estimates, marked.** Time per task is usually an estimate: say how you estimated it, and
  invite the team to correct it. A one-week self-reported log beats any estimate.
- **Not all toil is bad.** A little is fine. Say so, and focus on what grows.
- **Show the evidence** for each item: the issues, pull requests, alerts or events behind it.
- **Telemetry isn't the whole story.** Logs and metrics show what happened, not why, or what the
  system would do next time. Read the code and configuration too, through the GitHub MCP: the
  scripts, scheduled jobs and manual workflows in the repositories, which show toil that never
  appears in metrics. Say where the code and the data disagree.
- **Make suggestions actionable.** Wherever you suggest something, make it a next step someone can
  take: what to change, where (the file, monitor or document), who by role, roughly how big, and why
  it's worth it. Rank them. They're suggestions for the team to decide on.
- **Draw it in Mermaid.** Diagrams help people see a system quickly. Use Mermaid, which renders in
  GitHub and most wikis: about 12 nodes at most, plain-word labels, never colour alone to carry
  meaning, and one sentence describing each diagram for anyone who can't see it.

## Steps

1. **Scope:** the team, repositories, services and period.
2. **Look for repetition:**
   - pull requests that make the same kind of manual change again and again (bumping a value,
     adding a customer or partner, rotating a certificate, editing an allowlist);
   - issues or requests that recur with the same shape ("please grant access", "please rerun");
   - scripts in the repositories that are clearly run by hand (no scheduler or pipeline calls
     them), and documentation describing manual procedures;
   - alerts resolved the same way each time (a restart, a cache clear, a manual scale-up), and
     events that show manual actions.
3. **Size each item:** how often (from the data), an estimate of time each (say how), hours per
   week, and what makes it grow (traffic, customers, partners, headcount, releases).
4. **Classify** against the six properties of toil (manual, repetitive, automatable, tactical,
   no lasting value, grows with the service). Items with lasting value aren't toil: say so.
5. **Rank** by hours per week, then by growth: toil that grows is the toil to fix first.
6. **Suggest the next step** for the top items, in order of preference: stop doing it (does
   anyone need it?); let people serve themselves; engineer it out of the system; automate it,
   one step up the scale from manual to autonomous, as shared, owned software.
7. **Total it:** estimated toil hours per week, and as a share of the team's time if team size
   is known, against the 50% cap Google's SRE teams use (labelled as Google's).
8. **Check the documentation:** runbooks for each manual task: a task without one is a quick win
   before anyone automates it. If something is missing, out of date or contradicts what you found,
   say so, and ask whether the team would like you to draft or update it, as a draft for them to
   review.

## Output

A Markdown toil log:

1. Summary: estimated toil per week, the top three items, and the biggest grower.
2. The toil log: task, frequency, time each, hours per week, grows with, evidence, and the
   suggested next step.
3. Items that looked like toil but have lasting value.
4. How the estimates were made, and an invitation to correct them with a one-week log.
5. Further reading: SRE book chapters 5 and 7; workbook chapter 6; Toil and automation,
   sessions 1 and 2.

Every output also has:

- **A Mermaid diagram:** a quadrant chart of the toil items by hours a
  week and growth, with a one-sentence description.
- **Next steps,** ranked: what, where, who by role, and why. Advice, not orders.
- **Documentation** to create or update, with an offer to draft it.

## Before you hand it over

- [ ] Every item has evidence and a stated way of estimating its time.
- [ ] Nothing about individuals.
- [ ] Ranked by hours, then growth; growth is named for each item.
- [ ] Suggestions start with "can we stop it?" before automation.
- [ ] Google's 50% cap is labelled as Google's.
- [ ] Every suggestion is a ranked next step: what, where, who by role, and why.
- [ ] The code and configuration were read as well as the telemetry, and any disagreement is noted.
- [ ] Other connected MCP servers and skills were used where they helped, and named.
- [ ] There's a Mermaid diagram, with a one-sentence description.
- [ ] Missing or out-of-date documentation is named, with an offer to draft it.
