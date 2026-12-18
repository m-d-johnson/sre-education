# SLO worksheet

Fill one in for each SLO. Most services need one or two to start.
Steps match the "Reliability you can measure" deck.

**Help at Ámbar:** start with the Ámbar AI skill. It suggests SLIs and targets, reads your metrics and
history through the Datadog MCP, writes the Pulumi in our format, and can tell you what metrics to
add if your service doesn't emit them. The Backstage SLO generator is an alternative for the code.
The SLO policy on the Ámbar wiki sets Ámbar's shared guidance, and your department's SRE can help you
formulate your SLIs and SLOs.

**The scope:** one microservice, measured on its own requests. The aim is an SLI for each
critical user journey; SLOs for journeys that cross several services come next, built on this one.

**The default:** prototype in Datadog as much as you like, then manage the SLO and its alerts with
Pulumi, so they get review and history. Delete the prototype once the Pulumi version is merged. Get
the code from the AI skill or the Backstage SLO generator; the code on the slides is only
illustrative.

## Prompts to get you started

Ask the Ámbar AI skill. AI drafts; you decide: check the numbers and take the draft to your
department's SRE.

| Step | Example prompt |
| --- | --- |
| 1 | "Who calls my service, and which of its requests matter most to them?" |
| 2 | "Suggest SLIs for my service, with good and valid event definitions." |
| 2 | "Which metrics does my service send for this? If none, what should we add?" |
| 3–4 | "Using Datadog, how has this SLI done over 90 days, and what target do you suggest?" |
| 5 | "Create a prototype of this SLO in Datadog so we can watch it for a week." |
| 5–6 | "Write the Pulumi for this SLO and its burn-rate alerts." |
| 7 | "Draft our error budget policy from the SLO policy on the Ámbar wiki." |
| 8 | "Did we meet our SLO last month? What used the budget?" |

## 1. The service and its users

- **Service:** (one microservice; this SLO covers only its own requests)
- **Team / owner:**
- **Who calls it?** (customers through the website, other services, another team)
- **What do they need from it?**
- **When it breaks, what do they notice?**

## 2. The SLI

- **Type:** availability / latency / quality (services); freshness / correctness / coverage (data
  and pipelines); completion (scheduled jobs); durability (storage)
- **Good events, in plain English:** (e.g. availability: "booking requests answered without an error,
  2xx or 3xx"; latency: "answered in under 2 s")
- **Valid events, in plain English:** (e.g. "requests to the booking endpoint, minus load tests and
  4xx that are the caller's mistake, such as 400 and 404"; count 429, 408 and 499 as bad)
- **For a pipeline or a scheduled job,** count items, not requests. For example (freshness):
  good: "feeding plans ready by 06:00 with today's weights"; valid: "every animal due to be fed
  the next day, minus animals moved off the island". Count what you *expected* to process, so
  missing input shows up as bad.
- **Measured from:** APM / load balancer / logs (synthetic tests can't run from inside our
  Kubernetes clusters yet)
- **Metric missing?** What the AI skill says the service needs to emit:
- **Datadog query, good:**
- **Datadog query, valid:**

## 3. Today's performance

- **Last 30 days:** ____ %
- **Last 90 days:** ____ %
- **Worst dips, and did users complain?**

## 4. The target

- **Target:** ____ %  (slightly below today's performance)
- **Window:** 7 / **30** / 90 days
- **Dependencies and their SLOs:** (your target can't beat their combined reliability)
- **Error budget:** ____ minutes / ____ failed requests per window

## 5. In Datadog

- **SLO type:** metric-based / time slice / monitor-based
- **Tags:** `service:` `team:`
- **Prototype in Datadog (optional):** link:
- **Pulumi PR (code from the AI skill or the Backstage SLO generator):**
- **Prototype deleted after merge:** yes / no
- **SLO link:**

## 6. Alerts

| Monitor | Condition | Notifies |
| --- | --- | --- |
| Fast burn | burn rate > 14.4×, 1 h long / 5 min short window | page: |
| Slow burn | burn rate > 6×, 6 h long / 30 min short window | page: |
| Budget | error budget > 75% used | ticket: |

## 7. Error budget policy

| Budget used | We will… |
| --- | --- |
| (start from the SLO policy on the Ámbar wiki) | |
| < 50% | Ship as normal |
| 50–75% | |
| 75–100% | |
| > 100% | |

- **Who decides at 75%?** (a name)
- **Exceptions:** (security fixes, the fix itself)
- **Agreed with (product):**  **Date:**

## 8. Review

- **Monthly review booked for:**
- Questions each month: Did we meet it? What used the budget? Did users complain while it was green?
  Were we paged while users were fine? Too easy or too hard?
