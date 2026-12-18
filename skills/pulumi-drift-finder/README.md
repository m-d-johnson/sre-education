# Pulumi drift finder

Finds where Datadog and the Pulumi that should define it disagree: prototypes left behind in
Datadog with no Pulumi, definitions in Pulumi that aren't live, and objects changed by hand so they
no longer match their code. It lists what to bring into Pulumi, what to delete and what to
reconcile, so the code stays the truth and the next deploy doesn't undo a fix.

## How to use it

Ask Claude Code in plain words, naming the team or service. For example:

- "Which of the bookings team's monitors and SLOs aren't in Pulumi?"
- "Check paddock-gate-api for drift, but leave out synthetics and anything tagged drift:ignore."
- "Only the SLOs for booking-api: has anyone changed one by hand?"

You choose the scope: by **team**, by **service**, by **Pulumi resource type** (include or
exclude), by **Datadog kind** (such as metric alert monitors, or time-slice SLOs), and by tag or
name pattern. The default is monitors and SLOs. To reuse a scope, copy
[`templates/scope.yml`](templates/scope.yml) to `.sre/pulumi-drift.yml` in your repository; the
skill reads it, and what you say in the conversation overrides it. It always says the final scope
back, with what each filter left out.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: monitors, SLOs and any other object types in scope.
- The **GitHub MCP**: the repositories with your Pulumi for Datadog.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A report of every object in scope as managed, drifted, prototype or missing, with the evidence;
each drifted field with its code and live values; and ranked recommendations, as specifications
for the Ámbar AI skill or the Backstage SLO generator.

Where they help, outputs also have a Mermaid diagram (a bar chart of objects by state), ranked
next steps, and the documentation worth creating or updating. It reads the code and configuration
as well as Datadog, because each comparison needs both, and it never writes to any tool: drafts
stay in the conversation.

## Limits

- Matching code to live objects is evidence, not certainty: each match is marked exact, likely or
  none for you to confirm.
- Values a Pulumi program computes at run time can't always be read from the code; it says which
  it couldn't compare.
- It never imports, refreshes, deploys, deletes or edits anything, and never names who changed an
  object.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
