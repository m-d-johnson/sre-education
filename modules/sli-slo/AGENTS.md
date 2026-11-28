# AGENTS.md: the sli-slo module

Instructions for AI coding agents working on this module. Read the repository's
[`AGENTS.md`](../../AGENTS.md) first: its rules, writing style and Slidev gotchas apply here
too. Humans: start with [`README.md`](README.md).

## What this is

A [Slidev](https://sli.dev) talk that introduces SLIs, SLOs and error budgets to Acme software
engineers and engineering managers who don't know SRE. It sells the idea, teaches it, and points
teams to Acme's tools: the Acme AI skill, the Datadog MCP, the Backstage SLO generator, the SLO
policy on the Acme wiki and each domain's SRE. The deck, the presenter guide, the worksheet and the
launch TODO list are written to stay in step with each other.

| File | What it is |
|---|---|
| `slo-intro.md` | The full deck (90 minutes): every slide and its speaker notes |
| `slo-intro-60.md` | The 60-minute version: no content, only `src:` ranges that pick slides from `slo-intro.md` |
| `components/*.vue` | `BudgetCalculator`, `BurnDown`, `AiTip`; usable on any slide without importing |
| `session-1.md`, `session-2.md` | The two 45-minute sessions: no content, only `src:` ranges from `slo-intro.md`, plus their wrap-up files |
| `session-1-end.md`, `session-2-end.md` | The 45-minute sessions' own closing slides ("Try it this week", "Check yourself"), which aren't in the full deck |
| `public/slo-worksheet.md` | Worksheet linked from the deck; served next to `index.html` as `slo-worksheet.md` |
| `PRESENTER-GUIDE.md` | How to deliver the talk; refers to slides **by number** |
| `LAUNCH-TODO.md` | What's left before launch; refers to slides **by number** |

## Commands

Run `npm install` once at the repository root, then these from this folder:

```bash
npm run dev          # live preview with hot reload
npm run build        # static build to dist/
npm run serve        # serve dist/ at http://localhost:8767
npm run export       # PDF; needs playwright-chromium installed first
npm run check        # one heading and one speaker-notes comment per slide
```

Each of `dev`, `build`, `serve` and `export` has a `:60` twin for the 60-minute version
(`npm run build:60` writes `dist-60/`, `npm run serve:60` serves it at http://localhost:8768).
`npm run build:site` builds both into `site/` (60-minute version in `site/60/`) with relative
paths; the repository's `npm run build:site` copies that into the combined site.

**A change is done when `npm run build`, `npm run build:60` and `npm run check` succeed and
you've looked at every slide you changed in a browser, with all its clicks revealed.**

## Rules for this module

1. **Keep slide numbers in sync.** `PRESENTER-GUIDE.md` and `LAUNCH-TODO.md` refer to slides by
   number. If you add, remove or reorder slides, update every reference in both files, and the
   slide count in `README.md` and `LAUNCH-TODO.md`. List the slides in order with:
   ```bash
   awk '/^```/{c=!c} !c && /^# /{n++; print n, substr($0,3)}' slo-intro.md
   ```
   Slide numbers in the documents are always the full deck's.
2. **Keep the other versions in sync.** `slo-intro-60.md`, `session-1.md` and `session-2.md`
   pick slides from `slo-intro.md` by number. If you add, remove or reorder slides, update their
   `src:` ranges, and the tables in `PRESENTER-GUIDE.md` that map them. Never put slide content
   in those files. Speaker notes are shared by both versions, so don't write slide numbers or
   "the next slide" in them: refer to slides by name.
3. **Keep the documents consistent.** A change to what the deck says (a tool, a rule, a target,
   an example) usually needs the same change in the presenter guide, the worksheet and possibly
   the TODO list. Anything illustrative gets a TODO entry to replace it.
4. **Keep the deck's messages intact:**
   - *AI drafts; you decide.* The Acme AI skill (which uses the Datadog MCP and writes Pulumi in
     Acme's format) helps with almost every step; the team owns the result; the domain SRE
     can review it with them.
   - *Everything ends up in Pulumi, for good reasons.* Prototyping SLOs in Datadog is fine; the
     finished SLO and its alerts are managed with Pulumi and the prototype deleted. Always give
     the reasons (review, history, easy recreation, and the generators write Pulumi anyway).
     Never present a hand-made SLO or a UI click-path as the finished article, and never present
     Pulumi as a rule that will be enforced.
   - *An invitation, not a mandate.* The ask is an invitation; volunteer teams go first. Error
     budget policies are each team's own agreement with its product manager. See the root
     `AGENTS.md`, "Persuade, don't mandate".
   - *Code on slides is illustrative.* Label it so, and say teams always use the code the Acme AI
     skill or the Backstage SLO generator writes. Never suggest copying code from a slide.
   - *Start with one microservice.* A team's first SLIs and SLOs cover a single microservice,
     scoped to its own requests. Customer journeys across several services matter but come
     later. Never present a journey-level SLO as the first step.
5. **Known limits to keep stating:** synthetic tests can't run from inside Acme's Kubernetes
   clusters yet (the SREs are working on it). Don't promise a date.
6. **The Netflix examples and targets are illustrative,** and labelled so.

## Gotchas specific to this deck

- **Dense tables** use a slide-scoped `<style>` that cuts table padding: see slides 21 and 39.
- **`[click]` markers** are used in the notes of slides 10, 13, 33 and 35. If you add or remove a
  click on those slides, update the markers.
- **`BurnDown` uses three clicks.** Its slide (13) needs an element with `v-click="3"`, or the
  chart stops at its first stage.
- **The footer takes about 24 pixels at the bottom.** Content that used to fit just above the
  edge can collide with it: check dense slides.
- **`part:` in a slide's front matter** starts a new segment of the footer's progress bar and
  names it. The three section slides and "Four things to remember" (the close) have one.

## Before you finish a change

- [ ] `npm run build`, `npm run build:60`, `npm run build:sessions` and `npm run check` succeed.
- [ ] Every changed slide checked in a browser with all clicks revealed: nothing cut off.
- [ ] Slide numbers in `PRESENTER-GUIDE.md` and `LAUNCH-TODO.md` still correct, and the
      `src:` ranges in `slo-intro-60.md`, `session-1.md` and `session-2.md`.
- [ ] Speaker notes, presenter guide and worksheet updated if the message changed.
- [ ] Anything illustrative is labelled, with a TODO entry to replace it.
