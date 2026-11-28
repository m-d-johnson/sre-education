# SRE education

Training material on site reliability engineering (SRE) for Acme's whole engineering
organisation: VPs and senior leaders, engineering managers, software engineers, data engineers,
and SREs and platform engineers. It follows Google's SRE methodology. It's organised into three **tracks** of
**modules**, and every module is made of **45-minute sessions**: Slidev decks with speaker
notes, a presenter guide, and handouts such as worksheets. All decks share one visual identity.

**Start with [`CURRICULUM.md`](CURRICULUM.md):** the framework, the 45-minute session template,
every module and session, and suggested learning paths. **[`TODO.md`](TODO.md)** lists what's
left, above all the Acme-specific facts, processes and policies still to be added.

**Acme is a stand-in.** This is the generic, public version of the curriculum: "Acme" stands for
the organisation that adopts it. To use it at your organisation, fork it, replace Acme with your
own name, fill in the `TODO (maintainers)` gaps, and set `EXPORT_PDFS` (see below) if you want
PDF copies.

> **Using this in your own organisation?** Start with [`FORKING.md`](FORKING.md): a checklist of
> everything to customise, and `npm run fork:status` shows what's left.

## Modules

| Track | Modules |
|---|---|
| Foundations | [What SRE is](modules/sre-foundations/) · [Service level objectives](modules/sli-slo/) · [Toil and automation](modules/toil-automation/) · [Working with the platform](modules/working-with-platform/) |
| Observe and respond | [Monitoring and alerting](modules/monitoring-alerting/) · [Being on-call](modules/on-call/) · [Managing incidents](modules/incident-response/) · [Postmortems](modules/postmortems/) |
| Build and run reliably | [Releasing safely](modules/release-engineering/) · [Handling overload](modules/overload/) · [Capacity planning](modules/capacity-planning/) · [Production readiness](modules/production-readiness/) |
| For specific roles | [Reliability for leaders](modules/reliability-for-leaders/) · [Reliability for data pipelines](modules/data-pipelines/) · [Practising SRE](modules/practising-sre/) |

Each module's status is in [`CURRICULUM.md`](CURRICULUM.md#tracks-and-modules) and on the site's
index page: **draft** modules have content; **placeholders** are outlines built from the session
template, with dashed boxes where the content goes. Each role has a learning path in
[`CURRICULUM.md`](CURRICULUM.md#learning-paths). Start with a module's `README.md`; if you're
presenting, read its `PRESENTER-GUIDE.md`.

The material is written for a company of autonomous teams: it aims to keep teams shipping fast
and remove friction, gives the reasoning behind every default, and invites rather than mandates.
Every session says so early, in "How we'll work with you".

## Quick start

You need [Node.js](https://nodejs.org) 22.22 or later, and Python 3 to serve a built deck.

```bash
npm install                # once, at the repository root: installs every module
cd modules/sli-slo
npm run dev:1              # session 1, live preview with hot reload
```

Each module's README lists its own commands. From the repository root:

```bash
npm run check              # contrast, sessions and timing, language, skills, speaker notes
npm run build              # every module's decks
npm run build:site         # one site with every module, in site/
npm run serve:site         # serve site/ at http://localhost:8770
```

## Hosting

`npm run build:site` writes a single static site to `site/`: an index page that lists every
module by track, with each module in its own folder (`site/sli-slo/`, and so on). All links are
relative, so you can upload `site/` to any static host, at any path, without rebuilding. No
server configuration is needed.

Host it **internally, behind Acme sign-in**, not on a public site. The material names
internal tools and policies, and anyone who can open a deck can read its speaker notes and open
presenter mode.

For a live session, present from your laptop (`npm run dev:1` in the module's folder, or serve
the module's built `site/` folder), so the network can't stop you.

## Releases and PDFs

- **Every push to `main` makes a release,** numbered `yyyymmddnn`: the date in UTC, then a
  two-digit number that starts at `01` each day and goes up by one per release (so
  `2026112801`, `2026112802`, then `2026112901` the next day). The number is the release's tag,
  and it appears at the foot of the site's index page and in `version.txt`. Each release holds
  `sre-education-site.zip`, the whole site, ready to host or to serve locally;
  [the latest release](../../releases/latest) is always the newest build.
- **Vercel:** if the `VERCEL_TOKEN` secret and the `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`
  variables are set, every push to `main` deploys the site to the Vercel project's production
  URL. The workflow's header comment says how to set them up.
- **PDFs are off for now,** to keep CI quick and the hosted site small, and they're never
  committed (`pdf/` is in `.gitignore`). To turn them back on in CI, on this host or another,
  set the repository variable `EXPORT_PDFS` to `true`: CI then exports a PDF of every deck (each
  slide with all its content revealed), links them from the site, and adds
  `sre-education-pdfs.zip` to the run's artifacts and the release.
  Useful for an organisation's internal copy; the public version ships none.
- **Every CI run** uploads the site (and the PDFs, if on) as artifacts, so a pull request's
  changes can be reviewed before merging.

To make PDFs locally: `npx playwright install chromium` once, then `npm run pdf` (only the
modules that changed since your last export) or `npm run pdf -- --all`.

## Repository layout

```
CURRICULUM.md             the framework: tracks, modules, sessions, learning paths
TODO.md                   what's left: Acme facts and policies, modules to write, delivery
modules/
  sli-slo/                one module: its decks, components, handouts and documents
  …                       one folder per module
packages/
  slidev-theme-sre-education/   the shared theme: colours, fonts, layouts, footer, components
pdf/                      PDF exports, if you make them (npm run pdf); not committed
scripts/
  lib.mjs                 shared helpers: reading modules, decks, slides and tokens; reporting findings
  module.mjs              a module's dev, build, site and check commands (each module's npm scripts call it)
  new-module.mjs          creates a module from templates/module/ (npm run new-module)
  build-site.mjs          assembles every module's site/ into one site, with the index and skills pages
  site-html.mjs           the landing page's HTML, styles and Markdown rendering
  next-version.mjs        works out the next release number, yyyymmddnn
  check-contrast.mjs      checks the theme's colours meet WCAG AA contrast and colour-blind distinctness
  check-sessions.mjs      checks every session's template, 45-minute plan and house style
  check-language.mjs      checks for gendered, ableist and non-inclusive language
  check-notes.mjs         checks a deck has one heading and speaker notes per slide
  check-skills.mjs        validates the AI skills in skills/
  install-skills.mjs      installs the AI skills for Claude Code (npm run skills:install)
  export-pdfs.mjs         exports PDFs of the modules whose inputs changed (npm run pdf)
  fork-status.mjs         counts what a fork still has to customise (npm run fork:status)
skills/                   AI skills for SRE practice, with an index: skills/README.md
templates/module/         the starting point for a new module
eslint.config.mjs         lint rules for the scripts, theme and components (npm run lint)
.github/workflows/        CI/CD: checks, the site, numbered releases, Vercel, optional PDFs
package.json              npm workspaces: one install for every module
AGENTS.md                 instructions for AI coding agents working on this repository
```

## Adding a module

```bash
npm run new-module -- secure-coding --title "Secure coding" --sessions 2
npm install
```

This creates `modules/secure-coding/` from [`templates/module/`](templates/module/): one deck per
45-minute session, already on the session template, with a `README.md`, `PRESENTER-GUIDE.md`,
`AGENTS.md` and a `package.json` that the repository's scripts and CI pick up. It passes every
check as it is, so you can build and preview it straight away (`npm run dev:1` in its folder).
Then:

1. Write the sessions, replacing each `<Placeholder>` box and template line.
   [`modules/sli-slo`](modules/sli-slo/) shows a finished module.
2. Add it to [`CURRICULUM.md`](CURRICULUM.md): its track's table and the learning paths it
   belongs in.
3. When it's written, set `"status": "draft"` under `"sreEducation"` in its `package.json`.

Options: `--track "…"`, `--sessions n` (1 to 8), `--description "…"`, and `--single-role` for a
module only one role takes (it has no "What this means for you" slide).

### Modules beyond the SRE core

The core tracks (Foundations, Observe and respond, Build and run reliably, For specific roles) teach Google's SRE methodology. An
organisation can add its own modules alongside them: secure coding, a cloud platform, its
incident tooling. Give such a module its own track name:

```bash
npm run new-module -- our-deploy-pipeline --title "Our deploy pipeline" --track "Our organisation"
```

Any track that isn't a core one appears on the site's index after the curriculum, under
**"Beyond the SRE core"**, with its modules grouped by track. These modules use the same theme,
template and checks, so they look and teach like the rest.

## Visual identity

Every deck uses the shared theme, [`slidev-theme-sre-education`](packages/slidev-theme-sre-education/),
whose README is the **style guide**. In short: a calm, professional look with one palette (ink,
teal for structure, amber for the one thing to notice), Inter and JetBrains Mono (bundled, so
decks work offline), Carbon line icons instead of emoji, and a small set of components (cards,
callouts, quotes, citations of the Google SRE books, placeholders). Dark cover and end slides,
teal section dividers, and a footer with progress tie every session together.

Don't restyle a deck: follow the style guide, and change the theme if something is missing.
