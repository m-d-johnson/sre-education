# Reliability you can measure: SLOs at Acme

The `sli-slo` module of [SRE education](../../README.md).

A talk that introduces SLIs, SLOs and error budgets to Acme software engineers and engineering
managers who don't know SRE. It comes in three forms, all taken from one 44-slide deck: two
**45-minute sessions** (the curriculum's standard), the full deck for a 90-minute slot, and a
30-slide selection for a 60-minute one. It does three things:

1. **Explains** the ideas in plain language, with Netflix as a familiar example.
2. **Sells** them: why they matter to Acme's customers, and what each role gets out of them.
3. **Equips** teams to set up their own SLOs, leaning on the tools Acme already has: the
   Acme AI skill, the Datadog MCP, the Backstage SLO generator, the SLO policy on the Acme wiki
   and each domain's SRE.

The deck is built with [Slidev](https://sli.dev): Markdown slides, Vue components, presenter
notes on every slide.

> **Status: not ready to present yet.** Some slides still use illustrative examples and
> placeholder names. See [`LAUNCH-TODO.md`](LAUNCH-TODO.md) for what's left.

## Presenting it?

Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md) first. It covers preparation, timing for
the 90-minute and 60-minute versions, section-by-section notes, a live AI demo with a fallback,
answers to likely questions, and follow-up after the session.

## Quick start

You need [Node.js](https://nodejs.org) 22.22 or later. Install once at the repository root,
then run everything else from this folder (`modules/sli-slo`):

```bash
npm install        # at the repository root
npm run dev        # the full 90-minute deck: live preview with hot reload
npm run dev:60     # the 60-minute version
```

To build a static copy and serve it:

```bash
npm run build      # 90-minute deck, writes dist/
npm run serve      # http://localhost:8767 (needs Python 3)

npm run build:60   # 60-minute version, writes dist-60/
npm run serve:60   # http://localhost:8768
```

The build is a web app: serve `dist/` over HTTP rather than opening `index.html` from disk.

### Hosting

```bash
npm run build:site   # writes site/: the 90-minute deck at the top, the 60-minute one in site/60/
```

`site/` works at any path on any static host. Usually you'll host every module together: see
[Hosting](../../README.md#hosting) in the repository README, and host it **internally, behind
Acme sign-in**. For the talk itself, present from your laptop with `npm run serve`, so the
network can't stop you.

To export a PDF (with every click step as its own page):

```bash
npm i -D playwright-chromium   # once
npm run export      # 90-minute deck
npm run export:60   # 60-minute version
```

### Presenting keys

| Key | Action |
|---|---|
| `→` / `space` | Next click or slide |
| `←` | Back |
| `o` | Overview of all slides |
| `g` | Go to a slide by number or title |
| `d` | Toggle dark and light mode |

Presenter mode (notes, next slide, countdown timer), fullscreen and the drawing pen are buttons
on the toolbar that appears when you move the mouse to the bottom-left corner. Presenter mode
is also at `/#/presenter`.

## What's in the talk

| Part | Slides | What it covers |
|---|---|---|
| Hook | 1–4 | "Is your service reliable?" and the pain everyone recognises |
| 1 · What they are | 5–15 | SLI = good ÷ valid events; Netflix examples; why not 100%; the error budget; a burn-down; a live calculator; why different services need different targets |
| 2 · Why it's worth it | 16–21 | Why it matters at Acme; fewer and better pages; ending the features-versus-reliability argument; getting reliability work funded; objections answered |
| 3 · How to do it | 22–40 | The 8 steps at a glance; the Acme toolkit; an AI walkthrough; each step from choosing a service to monthly review; prototype, then Pulumi; common mistakes; a prompts cheat sheet; the one-page summary |
| Close | 41–44 | Four things to remember, the ask of each team, Q&A, then further reading as an appendix |

Slide numbers here and in the other documents are the full deck's. The 60-minute version keeps
30 of these slides; the presenter guide lists which, with their numbers in that version.

Four messages the talk makes a point of:

- **AI drafts; you decide.** The Acme AI skill (which uses the Datadog MCP and writes Pulumi in
  our format) can help with almost every step. The team owns the result, and their domain SRE
  can review it with them.
- **Everything ends up in Pulumi, for good reasons.** Prototype SLOs in Datadog as much as you
  like, then manage every SLO and alert with Pulumi, for review, history and easy recreation, and
  delete the prototype. The Pulumi comes from the
  AI skill or the Backstage SLO generator: code on the slides is illustrative.
- **Start with one microservice.** A team's first SLIs and SLOs cover a single microservice,
  scoped to its own requests. Customer journeys that cross several services matter, but they
  come later, built on the services' own SLOs.
- **An invitation, not a mandate.** Teams here are autonomous. The talk keeps velocity and
  reduces friction, gives the reasoning behind every default, and invites volunteer teams to go
  first.

## Module layout

```
slo-intro.md            the full deck (90 minutes): all slides and speaker notes
slo-intro-60.md         the 60-minute version: a list of slides taken from slo-intro.md
session-1.md            45-minute session 1 (what SLOs are, and why): slides taken from slo-intro.md
session-2.md            45-minute session 2 (how to set one up): slides taken from slo-intro.md
components/
  BudgetCalculator.vue  live error-budget calculator (slide 14)
  BurnDown.vue          error-budget burn-down chart that builds over three clicks (slide 13)
  AiTip.vue             the 🤖 example-prompt callouts on the how-to steps
public/
  slo-worksheet.md      worksheet teams fill in for each SLO; linked from slide 40
PRESENTER-GUIDE.md      how to deliver the talk
LAUNCH-TODO.md          what's left before the first real delivery
AGENTS.md               instructions for AI coding agents working on this module
package.json            npm scripts, and the module's entry on the site's index page
```

## Editing the deck

- Slides live in `slo-intro.md`, separated by `---`. A slide's settings (such as
  `layout: section`) go in a small front-matter block after the separator.
- Speaker notes are the HTML comment (`<!-- … -->`) at the end of each slide. Keep them up to date:
  presenters rely on them.
- In speaker notes, a `[click]` marker starts the text for the next click. Presenter mode
  highlights the notes for the click you're on. Keep the markers in step with the slide's clicks.
- A slide with `part: …` in its front matter starts a new segment of the footer's progress bar.
- Click-by-click reveals use `<v-click>`, `<v-clicks>` and `v-click` attributes. Code highlighting
  steps use the `{1-4|8|…}` syntax after the language name.
- Components in `components/` are available on every slide without importing:
  `<BudgetCalculator />`, `<BurnDown />`, `<AiTip tool="Acme AI skill" prompt="…" />`.
- The 60-minute version has no slides of its own. `slo-intro-60.md` lists which slides to take
  from `slo-intro.md` (`src: ./slo-intro.md#1-12`). **If you add, remove or reorder slides, update
  that list** and the table in the presenter guide.
- **After changing slides, update the slide numbers** in `PRESENTER-GUIDE.md` and
  `LAUNCH-TODO.md`. Both refer to slides by number.
- Check every changed slide in the browser with all its clicks revealed: Slidev doesn't warn when
  content runs off the bottom of a slide.

## Examples and accuracy

- **Netflix** examples and targets are illustrative, not Netflix's real SLOs. The slides say so.
- **Acme** service names (`quote-api`, `team:quotes`, `@oncall-quotes`), the vehicle-data
  provider and the numbers on the burn-down and AI conversation slides are placeholders. Replace
  them with real ones before launch (see `LAUNCH-TODO.md`).
- The **code** on the slides (33, 34 and 35) is **illustrative**, and labelled so. Teams always use
  the code the Acme AI skill or the Backstage SLO generator writes, never code copied from the
  slides. The arguments were checked against the `pulumi_datadog` Python package and the query
  syntax against Datadog's docs, but it hasn't been run against a Datadog account.
- The error budget policy thresholds on slide 36 are an example. The
  **SLO policy on the Acme wiki** is the source of truth; make sure the deck agrees with it.

## Further reading

- [Google SRE book, ch. 4: Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)
- [SRE Workbook: Implementing SLOs](https://sre.google/workbook/implementing-slos/)
- [SRE Workbook: Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/)
- [Datadog: Service Level Objectives](https://docs.datadoghq.com/service_management/service_level_objectives/)
- [Datadog: SLO burn rate alerts](https://docs.datadoghq.com/service_management/service_level_objectives/burn_rate/)
- [Slidev documentation](https://sli.dev)
