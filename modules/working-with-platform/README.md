# Working with the platform

The `working-with-platform` module of [SRE education](../../README.md), in the **Foundations** track.
See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: placeholder.** The sessions below are outlines. Each deck follows the 45-minute
> session template, with dashed "Placeholder" boxes where the content is still to be written.

What the platform and SRE teams offer, why each default exists, and how your feedback shapes it.

## Sessions

| # | Session | Length | By the end, people can |
|---|---|---|---|
| 1 | [Paved roads](session-1.md) | 45 minutes | Describe what the platform team offers, and how to get help<br>Explain why each platform default exists, and what it saves you<br>Leave the paved road knowingly, when your team needs to<br>Give feedback that changes the platform |

## Commands

Install once at the repository root (`npm install`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run build       # every session, into dist/
npm run check       # one heading and speaker notes per slide
```

## Outline

### Session 1: Paved roads

**By the end, people can:**

- Describe what the platform team offers, and how to get help
- Explain why each platform default exists, and what it saves you
- Leave the paved road knowingly, when your team needs to
- Give feedback that changes the platform

**Hook (5 minutes):** Two ways to the same place

**Part 1 (10 minutes): What the platform offers**

- Paved roads: Defaults that are easier than the alternatives, not rules; The tools: the Acme AI skill, the Datadog MCP, the Backstage SLO generator, Pulumi; TODO (maintainers): the list of platform services and what each gives teams
- Getting help: Your domain SRE: advice and, when you ask, reviews; TODO (maintainers): office hours and channels; Asking early is cheaper than asking late

**Part 2 (10 minutes): Why the defaults exist**

- Every default has a reason: Example: SLOs and alerts in Pulumi give review, history and easy recreation; Example: SLOs per microservice first, because they're quick to set up and own; If a default has no good reason, it should go
- Leaving the paved road: You can: teams here decide how they work; You then own what the road gave you: tooling, upgrades, support; Tell us why: your reason may improve the road for everyone

**Part 3 (10 minutes): Shaping the platform**

- Your feedback changes it: The friction you report is the platform team's backlog; TODO (maintainers): "you said, we did" examples; TODO (maintainers): how and where to send feedback
- Our commitments: Keep you shipping fast, and remove friction; Explain the reasoning behind every standard; Change a standard that doesn't work for you, or explain why not

**Try it this week:** Write down the one thing about the platform that slows your team down most, and send it to the platform team.

**Reference:** [SRE book, ch. 32: The Evolving SRE Engagement Model](https://sre.google/sre-book/evolving-sre-engagement-model/); [SRE workbook, ch. 18: SRE Engagement Model](https://sre.google/workbook/engagement-model/)

## Writing it

1. Replace each `<Placeholder>` with real slides. Keep to the 45-minute template: about 15 to
   18 slides, and no more than 10 minutes per part.
2. Fill every `TODO (maintainers)` with Acme facts from the maintainers. Don't invent them.
3. Write speaker notes for every slide, and a presenter guide.
4. Dry-run each session, time it, and ask a domain SRE to review it.
5. Change the module's `"status"` in `package.json` to `"draft"`, then `"ready"`.
