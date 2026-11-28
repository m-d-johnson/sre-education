# AGENTS.md

Instructions for AI coding agents working on this repository. Humans: start with
[`README.md`](README.md).

## What this is

A curriculum of SRE training modules for Acme engineers and engineering managers, following
Google's SRE methodology. [`CURRICULUM.md`](CURRICULUM.md) is the framework: tracks, modules,
45-minute sessions and learning paths. Each module lives in `modules/<name>/` and is
self-contained: [Slidev](https://sli.dev) decks with speaker
notes, a presenter guide, handouts, and its own `AGENTS.md` with rules for that module.
**Read the module's `AGENTS.md` before changing it.** This file holds the rules that apply to
every module.

npm workspaces give every module one shared install. Run `npm install` at the root, and a
module's own scripts from its folder.

```bash
npm install          # at the root; Node.js 22.22 or later
npm run check        # every module: one `# ` heading and one speaker-notes comment per slide
npm run build        # every module's decks
npm run build:site   # every module's site/, assembled into site/ with an index page
```

There are no tests. **A change is done when `npm run check` and the module's builds succeed, and
you've looked at every slide you changed in a browser, with all its clicks revealed.**

## Rules for every module

1. **Don't invent Acme facts.** Acme's internal tools, policies, services and numbers come
   from the maintainers. If you need an example, make it obviously illustrative, say so on the
   slide or in the notes, and add a TODO to replace it. The same goes for other companies.
2. **Code on slides is illustrative.** Label it so. Where Acme has a tool that generates the
   code, say teams use that tool, never code copied from a slide.
3. **Every slide keeps speaker notes** (the `<!-- … -->` comment at the end of the slide).
   Presenters rely on them. Update them when the slide changes. Every slide has exactly one
   `# ` heading; `scripts/check-notes.sh` relies on both.
4. **Keep a module's documents consistent.** A change to what a deck says usually needs the same
   change in the module's presenter guide and handouts, and slide numbers in its documents
   updated.
5. **Modules stand alone.** Don't make one module depend on another's files. Things every deck
   shares (layouts, footer, colours, fonts, generic components) belong in the theme,
   `packages/slidev-theme-sre-education`. Module-specific components stay in the module.
6. **New modules follow the conventions** in [`README.md`](README.md#adding-a-module): their own
   `package.json` with `check`, `build` and `build:site` scripts, `"sreEducation"` metadata for
   the index page, and a row in the README's module table.
7. **Don't commit build output** (`dist/`, `dist-*/`, `site/`, PDFs) or `node_modules/`.
8. **One visual identity.** Every deck uses `theme: sre-education`. Don't set colours or fonts in
   a deck or module: use the theme's tokens (`var(--sre-primary)` and so on) and change the
   theme if something is missing. Check both light and dark mode after a theme change, and
   rebuild every module: a theme change affects them all.
9. **Sessions are 45 minutes,** built on the session template in `CURRICULUM.md`. Keep
   `CURRICULUM.md`, the module's README and its `package.json` (`"sreEducation"`) in step.
10. **Google's SRE books are the reference.** Cite chapters with `<SreRef>` (chapter slugs are
    the last part of the URL on sre.google). Where Acme differs, say so. Mark missing Acme
    facts `TODO (maintainers)`; placeholders use `<Placeholder>`.

## Writing style

- Audience: engineers and engineering managers who don't know SRE. Plain words, short sentences,
  no unexplained jargon.
- British English (prioritise, colour, behaviour).
- Sentence case for titles. Numbers as digits, units spelled out where it helps ("43 minutes").
- One idea per slide. If a slide needs a scroll, it needs splitting.

## Slidev gotchas found the hard way

- **Content overflowing the slide is silent.** Slidev clips anything below the footer area
  without a warning. Check each changed slide with all clicks shown. Usual fixes:
  - wrap a table in `<div class="text-sm">`;
  - add a slide-scoped `<style>` that cuts table padding;
  - shorten text, or split the slide.
- **Check a slide with every click revealed:** open `http://localhost:<port>/#/<n>?clicks=<k>`,
  then reload the page. The hash route alone doesn't re-render a slide you've already visited.
- **Quote the YAML `title`** if it contains a colon, or the build fails with
  "Nested mappings are not allowed in compact mappings".
- **Avoid `v-mark`.** In the static build its highlights were drawn in the wrong place, like
  strikethroughs or offset boxes. Use coloured text (`text-orange-500 font-bold`) instead.
- **Mermaid diagrams overflow sideways** when they have more than about 5 nodes in a row. Keep
  them small with `{scale: 0.75}`, or use an HTML grid of cards.
- **Long code lines are cut off,** not wrapped. Keep code under about 100 characters per line:
  use variables to shorten queries.
- **Click-highlighted code ends on its last step.** End the highlight sequence with `all`
  (`{3-4|9|…|all}`), or the code stays dimmed after the last click.
- **`[click]` markers in speaker notes must match the slide's clicks.** Presenter mode highlights
  the notes after the nth marker on the nth click.
- **A component can read the slide's click count but can't register clicks itself.** Its slide
  needs an element with `v-click="<n>"` for the highest click it uses.
- **`p` and `f` are not shortcuts in this Slidev version.** Presenter mode and fullscreen are
  toolbar buttons; presenter mode is also at `/#/presenter`.
- **Decks use `routerMode: hash`,** so a build can be served from any static host and any path
  (build with `--base ./`). It still has to be served over HTTP, not opened from disk.

## Before you finish a change

- [ ] `npm run check` and the module's builds succeed.
- [ ] Every changed slide checked in a browser with all clicks revealed: nothing cut off.
- [ ] The module's `AGENTS.md` checklist done too.
- [ ] `CURRICULUM.md`, the module README and `"sreEducation"` agree on sessions and status.
