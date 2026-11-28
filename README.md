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
npm run check              # every module: one heading and speaker notes per slide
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

For a live session, present from your laptop (`npm run serve` in the module's folder), so the
network can't stop you.

## Hosting, PDFs and releases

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
  build-site.mjs          assembles every module's site/ into one site with an index page
  next-version.mjs        works out the next release number, yyyymmddnn
  check-contrast.mjs      checks the theme's colours meet WCAG AA contrast (part of npm run check)
  check-sessions.mjs      checks every session's template, 45-minute plan and house style (part of npm run check)
  check-language.mjs      checks for gendered, ableist and non-inclusive language (part of npm run check)
  check-skills.mjs        validates the AI skills in skills/ (part of npm run check)
  install-skills.mjs      installs the AI skills for Claude Code (npm run skills:install)
skills/                   AI skills for SRE practice, with an index: skills/README.md
  export-pdfs.mjs         exports PDFs of the modules whose inputs changed
  check-notes.sh          checks a deck has one heading and speaker notes per slide
.github/workflows/        CI/CD: checks, the site, numbered releases, Vercel, optional PDFs
package.json              npm workspaces: one install for every module
AGENTS.md                 instructions for AI coding agents working on this repository
```

## Adding a module

1. Add it to [`CURRICULUM.md`](CURRICULUM.md) first: track, sessions and objectives.
   Create `modules/<name>/` with its own `package.json`. The `name` must be unique. Depend on
   `@slidev/cli` and `"slidev-theme-sre-education": "*"`, and set `theme: sre-education` in
   every deck.
2. Give it these npm scripts, so the repository's scripts and CI pick it up:
   - `check`: run `../../scripts/check-notes.sh` on each deck;
   - `build` (and any variants), writing to `dist/`;
   - `build:site`: build every deck into the module's own `site/` folder with `--base ./`.
3. Describe it for the index page under `"sreEducation"` in its `package.json`:
   ```json
   "sreEducation": {
     "track": "Foundations", "order": 12, "title": "Module title", "status": "placeholder",
     "sessions": 2,
     "links": [{ "label": "Session 1: …", "path": "session-1/" }]
   }
   ```
4. Write one deck per 45-minute session (`session-1.md`, …) following the session template in
   the curriculum, and a `README.md`, a `PRESENTER-GUIDE.md` and an `AGENTS.md`. Any placeholder
   module, such as [`modules/on-call`](modules/on-call/), is a starting point to copy;
   [`modules/sli-slo`](modules/sli-slo/) shows a finished one. Add it to the table above.

## Visual identity

Every deck uses the shared theme, [`slidev-theme-sre-education`](packages/slidev-theme-sre-education/),
whose README is the **style guide**. In short: a calm, professional look with one palette (ink,
teal for structure, amber for the one thing to notice), Inter and JetBrains Mono (bundled, so
decks work offline), Carbon line icons instead of emoji, and a small set of components (cards,
callouts, quotes, citations of the Google SRE books, placeholders). Dark cover and end slides,
teal section dividers, and a footer with progress tie every session together.

Don't restyle a deck: follow the style guide, and change the theme if something is missing.
