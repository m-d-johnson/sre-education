# Scheduled job reviewer

Reviews a team's scheduled and batch jobs for the failures Google's SRE book warns about: runs that
overlap, jobs that aren't safe to run twice, runs missed without anyone noticing, many jobs starting
at the same minute, time-zone surprises, and jobs with no owner or no alert when they don't run.

## How to use it

Ask Claude Code in plain words. For example:

- "Review the paddock systems team's scheduled jobs."
- "The feeding schedule job ran twice last Sunday. What else could do that?"
- "We're adding a nightly export. What should it have from day one?"

It lists every job it finds with its real run history, flags the risky ones, and ranks the fixes.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **GitHub MCP**: job definitions and code.
- The **Datadog MCP**: run history and monitors.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A table of every scheduled job with runs expected against runs seen and the findings, details for
the risky ones, and ranked fixes.

Where they help, outputs also have a Mermaid diagram (a Gantt chart of a typical day, showing
overlaps and crowded start times), ranked next steps, and the documentation worth creating or
updating. It reads the code and configuration as well as logs and metrics, because telemetry doesn't
show everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- It finds jobs defined in the repositories it can read: jobs set up by hand elsewhere may be
  missed, and it says where it looked.
- Run history is only as good as what the jobs report to Datadog.
- It never runs, pauses or reschedules a job.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
