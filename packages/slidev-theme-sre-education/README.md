# slidev-theme-sre-education

The shared [Slidev](https://sli.dev) theme for every SRE education deck. It gives all modules
the same look: colours, fonts, title and section slides, the footer, and a few components.

Use it in a deck's headmatter:

```yaml
---
theme: sre-education
title: "Deck title"
module: Module name          # shown above the title on the cover
session: Session 1 of 2      # optional
duration: 45min              # sets the presenter-mode timer, and shows "45 minutes" on the cover
timer: countdown
layout: cover
---
```

A module gets the theme from the workspace: add `"slidev-theme-sre-education": "*"` to its
`dependencies`.

## Identity

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--sre-ink` | `#13203a` | `#e6e9ef` | Text, cover and end slides |
| `--sre-primary` | `#0b6e6e` | `#3cc6bd` | Links, section slides, the top band |
| `--sre-accent` | `#e8890c` | `#f5a524` | Progress bar, highlights: the "error budget" colour |
| `--sre-ok` / `--sre-warn` / `--sre-danger` | | | Callouts and charts |

All colours live in [`styles/tokens.css`](styles/tokens.css). To rebrand (for example to
Acme's brand colours), change that file only. Fonts are Inter and JetBrains Mono, bundled from
`@fontsource`, so decks render the same offline.

The mark is a reliability gauge whose last segment is the error budget (`SreLogo`).

## Layouts

| Layout | Use it for |
|---|---|
| `cover` | The title slide. Shows `module`, `session` and `duration` from the headmatter |
| `section` | Part dividers: `# Part 1` (small kicker) and `## Title` (large) |
| `statement`, `fact` | One sentence or one number, in the primary colour |
| `end` | The closing slide, usually `# Questions?` |
| everything else | Slidev's built-in layouts, with the theme's top band and typography |

Every slide except the cover and end gets a footer: the current part, the slide number, and a
progress bar. A slide with `part: Name` in its front matter starts a new part.

## Components

| Component | What it does |
|---|---|
| `<Placeholder>…</Placeholder>` | A dashed box for content not written yet. Search for `<Placeholder` to find gaps |
| `<SreRef book="sre-book" ch="5" slug="eliminating-toil" title="Eliminating Toil" />` | Cites a chapter of Google's SRE book or workbook, linked to sre.google |
| `<Callout kind="tip">…</Callout>` | A tip, `note`, `warn` or `key` point |
| `<Card title="…" icon="🎯" tone="accent">…</Card>` | A bordered card for grids of ideas; `tone` is `primary`, `accent`, `ok`, `warn`, `danger` or `muted` |
| `<SreLogo :size="40" />` | The mark |
