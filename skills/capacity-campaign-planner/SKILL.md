---
name: capacity-campaign-planner
description: Plans capacity for a service ahead of a peak, campaign, launch or new market, using traffic and saturation history from the Datadog MCP and the scaling configuration in GitHub - forecasting organic growth plus the event's extra demand, checking headroom at peak with room for failures (N+2), checking dependencies' capacity, and writing the napkin maths into a short plan with a load-test brief. Use when someone asks whether a service will cope with a peak, campaign or launch, or for capacity numbers for a design. Read-only.
version: 1.0.0
---

# Capacity and campaign planner

Organic growth shows up in the traffic history. Campaigns, launches, new partners and new
markets don't: someone has to tell engineering, and someone has to do the sums. This skill does
the sums, with real numbers, and says what to test before the day.

## When to use it

- A campaign, launch, partner or market is coming, and the team wants to know if it'll cope.
- Before a known seasonal peak.
- For a design document that needs capacity numbers (Capacity planning, session 2).

Not for: cascading-failure analysis (use `dependency-cascade-mapper`), or cost optimisation.

## What it needs

- **Required:** the service, and the event: what it is, when, how long, and the expected extra
  demand. If nobody knows the demand, ask for a range ("between twice and five times normal")
  and plan for the top of it.
- **MCP servers:** Datadog (traffic, latency and saturation history, autoscaling behaviour, the
  dependencies' traffic) and GitHub (autoscaling limits, instance sizes, resource requests and
  limits, rate limits in configuration).

## Ground rules

- **Read-only.** Don't scale, change limits or start load tests. Plans and drafts only.
- **Numbers with their assumptions.** Every figure says where it came from or what it assumes.
  Round honestly, and give ranges where the inputs are uncertain.
- **Don't invent business facts:** campaign sizes, launch dates or market plans come from the
  person asking, not from guesses.
- **Google's rules of thumb are Google's.** N+2 (enough to lose two instances at peak) is a
  starting point, not an Acme standard.

## Steps

1. **Confirm the event and demand.** Restate the date, duration and expected extra demand, and
   which requests it adds (a campaign may add quotes but not claims).
2. **Read the history** over 90 days, and the same period last year if it exists: daily and
   weekly peaks, the busiest hour, its traffic, and CPU, memory, connections and latency at that
   hour.
3. **Find the limit.** From the history (where latency starts to climb), any load-test results,
   or a rough estimate from resources per request. Say how confident the estimate is.
4. **Forecast the peak:** organic growth to the event date, plus the event's extra demand, at the
   busiest hour.
5. **Check headroom:** instances needed at the forecast peak, plus failures (N+2 as a starting
   point), against the autoscaling maximum and any quotas.
6. **Check the dependencies:** each one's extra load from this service, and whether its owners
   need to know.
7. **Write a load-test brief:** what to test (to the forecast peak, then past it to find the
   limit), in which environment, with which traffic shape, and what to watch.
8. **List the actions and the date each is needed by,** counting back from the event.

## Output

A Markdown capacity plan:

1. Summary: will it cope, with how much margin, and the riskiest assumption.
2. The event, and the demand assumed.
3. History: busiest hour, current peak, current limit (and how it was estimated).
4. The forecast, with the working shown step by step.
5. Headroom: instances needed with N+2, against limits and quotas.
6. Dependencies, and who to tell.
7. Load-test brief.
8. Actions, with the date each is needed by.
9. Further reading: SRE book chapter 1 (capacity planning); Capacity planning, sessions 1 and 2.

## Before you hand it over

- [ ] Every number shows its source or assumption, and the working is shown.
- [ ] Demand figures came from the person asking, or are ranges labelled as assumptions.
- [ ] Headroom includes room for failures, and dependencies are checked.
- [ ] There's a load-test brief, and actions with dates.
- [ ] Nothing was scaled, changed or load-tested.
