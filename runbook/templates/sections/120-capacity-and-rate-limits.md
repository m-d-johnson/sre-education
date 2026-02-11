## Capacity and Rate Limits

Known capacity limits for this service and what happens when they are exceeded.

| Resource | Normal Operating Range | Hard Limit | What Happens When Exceeded |
|----------|----------------------|------------|---------------------------|
| `[e.g. Requests per second]` | `[e.g. 500–800 rps]` | `[e.g. 1200 rps]` | `[e.g. Requests are queued; latency increases above 2s]` |
| `[e.g. Database connections]` | `[e.g. 50–80]` | `[e.g. 100]` | `[e.g. New connections are refused; 503 errors returned]` |
| `[e.g. Memory usage]` | `[e.g. 2–4 GB]` | `[e.g. 8 GB]` | `[e.g. OOM killer terminates the process]` |

**How to temporarily increase capacity:**

* `[e.g. Scale horizontally by increasing replica count in Kubernetes: kubectl scale deployment sol --replicas=10]`
* `[e.g. Increase database connection pool size in config — requires restart]`
* `[e.g. Rate limits can be adjusted in the API gateway config at this location]`

> If the outage is caused by a traffic spike, check whether the spike is legitimate (e.g. marketing campaign, seasonal peak) or malicious (e.g. DDoS) before increasing capacity.
