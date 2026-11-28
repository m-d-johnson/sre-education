---
name: release-risk-advisor
description: Reviews a pull request or a planned release for reliability risk using the GitHub and Datadog MCP servers - changes that are hard to roll back (schema migrations, data rewrites), configuration and feature flag changes, risky dependency upgrades, missing gradual rollout - and suggests how to make it safer, which metric should trigger a rollback, and what the service's error budget allows right now. Use when someone asks whether a change is risky, how to roll it out safely, or for a release review. Advice only, never an approval.
version: 1.0.0
---

# Release risk advisor

Most outages start with a change. The safest releases are small, gradual and easy to undo. This
skill reads a change the way an experienced reviewer would, asks "how would we know it's bad,
and how fast could we undo it?", and suggests how to make the release boring.

## When to use it

- Before merging or releasing a change someone is unsure about.
- When a change includes a migration, a config change, a feature flag or a big upgrade.
- To plan the rollout of a launch (Releasing safely, session 2).

Not for: approving or blocking a release. Teams decide; this is a second pair of eyes.

## What it needs

- **Required:** the pull request (or a list of them, or a release tag range).
- **Helpful:** the service it deploys to, if not obvious from the repository.
- **MCP servers:** GitHub (the diff, files, CI and deploy configuration) and Datadog (the
  service's SLOs and error budget, recent deploys and how they went, its key metrics).

## Ground rules

- **Advice, never approval.** Don't say "approved", "rejected" or "must". Say what the risk is,
  why, and what would reduce it.
- **Read-only.** Don't comment on the pull request, change labels or merge anything unless the
  person explicitly asks you to post the review; then post it as a comment, and nothing more.
- **Proportionate.** A small, well-tested change needs a short answer. Don't invent risk.
- **About the change, not the author.** No names; no judgements of people.
- **Show the evidence:** the file and lines behind every risk.

## Steps

1. **Read the change:** what it touches, its size, and whether it's covered by tests.
2. **Look for the risky kinds of change:**
   - **Hard to undo:** schema migrations (dropping or renaming columns, changing types), data
     rewrites or backfills, changes to message or event formats. Suggest "expand, then contract":
     add the new, move to it, remove the old in a later release.
   - **Configuration:** timeouts, limits, feature flags, environment settings. Config breaks
     production as easily as code; check it's validated and rolled out gradually.
   - **Dependencies:** major upgrades, especially of clients, frameworks or the runtime.
   - **Blast radius:** shared libraries, platform code, or anything many services use.
   - **Rollout:** whether the deploy configuration uses a canary or gradual rollout, and how
     rollback works for this service.
3. **Check the context in Datadog:** the error budget left (plenty: room for risk; nearly spent:
   suggest smaller steps or waiting), and how recent deploys of this service went.
4. **Suggest the rollback signal:** the metric that would show the release is bad (usually the
   service's SLI), the threshold, and how quickly it would show.
5. **Suggest a safer shape,** if there's a real risk: split the change, put it behind a flag,
   canary it, expand then contract, or deploy at a quieter time.
6. **Write the advice,** shortest first: a one-line verdict in plain words (for example "low risk:
   small, tested, easy to roll back"), then the details.

## Output

A short Markdown review:

1. One line: the overall risk (low, medium, high) and why.
2. Risks found, each with the file, why it matters, and what would reduce it.
3. The rollback signal: metric, threshold, and how soon it would show.
4. The error budget now, and what that suggests for timing.
5. A suggested rollout plan for medium and high risk.
6. Further reading: SRE book chapter 8; workbook chapter 16; Releasing safely, sessions 1 and 2.

## Before you hand it over

- [ ] The length matches the risk: low-risk changes get a few lines.
- [ ] Every risk cites the file and says what would reduce it.
- [ ] There's a concrete rollback signal.
- [ ] Nothing reads as an approval or a block, and nothing was posted unless asked.
- [ ] No names or judgements of the author.
