## Disaster Recovery / Failover Procedures

Document the DR strategy for this service and exactly how to trigger failover.

**DR strategy:** `[e.g. active-passive, active-active, cold standby, none]`

**Failover target:** `[e.g. EU-West-2 standby environment]`

**How to trigger failover:**

1. `[Step 1]`
2. `[Step 2]`
3. `[Step 3]`

**Expected failover time:** `[e.g. 5 minutes for DNS propagation, 15 minutes for cold start]`

**Functionality lost during failover:**

* `[e.g. Async job processing will be delayed until the primary environment is restored]`
* `[e.g. Reporting data may be up to 1 hour stale]`

**How to fail back to the primary environment:**

1. `[Step 1]`
2. `[Step 2]`
3. `[Step 3]`

> Failover is not the same as rollback. Failover moves traffic to a separate environment. Rollback undoes a change in the current environment. If you are unsure which you need, start with rollback.
