# Runbook

Part of [SRE education](../../README.md): the curriculum's [Incident response](../../modules/incident-response/) and [Being on-call](../../modules/on-call/) modules teach what a runbook is for, and the [`playbook-writer`](../../skills/playbook-writer/) skill drafts one for a single alert. This package is the long-form template.

A toolkit for assembling operational incident response runbooks. It provides a structured markdown template with example content already filled in, so you can adapt it to your own services rather than starting from a blank page.

Each generated runbook contains **core sections** that every runbook should have (access, escalation, troubleshooting, rollback, resolution, post-incident actions, contacts) and **optional sections** that you include or remove depending on the service (regulatory requirements, disaster recovery, communication templates, and so on).

## Installation

From the root of a checkout of this repository:

```
pip install ./tools/runbook
```

Or, from `tools/runbook/`:

```
pip install .
```

Or, for development, with [uv](https://docs.astral.sh/uv/) (installs the locked dependencies
and the dev tools into `.venv`):

```
uv sync
```

To include the optional Datadog integration:

```
pip install "./tools/runbook[datadog]"
# or
uv sync --extra datadog
```

After installation, two CLI commands are available: `runbook-maker` and `runbook-builder`. If you installed with uv, prefix commands with `uv run` or activate the virtualenv first with `source .venv/bin/activate`.

## CLI usage

### `runbook-maker`

Non-interactive generator. Assembles a runbook with all optional sections included.

```
uv run runbook-maker -t "Payment Service Outage" -f runbook-payment-outage.md
```

```
Options:
  -t, --title       Runbook title (prompts interactively if not provided)
  -f, --filename    Output filename (prompts interactively if not provided)
  -a, --author      Author name (defaults to the current OS user)
  -o, --output-dir  Directory to write the runbook to (defaults to cwd)
  -d, --datadog     Also create the runbook as a Datadog notebook via the API
```

The `--datadog` flag creates the runbook as a Datadog notebook in addition to the markdown file. This requires the `datadog` extra and Datadog API credentials configured in your environment.

### `runbook-builder`

Interactive terminal UI. Prompts for a title and filename, then presents a checklist of optional sections where you can select which ones to include. Validates the output before writing.

```
uv run runbook-builder
```

```
Options:
  -o, --output-dir  Directory to write the runbook to (defaults to cwd)
  -a, --author      Author name (defaults to the current OS user)
```

The checklist uses arrow keys to navigate, space to toggle sections, `A` to toggle all, and enter to confirm.

## Library usage

The package can also be imported directly for use in scripts and automation.

```python
from pathlib import Path
from runbook import create_runbook

path = create_runbook(
    title="Payment Service Outage",
    filename="runbook-payment-outage.md",
    output_dir=Path("./runbooks"),
    author="Jane Smith",
)
```

See [API.md](API.md) for the full API reference with examples.

## Template structure

### Core sections

Every runbook includes these sections. They live in the base template and cannot be removed without editing `runbook/templates/base.md` directly.

| Section | Purpose |
|---------|---------|
| When To Use This Runbook | Scope, affected services, impact, and severity classification |
| Service Dependency Overview | Mermaid diagram showing upstream and downstream dependencies |
| Immediate Action | First steps to take before troubleshooting begins |
| Escalation Timeout Policy | When to escalate based on elapsed time |
| Contacts | Internal teams and third-party support contacts |
| Notifications | Slack channels, PagerDuty services, and update channels |
| Likely Causes | Common root causes for this type of incident |
| Known Issues and Caveats | Tribal knowledge from previous on-call engineers |
| Related Links | Dashboards, alerts, and log links |
| Troubleshooting | Step-by-step diagnostic procedures |
| Feature Flags and Kill Switches | Flags that can be toggled to mitigate without a deploy |
| Rollback Procedures | Step-by-step rollback instructions and caveats |
| Resolution | Fix instructions for each likely cause |
| Verification | How to confirm the service has recovered |
| Stakeholder Notifications | Who must be notified: leadership, major customers, legal |
| Post-Incident Actions | Checklist of tasks to complete after resolution |
| Access and Permissions | Pre-incident checklist: what access is needed and how to get it |

### Optional sections

Optional sections live in individual files under `runbook/templates/sections/`. They are automatically discovered and included by `runbook-maker`, or selectively included via the `runbook-builder` checklist. To remove a section from future runbooks, delete its file. To add a new section, create a new markdown file in the same directory.

| File | Section | Purpose |
|------|---------|---------|
| `010-regulatory-and-compliance-requirements.md` | Regulatory and Compliance Requirements | Regulator notification thresholds by country |
| `020-data-impact-assessment.md` | Data Impact Assessment | Checklist for determining if the DPO needs to be notified |
| `030-communication-templates.md` | Communication Templates | Pre-written messages for initial notification, updates, and resolution |
| `070-service-dependencies.md` | Service Dependencies | Detailed upstream and downstream dependency tables |
| `090-scheduled-maintenance-window.md` | Scheduled Maintenance Window | Preferred maintenance windows by region |
| `100-disaster-recovery-failover-procedures.md` | Disaster Recovery / Failover Procedures | DR strategy, failover steps, and fail-back instructions |
| `120-capacity-and-rate-limits.md` | Capacity and Rate Limits | Known resource limits and how to increase capacity |
| `130-runbook-change-log.md` | Runbook Change Log | Record of changes to the runbook itself |
| `140-customer-facing-status-page-guidance.md` | Customer-Facing Status Page Guidance | When and how to update the public status page |
| `150-on-call-handover-notes.md` | On-Call Handover Notes | Structured handover template for shift changes during an incident |
| `160-testing-and-validation-procedures.md` | Testing and Validation Procedures | How to verify the runbook is still accurate |
| `170-architecture-overview.md` | Architecture Overview | High-level description of the service for unfamiliar engineers |
| `190-related-runbooks.md` | Related Runbooks | Links to other runbooks that may be relevant |
| `200-glossary.md` | Glossary | Definitions of terms used in the runbook |

Numeric prefixes control the order sections appear in the assembled output. Gaps between numbers are intentional so that new sections can be inserted without renumbering existing files.

## Testing

```
uv run pytest
```

See [TESTING.md](TESTING.md) for details on what's covered and how to add tests.

## File structure

```
pyproject.toml                — Project and dependency configuration
uv.lock                       — Locked dependency versions (uv lock)
runbook/
  __init__.py                 — Public API
  maker.py                    — Non-interactive runbook generator
  builder.py                  — Interactive runbook builder with section selection
  templates/
    base.md                   — YAML frontmatter, table of contents, and core sections
    sections/
      010-*.md .. 200-*.md    — One file per optional section
tests/
  test_maker.py               — Tests for utilities, assembly, and creation
  test_builder.py             — Tests for discovery, filtering, and validation
```

## Customising the template

**Edit existing content.** The base template and every section file contain example content for a fictional service. Replace this with real service details, contacts, and procedures.

**Remove a section.** Delete its file from `runbook/templates/sections/`. The table of contents and assembled output will update automatically.

**Add a new section.** Create a new markdown file in `runbook/templates/sections/` starting with a `## Heading`. Use a numeric prefix to control where it appears in the output (e.g. `075-my-new-section.md`).

**Change core sections.** Edit `runbook/templates/base.md` directly. Core section TOC links are hardcoded in that file and will need to be updated manually if you rename or reorder them.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT
