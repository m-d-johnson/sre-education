# Runbook

A toolkit for assembling operational incident response runbooks. It provides a structured markdown template with example content already filled in, so you can adapt it to your own services rather than starting from a blank page.

Each generated runbook contains **core sections** that every runbook should have (scope, immediate actions, troubleshooting, resolution, contacts) and **optional sections** that you include or remove depending on the service (regulatory requirements, rollback procedures, disaster recovery, and so on).

## Quick start

```
python3 maker.py -t "Payment Service Outage" -f runbook-payment-outage.md
```

This produces a single markdown file with all sections assembled, ready to edit. The template is populated with a fictional example service so you can see what good content looks like before replacing it with your own.

## How it works

The template is split across multiple files so that sections can be maintained independently. When you run `maker.py`, it reads the base template, discovers all optional section files, assembles them into a single document with a generated table of contents, and writes the result.

### Core sections

Every runbook includes these sections. They appear in the base template and cannot be removed without editing `templates/base.md` directly.

| Section | Purpose |
|---------|---------|
| Service Dependency Overview | Mermaid diagram showing upstream and downstream dependencies |
| When To Use This Runbook | Scope, affected services, impact, and severity classification |
| Immediate Action | First steps to take before troubleshooting begins |
| Likely Causes | Common root causes for this type of incident |
| Troubleshooting | Step-by-step diagnostic procedures |
| Resolution | Fix instructions for each likely cause |
| Verification | How to confirm the service has recovered |
| Related Links | Dashboards, alerts, and log links |
| Notifications | Slack channels, PagerDuty services, and update channels |
| Contacts | Internal teams and third-party support contacts |
| Stakeholder Notifications | Who must be notified: leadership, major customers, legal |

### Optional sections

Optional sections live in individual files under `templates/sections/`. They are automatically discovered and included in every generated runbook. To remove a section from future runbooks, delete its file. To add a new section, create a new markdown file in the same directory.

| File | Section | Purpose |
|------|---------|---------|
| `010-regulatory-and-compliance-requirements.md` | Regulatory and Compliance Requirements | Regulator notification thresholds by country |
| `020-data-impact-assessment.md` | Data Impact Assessment | Checklist for determining if the DPO needs to be notified |
| `030-communication-templates.md` | Communication Templates | Pre-written messages for initial notification, updates, and resolution |
| `040-rollback-procedures.md` | Rollback Procedures | Step-by-step rollback instructions and caveats |
| `050-known-issues-and-caveats.md` | Known Issues and Caveats | Things previous on-call engineers learned the hard way |
| `060-post-incident-actions.md` | Post-Incident Actions | Checklist of tasks to complete after resolution |
| `070-service-dependencies.md` | Service Dependencies | Detailed upstream and downstream dependency tables |
| `080-escalation-timeout-policy.md` | Escalation Timeout Policy | When to escalate based on elapsed time |
| `090-scheduled-maintenance-window.md` | Scheduled Maintenance Window | Preferred maintenance windows by region |
| `100-disaster-recovery-failover-procedures.md` | Disaster Recovery / Failover Procedures | DR strategy, failover steps, and fail-back instructions |
| `110-feature-flags-and-kill-switches.md` | Feature Flags and Kill Switches | Flags that can be toggled to mitigate without a deploy |
| `120-capacity-and-rate-limits.md` | Capacity and Rate Limits | Known resource limits and how to increase capacity |
| `130-runbook-change-log.md` | Runbook Change Log | Record of changes to the runbook itself |
| `140-customer-facing-status-page-guidance.md` | Customer-Facing Status Page Guidance | When and how to update the public status page |
| `150-on-call-handover-notes.md` | On-Call Handover Notes | Structured handover template for shift changes during an incident |
| `160-testing-and-validation-procedures.md` | Testing and Validation Procedures | How to verify the runbook is still accurate |
| `170-architecture-overview.md` | Architecture Overview | High-level description of the service for unfamiliar engineers |
| `180-access-and-permissions.md` | Access and Permissions | What access is needed and how to get it |
| `190-related-runbooks.md` | Related Runbooks | Links to other runbooks that may be relevant |
| `200-glossary.md` | Glossary | Definitions of terms used in the runbook |

Numeric prefixes control the order sections appear in the assembled output. Gaps between numbers are intentional so that new sections can be inserted without renumbering existing files.

## File structure

```
maker.py                  — Runbook generator script
templates/
  base.md                 — YAML frontmatter, table of contents, and core sections
  sections/
    010-*.md .. 200-*.md  — One file per optional section
```

## Scripts

### `maker.py`

Assembles a runbook from the template files and writes it to disk.

```
usage: maker.py [-h] [--output-dir DIR] [--author NAME] [--title TITLE]
                [--filename FILE] [--datadog]

Options:
  -t, --title       Runbook title (prompts interactively if not provided)
  -f, --filename    Output filename (prompts interactively if not provided)
  -a, --author      Author name (defaults to the current OS user)
  -o, --output-dir  Directory to write the runbook to (defaults to cwd)
  -d, --datadog     Also create the runbook as a Datadog notebook via the API
```

The `--datadog` flag creates the runbook as a Datadog notebook in addition to the markdown file. This requires the `requests` library and Datadog API credentials configured in your environment.

## Customising the template

**Edit existing content.** The base template and every section file contain example content for a fictional service. Replace this with real service details, contacts, and procedures.

**Remove a section.** Delete its file from `templates/sections/`. The table of contents and assembled output will update automatically.

**Add a new section.** Create a new markdown file in `templates/sections/` starting with a `## Heading`. Use a numeric prefix to control where it appears in the output (e.g. `075-my-new-section.md`).

**Change core sections.** Edit `templates/base.md` directly. Core section TOC links are hardcoded in that file and will need to be updated manually if you rename or reorder them.

## Contributing

Contributions are welcome. Before submitting a pull request, please read the following guidelines.

### No proprietary information

This is a public repository. Do not include any proprietary information in your contributions. This means:

- **No real company names, service names, or product names.** Use fictional examples. The existing template uses invented services like `sol`, `lux`, and `moon` -- follow the same approach.
- **No real contact details.** Do not include real email addresses, phone numbers, Slack channels, or PagerDuty services. Use obvious placeholders (`support@example.com`, `+44 0000 000000`) or `[placeholder]` tokens.
- **No real infrastructure details.** Do not reference real AWS accounts, Kubernetes clusters, database names, internal URLs, or API keys.
- **No internal process details.** Keep procedures generic enough to be useful to any organisation. Do not describe workflows that are specific to your employer.
- **No customer names.** The fictional customer list in the template exists to demonstrate the format. Do not replace it with real customers.

If you are unsure whether something counts as proprietary, it probably does. Leave it out.

### Template content

- Example content should be realistic enough to be useful as a starting point but clearly fictional. Someone reading the template should immediately understand that the content needs to be replaced.
- Each optional section file must start with a `## Heading` on the first line. No YAML frontmatter, no `---` separators.
- Use a numeric prefix on section filenames to control ordering. Leave gaps in the numbering to make it easy to insert new sections later.
- Keep placeholder tokens in a consistent format: `` `[description]` `` for values the user must fill in.

### Code

- `maker.py` has no dependencies beyond the Python standard library (the `--datadog` flag requires `requests`, but the core functionality does not).
- Keep it that way. Do not add dependencies unless there is a strong reason.
- Generated output should be valid markdown that renders correctly on GitHub.
- If you change the assembly logic, verify that the output still matches expectations by generating a runbook and inspecting it.

## License

MIT
