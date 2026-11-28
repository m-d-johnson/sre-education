---
name: dependency-cascade-mapper
description: Maps what a service depends on and how it would behave if each dependency became slow, not just down, by combining the Datadog service map and latency data with the HTTP, database and queue client settings in the GitHub code - flagging missing timeouts, retries at several layers, no backoff, no circuit breaker and shared pools. Use when a team asks how a service could cascade, what happens if a dependency is slow, or wants to harden it against overload. Read-only.
version: 1.0.0
---

# Dependency and cascade mapper

Slow is often worse than down. When a dependency slows, callers hold threads and connections,
retries multiply the load, and one slow service takes down its callers. This skill answers the
question the Handling overload module asks of every dependency: "what happens to us if it's
slow?"

## When to use it

- A team asks how its service could cascade, or what a slow dependency would do to it.
- Before a readiness review, a launch or a traffic peak.
- After an incident where a dependency's slowness spread.

Not for: capacity forecasting (use `capacity-campaign-planner`), or planning a real failure
injection (use `game-day-planner`).

## What it needs

- **Required:** the service (Datadog `service` tag) and its GitHub repository.
- **MCP servers:** Datadog (service map, per-dependency latency and errors, traffic) and GitHub
  (the code and configuration that create clients: HTTP, gRPC, database, cache, queues, and any
  service mesh or proxy settings).

## Ground rules

- **Read-only.** Don't change code or configuration; offer drafts.
- **Show the evidence.** Quote the file and line where a timeout or retry is set, and the Datadog
  data for each dependency. Where a setting isn't found, say "not found", not "missing": it may
  be set elsewhere, such as in a mesh.
- **Defaults count.** Where a client library's default applies (some HTTP clients wait forever),
  say which default and how sure you are, and suggest the team checks.
- **About systems, not people.** No names.

## Steps

1. **List the dependencies** from the service map: each downstream service, database, cache,
   queue and third party, with its call volume and its latency at p50 and p99 over 30 days.
2. **Find each client in the code:** where it's created, and its timeout (connect and request),
   retries (count, backoff, jitter), circuit breaker, connection or thread pool, and any
   fallback. Check mesh or proxy configuration in the repository too.
3. **Check the retry layers.** If this service retries a call and its callers retry it too, show
   the multiplication (three layers of four attempts is 64 calls at the bottom).
4. **Compare timeouts with reality and with callers.** A timeout far above the dependency's p99
   holds resources for nothing; a timeout longer than the caller's own timeout wastes work.
   Check that deadlines pass down the chain, where the framework supports it.
5. **Answer "what if it's slow?"** for each dependency: what this service would do with 10× its
   usual latency (threads held, queues filling, retries), and what its users would see.
6. **Rank the risks** by likelihood (the dependency's own history) and impact (how central it is).
7. **Suggest defences** for the top risks: a timeout, a retry budget or a single retry layer,
   backoff with jitter, a circuit breaker, a separate pool (bulkhead), a fallback or degraded
   mode. Draft code or configuration changes, labelled illustrative.

## Output

A Markdown report:

1. Summary: the dependencies, the top three cascade risks, and the cheapest defence for each.
2. A dependency table: dependency, calls, p50 and p99 latency, timeout, retries, breaker, pool,
   fallback, with file references.
3. Retry layers, with the multiplication where it applies.
4. "What if it's slow?" for each dependency.
5. Suggested defences, ranked, with illustrative drafts.
6. What couldn't be found (settings that may live elsewhere).
7. Further reading: SRE book chapters 21 and 22; Handling overload, sessions 1 and 2.

## Before you hand it over

- [ ] Every timeout and retry setting cites its file, or is marked "not found".
- [ ] Library defaults are named, with how sure you are.
- [ ] Each dependency has a "what if it's slow?" answer in user terms.
- [ ] Retry multiplication is shown wherever retries stack.
- [ ] Drafts are labelled illustrative; nothing was changed.
