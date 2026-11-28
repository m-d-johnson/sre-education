# Releasing safely

The `release-engineering` module of [SRE education](../../README.md), in the **Build and run reliably** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

Building, configuring and rolling out changes so that releases are routine, not risky.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Release engineering](session-1.md) | 45 minutes | Name the principles of release engineering<br>Describe a reliable build and deploy pipeline<br>Treat configuration as carefully as code<br>Know Acme's release tooling |
| 2 | [Canaries and progressive rollouts](session-2.md) | 45 minutes | Explain what a canary release is and why it works<br>Choose what to compare, and for how long<br>Roll back quickly and safely<br>Prepare a launch with a checklist |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: Release engineering

**By the end, people can:**

- Name the principles of release engineering
- Describe a reliable build and deploy pipeline
- Treat configuration as carefully as code
- Know Acme's release tooling

**Hook (5 minutes):** Friday deploys

**Part 1 (10 minutes): Principles**

- Self-service and high velocity: Teams release on their own, without a gatekeeper; Frequent, small releases are safer than rare, big ones; Automation enforces the rules
- Hermetic, repeatable builds: The same inputs always produce the same output; Build once, promote the same artefact; Enforce policies: reviews, tests, approvals

**Part 2 (10 minutes): The pipeline**

- From commit to production: Build, test, package, deploy; Every step automated and visible; TODO (maintainers): Acme's CI/CD and deployment tooling
- Making it boring: Releases that nobody notices; Fast rollback as a feature; Measure deployment frequency and failure rate

**Part 3 (10 minutes): Configuration**

- Configuration is code: A config change can break production as easily as a code change; Review, test and version it; Pulumi for infrastructure: TODO (maintainers): Acme conventions
- Designing configuration: Fewer knobs, good defaults; Validate early, fail safely; Roll config out progressively too

**Try it this week:** Time your team's path from merge to production. Which step is slowest, and which is riskiest?

**Reference:** [SRE book, ch. 8: Release Engineering](https://sre.google/sre-book/release-engineering/); [SRE workbook, ch. 14: Configuration Design and Best Practices](https://sre.google/workbook/configuration-design/)

### Session 2: Canaries and progressive rollouts

**By the end, people can:**

- Explain what a canary release is and why it works
- Choose what to compare, and for how long
- Roll back quickly and safely
- Prepare a launch with a checklist

**Hook (5 minutes):** The canary in the coal mine

**Part 1 (10 minutes): Canarying**

- What a canary is: Send a small part of the traffic to the new version; Compare it with the old version; Proceed, pause or roll back
- Designing a canary: Pick metrics users feel: the SLIs; Long enough to see problems, short enough to keep moving; Avoid comparing against the wrong baseline

**Part 2 (10 minutes): Rolling back**

- Rollback as a habit: Roll back first, debug later; Make rollback fast and tested; Watch for changes that can't be rolled back: data migrations
- Feature flags: Separate deploying code from releasing features; Turn a feature off instead of redeploying; Clean up old flags

**Part 3 (10 minutes): Launches**

- Reliable launches: Launch coordination: a checklist and a reviewer; Capacity, monitoring and rollback ready before launch; Gradual and staged rollouts
- The launch checklist: Walk through the SRE book's launch coordination checklist; TODO (maintainers): Acme's launch process, if there is one; Link to production readiness reviews

**Try it this week:** For your next release, write down which metric would tell you to roll back, and how quickly you could.

**Reference:** [SRE workbook, ch. 16: Canarying Releases](https://sre.google/workbook/canarying-releases/); [SRE book, ch. 27: Reliable Product Launches at Scale](https://sre.google/sre-book/reliable-product-launches/); [SRE book, ch. E: Launch Coordination Checklist](https://sre.google/sre-book/launch-checklist/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
