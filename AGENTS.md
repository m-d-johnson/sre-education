# AGENTS.md

Instructions for AI coding agents working on this repository. Humans: start with
[`README.md`](README.md).

## What this is

A [Slidev](https://sli.dev) talk that introduces SLIs, SLOs and error budgets to Acme software
engineers and engineering managers who don't know SRE. It sells the idea, teaches it, and points teams to Acme's tools: the Acme
AI skill, the Datadog MCP, the Backstage SLO generator, the SLO policy on the Acme wiki and each
domain's SRE. The deck, the presenter guide and the launch TODO list are written to stay in step
with each other.

| File | What it is |
|---|---|
| `slo-intro.md` | The full deck (90 minutes): every slide and its speaker notes |
| `slo-intro-60.md` | The 60-minute version: no content, only `src:` ranges that pick slides from `slo-intro.md` |
| `components/*.vue` | `BudgetCalculator`, `BurnDown`, `AiTip`; usable on any slide without importing |
| `global-bottom.vue` | Footer on every slide except the cover and end: part, slide number, progress bar |
| `public/slo-worksheet.md` | Worksheet linked from the deck; served next to `index.html` as `slo-worksheet.md` |
| `PRESENTER-GUIDE.md` | How to deliver the talk; refers to slides **by number** |
| `LAUNCH-TODO.md` | What's left before launch; refers to slides **by number** |

## Commands

```bash
npm install          # Node.js 22.22 or later
npm run dev          # live preview with hot reload
npm run build        # static build to dist/
npm run serve        # serve dist/ at http://localhost:8767
npm run export       # PDF; needs playwright-chromium installed first
```

Each has a `:60` twin for the 60-minute version (`npm run build:60` writes `dist-60/`,
`npm run serve:60` serves it at http://localhost:8768). `npm run build:site` builds both into
`site/` (60-minute version in `site/60/`) with relative paths, for uploading to a static host.

There are no tests. **A change is done when `npm run build` and `npm run build:60` succeed and
you've looked at every slide you changed in a browser, with all its clicks revealed.**

## Rules

1. **Keep slide numbers in sync.** `PRESENTER-GUIDE.md` and `LAUNCH-TODO.md` refer to slides by
   number. If you add, remove or reorder slides, update every reference in both files, and the
   slide count in `README.md` and `LAUNCH-TODO.md`. List the slides in order with:
   ```bash
   awk '/^```/{c=!c} !c && /^# /{n++; print n, substr($0,3)}' slo-intro.md
   ```
   This counts each slide's `# ` heading, so every slide must have exactly one `# ` heading.
   Slide numbers in the documents are always the full deck's.
2. **Keep the 60-minute version in sync.** `slo-intro-60.md` picks slides from `slo-intro.md` by
   number. If you add, remove or reorder slides, update its `src:` ranges, and the table in
   `PRESENTER-GUIDE.md` that maps them to the 60-minute numbers. Never put slide content in
   `slo-intro-60.md`. Speaker notes are shared by both versions, so don't write slide numbers or
   "the next slide" in them: refer to slides by name.
3. **Keep the three documents consistent.** A change to what the deck says (a tool, a rule, a
   target, an example) usually needs the same change in the presenter guide, the worksheet and
   possibly the TODO list.
4. **Don't invent Acme facts.** Acme's internal tools, policies, services and numbers come
   from the maintainers. If you need an example, make it obviously illustrative, say so on the
   slide or in the notes, and add a TODO to replace it. The same goes for other companies: the
   Netflix targets are labelled illustrative.
5. **Keep the deck's three messages intact:**
   - *AI drafts; you decide.* The Acme AI skill (which uses the Datadog MCP and writes Pulumi in
     Acme's format) helps with almost every step; the team owns the result; the domain SRE
     reviews it.
   - *Everything ends up in Pulumi.* Prototyping SLOs in Datadog is fine, but every SLO and alert
     must be managed with Pulumi, and the prototype deleted. Never present a hand-made SLO or a
     UI click-path as the finished article.
   - *Code on slides is illustrative.* Label it so, and say teams always use the code the Acme AI
     skill or the Backstage SLO generator writes. Never suggest copying code from a slide.
   - *Start with one microservice.* A team's first SLIs and SLOs cover a single microservice,
     scoped to its own requests. Customer journeys across several services matter but come
     later. Never present a journey-level SLO as the first step.
6. **Known limits to keep stating:** synthetic tests can't run from inside Acme's Kubernetes
   clusters yet (the SREs are working on it). Don't promise a date.
7. **Every slide keeps speaker notes** (the `<!-- … -->` comment at the end of the slide).
   Presenters rely on them. Update them when the slide changes.
8. **Don't commit build output** (`dist/`, `dist-60/`, `site/`, PDFs) or `node_modules/`.

## Writing style

- Audience: people who don't know SRE. Plain words, short sentences, no unexplained jargon.
- British English (prioritise, colour, behaviour).
- Sentence case for titles. Numbers as digits, units spelled out where it helps ("43 minutes").
- One idea per slide. If a slide needs a scroll, it needs splitting.

## Slidev gotchas found the hard way

- **Content overflowing the slide is silent.** Slidev clips anything below the footer area
  without a warning. Check each changed slide with all clicks shown. Usual fixes:
  - wrap a table in `<div class="text-sm">`;
  - add a slide-scoped `<style>` that cuts table padding (see slides 21 and 39);
  - shorten text, or split the slide.
- **Check a slide with every click revealed:** open `http://localhost:8767/#/<n>?clicks=<k>`,
  then reload the page. The hash route alone doesn't re-render a slide you've already visited.
- **Quote the YAML `title`** if it contains a colon, or the build fails with
  "Nested mappings are not allowed in compact mappings".
- **Avoid `v-mark`.** In the static build its highlights were drawn in the wrong place, like
  strikethroughs or offset boxes. Use coloured text (`text-orange-500 font-bold`) instead.
- **Mermaid diagrams overflow sideways** when they have more than about 5 nodes in a row. Keep
  them small with `{scale: 0.75}`, or use an HTML grid of cards (see the process slide).
- **Long code lines are cut off,** not wrapped. Keep code under about 100 characters per line:
  use variables or `locals` to shorten queries.
- **Click-highlighted code ends on its last step.** End the highlight sequence with `all`
  (`{3-4|9|…|all}`), or the code stays dimmed after the last click.
- **`[click]` markers in speaker notes must match the slide's clicks.** Presenter mode highlights
  the notes after the nth marker on the nth click. If you add or remove a click on slides 10, 13,
  33 or 35, update the markers.
- **`BurnDown` reads the slide's click count** but can't register clicks itself. Its slide needs
  an element with `v-click="3"`, or the chart stops at its first stage.
- **The footer takes about 24 pixels at the bottom.** Content that used to fit just above the
  edge can now collide with it: check dense slides.
- **`part:` in a slide's front matter** starts a new segment of the footer's progress bar and
  names it. The three section slides and "Four things to remember" (the close) have one.
- **`p` and `f` are not shortcuts in this Slidev version.** Presenter mode and fullscreen are
  toolbar buttons; presenter mode is also at `/#/presenter`.
- The router uses hash mode (`routerMode: hash`), so the built `dist/` can be served from any
  static host. It still has to be served over HTTP, not opened from disk.

## Before you finish a change

- [ ] `npm run build` and `npm run build:60` succeed.
- [ ] Every changed slide checked in a browser with all clicks revealed: nothing cut off.
- [ ] Slide numbers in `PRESENTER-GUIDE.md` and `LAUNCH-TODO.md` still correct, and the
      `src:` ranges in `slo-intro-60.md`.
- [ ] Speaker notes, presenter guide and worksheet updated if the message changed.
- [ ] Anything illustrative is labelled, with a TODO entry to replace it.
