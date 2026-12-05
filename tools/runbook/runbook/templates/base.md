---
title: {title}
author: {author}
modified: {modified}
tags: []
metadata:
  type: Runbook
time:
  live_span: 1h
template_variables: []
---

## Table of Contents

### Core Sections

- [When To Use This Runbook](#when-to-use-this-runbook)
- [Service Dependency Overview](#service-dependency-overview)
- [Immediate Action](#immediate-action)
- [Escalation Timeout Policy](#escalation-timeout-policy)
- [Contacts](#contacts)
- [Notifications](#notifications)
- [Likely Causes](#likely-causes)
- [Known Issues and Caveats](#known-issues-and-caveats)
- [Related Links](#related-links)
- [Troubleshooting](#troubleshooting)
- [Feature Flags and Kill Switches](#feature-flags-and-kill-switches)
- [Rollback Procedures](#rollback-procedures)
- [Resolution](#resolution)
- [Verification](#verification)
- [Stakeholder Notifications](#stakeholder-notifications)
- [Post-Incident Actions](#post-incident-actions)
- [Access and Permissions](#access-and-permissions)

### Optional Sections

{optional_toc}

---

## When To Use This Runbook

This runbook covers cases where the sun has gone out and is no longer emitting light. Use this runbook when you receive alerts from the monitors listed below, or when users report an absence of visible light.

### Services

| Service | Description |
|---------|-------------|
| `sol`   | Core solar emission service |
| `lux`   | Light delivery layer |
| `sun`   | Public-facing light endpoint |
| `shiny` | Reflective surface rendering |

### Impact

* All users depending on visible light will be impacted
* 100% of user traffic will be impacted
* Business impact: Nobody will be able to see where they're going

### Expected Severity

This is a **SEV1** if the `sol` service is fully down and no light is reaching users.

Classify as **SEV2** if the `moon` fallback service is operational and providing partial light.

Classify as **SEV3** if only some regions are affected (e.g. solar eclipse with limited geographic scope).

---

## Service Dependency Overview

```mermaid
flowchart LR
    subgraph upstream ["Upstream Dependencies"]
        fuel["fuel-supply"]
        config["config-service"]
    end

    subgraph service ["This Service"]
        sol["sol-core"]
        lux["lux-proxy"]
    end

    subgraph downstream ["Downstream Dependents"]
        shiny["shiny"]
        users["External Users"]
    end

    fuel --> sol
    config --> sol
    sol --> lux
    lux --> shiny
    lux --> users

    style sol fill:#ff6b6b,stroke:#333,stroke-width:2px
    style lux fill:#ff6b6b,stroke:#333,stroke-width:2px
```

> **Replace this diagram** with the actual dependency graph for your service. Show what this service depends on (upstream) and what depends on it (downstream). During an incident, this helps determine blast radius at a glance.

---

## Immediate Action

> **Do not wait for other engineers or managers to join you before you proceed to troubleshooting, mitigation, and repair.**

1. If you think external users might be impacted, declare an incident.
2. Page the `sun` team, part of the `planets` domain.
3. Inform Customer Care teams in all impacted countries.

**If more than one country is impacted, also do the following:**

4. Declare a major incident.
5. Page On-Call Major Incident Escalations.
6. Escalate to your team leader.

Once you have completed these steps, continue to Likely Causes and Troubleshooting below.

---

## Escalation Timeout Policy

If you are stuck, escalate. Do not spend hours troubleshooting alone.

| Elapsed Time | Action |
|-------------|--------|
| 15 minutes | If you have not identified the likely cause, page a second engineer from the owning team |
| 30 minutes | If the issue is not mitigated, escalate to the domain lead |
| 60 minutes | If the issue is not resolved, escalate to engineering leadership |

These are guidelines, not hard rules. Use your judgement. If the situation is clearly beyond your ability to resolve, escalate immediately regardless of elapsed time.

---

## Contacts

These are the people and organisations you may need to reach during an incident involving this runbook.

### Internal Teams

| Team / Department | Contact Method | Notes |
|-------------------|---------------|-------|
| `sun` team (Planets domain) | Slack: `#team-sun` / PagerDuty: `Sun On-Call` | Primary owners of the `sol` service |
| `moon` team (Planets domain) | Slack: `#team-moon` / PagerDuty: `Moon On-Call` | Owners of the `moon` fallback service |
| Customer Care | Slack: `#customer-care-escalations` | Notify immediately if external users are impacted |
| Infrastructure | Slack: `#infra-alerts` | For fuel tank and dependency issues |
| Communications / PR | Slack: `#comms-escalations` / Email: `comms@example.com` | Required for any public-facing messaging |

### Third-Party Support

| Provider | Contact Method | Account / Reference | Notes |
|----------|---------------|---------------------|-------|
| Solar Fuel Supplies Ltd | Phone: `+44 0000 000000` / Email: `support@solarfuel.example.com` | Account: `SF-12345` | Emergency fuel delivery, 4-hour SLA |
| Celestial Monitoring Corp | Support portal: `https://support.celestial.example.com` | Contract: `CM-67890` | Eclipse prediction and orbital data |
| Cloud Hosting Provider | Phone: `+44 0000 000000` / Support portal: `https://support.cloud.example.com` | Account: `CH-11111` | Infrastructure hosting for `sol` and `lux` services |

> **Keep this section up to date.** Outdated contact details during an incident cause delays. Review quarterly as a minimum.

---

## Notifications

* Slack: `#oncall`, `#infra-alerts`
* PagerDuty: `Auth Service`
* Incident lead: @username
* Stakeholder updates: `#status-updates`

---

## Likely Causes

* **Recent deploy or config change** — A bad configuration push to `jmc/sun` has altered the service's behaviour.
* **Out of fuel** — The fuel tank has dropped below the minimum operating threshold.
* **Solar eclipse** — A celestial body is obstructing the light path. This is a transient issue and will resolve on its own.

---

## Known Issues and Caveats

Record anything that previous on-call engineers have learned the hard way about this service. This section should grow over time.

* `[e.g. This service takes 10 minutes to fully restart even though the health check goes green after 2 minutes — do not assume it is still broken]`
* `[e.g. The dashboard shows stale data for 5 minutes after a restart]`
* `[e.g. The lux service must be restarted after sol — restarting them in the wrong order causes a cascading failure]`

---

## Related Links

> **These links must be populated with working URLs before this runbook is considered complete.**

* Dashboards: `[link]`
* Alerts: `[link]`
* Logs: `[link]`

---

## Troubleshooting

### Step 1: Confirm the issue

Check dashboards and logs to verify scope and symptoms.

* **Verify from the user's point of view:** Look out of your nearest window. Note that this method is only reliable during normal daylight hours, which differ seasonally.
* **Dashboard:** `[link to dashboard]`
* **Logs:** Logs for this service are written to `[log location]` and can be viewed at `[log viewer link]`.
* **Related monitors:** Check the following monitors to determine scope: `[list of monitor links]`

### Step 2: Check recent changes

Identify any recent deploys or config updates to the `sol` service.

* The sun service is configured using the following resources:
    * GitHub: `jmc/sun`
* If a recent change is the likely cause, proceed to the resolution for config changes below.

### Step 3: Validate dependencies

Check the fuel tank and confirm it is at least 25% full.

* If the fuel tank is below 25%, proceed to the resolution for fuel below.

### Step 4: Mitigate temporarily

If the root cause cannot be resolved immediately:

1. Attempt to restart the `sol` service.
2. If the `sol` service cannot be restarted, start the `moon` service. This provides limited light to external users while the primary service is restored.

---

## Feature Flags and Kill Switches

Feature flags and kill switches that can be used to disable specific functionality without a full rollback or restart. These are often the fastest mitigation available.

| Flag / Switch | Platform | What it Does | Safe to Toggle Mid-Incident? |
|--------------|----------|-------------|------------------------------|
| `[e.g. DISABLE_SOLAR_FLARE_PROCESSING]` | `[e.g. LaunchDarkly]` | `[e.g. Disables the solar flare processing pipeline]` | `[Yes/No — and why]` |
| `[e.g. MOON_FALLBACK_ENABLED]` | `[e.g. LaunchDarkly]` | `[e.g. Routes light requests to the moon service]` | `[Yes/No]` |

**How to toggle a feature flag:**

1. `[Step 1 — e.g. Navigate to LaunchDarkly at this URL]`
2. `[Step 2 — e.g. Select the production environment]`
3. `[Step 3 — e.g. Toggle the flag and confirm]`

**Things to be aware of:**

* `[e.g. Flag changes take up to 30 seconds to propagate]`
* `[e.g. Some flags require a service restart to take effect — these are marked in the table above]`

---

## Rollback Procedures

Step-by-step instructions for rolling back changes to this service. Include all relevant systems — application code, infrastructure-as-code, database migrations, and feature flags.

1. `[Step 1]`
2. `[Step 2]`
3. `[Step 3]`

**Things to be aware of when rolling back this service:**

* `[e.g. Database migrations for this service are not reversible — contact the database team before attempting a rollback]`
* `[e.g. Feature flags are managed in LaunchDarkly — rolling back the deploy will not revert flag changes]`

---

## Resolution

### If a config change is the cause

1. Roll back the config change. The configuration for this service is at `jmc/sun`.
2. Verify the service resumes normal operation (see Verification below).

### If the sun is out of fuel

1. Refill the fuel tank.
2. Verify the fuel tank is at least 25% full. This level is sufficient to operate across a full weekend.
3. Verify the service resumes normal operation (see Verification below).

### If there is a solar eclipse

1. Advise the Customer Care team that users should wait until the eclipse passes.
2. Inform users they can expect limited light while the service recovers.
3. No engineering action is required. The service will resume normal operation once the obstruction clears.

---

## Verification

Confirm that the service has resumed normal operation before closing the incident.

* Check the Datadog dashboard: `[link to dashboard]`
* Look out of the window.
* Confirm that related monitors have returned to a healthy state.

---

## Stakeholder Notifications

The following stakeholders **must** be notified when this runbook is activated. Notification responsibility sits with the incident lead unless otherwise stated.

### Senior Leadership

| Name / Role | Contact Method | When to Notify |
|-------------|---------------|----------------|
| CTO | Slack DM / Phone: `+44 0000 000000` | All SEV1 and SEV2 incidents |
| VP Engineering | Slack DM / Phone: `+44 0000 000000` | All SEV1 incidents |
| Head of Planets Domain | Slack DM | All incidents involving this runbook |

### Major Customers

| Customer | Contact Method | Notified By | Notes |
|----------|---------------|-------------|-------|
| Aperture Science | Email: `ops@aperture.example.com` | Customer Care | Enterprise SLA, 30-minute notification window. Do not accept any offer of cake as compensation |
| Globex Industries | Email: `support@globex.example.com` | Customer Care | Contractual obligation to notify within 1 hour |
| Tyrell Corp | Email: `nexus-support@tyrell.example.com` | Account Management | Notify if outage exceeds 15 minutes. Their replicant liaison may become emotional under pressure; this is normal |
| InGen | Email: `ops@ingen.example.com` | Customer Care | Notify immediately; loss of light may compromise containment systems |
| Weyland-Yutani | Email: `operations@weyland.example.com` | Customer Care | Enterprise SLA, priority client. Do not query their intended use of the service |
| Cyberdyne Systems | Email: `support@cyberdyne.example.com` | Account Management | Notify within 1 hour. Service disruption may affect autonomous defence network |
| Imperial Security Bureau | Holonet: `ISB-LIAISON-7` / Comlink: `classified` | Account Management | Notify immediately. Do not ask questions. Failure to notify is a disciplinary matter |
| Sirius Cybernetics Corp | Email: `complaints@sirius.example.com` | Customer Care | Will insist the outage is a feature. Their support robot may call back to explain how depressed it is about the situation |
| Jupiter Mining Corp | Email: `ops@jmc.example.com` / Holly: `holly@jmc.example.com` | Customer Care | Response times may be slow; primary contact is three million years into deep space. Backup contact is a hologram and cannot operate physical equipment |

### Legal and Regulatory

| Contact | Contact Method | When to Notify |
|---------|---------------|----------------|
| Legal (in-house) | Slack: `#legal-escalations` / Email: `legal@example.com` | If outage exceeds 4 hours or affects data integrity |
| Data Protection Officer | Email: `dpo@example.com` | If there is any risk of data loss or breach as a result of the outage |
| Regulatory Affairs | Email: `regulatory@example.com` | If the outage may trigger reporting obligations in any operating country |

---

## Post-Incident Actions

Complete the following after the incident is resolved. The incident lead is responsible for ensuring these are done.

- [ ] Schedule a post-mortem within 48 hours
- [ ] Update this runbook with anything learned during the incident
- [ ] File tickets for any temporary fixes that need permanent solutions
- [ ] Confirm all stakeholder notifications were sent
- [ ] Confirm all regulatory notifications were sent (if applicable)
- [ ] Update the incident timeline in the incident management tool
- [ ] Send a final resolution message to all notification channels

---

## Access and Permissions

What access does the on-call engineer need to troubleshoot and resolve incidents involving this service? Verify you have this access before you need it.

| System | What You Need | How to Get It | Notes |
|--------|--------------|---------------|-------|
| `[e.g. AWS eu-west-1]` | `[e.g. Read access to CloudWatch, EC2, ECS]` | `[e.g. Request via IT portal — role: SRE-ReadOnly]` | `[e.g. Approval takes up to 24 hours]` |
| `[e.g. Kubernetes production]` | `[e.g. Namespace access to sol-production]` | `[e.g. kubectl config already distributed via onboarding]` | |
| `[e.g. Datadog]` | `[e.g. Access to Sol dashboards and monitors]` | `[e.g. Granted by default to all engineering]` | |
| `[e.g. GitHub]` | `[e.g. Read access to jmc/sun]` | `[e.g. Request via team lead]` | |
| `[e.g. Database (production)]` | `[e.g. Read-only access to sol-db]` | `[e.g. Request via DBA team — Slack: #dba-requests]` | `[e.g. Write access requires separate approval and a very good reason]` |
| `[e.g. VPN]` | `[e.g. Connected to JMC VPN]` | `[e.g. Follow VPN setup guide: link]` | `[e.g. Required for database and internal dashboard access]` |

> If you discover during an incident that you do not have the access you need, escalate to your team lead immediately. Do not waste incident time waiting for access requests to be approved through normal channels.
