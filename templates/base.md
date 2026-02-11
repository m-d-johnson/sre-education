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

- [Service Dependency Overview](#service-dependency-overview)
- [When To Use This Runbook](#when-to-use-this-runbook)
- [Immediate Action](#immediate-action)
- [Likely Causes](#likely-causes)
- [Troubleshooting](#troubleshooting)
- [Resolution](#resolution)
- [Verification](#verification)
- [Related Links](#related-links)
- [Notifications](#notifications)
- [Contacts](#contacts)
- [Stakeholder Notifications](#stakeholder-notifications)

### Optional Sections

{optional_toc}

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

## Likely Causes

* **Recent deploy or config change** — A bad configuration push to `jmc/sun` has altered the service's behaviour.
* **Out of fuel** — The fuel tank has dropped below the minimum operating threshold.
* **Solar eclipse** — A celestial body is obstructing the light path. This is a transient issue and will resolve on its own.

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

## Related Links

> **These links must be populated with working URLs before this runbook is considered complete.**

* Dashboards: `[link]`
* Alerts: `[link]`
* Logs: `[link]`

---

## Notifications

* Slack: `#oncall`, `#infra-alerts`
* PagerDuty: `Auth Service`
* Incident lead: @username
* Stakeholder updates: `#status-updates`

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

> **Keep this section up to date.** Outdated contact details during an incident cause delays. Review quarterly as a minimum.
