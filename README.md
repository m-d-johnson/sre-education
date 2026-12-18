# SRE education

A curriculum that teaches site reliability engineering (SRE) to a whole engineering organisation,
following Google's SRE methodology. It's written for six audiences: VPs and senior leaders,
engineering managers, SRE managers, software engineers, data engineers, and SREs and platform
engineers. It has **22 modules** in six **tracks** (the SRE fundamentals, then five broad
categories), made of **46 sessions of 45 minutes** (about 34 and a half hours in all). Each
session is a [Slidev](https://sli.dev) deck with speaker notes, with a presenter guide per
module and handouts such as worksheets. Alongside the decks are **35 AI skills** that help
teams put the practice to work on their own services.

**Ámbar isn't Google, and neither is your organisation.** Every session says so: its scale, teams
and needs differ from Google's, so the numbers and details will too, but the principles are the
same.

**Ámbar is a stand-in.** This is the generic version of the curriculum: "Ámbar" (Ámbar Island
Biopark, a fictional island dinosaur park) stands for the organisation that adopts it, and every
example is the park's. Using it at your organisation? Start with
[`FORKING.md`](FORKING.md), a checklist of everything to customise; `npm run fork:status` shows
what's left.

```mermaid
flowchart LR
  C["CURRICULUM.md<br/>tracks, sessions,<br/>learning paths"] --> M["22 modules<br/>46 sessions of 45 minutes"]
  T["Shared theme<br/>and style guide"] --> M
  M --> S["Combined site<br/>index, decks, skills"]
  K["35 AI skills<br/>for SRE practice"] --> S
  M --> P["Presenter guides<br/>and handouts"]
  S --> R["Numbered release<br/>and hosting"]
```

*How it fits together: the curriculum defines the modules, every module uses the shared theme,
and the decks and AI skills are published together as one site with each release.*

## Where to start

| You want to… | Read |
| --- | --- |
| See what's taught, to whom, and in what order | [`CURRICULUM.md`](CURRICULUM.md): tracks, the session template and a learning path for each role. On the site, "Show what's for" filters to your role |
| Present a session | The module's `README.md` and `PRESENTER-GUIDE.md` |
| Use the AI skills | [`skills/README.md`](skills/README.md) |
| Start an incident-response runbook from a template | [`tools/runbook/README.md`](tools/runbook/README.md): a Python command that assembles one from core and optional sections |
| Change or add material | [`CONTRIBUTING.md`](CONTRIBUTING.md) |
| Adopt it at your organisation | [`FORKING.md`](FORKING.md) |
| Know what's left to do | [`TODO.md`](TODO.md), above all the organisation's facts and policies still to add |
| See modules that could come next | [`WISHLIST.md`](WISHLIST.md): ranked topics, with the gap each fills and its sources |

## Modules

| Track | Modules |
| --- | --- |
| **Fundamentals** (start here) | [What SRE is](modules/sre-foundations/) · [Service level objectives](modules/sli-slo/) · [Monitoring and alerting](modules/monitoring-alerting/) · [Toil and automation](modules/toil-automation/) · [Postmortems](modules/postmortems/) |
| Observe and respond | [Being on-call](modules/on-call/) · [Managing incidents](modules/incident-response/) · [Debugging with traces](modules/debugging-traces/) · [AI for SRE](modules/ai-for-sre/) |
| Change safely | [Releasing safely](modules/release-engineering/) · [Production readiness](modules/production-readiness/) · [Reliable code changes](modules/code-changes/) |
| Design for resilience | [Handling overload](modules/overload/) · [Capacity planning](modules/capacity-planning/) · [Dependencies and journey SLOs](modules/dependencies-journeys/) · [Disaster recovery and resilience testing](modules/disaster-recovery/) · [Security and reliability as one discipline](modules/security-reliability/) |
| Reliability by kind of system | [Reliability for data pipelines](modules/data-pipelines/) · [Reliability of AI features](modules/ai-features/) |
| Roles and ways of working | [Reliability for leaders](modules/reliability-for-leaders/) · [Practising SRE](modules/practising-sre/) · [Working with the platform](modules/working-with-platform/) |

**Fundamentals** is the basics of SRE, and where to start; the other tracks are broad categories
to take as a team needs them.

Every module is a **draft**: written, checked and built, but not yet dry-run with an audience,
and with the organisation's own facts marked as gaps (`TODO (maintainers)`) until they're
provided. Status per module is in [`CURRICULUM.md`](CURRICULUM.md#tracks-and-modules) and on the
site's index page.

## How it teaches

- **45 minutes, on one template.** Cover, objectives, a hook that asks the room to predict
  something, three parts with an activity each, "What this means for you" (one line per role),
  "Try it this week" (one task under an hour, on their own service) and "Check yourself" (three
  questions). `npm run check` keeps every plan within 45 minutes.
- **Persuade, don't mandate.** The material is written for autonomous teams: it aims to keep
  them shipping fast, gives the reason for every default, and invites rather than requires.
  Every session shows "How we'll work with you" early.
- **Google's SRE books are the reference,** with *Building Secure and Reliable Systems* and
  *Software Engineering at Google*, cited chapter by chapter. Google's numbers are
  attributed to Google; the organisation's own facts are never invented.
- **Accessible and inclusive.** WCAG 2.2 AA colours, checked for colour blindness; meaning never
  carried by colour alone; gender-neutral, plain English for people reading in a second
  language. The checks run on every change.

## AI skills for SRE practice

[`skills/`](skills/) holds 35 Claude Code skills, grouped by when they help: **getting started**
(setting the skills up with read-only connections), **before** a release (critical user
journeys, readiness reviews, backups and restores, dependency and release risk, overload
protection, test gaps, capacity), **on call** (page hygiene, alert testing, handovers, on-call
health, playbooks, an incident commander's co-pilot, a troubleshooting partner, updates for
stakeholders), **after** an incident (postmortems, action items, incident patterns), for
**practice** (wheel of misfortune, game days, on-call onboarding) and **ongoing** (production
meetings, error budgets and their policies, SLO reviews, Pulumi drift, toil, the automation
ladder, interrupts, simplicity, scheduled jobs, data pipeline SLOs, a coach for each session's
"Try it this week"). Between them they cover every chapter of Google's SRE book that a team can
put into practice: [`skills/README.md`](skills/README.md#skills-and-the-sre-book) maps them.
They read Datadog and GitHub through their MCP servers, read the code as well as the telemetry,
and never write to any tool (the set-up skill changes only local configuration, with your
say-so); they draw Mermaid diagrams and make ranked suggestions where they help, and people
review and own what they draft. They install in Claude Code and GitHub Copilot in VS Code from
this repository's plugin marketplace (`/plugin marketplace add m-d-johnson/sre-education`), in
Codex with `npm run skills:install -- --tool codex`, and in ChatGPT by uploading
`sre-skills.zip` from a release: see [`skills/README.md`](skills/README.md#install).

## Quick start

You need [Node.js](https://nodejs.org) 22.22 or later (CI uses Node.js 22). Everything else is
optional:

- **Docker** (or OrbStack, Podman or another engine with Compose), to run it all in containers
  instead: see [Running in Docker](#running-in-docker).
- **Chromium for Playwright** (`npx playwright install chromium`), only for `npm run pdf`.
- **`zip`**, only for `npm run skills:package`.
- **[actionlint](https://github.com/rhysd/actionlint)**, only for `npm run lint:workflows`.

```bash
npm ci                     # once, at the repository root: installs every module
cd modules/sli-slo
npm run dev:1              # session 1, live preview with hot reload
```

Each module's README lists its own commands. From the repository root:

```bash
npm run check              # lint (code and Markdown), contrast, sessions and timing, language,
                           # SRE data, API, MCP server, fixtures, unit tests, skills, speaker notes
npm test                   # the scripts' and theme's unit tests (tests/), with coverage
npm run build              # every module's decks
npm run build:site         # one site with every module and the skills, in site/
npm run serve:site         # serve site/ at http://localhost:8770 (npm run preview builds first)
npm run new-module -- <name> --title "…"   # start a module on the session template
```

## Previewing locally

```bash
npm run preview            # rebuild every module and the site, then serve it
npm run serve:site         # serve the last build as it is
```

Then open **<http://localhost:8770/>**. The local server tells the browser not to cache, so a
reload after a rebuild always shows the new build. (Simple servers such as `python3 -m http.server`
let browsers keep stale copies.) It listens on your
machine only; `PORT=9000` serves on another port.

**To look at a release without building it** (for example while Vercel is unavailable),
download `sre-education-site.zip` from [the latest release](../../releases/latest), unzip it,
and serve it: `SITE_DIR=~/Downloads/site npm run serve:site`.

**Port already in use?** Something else is serving there, often an old preview: `lsof -i :8770`
shows what, and stopping it frees the port.

## Running in Docker

Everything runs in containers too, with nothing installed but Docker (or OrbStack, Podman or
another engine with Compose). The [`Dockerfile`](Dockerfile) has four main targets, and
[`compose.yaml`](compose.yaml) runs them:

```bash
docker compose up --build site                        # the built site at http://localhost:8770
docker compose run --rm --build dev                   # npm run check
docker compose run --rm dev npm run build:site        # any npm command, on this folder
MODULE=on-call SESSION=2 docker compose up slides     # live preview at http://localhost:3030
docker compose run --rm --build pdf                   # PDFs of every deck, into ./pdf
```

- **`site`** builds every module and the index, then serves only the result with nginx, as a
  non-root user, never cached. The image is all a host needs:
  `docker build -t sre-education .` then `docker run -p 8770:8080 sre-education`.
  (**`site-prebuilt`** serves a site already built with `npm run build:site` instead:
  `docker build --target site-prebuilt --build-context prebuilt=site .`. CI uses it.)
- **`dev`** has the full toolchain (Node.js, git, zip). In Compose it works on this folder, so
  edits show straight away; its `node_modules` lives in a Docker volume, so Linux packages never
  mix with your machine's. After a dependency changes: `docker compose run --rm dev npm ci`.
- **`slides`** is a live preview of one session (`MODULE` and `SESSION` choose it), with hot reload
  as you edit.
- **`pdf`** adds Chromium for `npm run pdf`.

CI publishes the `site` image on every push to `main`, as
`ghcr.io/m-d-johnson/sre-education:<release number>` and `:latest` (amd64). It answers
`/health` for Kubernetes' probes. Like every CI job except those for pull requests from forks, it
runs on the homelab's runners (`CI_RUNNER`; see the header of `.github/workflows/build.yml`).

Ports listen on your machine only. Inside a container, previews and `npm run serve:site` listen on
every interface (`SRE_EDUCATION_IN_CONTAINER` and `HOST`), so the published ports reach them.

### Cleaning up

The images take several gigabytes (`dev` alone is about 2.6 GB). To remove everything this
project created, from this folder:

```bash
docker compose down --rmi all --volumes   # Compose's images, the node_modules volume, its network
docker rmi sre-education                  # an image you built yourself with docker build -t
```

Two more free space but are shared with your other projects, so run them only if you mean to:

```bash
docker rmi node:22-bookworm-slim nginxinc/nginx-unprivileged:1.27-alpine   # the base images
docker builder prune --all                                                 # Docker's build cache
```

The next build downloads the base images again. PDFs exported from the `pdf` service are in
`pdf/`, which git ignores: delete the folder when you're done with them.

### Troubleshooting

**`docker: unknown command: docker compose`.** Your `docker` command can't find the Compose
plugin. It happens when the `docker` command comes from Homebrew and the engine from OrbStack,
which keeps its plugins inside its app. Link them where `docker` looks, then check:

```bash
mkdir -p ~/.docker/cli-plugins
ln -s /Applications/OrbStack.app/Contents/MacOS/xbin/docker-compose ~/.docker/cli-plugins/docker-compose
ln -s /Applications/OrbStack.app/Contents/MacOS/xbin/docker-buildx ~/.docker/cli-plugins/docker-buildx
docker compose version
```

The links follow OrbStack's updates; if you uninstall OrbStack, delete them. Without OrbStack,
`brew install docker-compose docker-buildx` installs the plugins instead: follow Homebrew's note
about `cliPluginsExtraDirs` in `~/.docker/config.json`. Or skip `docker compose` and use OrbStack's
own `~/.orbstack/bin/docker-compose`, with the same arguments.

**`Cannot connect to the Docker daemon`.** The engine isn't running: start OrbStack or Docker
Desktop (`orb start` for OrbStack), then try again.

**A dependency changed and the container doesn't have it.** The `node_modules` volume keeps the
packages from the first run. Refresh it with `docker compose run --rm dev npm ci`, or remove it
with `docker compose down --volumes` so the next run starts fresh.

**A port is already in use.** Something else is serving on 8770 or 3030, often a local
`npm run serve:site` or preview: `lsof -i :8770` shows what, or change the left-hand port in
`compose.yaml`.

## Hosting

`npm run build:site` writes a single static site to `site/`: an index page that lists every module
by track and the AI skills, with each module in its own folder (`site/sli-slo/`, and so on). All
links are relative, so you can upload `site/` to any static host, at any path, without rebuilding.
No server configuration is needed.

**This generic version is public** (it names no real organisation's tools or policies), so it's
hosted openly on Vercel. **An organisation's own copy should be hosted internally, behind its
sign-in:** once it names real tools, policies and incidents, anyone who can open a deck can read
its speaker notes and open presenter mode. Point `siteUrl` (in the theme's `package.json`) at
that internal address, so the QR codes on the slides lead there.

**Finding your SRE.** The index page has a "Find your SRE" box, a "Who's who" page (`org/`:
the organisation chart, a directory and who covers what), and the site
publishes a read-only API for scripts and AI tools at `api/v1/`, with docs at `api/`. It has two
areas: `org` (services, teams, departments, people and SREs, each as a list and by id; the
mappings; and exports as CSV, vCard, Mermaid and Excalidraw) and `curriculum` (modules, sessions,
skills and roles). Every answer is `{ data, meta }`, described by an OpenAPI 3.1 document at
`api/v1/openapi.json` and validated against `schemas/api-v1.schema.json` by `npm run check`.
For language models, the site follows the [llms.txt convention](https://llmstxt.org): `llms.txt`
at its root lists the curriculum, skills and API, and every page has a Markdown copy at its
address plus `.md` (a session's holds its slides' text and speaker notes). `llms-full.txt` has
everything in one file. All of it is rebuilt with the site.
The AI skills that suggest asking the team's SRE look them up there. The API and `llms.txt` allow
any origin (CORS), on Vercel through CI's prebuilt config and in Docker through
`docker/nginx.conf.template`. For now `sre-assignments.json` holds **illustrative data**, a fictional
dinosaur park, and the site, the API and every file say so. `npm run org` gives the same views
from the command line:

```bash
npm run org -- mappings                              # SRE -> teams, team -> SREs, and departments and services
npm run org -- chart --format excalidraw --out org.excalidraw   # open it at excalidraw.com
npm run org -- directory --format vcard --out directory.vcf     # import into a contacts app
```

For a live session, present from your laptop (`npm run dev:1` in the module's folder, or serve
the module's built `site/` folder), so the network can't stop you.

## Releases and PDFs

- **Every push to `main` makes a release** (when pushes come quickly, GitHub cancels the older
  waiting runs and only the newest is released), numbered `yyyymmddnn`: the date in UTC, then a
  two-digit number that starts at `01` each day and goes up by one per release (so
  `2026112801`, `2026112802`, then `2026112901` the next day). The number is the release's tag,
  and it appears at the foot of the site's index page and in `version.txt`. Each release holds
  `sre-education-site.zip`, the whole site, ready to host or to serve locally;
  [the latest release](../../releases/latest) is always the newest build.
- **Vercel:** if the `VERCEL_TOKEN` secret and the `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`
  variables are set, every push to `main` deploys the site to the Vercel project's production
  URL. The workflow's header comment says how to set them up.
  **Web analytics** are opt-in: with the variable `VERCEL_ANALYTICS` set to `true`, CI adds
  [Vercel Web Analytics](https://vercel.com/docs/analytics) to the pages it uploads to Vercel
  (turn it on in the project's Analytics tab too). Only that upload gets the script: the built
  `site/`, the release's zip, the Docker image and your own copy of the repository don't.
  The same goes for [Speed Insights](https://vercel.com/docs/speed-insights) (real-user load
  times), with `VERCEL_SPEED_INSIGHTS`.
  CI deploys the site it built (`vercel deploy --prebuilt`), so [`vercel.json`](vercel.json) turns
  off Vercel's own Git builds: without it, Vercel would also try to build every push itself,
  fail (it can't build the decks), and use up the plan's quota.
  **Vercel's free (Hobby) plan has daily limits** (on deployments and on files uploaded). When a
  limit is reached, the deploy step fails but the run doesn't: the checks, the build and the
  release still happen, and the hosted site stays on the last version that deployed. Until the
  limit resets, preview locally (above) or serve the release's zip. A paid plan, or another
  static host, removes the limit.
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

## Development

### Checks and linting

`npm run check` is the gate for every change, and CI runs it on every pull request and every push
to `main` (`.github/workflows/build.yml`). Its parts can be run on their own:

```bash
npm run lint               # ESLint (eslint.config.mjs, @antfu/eslint-config): scripts, theme, components
npm run lint:fix           # ESLint, fixing what it can
npm run lint:md            # markdownlint-cli2 (.markdownlint-cli2.jsonc): the documentation and skills
npm run format:md          # markdownlint, fixing what it can (table style, spacing)
npm run lint:skills        # markdownlint on skills/ only (npm run format:skills fixes it)
npm run check:sessions     # every session's template, 45-minute plan and house style
npm run check:language     # gendered, ableist and non-inclusive language
npm run check:api          # every API answer against schemas/api-v1.schema.json
npm run check:mcp          # the MCP server, against a scratch build of the API
npm test                   # unit tests (tests/*.test.mjs, Node's test runner), with coverage limits
npm run test:quick         # the same tests without coverage
npm run lint:workflows     # actionlint on the GitHub Actions workflows, if it's installed
```

Slide decks (a module's lower-case `.md` files) are Slidev rather than plain Markdown, so
markdownlint skips them; `npm run check` checks them instead. The unit tests in `tests/` use
Node's own test runner (`node:test`, no extra dependencies) and run offline: synthetic people and
teams, temporary folders, and a local server on a free port. Scripts that write into the
repository run in a sandbox copy of the files they need. Alongside them, the checks above,
`check-fixtures.mjs`'s crafted inputs and the site build's link check (`scripts/site-links.mjs`)
test the real content. `tools/runbook/` has its own Python tests: `cd tools/runbook && uv run pytest`.

### Security checks

`.github/workflows/security.yml` runs these on every pull request, every push to `main` and
weekly. Locally (all but `npm run audit` need Docker):

```bash
npm run semgrep            # Semgrep with the repository's rules (.semgrep/) and the standard rule sets
npm run semgrep:test       # tests the repository's own Semgrep rules
npm run gitleaks           # Gitleaks over the git history (.gitleaks.toml)
npm run audit              # npm audit, high and critical advisories
```

See [`SECURITY.md`](SECURITY.md) for how to report a vulnerability.

### Other commands

```bash
npm run sre -- service kubernetes-platform   # a service's SRE (also team, department, person or sre)
npm run org -- mappings                      # every SRE mapping (see "Hosting" for charts and exports)
npm run mcp                                  # the sre-education MCP server, over stdio (mcp/README.md)
npm run skills:install -- --tool codex       # install the AI skills for Codex (skills/README.md)
npm run skills:sync                          # keep the text every skill shares in step
npm run skills:package                       # zip the skills into dist-skills/, for upload
npm run fork:status                          # what a fork still has to customise (FORKING.md)
npm run lockfile                             # regenerate package-lock.json for every platform
```

Change dependencies with `npm run lockfile` rather than a plain `npm install`, which on macOS
drops other platforms' packages from the lockfile and breaks CI's `npm ci` on Linux.

### Configuration

Most settings live in files, not the environment:

| File | What it sets |
| --- | --- |
| `packages/slidev-theme-sre-education/package.json` (`slidev.defaults`) | The organisation's name, course name and tagline, `siteUrl` (where QR codes lead), `qrCodes`, fonts |
| `sre-assignments.json` | Departments, teams, people, services and their SREs (illustrative data for now) |
| `audiences.json` | Which sessions and skills each role sees on the site |
| Each module's `package.json` (`sreEducation`) | The module's track, order, title, status and sessions |
| `vercel.json` | Turns off Vercel's own Git builds, since CI deploys a prebuilt site |

Environment variables, all optional:

| Variable | Used by | What it does |
| --- | --- | --- |
| `PORT` | `npm run serve:site`; previews in a container | The port (default 8770 for the site, 3030 for a preview) |
| `HOST` | `npm run serve:site` | The interface to listen on (default `127.0.0.1`; the Docker image uses `0.0.0.0`) |
| `SITE_DIR` | `npm run serve:site` | Serve another built site, such as an unzipped release |
| `SRE_ASSIGNMENTS_FILE` | The build, `npm run check` | Read another assignments file instead of `sre-assignments.json` |
| `BUILD_CONCURRENCY` | `npm run build`, `npm run build:site` | How many modules build at once (default: as many as the CPUs allow, and 1 GiB of memory each) |
| `SRE_EDUCATION_VERSION` | `npm run build:site` | The release number shown on the index and written to `version.txt` (CI sets it) |
| `SRE_EDUCATION_IN_CONTAINER` | Module previews | Set in the Docker image, so previews listen on every interface |
| `SRE_API_BASE`, `SRE_API_TIMEOUT_MS` | The MCP server | Where the API is, and how long to wait: see [`mcp/README.md`](mcp/README.md#settings) |
| `SRE_CORS_ORIGIN` | The Docker image's nginx | The `Access-Control-Allow-Origin` for the API and `llms.txt` (default `*`) |
| `MCP_SERVER` | `npm run check:mcp` | Test another copy of the MCP server |

CI's settings (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, `EXPORT_PDFS`, `CI_RUNNER`,
`CODE_SCANNING`, `SECURITY_AUDIT_BLOCKING`) are described in the header comments of
`.github/workflows/build.yml` and `security.yml`.

## Repository layout

```text
CURRICULUM.md             the framework: tracks, modules, sessions, learning paths
TODO.md                   what's left: Ámbar facts and policies, modules to write, delivery
WISHLIST.md               modules that could come next, ranked, with their sources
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
  serve-site.mjs          serves the built site locally, never cached (npm run serve:site, npm run preview)
  next-version.mjs        works out the next release number, yyyymmddnn
  inject-vercel-analytics.mjs  adds Vercel Web Analytics and Speed Insights to the copy CI deploys (opt-in)
  check-contrast.mjs      checks the theme's colours meet WCAG AA contrast and colour-blind distinctness
  check-sessions.mjs      checks every session's template, 45-minute plan and house style
  check-language.mjs      checks for gendered, ableist and non-inclusive language
  check-notes.mjs         checks a deck has one heading and speaker notes per slide
  check-skills.mjs        validates the AI skills in skills/
  install-skills.mjs      installs the AI skills for Claude Code (npm run skills:install)
  add-skill-to-index.mjs  adds a skill to the skills index table
  update-lockfile.mjs     regenerates package-lock.json safely, for every platform (npm run lockfile)
  export-pdfs.mjs         exports PDFs of the modules whose inputs changed (npm run pdf)
  fork-status.mjs         counts what a fork still has to customise (npm run fork:status)
  check-audiences.mjs     checks audiences.json against the sessions and skills (part of npm run check)
  sre.mjs                 looks up SRE assignments: a service's or team's SRE, or an SRE's services (npm run sre)
  api/                    the site's API (api/v1/): the registry and builder, and one file per area
  check-mcp.mjs           tests the MCP server against a scratch build of the API (part of npm run check)
  llms.mjs                llms.txt, llms-full.txt and each page's Markdown copy, for language models
  deck-markdown.mjs       a session deck as Markdown: its slides' text and speaker notes
  site-links.mjs          checks every link in the generated pages and Markdown copies (the build fails on one)
  check-fixtures.mjs      crafted inputs for the converters and data rules (part of npm run check)
  check-api.mjs           validates every API answer against schemas/api-v1.schema.json (part of npm run check)
  org.mjs, org-views.mjs  npm run org: SRE mappings, the directory and the organisation chart (Mermaid, Excalidraw)
  org-page.mjs            the site's "Who's who" page
  sync-skill-blocks.mjs   keeps the text the skills share in step with skills/_shared/ (npm run skills:sync)
  check-sre-assignments.mjs  checks sre-assignments.json's references (part of npm run check)
  package-skills.mjs      zips the skills for upload to ChatGPT or Claude.ai (npm run skills:package)
skills/                   AI skills for SRE practice, with an index: skills/README.md
templates/module/         the starting point for a new module
tests/                    unit tests for the scripts and the theme's helpers (npm test)
tools/runbook/            a Python command that assembles incident-response runbooks from a template (its README)
templates/sre-assignments.example.json  an illustrative sre-assignments.json
eslint.config.mjs         lint rules for the scripts, theme and components (npm run lint)
.markdownlint-cli2.jsonc  Markdown lint rules for the documentation and skills (npm run lint:md)
.semgrep/, .gitleaks.toml security scanning rules (npm run semgrep, npm run gitleaks)
vercel.json               turns off Vercel's own builds: CI deploys the prebuilt site
Dockerfile, compose.yaml  the project in containers: dev, build, pdf, site and site-prebuilt targets (docker/ holds nginx's config)
audiences.json            who each session and skill is for: the site's role filter reads it
sre-assignments.json      departments, teams, people and services, and their SREs; illustrative data for now
schemas/                  JSON Schemas for sre-assignments.json and every API answer
mcp/                      the sre-education MCP server: the API as tools for AI assistants (comes with the plugin)
.claude-plugin/           the Claude Code plugin marketplace, for installing the skills (Copilot reads it too)
.github/workflows/        CI/CD: checks, the site, numbered releases, Vercel, optional PDFs
package.json              npm workspaces: one install for every module
CONTRIBUTING.md           how to change or add material, and what a change needs
SECURITY.md               how to report a vulnerability
LICENSE                   the MIT licence
FORKING.md                what an organisation customises when it adopts the curriculum
AGENTS.md                 instructions for AI coding agents working on this repository
.claude/skills/           the maintainer skill that Claude Code uses for changes here
```

## Adding a module

```bash
npm run new-module -- secure-coding --title "Secure coding" --sessions 2
npm run lockfile           # adds it to package-lock.json safely, then installs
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

The core tracks (Fundamentals, Observe and respond, Change safely, Design for resilience,
Reliability by kind of system, Roles and ways of working) teach
Google's SRE methodology. An organisation can add its own modules alongside them: secure coding, a
cloud platform, its incident tooling. Give such a module its own track name:

```bash
npm run new-module -- our-deploy-pipeline --title "Our deploy pipeline" --track "Our organisation"
```

Any track that isn't a core one appears on the site's index after the curriculum, under
**"Beyond the SRE core"**, with its modules grouped by track. These modules use the same theme,
template and checks, so they look and teach like the rest.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). In short: start from the session template, keep to 45
minutes, never invent the organisation's facts, run `npm run check`, and look at every slide
you changed in a browser.

## Visual identity

Every deck uses the shared theme, [`slidev-theme-sre-education`](packages/slidev-theme-sre-education/),
whose README is the **style guide**. In short: a calm, professional look with one palette (ink,
teal for structure, amber for the one thing to notice), Inter and JetBrains Mono (bundled, so
decks work offline), Carbon line icons instead of emoji, and a small set of components (cards,
callouts, quotes, citations of the Google SRE books, placeholders). Dark cover and end slides,
teal section dividers, and a footer with progress tie every session together.

Don't restyle a deck: follow the style guide, and change the theme if something is missing.

## Licence

[MIT](LICENSE), copyright (c) 2026 Mike Johnson. The material cites and paraphrases Google's
SRE books, which are free to read at [sre.google](https://sre.google/books/), and its books
[*Building Secure and Reliable Systems*](https://google.github.io/building-secure-and-reliable-systems/raw/toc.html)
and [*Software Engineering at Google*](https://abseil.io/resources/swe-book/html/toc.html), also
free online; the citations stay with it.
