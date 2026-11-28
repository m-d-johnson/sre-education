---
name: error-budget-digest
description: Writes a short, regular summary of a team's or domain's SLOs and error budgets from the Datadog MCP - budget left per service, how fast it's burning, the events that spent it matched to the deploys and incidents in GitHub and Datadog, and what the team's own error budget policy suggests - with an optional version for leaders that gives the questions worth asking rather than a ranking. Use when someone asks how a team's SLOs are doing, for a weekly or monthly error budget review, or whether there's room to ship a risky change. Read-only.
version: 1.1.0
---

# Error budget digest

The error budget is the shared rule that settles "features or reliability?". It only works if
people see it. This skill turns SLO data into a short digest: where each budget stands, what
spent it, and what the team agreed to do at this level, so the conversation starts from the same
facts.

## When to use it

- A weekly or monthly review of a team's or domain's SLOs.
- Before a risky release: is there budget for it?
- A leader asks how reliability is going in their area (Reliability for leaders, session 1).

Not for: designing SLOs (use Acme's SLI/SLO designer) or alert noise (use
`page-hygiene-reviewer`).

## What it needs

- **Required:** the team, domain or services, and the period (default: the last 7 days, within
  each SLO's own window).
- **Helpful:** the team's error budget policy, if it's written down. Ask for it. If there isn't
  one, describe the budget without prescribing actions, and suggest the team agrees one, based
  on the SLO policy on the Acme wiki.
- **MCP servers:** Datadog (SLOs, their status and error budget history, burn-rate alerts,
  incidents, events, deploy markers) and GitHub (deploys and merged pull requests, to match
  spending to changes).
- **Other tools:** check which other MCP servers and skills are connected, and use them where they
  add evidence or save the team work: a paging tool, a ticket tracker, chat, a documentation wiki,
  or the other skills in this collection. Say which you used. If one you'd need isn't connected, say
  what it would add.

## Ground rules

- **No league tables.** Never rank teams or services against each other by their SLOs. Targets
  differ for good reasons, and ranking makes teams set them too low.
- **Unspent budget is information, not virtue.** A budget always near 100% may mean the target is
  too loose or the team could move faster. Say so.
- **The policy is the team's.** Report what their policy says at this level; never invent
  consequences or prescribe actions they haven't agreed.
- **Read-only,** and **show the evidence** for every spend.
- **No names.**
- **Telemetry isn't the whole story.** Logs and metrics show what happened, not why, or what the
  system would do next time. Read the code and configuration too, through the GitHub MCP: the SLO
  definitions in Pulumi, to check each SLI measures what users experience, and the changes merged
  around each drop in the budget. Say where the code and the data disagree.
- **Make suggestions actionable.** Wherever you suggest something, make it a next step someone can
  take: what to change, where (the file, monitor or document), who by role, roughly how big, and why
  it's worth it. Rank them. They're suggestions for the team to decide on.
- **Draw it in Mermaid.** Diagrams help people see a system quickly. Use Mermaid, which renders in
  GitHub and most wikis: about 12 nodes at most, plain-word labels, never colour alone to carry
  meaning, and one sentence describing each diagram for anyone who can't see it.

## Steps

1. **List the SLOs** in scope, with target, window and type.
2. **For each, find:** budget remaining, burn rate now and over the period, and whether any
   burn-rate alert fired.
3. **Explain the spending:** match each significant drop in budget to deploys, incidents,
   dependency problems or traffic events, with links. Mark the unexplained ones.
4. **Read the policy:** what the team's policy says at the current level for each SLO (for
   example "over 50% spent: extra review for risky changes"). If there's no policy, skip this.
5. **Spot the outliers:** budgets nearly spent; budgets that never move (target possibly too
   loose); SLOs with no data or broken queries.
6. **Write the digest,** shortest first.
7. **Write the leaders' version** if asked: the overall picture in two sentences, and two or
   three questions worth asking ("Is there budget for the migration?", "Could the documents team
   move faster?"), with no ranking.
8. **Check the documentation:** the team's error budget policy and SLO documents; if there's no
   policy, suggest the team writes one with its product manager. If something is missing, out of
   date or contradicts what you found, say so, and ask whether the team would like you to draft or
   update it, as a draft for them to review.

## Output

A Markdown digest:

1. Headline: the one thing to know this period.
2. A table of SLOs: target, budget left, burn now, trend, and what the policy says.
3. What spent the budget: events with links, and the unexplained drops.
4. Outliers: nearly spent, never moving, broken.
5. Optional leaders' version: the picture, and the questions worth asking.
6. Further reading: SRE book chapter 3; workbook appendix B (an example policy); Service level
   objectives, session 2.

Every output also has:

- **A Mermaid diagram:** a pie chart of what spent the budget, by cause, with a one-sentence
  description.
- **Next steps,** ranked: what, where, who by role, and why. Advice, not orders.
- **Documentation** to create or update, with an offer to draft it.

## Before you hand it over

- [ ] No ranking or comparison of teams.
- [ ] Every spend is linked to evidence, or marked unexplained.
- [ ] Policy actions come from the team's own policy, never invented.
- [ ] Unspent budgets are described as information.
- [ ] No names.
- [ ] Every suggestion is a ranked next step: what, where, who by role, and why.
- [ ] The code and configuration were read as well as the telemetry, and any disagreement is noted.
- [ ] Other connected MCP servers and skills were used where they helped, and named.
- [ ] There's a Mermaid diagram, with a one-sentence description.
- [ ] Missing or out-of-date documentation is named, with an offer to draft it.
