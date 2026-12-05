## Architecture Overview

A brief description of how this service works, for on-call engineers who may not have worked on it before.

**What does this service do?**

`[One or two sentences. e.g. The sol service is responsible for generating and distributing visible light to all external users. It receives fuel from the fuel-supply service and emits light via the lux delivery layer.]`

**Architecture diagram:**

`[Insert a simple diagram here, or link to one. A Mermaid diagram, a Lucidchart link, or even a text-based diagram is fine. Keep it high-level — this is not a deep-dive, it's orientation for someone unfamiliar with the service.]`

**Key components:**

| Component | Purpose | Where it Runs |
|-----------|---------|---------------|
| `[e.g. sol-core]` | `[e.g. Core light generation engine]` | `[e.g. Kubernetes, eu-west-1]` |
| `[e.g. lux-proxy]` | `[e.g. Light delivery and routing]` | `[e.g. Kubernetes, eu-west-1]` |
| `[e.g. fuel-monitor]` | `[e.g. Monitors fuel levels and alerts when low]` | `[e.g. Lambda, eu-west-1]` |

**Data flow:**

`[Brief description of how data/requests flow through the system. e.g. User requests for light hit the lux-proxy, which routes to sol-core. Sol-core checks the fuel-monitor for current capacity before emitting light. If fuel is below threshold, sol-core falls back to reduced output mode.]`
