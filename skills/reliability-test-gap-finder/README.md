# Reliability test gap finder

Finds the gaps between how a service can fail and what its tests check: dependency timeouts and
errors, retries, bad configuration, overload, rollback and recovery. It starts from the service's
failure modes and real incidents, and shows which a test would catch today and which would reach
production first.

## How to use it

Ask Claude Code in plain words. For example:

- "Would booking-api's tests catch the failures that matter?"
- "Last month's outage came from a bad config value. What else isn't tested?"
- "Which reliability tests should paddock-gate-api have before launch?"

It lists the failure modes, maps each to a test or a gap, and ranks the tests worth adding, with
illustrative sketches.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **GitHub MCP**: tests, CI workflows, code and postmortems.
- The **Datadog MCP**: incidents and what happened during them.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A table of failure modes with the test that catches each or the gap, the incidents a test would have
caught, and ranked tests to add with illustrative sketches.

Where they help, outputs also have a Mermaid diagram (a flowchart from each failure mode to its
test, with the gaps named), ranked next steps, and the documentation worth creating or updating. It
reads the code and configuration as well as logs and metrics, because telemetry doesn't show
everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- It reads tests; it doesn't run them, so "caught" means a test exists and CI runs it.
- Failure modes are a starting list: the team knows its service best and should add to it.
- It never writes tests into the repository.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
