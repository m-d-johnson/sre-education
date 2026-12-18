# Capacity and campaign planner

Will the service cope with the campaign, launch or peak? This skill reads the traffic and
saturation history and the scaling configuration, forecasts the peak (organic growth plus the
event's extra demand), checks headroom with room for failures, checks the dependencies, and
writes a short plan with a load-test brief and dated actions.

The Capacity planning module explains the practice.

## How to use it

Ask Claude Code, naming the service and the event. For example:

- "Marketing expects double the bookings for a week from 3 March. Will booking-api cope?"
- "The new raptor paddock opens in June, maybe 20 to 40 percent more traffic. Plan capacity for bookings."
- "Give me napkin numbers for this design: a million documents a day, kept seven years."

It asks for the demand if you don't give it, and plans for the top of any range.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The **Datadog MCP**: traffic, latency and saturation history, and the dependencies' traffic.
- The **GitHub MCP**: autoscaling limits, instance sizes, resource limits and rate limits.
- From you: the event, its date, and the expected extra demand.
- Optionally, the `sre-education` MCP server (or the curriculum site's API), to name your SRE as
  someone to ask.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A Markdown capacity plan: whether it'll cope and with what margin, the forecast with the working
shown, headroom against limits, dependencies to warn, a load-test brief, and actions with dates.

Where they help, outputs also have a Mermaid diagram (a flowchart of the request path at peak, each
hop labelled with its current limit and the forecast load), ranked next steps, and the documentation
worth creating or updating. It reads the code and configuration as well as logs and metrics, because
telemetry doesn't show everything, and it never writes to any tool: drafts stay in the conversation.

## Limits

- It never scales anything or starts a load test.
- Forecasts are only as good as the demand you give it: it shows every assumption.
- N+2 is Google's rule of thumb, used as a starting point.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
