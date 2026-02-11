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
