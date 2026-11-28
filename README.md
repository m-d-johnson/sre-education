# SRE education

Training material on site reliability engineering (SRE) for Acme engineers and engineering
managers. Each **module** is a self-contained talk: slides with speaker notes, a presenter
guide, and handouts such as worksheets.

## Modules

| Module | What it covers | Formats |
|---|---|---|
| [`sli-slo`](modules/sli-slo/) | SLIs, SLOs and error budgets: what they are, why they're worth it, and how to set one up for a microservice | 90-minute and 60-minute decks, presenter guide, worksheet |

Start with a module's `README.md`. If you're presenting, read its `PRESENTER-GUIDE.md`.

## Quick start

You need [Node.js](https://nodejs.org) 22.22 or later, and Python 3 to serve a built deck.

```bash
npm install                # once, at the repository root: installs every module
cd modules/sli-slo
npm run dev                # live preview with hot reload
```

Each module's README lists its own commands. From the repository root:

```bash
npm run check              # every module: one heading and speaker notes per slide
npm run build              # every module's decks
npm run build:site         # one site with every module, in site/
npm run serve:site         # serve site/ at http://localhost:8770
```

## Hosting

`npm run build:site` writes a single static site to `site/`: an index page that links every
module, with each module in its own folder (`site/sli-slo/`, and so on). All links are
relative, so you can upload `site/` to any static host, at any path, without rebuilding. No
server configuration is needed.

Host it **internally, behind Acme sign-in**, not on a public site. The material names
internal tools and policies, and anyone who can open a deck can read its speaker notes and open
presenter mode.

For a live session, present from your laptop (`npm run serve` in the module's folder), so the
network can't stop you.

## Repository layout

```
modules/
  sli-slo/                one module: its decks, components, handouts and documents
scripts/
  build-site.mjs          assembles every module's site/ into one site with an index page
  check-notes.sh          checks a deck has one heading and speaker notes per slide
.github/workflows/        CI: runs the checks and builds the site on every push
package.json              npm workspaces: one install for every module
AGENTS.md                 instructions for AI coding agents working on this repository
```

## Adding a module

1. Create `modules/<name>/` with its own `package.json`. The `name` must be unique; the module
   gets Slidev from the workspace.
2. Give it these npm scripts, so the repository's scripts and CI pick it up:
   - `check`: run `../../scripts/check-notes.sh` on each deck;
   - `build` (and any variants), writing to `dist/`;
   - `build:site`: build every deck into the module's own `site/` folder with `--base ./`.
3. Describe it for the index page under `"sreEducation"` in its `package.json`:
   ```json
   "sreEducation": {
     "title": "Module title",
     "links": [{ "label": "Deck", "path": "" }, { "label": "Worksheet", "path": "worksheet.md" }]
   }
   ```
4. Write a `README.md`, a `PRESENTER-GUIDE.md` and an `AGENTS.md` for the module, and add it to
   the table above. [`modules/sli-slo`](modules/sli-slo/) is a worked example to copy.
