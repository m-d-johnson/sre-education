## Customer-Facing Status Page Guidance

Instructions for when and how to update the public status page during an incident affecting this service.

**Status page URL:** `[link]`

**Who has permission to publish:** `[e.g. incident lead, communications team, on-call SRE]`

**When to update the status page:**

| Condition | Action |
|-----------|--------|
| Incident declared and external users are affected | Post initial status within 15 minutes |
| Every 30 minutes during an active incident | Post an update even if there is no change — silence is worse than "still investigating" |
| Issue mitigated or resolved | Post resolution update within 15 minutes |

**Language guidelines:**

* Use plain language. Avoid internal jargon and service names that mean nothing to customers.
* State what is affected, not what caused it. Customers care about impact, not root cause.
* Do not speculate on resolution time unless you are confident. "We are working to resolve this as quickly as possible" is acceptable.
* Do not assign blame to third parties, other teams, or vendors in public communications.

**Template — initial post:**

> We are currently experiencing an issue affecting `[customer-facing description of impact]`. Our team is investigating and we will provide an update within 30 minutes.

**Template — resolution:**

> The issue affecting `[customer-facing description]` has been resolved. Service has returned to normal as of `[time]`. We apologise for any inconvenience.
