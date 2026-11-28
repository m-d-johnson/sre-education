---
name: postmortem-drafter
description: Drafts a blameless postmortem for an incident from what really happened, building the timeline from Datadog monitors, events and metrics and GitHub deploys and changes, then writing the impact, contributing factors, what went well, where we got lucky and action items (prevent, detect, mitigate). Use when someone asks for a postmortem, incident review, incident write-up or retrospective, or to make an existing postmortem blameless. Read-only; the team edits and owns the draft.
version: 1.1.0
---

# Postmortem drafter

A postmortem is how a team learns from an incident without blaming anyone: what happened, why
the system allowed it, and what will change. The hardest part to start is the timeline; this
skill builds it from the data, drafts the rest, and leaves the judgement to the team.

## When to use it

- After an incident, to start the postmortem (ideally within a few days, while it's fresh).
- To turn incident notes or a chat export into a structured postmortem.
- To review an existing postmortem for blameful language and weak action items.

Not for: running a live incident (use `incident-commander-copilot`), or analysing many incidents
at once (use `incident-pattern-analyst`).

## What it needs

- **Required:** which incident: a time window and the affected service, or a link to the
  incident, its alert or its notes.
- **Helpful:** the incident document or channel export, if the team kept one, and who the
  postmortem is for (the team, or a wider audience).
- **MCP servers:** Datadog (monitors that fired, events, metrics, SLOs and their error budget)
  and GitHub (deploys, merged pull requests, config changes, reverts in the window).
- **Acme's template, if there is one.** Ask for it, or use `templates/postmortem.md`.
- **Other tools:** check which other MCP servers and skills are connected, and use them where they
  add evidence or save the team work: a paging tool, a ticket tracker, chat, a documentation wiki,
  or the other skills in this collection. Say which you used. If one you'd need isn't connected, say
  what it would add.

## Ground rules

- **Blameless.** Write about systems, not people. No names: use roles ("the on-call engineer",
  "the incident commander"). Ask what made a mistake easy and hard to catch, never who made it.
- **"Human error" is never a root cause.** Look for the contributing factors behind it: missing
  validation, confusing tools, no staged rollout, an alert that didn't fire.
- **Draft, don't decide.** Mark anything you inferred rather than saw, and leave the conclusions
  for the team to confirm in the postmortem meeting.
- **Read-only.** Don't create tickets, edit documents or post anything. Offer drafts instead.
- **No customer or personal data.** Summarise logs; never copy identifiers or payloads.
- **Show the evidence.** Every timeline entry and every claim about impact cites its source.
- **Don't invent Acme facts:** severity levels, triggers or where postmortems are published.
  Leave a marked gap if you can't find them.
- **Telemetry isn't the whole story.** Logs and metrics show what happened, not why, or what the
  system would do next time. Read the code and configuration too, through the GitHub MCP: the change
  that triggered the incident and the code around it, to explain why it failed, not only that it
  did. Say where the code and the data disagree.
- **Make suggestions actionable.** Wherever you suggest something, make it a next step someone can
  take: what to change, where (the file, monitor or document), who by role, roughly how big, and why
  it's worth it. Rank them. They're suggestions for the team to decide on.
- **Draw it in Mermaid.** Diagrams help people see a system quickly. Use Mermaid, which renders in
  GitHub and most wikis: about 12 nodes at most, plain-word labels, never colour alone to carry
  meaning, and one sentence describing each diagram for anyone who can't see it.

## Steps

1. **Pin down the incident.** Confirm the service, the start and end times (first symptom to
   full recovery), and the severity if one was declared. Ask only for what you can't find.
2. **Build the timeline from data.** Start 24 hours before the first symptom, to catch the
   change that might have triggered it:
   - Datadog: monitors that fired and recovered, events, deploy markers, SLO burn, and the key
     metrics (errors, latency, traffic, saturation) at each turning point;
   - GitHub: deploys, merged pull requests, config changes and reverts in the window;
   - the incident notes, if given: when it was detected, declared, escalated, mitigated,
     resolved, and what the responders tried.
   Note the four times that matter: **first symptom, detection, mitigation, resolution**.
3. **Measure the impact,** in terms users would recognise: what failed for whom, for how long,
   how many requests or users, and how much error budget it used.
4. **Find the contributing factors.** Usually several. For each: the trigger, why the system
   allowed it, why it wasn't caught sooner, and what made recovery slower or faster. Mark each
   as seen in the data or inferred.
5. **Note what went well and where we got lucky.** Both are easy to skip and worth the most.
6. **Draft action items.** Each is specific, has a type (**prevent**, **detect** or
   **mitigate**), a suggested owner role, and a priority by risk to users. Aim for a mix of the
   three types, and leave owners' names and dates for the team.
7. **Check the language.** Rewrite any sentence about a person into one about the system.
8. **Write the draft** with `templates/postmortem.md`, and list the questions the team should
   answer in the postmortem meeting.
9. **Check the documentation:** the playbooks, READMEs and architecture notes the incident showed to
   be missing or wrong: each one becomes an action item. If something is missing, out of date or
   contradicts what you found, say so, and ask whether the team would like you to draft or update
   it, as a draft for them to review.

## Output

One Markdown document, following Acme's template if given, otherwise `templates/postmortem.md`:

1. Summary (two or three sentences anyone can read).
2. Impact, with numbers and the error budget used.
3. Timeline, with sources, and the four key times.
4. Contributing factors, marked seen or inferred.
5. What went well; where we got lucky.
6. Action items: what, type, suggested owner role, priority.
7. Questions for the postmortem meeting.
8. Evidence and gaps: what was read, and what couldn't be found.

When reviewing an existing postmortem instead, return the same document with suggested edits,
and a short list of blameful sentences and weak actions, each with a rewrite.

Every output also has:

- **A Mermaid diagram:** a timeline of the incident, and a flowchart of its contributing
  factors, with a one-sentence description.
- **Next steps,** ranked: what, where, who by role, and why. Advice, not orders.
- **Documentation** to create or update, with an offer to draft it.

## Before you hand it over

- [ ] No names anywhere, and no sentence blames a person.
- [ ] Every timeline entry has a time and a source.
- [ ] Impact is in user terms, with numbers and the error budget used.
- [ ] Contributing factors go beyond the trigger, and none of them is "human error".
- [ ] Action items are specific, typed (prevent, detect, mitigate) and prioritised.
- [ ] Inferences are marked, and open questions are listed for the team.
- [ ] No customer data; Acme facts not found are marked as gaps.
- [ ] Every suggestion is a ranked next step: what, where, who by role, and why.
- [ ] The code and configuration were read as well as the telemetry, and any disagreement is noted.
- [ ] Other connected MCP servers and skills were used where they helped, and named.
- [ ] There's a Mermaid diagram, with a one-sentence description.
- [ ] Missing or out-of-date documentation is named, with an offer to draft it.
