# Reliability you can measure: SLOs at Ámbar

The `sli-slo` module of [SRE education](../../README.md).

A talk that introduces SLIs, SLOs and error budgets to Ámbar software engineers and engineering
managers who don't know SRE, in **two 45-minute sessions**, like every module in the curriculum:
what SLOs are and why they're worth it, then how to set one up. Most of their slides come from
one 45-slide source deck, `slo-intro.md`. The talk does three things:

1. **Explains** the ideas in plain language, with Netflix as a familiar example.
2. **Sells** them: why they matter to Ámbar's customers, and what each role gets out of them.
3. **Equips** teams to set up their own SLOs, leaning on the tools Ámbar already has: the
   Ámbar AI skill, the Datadog MCP, the Backstage SLO generator, the SLO policy on the Ámbar wiki
   and each department's SRE.

The deck is built with [Slidev](https://sli.dev): Markdown slides, Vue components, presenter
notes on every slide.

> **Status: not ready to present yet.** Some slides still use illustrative examples and
> placeholder names. See [`LAUNCH-TODO.md`](LAUNCH-TODO.md) for what's left.

## Presenting it?

Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md) first. It covers preparation, timing for
both sessions, section-by-section notes, a live AI demo with a fallback,
answers to likely questions, and follow-up after the session.

## Quick start

You need [Node.js](https://nodejs.org) 22.22 or later. Install once at the repository root,
then run everything else from this folder (`modules/sli-slo`):

```bash
npm ci             # at the repository root
npm run dev:1      # session 1: live preview with hot reload
npm run dev:2      # session 2
npm run dev:source # the whole source deck, for editing any slide
```

To build a static copy and serve it:

```bash
npm run build                                   # writes dist/session-1 and dist/session-2
python3 -m http.server -d dist/session-1 8767   # http://localhost:8767
```

The build is a web app: serve it over HTTP rather than opening `index.html` from disk.

### Hosting

```bash
npm run build:site   # writes site/: site/session-1/, site/session-2/ and the worksheet
```

`site/` works at any path on any static host. Usually you'll host every module together: see
the repository README. For the talk itself, present from your laptop, so the network can't stop
you.

To export PDFs of both sessions (every slide with all its clicks revealed), from the repository
root:

```bash
npx playwright install chromium   # once
npm run pdf -- sli-slo            # writes pdf/sli-slo/
```

### Presenting keys

| Key | Action |
| --- | --- |
| `→` / `space` | Next click or slide |
| `←` | Back |
| `o` | Overview of all slides |
| `g` | Go to a slide by number or title |
| `d` | Toggle dark and light mode |

Presenter mode (notes, next slide, countdown timer), fullscreen and the drawing pen are buttons
on the toolbar that appears when you move the mouse to the bottom-left corner. Presenter mode
is also at `/#/presenter`.

## What's in the talk

Session 1 covers the hook, Part 1 and Part 2, and ends with "Try it this week" and "Check
yourself". Session 2 covers Part 3, with a hands-on activity (drafting an SLI for your own
service), "Check yourself" and the invitation. The presenter guide maps every session slide to
the source deck. The source deck's parts:

| Part | Slides | What it covers |
| --- | --- | --- |
| Hook | 1–4 | "Is your service reliable?" and the pain everyone recognises |
| 1 · What they are | 5–15, 45 | SLI = good ÷ valid events; the kinds of SLI, for services, data, jobs and storage (45); Netflix examples; why not 100%; the error budget; a burn-down; a live calculator; why different services need different targets |
| 2 · Why it's worth it | 16–21 | Why it matters at Ámbar; fewer and better pages; ending the features-versus-reliability argument; getting reliability work funded; objections answered |
| 3 · How to do it | 22–40 | The 8 steps at a glance; the Ámbar toolkit; an AI walkthrough; each step from choosing a service to monthly review; prototype, then Pulumi; common mistakes; a prompts cheat sheet; the one-page summary |
| Close | 41–44 | Four things to remember, the ask of each team, Q&A, then further reading as an appendix |

Slide numbers here and in the other documents are the source deck's. "Kinds of SLI" is slide 45
because it was added after the rest: session 1 shows it just before the Netflix example. A few
source slides (the Pulumi code, common mistakes, the prompts, the one-page summary) aren't in either
session: they're there for questions, the follow-up email and the worksheet.

Four messages the talk makes a point of:

- **AI drafts; you decide.** The Ámbar AI skill (which uses the Datadog MCP and writes Pulumi in
  our format) can help with almost every step. The team owns the result, and their department's SRE
  can review it with them.
- **Everything ends up in Pulumi, for good reasons.** Prototype SLOs in Datadog as much as you
  like, then manage every SLO and alert with Pulumi, for review, history and easy recreation, and
  delete the prototype. The Pulumi comes from the
  AI skill or the Backstage SLO generator: code on the slides is illustrative.
- **Start with one microservice.** A team's first SLIs and SLOs cover a single microservice,
  scoped to its own requests. The aim is an SLI for each critical user
  journey; journeys that cross several services come next, built on the services' own SLOs.
- **An invitation, not a mandate.** Teams here are autonomous. The talk keeps velocity and
  reduces friction, gives the reasoning behind every default, and invites volunteer teams to go
  first.

## Module layout

```text
slo-intro.md            the source deck: every slide and its speaker notes (not presented on its own)
session-1.md            session 1 (what SLOs are, and why): a list of slides to take
session-2.md            session 2 (how to set one up): a list of slides to take
session-1-start.md      session 1's own slides: objectives and plan
session-1-end.md        session 1's own slides: What this means for you, Try it this week, Check yourself
session-2-start.md      session 2's own slides: objectives, plan, recall and predict
session-2-activity.md   session 2's own slide: draft an SLI, in pairs
session-2-end.md        session 2's own slides: What this means for you, Try it this week, Check yourself
components/
  BudgetCalculator.vue  live error-budget calculator (slide 14)
  BurnDown.vue          error-budget burn-down chart that builds over three clicks (slide 13)
  AiTip.vue             the 🤖 example-prompt callouts on the how-to steps
public/
  slo-worksheet.md      worksheet teams fill in for each SLO; linked from session 2's activity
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
  `<BudgetCalculator />`, `<BurnDown />`, `<AiTip tool="Ámbar AI skill" prompt="…" />`.
- The sessions take their slides from `slo-intro.md` by number (`src: ./slo-intro.md#22-25,27`),
  plus their own start, activity and end files. **If you add, remove or reorder slides in
  `slo-intro.md`, update the `src:` lists in `session-1.md` and `session-2.md`** and the tables in
  the presenter guide.
- **After changing slides, update the slide numbers** in `PRESENTER-GUIDE.md` and
  `LAUNCH-TODO.md`. Both refer to slides by number.
- Check every changed slide in the browser with all its clicks revealed: Slidev doesn't warn when
  content runs off the bottom of a slide.

## Examples and accuracy

- **Netflix** examples and targets are illustrative, not Netflix's real SLOs. The slides say so.
- **Ámbar** service names (`booking-api`, `team:bookings`, `@oncall-bookings`), the weather-data
  provider and the numbers on the burn-down and AI conversation slides are placeholders. Replace
  them with real ones before launch (see `LAUNCH-TODO.md`).
- The **code** on the slides (33, 34 and 35) is **illustrative**, and labelled so. Teams always use
  the code the Ámbar AI skill or the Backstage SLO generator writes, never code copied from the
  slides. The arguments were checked against the `pulumi_datadog` Python package and the query
  syntax against Datadog's docs, but it hasn't been run against a Datadog account.
- The error budget policy thresholds on slide 36 are an example. The
  **SLO policy on the Ámbar wiki** is the source of truth; make sure the deck agrees with it.

## Further reading

- [Google SRE book, chapter 4: Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)
- [SRE Workbook: Implementing SLOs](https://sre.google/workbook/implementing-slos/)
- [SRE Workbook: Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/)
- [Datadog: Service Level Objectives](https://docs.datadoghq.com/service_management/service_level_objectives/)
- [Datadog: SLO burn rate alerts](https://docs.datadoghq.com/service_management/service_level_objectives/burn_rate/)
- [Slidev documentation](https://sli.dev)
