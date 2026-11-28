# AI skills for SRE practice

Skills for [Claude Code](https://docs.claude.com/en/docs/claude-code) that help teams practise
what the [SRE education](../README.md) curriculum teaches: rehearsing incidents, writing
postmortems, keeping on-call sustainable, releasing safely and more. Each one reads real data
through the Datadog and GitHub MCP servers and drafts something a team can use, review and own.

They complement Acme's existing Observability audit and SLI/SLO designer: those design and
check monitoring; these help teams run, rehearse and learn.

## Install

You need Claude Code, with the **Datadog** and **GitHub** MCP servers connected (each skill's
README says which it uses). From the repository root:

```bash
npm run skills:install                    # every skill, for you (~/.claude/skills)
npm run skills:install -- --list          # what's available, and what's installed
npm run skills:install -- wheel-of-misfortune postmortem-drafter   # just these
npm run skills:install -- --project       # for this repository only
npm run skills:install -- --uninstall     # remove them
```

The skills are linked, not copied, so `git pull` updates them. Start a new Claude Code session
after installing.

## Use

Ask in plain words: Claude picks the skill that fits. You can also name it ("use the
postmortem-drafter skill"). Each skill asks for anything it needs that it can't find, and tells
you what it read.

| Skill | Version | What it does | Try saying |
| --- | --- | --- | --- |
| [wheel-of-misfortune](wheel-of-misfortune/) | 1.0.0 | Designs a realistic incident role-play for the team that owns a service, from its real deploys, dependencies, monitors and incidents | "Design a wheel of misfortune for quote-api" |
| [postmortem-drafter](postmortem-drafter/) | 1.0.0 | Drafts a blameless postmortem: timeline from Datadog and GitHub, impact, contributing factors and typed action items | "Draft a postmortem for yesterday's quote-api errors" |
| [page-hygiene-reviewer](page-hygiene-reviewer/) | 1.0.0 | Finds the noise in a team's pages, ranks it by pain, and drafts fixes such as burn-rate alerts in Pulumi | "Review the quotes team's pages from the last 30 days" |
| [readiness-review-prep](readiness-review-prep/) | 1.0.0 | Prepares a readiness review: checks the six areas against real data and writes ranked "what happens when…?" questions | "Prepare a readiness review for the new documents service" |
| [dependency-cascade-mapper](dependency-cascade-mapper/) | 1.0.0 | Maps a service's dependencies and what a slow one would do to it: timeouts, retries, breakers, pools | "Map quote-api's dependencies. What happens if each one gets slow?" |
| [release-risk-advisor](release-risk-advisor/) | 1.0.0 | A second pair of eyes on a pull request or release: what's hard to undo, a rollback signal, a safer shape | "How risky is this pull request?" |
| [capacity-campaign-planner](capacity-campaign-planner/) | 1.0.0 | Plans capacity for a peak, campaign or launch: forecast, headroom with N+2, dependencies, load-test brief | "Marketing expects double the quotes for a week. Will quote-api cope?" |
| [on-call-health-digest](on-call-health-digest/) | 1.0.0 | Measures how sustainable a rotation is: pages per shift, night pages, repeat causes, trend, and the fixes that help most | "How was the quotes team's on-call last month?" |
| [playbook-writer](playbook-writer/) | 1.0.0 | Writes or reviews a one-screen playbook for a paging alert, from the monitor, its history and the code | "Write a playbook for the quote-api error rate monitor" |
| [incident-commander-copilot](incident-commander-copilot/) | 1.0.0 | Keeps the incident state, timeline and updates current, and answers "what changed?", so the commander can coordinate | "We have an incident on quote-api. Help me coordinate" |
| [incident-pattern-analyst](incident-pattern-analyst/) | 1.0.0 | Tags many incidents the same way and finds what repeats, where error budget went, and which actions are still open | "What kept causing the claims domain's incidents last quarter?" |
| [error-budget-digest](error-budget-digest/) | 1.0.0 | Summarises SLOs and error budgets: what's left, what spent it, and what the team's own policy says | "Error budget digest for the quotes team, last week" |
| [toil-finder](toil-finder/) | 1.0.0 | Finds repeated manual work, builds a toil log ranked by hours and growth, and suggests the next step for each | "Find the quotes team's toil from the last 90 days" |
| [data-pipeline-slo-designer](data-pipeline-slo-designer/) | 1.0.0 | Designs freshness, completeness and correctness SLOs for a pipeline or dataset, with draft Pulumi | "Design SLOs for the nightly renewal pricing pipeline" |
| [game-day-planner](game-day-planner/) | 1.0.0 | Plans a safe game day or restore drill: hypothesis, smallest blast radius, stop button, what to watch | "Plan a restore drill for the policy documents database" |
| [try-it-this-week-coach](try-it-this-week-coach/) | 1.0.0 | Makes a session's "Try it this week" task concrete with your own data, then quizzes you a week later | "Help me with this week's task from Being on-call, session 1" |

## What every skill promises

- **AI drafts; you decide.** Skills draft. People review, change and own the result.
- **Read-only.** Skills read data; they don't change production, monitors, code or tickets.
  Anything that would change something comes as a draft (a pull request, Pulumi, a document)
  for a person to review and apply.
- **Advise, never gate.** Findings are suggestions with reasons, not approvals or blocks.
- **Blameless.** No individual names in what they produce. Findings are about systems.
- **Show the evidence.** Every claim says where it came from: the monitor, dashboard, commit or
  query. Where data is missing, the skill says so and marks its assumptions.
- **Mind the data.** No customer data or personal details in outputs: logs and traces are
  summarised, and anything sensitive is removed.
- **Point to the learning.** Outputs link to the curriculum session that explains the practice.

## Versions

Each skill has its own [semantic version](https://semver.org), in its `SKILL.md` front matter
and its `CHANGELOG.md`:

- **Patch** (1.0.**1**): wording and clarifications. Same behaviour.
- **Minor** (1.**1**.0): new steps, checks or output sections. Existing use still works.
- **Major** (**2**.0.0): different inputs, output format or behaviour. Say what changed and why.

Update the version in `SKILL.md`, add a `CHANGELOG.md` entry, and update the table above, in the
same change. `npm run check` fails if they disagree.

## Write or change a skill

Each skill is a folder, `skills/<name>/`:

| File | For | What's in it |
| --- | --- | --- |
| `SKILL.md` | Claude | Front matter (`name`, `description`, `version`), then the sections below, in order |
| `README.md` | People | What it's for, `## How to use it`, what it needs, what it produces, limits |
| `CHANGELOG.md` | Everyone | Versions, newest first |
| `templates/` | Optional | Output templates the skill fills in |

`SKILL.md` sections, in order: **When to use it** (and when not), **What it needs**, **Ground
rules**, **Steps**, **Output**, **Before you hand it over** (a quality checklist). The
`description` says what the skill does and "Use when…": it's how Claude decides to use it.

Write the same way as the curriculum: British English, plain words, persuasive not mandating,
blameless, inclusive (see the root [`AGENTS.md`](../AGENTS.md)). Name MCP *capabilities* ("the
Datadog MCP's monitor search"), not exact tool names, which vary between installations. Never
invent Acme facts: where a skill needs one (a channel, a policy), it asks.

Check before committing:

```bash
npm run check:skills   # structure, versions and the index, then markdown lint
npm run check          # everything, as CI does
```
