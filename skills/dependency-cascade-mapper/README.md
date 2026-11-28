# Dependency and cascade mapper

Answers "what happens to our service if a dependency is slow?". It combines the Datadog service
map and latency data with the client settings in your code, and flags missing timeouts, retries
stacked across layers, no backoff, no circuit breaker and shared connection pools. Then it
suggests the cheapest defences.

The Handling overload module explains why slow can be worse than down.

## How to use it

Ask Claude Code, naming the service. For example:

- "Map quote-api's dependencies. What happens if each one gets slow?"
- "Could a slow partner API cascade through the pricing service?"
- "Check claims-api's timeouts and retries against its dependencies' real latency."

## What it needs

- Claude Code, with the skill installed (see [the skills index](../README.md#install)).
- The **Datadog MCP**: service map, per-dependency latency and errors.
- The **GitHub MCP**: the code and configuration that create HTTP, database, cache and queue
  clients, and any mesh or proxy settings in the repository.

## What you get

A Markdown report: a dependency table with each client's timeout, retries, breaker and pool (with
file references), retry multiplication, "what if it's slow?" for each dependency, and ranked
defences with illustrative drafts.

## Limits

- It reads code and data; it doesn't run or change anything.
- Settings outside the repository (for example in a shared mesh) may not be visible: it says
  "not found" rather than "missing".
- Library defaults are its best understanding: check them.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
