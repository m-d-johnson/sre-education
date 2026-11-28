---
name: readiness-review-prep
description: Prepares a production readiness review for a service by checking the six readiness areas against real data from the Datadog and GitHub MCP servers - architecture, dependencies, capacity, SLOs and alerts, on-call and playbooks, release and rollback - and turning the gaps into "what happens when...?" questions ranked by risk to users. Use when a team is preparing a readiness review, a launch, or a handover, or asks "is this service ready for production?". Read-only; an aid to the conversation, never a sign-off.
version: 1.1.0
---

# Readiness review prep

A production readiness review is a conversation between people who want a service to work. Its
value comes from good questions. This skill does the preparation: it checks what it can from
real data, and turns what it finds into the questions worth spending the hour on.

## When to use it

- Before a readiness review, a launch, or a service changing hands.
- When a team asks "is this ready for production?" or "what are we missing?".
- To score a service against the six areas (Production readiness, session 1).

Not for: approving or blocking a launch. The review is the team's conversation; this prepares it.

## What it needs

- **Required:** the service (its Datadog `service` tag) and its GitHub repository.
- **Asked for if missing:** what's changing (a new service, a launch, a big change, a handover),
  and the failure that would hurt users most, in the team's words.
- **MCP servers:** Datadog (service map, APM, monitors, SLOs, dashboards, capacity metrics) and
  GitHub (CI and deploy configuration, playbooks, README, infrastructure code).
- **Acme's readiness checklist, if there is one.** Ask for it; otherwise use the six areas.
- **Other tools:** check which other MCP servers and skills are connected, and use them where they
  add evidence or save the team work: a paging tool, a ticket tracker, chat, a documentation wiki,
  or the other skills in this collection. Say which you used. If one you'd need isn't connected, say
  what it would add.

## Ground rules

- **An offer, not a gate.** Findings are questions and suggestions. Never say a service "fails"
  or "isn't allowed to launch".
- **Read-only.** Don't change anything or open tickets; offer drafts instead.
- **Ask "what happens when…?", not "have you got…?".** A yes/no question hides the gap.
- **Show the evidence** for every finding, and say what you couldn't check.
- **About systems, not people.** No names.
- **Don't invent Acme facts** (who signs off, the launch process): leave a marked gap.
- **Telemetry isn't the whole story.** Logs and metrics show what happened, not why, or what the
  system would do next time. Read the code and configuration too, through the GitHub MCP: the code
  and configuration behind the six areas: health checks, timeouts, retries, graceful shutdown,
  deploy and rollback settings, and resource limits. Say where the code and the data disagree.
- **Make suggestions actionable.** Wherever you suggest something, make it a next step someone can
  take: what to change, where (the file, monitor or document), who by role, roughly how big, and why
  it's worth it. Rank them. They're suggestions for the team to decide on.
- **Draw it in Mermaid.** Diagrams help people see a system quickly. Use Mermaid, which renders in
  GitHub and most wikis: about 12 nodes at most, plain-word labels, never colour alone to carry
  meaning, and one sentence describing each diagram for anyone who can't see it.

## Steps

1. **Scope.** Confirm the service, repository, what's changing, and the failure that worries the
   team most. Start there.
2. **Check the six areas from data:**
   - **Architecture:** components and single points of failure (one instance, one zone, one
     database), from the service map and infrastructure code.
   - **Dependencies:** what it calls, those services' SLOs if any, and whether the code sets
     timeouts and retry limits for them.
   - **Capacity:** peak traffic and saturation over 30 to 90 days, autoscaling limits, and
     headroom at peak.
   - **SLOs and alerts:** whether SLOs exist, have burn-rate alerts, and match what users feel;
     which monitors page.
   - **On-call and playbooks:** whether paging alerts link playbooks, and whether the playbooks
     exist and are current.
   - **Release and rollback:** how deploys happen (CI configuration), whether there's a canary or
     gradual rollout, how rollback works, and migrations that can't be undone.
3. **Score each area** 1 to 5 with a sentence of evidence. Be generous where the data is missing:
   say "couldn't check" rather than scoring low.
4. **Write the questions.** For each gap, a "what happens when…?" question, such as "What happens
   when the pricing service takes 10 seconds to answer?". Rank them by risk to users.
5. **Draft the agenda** for a one-hour review: the failure that worries the team most, then the
   top questions, then the areas, and the people to invite.
6. **Suggest first actions** for the likely findings, each specific and typed (prevent, detect,
   mitigate), for the team to rank after the review.
7. **Check the documentation:** the service's README, architecture notes, playbooks and on-call
   handover: a missing one is a readiness gap. If something is missing, out of date or contradicts
   what you found, say so, and ask whether the team would like you to draft or update it, as a draft
   for them to review.

## Output

A Markdown review pack:

1. Summary: the service, what's changing, scores by area, and the three biggest questions.
2. The six areas: score, evidence and gaps for each.
3. Questions for the review, ranked by risk to users.
4. A one-hour agenda, and who to invite (roles).
5. Suggested first actions, for the team to decide.
6. What couldn't be checked; Acme facts to fill in.
7. Further reading: SRE book chapter 32 and appendix B; Production readiness, sessions 1 and 2.

Every output also has:

- **A Mermaid diagram:** an architecture flowchart of the service, its dependencies and its users,
  with the gaps found named in the labels, with a one-sentence description.
- **Next steps,** ranked: what, where, who by role, and why. Advice, not orders.
- **Documentation** to create or update, with an offer to draft it.

## Before you hand it over

- [ ] Every score has evidence, or says "couldn't check".
- [ ] Gaps are written as "what happens when…?" questions, ranked by risk to users.
- [ ] Nothing reads as a pass, a fail or a sign-off.
- [ ] No names; Acme facts not found are marked as gaps.
- [ ] The agenda fits an hour.
- [ ] Every suggestion is a ranked next step: what, where, who by role, and why.
- [ ] The code and configuration were read as well as the telemetry, and any disagreement is noted.
- [ ] Other connected MCP servers and skills were used where they helped, and named.
- [ ] There's a Mermaid diagram, with a one-sentence description.
- [ ] Missing or out-of-date documentation is named, with an offer to draft it.
