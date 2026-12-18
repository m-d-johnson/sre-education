# slidev-theme-sre-education

The shared [Slidev](https://sli.dev) theme for every SRE education deck, and the **style guide**
for the material. The aim is calm, professional slides that look like one series: one palette,
one type scale, one set of components, line icons, and colour used only to mean something.

Use it in a deck's headmatter:

```yaml
---
theme: sre-education
title: "Module: Session title"
module: Module name          # the module, shown above the title on the cover and on the end slide
session: Session 1 of 2      # shown at the foot of the cover
duration: 45min              # sets the presenter-mode timer, and shows "45 minutes" on the cover
timer: countdown
layout: cover
---
```

A module gets the theme from the workspace: add `"slidev-theme-sre-education": "*"` to its
`dependencies`.

## Principles

1. **Calm by default.** White space, dark text, one accent. Most slides use only ink and the
   primary teal.
2. **Colour means something.** Teal is structure. Amber marks the one thing to notice. Green,
   yellow and red mean good, caution and bad, and nothing else.
3. **One idea per slide,** revealed a step at a time. If a slide needs a scroll, split it.
4. **Components, not hand-made boxes.** Cards, callouts and quotes come from the theme, so every
   deck matches. Decks never set colours or fonts.
5. **Line icons, no emoji.** One icon set (Carbon), used sparingly, the same size everywhere.

## Colour

All colours live in [`styles/tokens.css`](styles/tokens.css), with a light and a dark value. To
rebrand (for example to Ámbar's brand colours), change that file only.

| Role | Token | Light | Use it for | Don't use it for |
| --- | --- | --- | --- | --- |
| Ink | `--sre-ink` | `#0f1b2d` | Titles; cover and end backgrounds | |
| Text | `--sre-text` | `#243042` | Body text | |
| Muted | `--sre-muted` | `#5a6578` | Secondary text, captions, labels | Anything people must read to follow |
| Subtle | `--sre-subtle` | `#626b7c` | Fine print: "illustrative", axis labels | |
| Surface, line | `--sre-surface`, `--sre-line` | `#f5f7fa`, `#e2e6ec` | Quiet backgrounds, hairlines | |
| Primary | `--sre-primary` | `#0d7776` | Structure: section slides, links, bullets, card stripes, the top band | Emphasis |
| Accent | `--sre-accent` | `#cd7925` | Fills, stripes and bars: the **one** thing to notice on a slide; the error budget; the progress bar | Text: use `--sre-accent-ink` (`#9f580d`), which `text-accent` already does |
| OK, warn, danger | `--sre-ok`, `--sre-warn`, `--sre-danger` | `#1a5c2e`, `#8a5a00`, `#c43156` | Meaning: good, caution, bad | Decoration, or telling items apart |

Each colour has a `-soft` tint for backgrounds (`--sre-primary-soft` and so on).

In decks, use the theme's utility classes rather than raw colours: `text-ink`, `text-muted`,
`text-subtle`, `text-primary`, `text-primary-strong`, `text-accent`, `text-ok`, `text-warn`,
`text-danger`, `bg-surface`, `eyebrow` (a small uppercase label) and `lead` (a larger opening
sentence). Where a utility class doesn't exist, use the token: `bg-[var(--sre-primary)]`. Never
use Tailwind's named colours (`text-blue-500`) or `opacity-*` to grey out text.

## Type

Inter for text and JetBrains Mono for code, both bundled (`@fontsource`), so decks render the
same offline.

| Element | Size and weight | Notes |
| --- | --- | --- |
| Cover title | 3.75rem, 750 | One or two lines |
| Section title (`##` on a section slide) | 3.75rem, 750 | Above it, `# Part N` becomes a small uppercase label |
| Slide title (`#`) | 2.25rem, 700, tight tracking | **One per slide, sentence case, one line** |
| Subtitle (paragraph after the title) | 1.125rem, muted | Optional |
| Group heading (`###`) | 1.25rem, 650 | Column and group headings |
| Body | 1.1rem, line height 1.5 | |
| Card title | 1.125rem, 650 | |
| Label (`eyebrow`, card `eyebrow`, table headers) | 0.75rem, uppercase, tracked | |

Bold text keeps its surrounding colour. Use it for the phrase to remember, not for whole
sentences.

## Layouts

| Layout | Use it for |
| --- | --- |
| `cover` | The title slide. See [Title pages](#title-pages) |
| `section` | Part dividers: teal gradient, `# Part 1` (small label) and `## Title` (large) |
| `statement` | One sentence, large, with an amber rule under it |
| `fact` | One number, very large, in teal, with a caption |
| `end` | The closing slide, usually `# Questions?`. Matches the cover, with the course and module at the foot |
| everything else | Slidev's built-in layouts, with the theme's top band and typography |

Every slide except the cover and end gets a **footer**: the current part, the slide number, and
a progress bar in amber. A slide with `part: Name` in its front matter starts a new part.

## Title pages

Every session opens with a `cover` slide that places it in the course, from the top down:

| Level | Where it comes from | Example |
| --- | --- | --- |
| **Course** | Fixed in the theme (`course` and `courseTagline` in headmatter override it) | SRE EDUCATION · A course in site reliability engineering |
| **Module** | `module` in the headmatter, after a small amber "Module" label | Service level objectives |
| **Session title** | The slide's `#` heading | Reliability you can measure |
| Summary | The paragraph under the heading: one sentence | SLIs, SLOs and error budgets… |
| **Session** and length | `session` and `duration` in the headmatter, at the foot | Session 1 of 2 · 45 minutes |

Rules:

- **Every deck sets `module`, `session` and `duration`.** `module` matches the module's title in
  its `package.json` (`"sreEducation": { "title" }`) and in `CURRICULUM.md`.
- **`session` is "Session k of n"** when the `#` title already names the session. Add
  " · name" only when it doesn't, as in the SLO module's session decks, whose shared title slide
  says "Reliability you can measure".
- **Don't repeat the course or module in the `#` title.** The cover shows them.
- The `end` slide repeats the course and module at its foot, so a session opens and closes the
  same way.

## Components

| Component | Use it for |
| --- | --- |
| `<Card title="…" icon="i-carbon-…" tone="…" eyebrow="…">` | Grids of two to six related ideas. Hairline box with a coloured top stripe |
| `<Callout kind="note\|tip\|warn\|danger\|key" title="…">` | One highlighted point per slide: the key point, a tip, a caution (`warn`, yellow) or something bad (`danger`, red) |
| `<blockquote>` | Spoken examples and quotations. Add `class="quote-muted"` for a "before" example |
| `<SreRef book="sre-book" ch="5" slug="eliminating-toil" title="Eliminating Toil" />` | Citing Google's books, on "Further reading" slides. `book` is `sre-book` or `workbook` (with `slug`, the last part of the chapter's URL on sre.google), or `bsrs` (*Building Secure and Reliable Systems*) `swe-book` (*Software Engineering at Google*) or `sre-book-2e` (the SRE book's second edition, which isn't free online and links to O'Reilly), which need only `ch`. `utils/books.js` holds the books and their addresses |
| `<Placeholder label="To add: …">` | Content not written yet, or Ámbar facts still to come |
| `<Activity minutes="2" kind="pairs\|solo\|room\|predict">` | A short in-session activity: what the room does, and for how long. At least one per part |
| `<OurCommitments />`, `<OurCommitments compact />` | "How we'll work with you": the platform and SRE teams' commitments to teams. Early in every session: compact on the plan slide. The wording lives in the component only |
| `<SreLogo :size="40" />` | The mark: a reliability gauge whose last segment is the error budget |
| `<NotGoogle compact />` | On every plan slide: one line saying the organisation isn't Google, so the details differ but the principles are the same. `<NotGoogle />` is a callout. The name comes from the `organisation` default |
| `<QrCode deck="on-call/session-1" />` | On every "Try it this week" slide: a QR code (bottom right) that opens that slide on a phone, from the published site. See "QR codes" below |
| `<NameWheel entries="A\|B\|C" />` | A spinning wheel that picks one entry: who goes first among volunteers, an order, or a scenario. See "Name wheel" below |

**Card tones:** `primary` (default) for ordinary items; `accent` for the one that matters most;
`ok`, `warn` and `danger` only when the card means good, caution or bad (the "budget left /
running low / spent" cards); `muted` for background items and counter-examples. Don't give
neighbouring cards different tones just to tell them apart.

### QR codes

`<QrCode>` encodes the deck's page on the published site, plus the current slide, so people can
take the "Try it this week" task away on their phone. Two settings, in the theme's
`package.json` under `slidev.defaults` (or a deck's headmatter, to change one deck):

- `siteUrl`: where the site is published, such as `https://sre-education.vercel.app`. A fork
  sets its own. Empty hides every QR code.
- `qrCodes`: `true` to show them. **Set it to `false` where phones aren't used in sessions:**
  every QR code disappears, and nothing else on the slides changes.

The code is always black on white, in dark mode too, so phone cameras can read it, and its
caption is a link that makes sense on its own.

### Name wheel

`<NameWheel>` (and the site's own page, `tools/name-wheel.html`) is a wheel like the ones on
name-picker websites: type names or choices, one per line, and spin. It can shuffle, sort and
remove each name once chosen. It uses the theme's colours, works with the keyboard, announces the
result to screen readers, and skips the spin for people who prefer reduced motion. The names stay
in the page: nothing is stored or sent.

Use it for **volunteers, an order or a scenario**, never to call on someone who hasn't offered
(see "About systems, never people" in the repository's `AGENTS.md`). Its logic is one plain
custom element, [`utils/name-wheel.js`](utils/name-wheel.js), shared by the component and the
site.

## Icons

Use [Carbon](https://icones.js.org/collection/carbon) line icons, through UnoCSS classes:
`<span class="i-carbon-time" />` or `<Card icon="i-carbon-time" …>`. Slidev bundles the set, so it
works offline.

- **No emoji** anywhere on a slide. They render differently on every machine and look informal.
- **Icons belong in cards, callouts and group headings,** one per item, never as decoration in
  running text.
- **Same meaning, same icon** across modules: `i-carbon-target` for SLOs, `i-carbon-wallet` for
  error budgets, `i-carbon-time` for time, `i-carbon-machine-learning-model` for the AI skill,
  `i-carbon-user-favorite` for the department's SRE, `i-carbon-warning-alt` for warnings.
- Check a new icon name exists: a wrong name silently renders nothing.

## Layout rules

- **Grids:** two to four columns, `gap-4` or `gap-5`. Cards in a row share a height.
- **Reveal one idea per click** with `v-click` and `<v-clicks>`. Don't animate anything else.
- **Leave space.** Content stops well above the footer. If it doesn't fit, cut words before you
  shrink text, and split the slide before you go below `text-sm`.
- **Tables** for comparisons of three or more rows; cards for two to six parallel ideas; a list
  for anything else.
- **Diagrams** use cards or SVG drawn with the tokens. No screenshots of other decks' styles.

## Accessibility

The theme follows the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. Most of it is
built in; the rest depends on how decks use it.

**Built into the theme:**

- **Contrast.** Every colour used for text reaches 4.5:1 against every background it's used on,
  in light and dark mode; fills and bars reach 3:1. `npm run check` runs
  `scripts/check-contrast.mjs`, which fails if a token change breaks this. Text on the dark cover,
  section and end slides uses solid colours, not `opacity`, so its contrast is known.
- **Language.** Every deck's page is marked `lang="en-GB"`, so screen readers pronounce it
  correctly (set in this theme's `package.json`).
- **Motion.** People whose system asks for reduced motion get no slide transitions or animated
  reveals.
- **Focus.** Links and controls show a clear focus ring for keyboard users.
- **Colour blindness.** The status colours (ok, warn, danger) are chosen to stay distinguishable
  with protanopia, deuteranopia and tritanopia: the strongest forms of colour vision deficiency,
  which in all its forms affects about 1 in 12 men and 1 in 200 women. The same check simulates
  them: a token change that makes two status colours too
  alike fails `npm run check`. Danger is a raspberry red, not a pure red, for this reason.
- **Links** are underlined, not told apart by colour alone. Icons are decorative and hidden from
  screen readers; the text beside them carries the meaning.

**Up to each deck:**

- **Never use colour alone to carry meaning.** An ok, warn or danger card always has an icon
  (`npm run check` fails without one), and its title says what it means. Charts label their lines
  and points, and use line style (solid, dashed) as well as colour.
- **Keep text readable from the back of the room:** body text at the default size, `text-sm` at
  the smallest for dense tables, and `text-xs` only for labels.
- **One `#` title per slide, in order,** so the slide structure makes sense read aloud. Tables
  have a header row with a name in every column.
- **Write link text that makes sense on its own** ("the SLO policy"), never "click here".
- **Describe anything visual.** A chart or diagram drawn in SVG gets `role="img"` and an
  `aria-label` that says what it shows (see the SLO module's `BurnDown`). Images need `alt`
  text.
- **Interactive components** use real buttons and inputs with visible labels, say which option
  is selected (`aria-pressed`), and announce results that change (`aria-live`).
- **Don't rely on animation or clicks to convey something essential.** Everything a click
  reveals is also in the speaker notes, and the PDF export shows every slide fully revealed.
- **Speaker notes are a transcript.** Presenters should say what's on the slide, not just point
  at it, so people who can't see the screen can follow.

## Dark mode

Every token has a dark value, and the components and layouts use the tokens, so decks work in
dark mode (`d`) without changes. Check both after any theme change.
