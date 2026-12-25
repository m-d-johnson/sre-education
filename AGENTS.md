# AGENTS.md

Instructions for AI coding agents working on this repository. Humans: start with
[`README.md`](README.md).

## What this is

A curriculum for teaching site reliability engineering (SRE) across Ámbar's engineering organisation,
following Google's SRE methodology. The audiences are VPs and senior leaders, engineering managers,
SRE managers, software engineers, data engineers, and SREs and platform engineers (many of whom came
from DevOps and are new to the SRE methodology themselves). Each role has a learning path in
`CURRICULUM.md`. It's made of **modules**, grouped into six **tracks** (**Fundamentals**, the basics
and where to start, then five broad categories, all listed in `TRACKS` in `scripts/lib.mjs`), and
every module is made of **45-minute sessions**: [Slidev](https://sli.dev) decks with speaker notes,
a presenter guide, and handouts. All decks share one theme.

| File or folder | What it is |
| --- | --- |
| [`CURRICULUM.md`](CURRICULUM.md) | The framework: tracks, modules, the 45-minute session template, learning paths, statuses |
| [`TODO.md`](TODO.md) | What's left: above all, the **organisation facts, processes and policies** still to add |
| [`FORKING.md`](FORKING.md) | What another organisation customises when it forks this; `npm run fork:status` counts what's left |
| `modules/<name>/` | One module: `session-N.md` decks, `README.md`, `PRESENTER-GUIDE.md`, its own `AGENTS.md`, `package.json` |
| `packages/slidev-theme-sre-education/` | The shared theme and **style guide** (its README): tokens, fonts, layouts, footer, utility classes, and the `Card`, `Callout`, `Activity`, `SreRef`, `Placeholder`, `OurCommitments`, `NotGoogle`, `QrCode`, `NameWheel` and `SreLogo` components |
| `scripts/lib.mjs` | Shared helpers every script uses: modules, decks, slides, tokens, reporting. Read it before writing a script |
| `scripts/module.mjs` | A module's `dev`, `build`, `site` and `check` commands; every module's npm scripts call it |
| `scripts/build-modules.mjs` | `npm run build` and `npm run build:site` build the modules through it, several at once (as many as the CPUs and memory allow; `BUILD_CONCURRENCY` overrides). A module's own sessions build one at a time: Slidev shares `node_modules/.slidev/` between them, and parallel builds of one module fail intermittently |
| `scripts/new-module.mjs`, `templates/module/` | `npm run new-module` creates a module on the session template |
| `scripts/check-notes.mjs` | Checks a deck has one `# Title` heading and one speaker-notes comment per slide |
| `scripts/build-site.mjs` | Assembles every module's `site/` into one site with an index page, filtered by role, and a "Find your SRE" tool |
| `scripts/org-views.mjs`, `scripts/org.mjs` | `npm run org`: the SRE mappings (SRE ↔ teams, departments and services), the directory (Markdown, CSV, JSON, vCard) and the organisation chart (Mermaid or Excalidraw). The site publishes the same views |
| `scripts/api/` | The site's API, under `site/api/v1/`: `registry.mjs` (resources, the builder, the OpenAPI description, docs, `llms.txt` and validation), one file per area (`org.mjs`, `curriculum.mjs`), and `areas.mjs`, which lists them. See "Adding to the API" |
| `scripts/site-links.mjs` | Checks every link in the pages the builder writes, the Markdown copies and `llms.txt`; a broken one fails `npm run build:site` |
| `scripts/check-fixtures.mjs` | Crafted inputs for the deck converter, the data rules, the CSV export and the link rewriter: the cases that broke before (part of `npm run check`) |
| `scripts/llms.mjs`, `scripts/deck-markdown.mjs` | The site for language models (the [llms.txt convention](https://llmstxt.org)): a Markdown copy of each page at its address plus `.md` (each session's slides and speaker notes, module overviews, Who's who, the skills, the API docs), `llms.txt`, and `llms-full.txt`. A broken link in `llms.txt` fails `npm run build:site` |
| `mcp/` | The `sre-education` MCP server: `find_sre`, `search_people`, and tools for every API area, reading the published API. One file, no dependencies, because the plugin installs without `node_modules`. The plugin starts it (`.claude-plugin/plugin.json`); `npm run check:mcp` tests it |
| `schemas/` | JSON Schemas: `sre-assignments.schema.json` for the data, `api-v1.schema.json` for every API answer. `npm run check` validates against both (`scripts/check-api.mjs`) |
| `audiences.json` | Who each session and skill is for (the site's role filter); keep it in step with `CURRICULUM.md`'s learning paths. `npm run check` checks it |
| `sre-assignments.json` | The organisation's departments, teams, people and services, and their SREs: illustrative data for now. See "The SRE directory" |
| `.claude-plugin/` | The repository is a Claude Code plugin marketplace and the plugin (`sre-practice`), so the skills install in Claude Code and Copilot |
| `tests/` | Unit tests for the scripts and the theme's helpers (`*.test.mjs`, Node's `node:test`); `helpers.mjs` has the shared fixtures, including `sandbox()`. `npm test` runs them |
| `tools/runbook/` | A Python package (`runbook-maker`, `runbook-builder`) that assembles incident-response runbooks from a Markdown template of core and optional sections. Self-contained, managed with uv: its own `pyproject.toml` (hatchling build), `uv.lock`, tests (`tests/`, pytest) and docs; `.github/workflows/runbook.yml` tests it on Python 3.10 and 3.13. The only Python here, and not yet on the web, to language models or in the API (`TODO.md` section 5) |
| `scripts/inject-vercel-analytics.mjs` | Adds Vercel Web Analytics and Speed Insights to the copy of the site CI uploads to Vercel, when the variables `VERCEL_ANALYTICS` and `VERCEL_SPEED_INSIGHTS` are `true`. The built `site/`, the zip, the Docker image and forks never get it |
| `scripts/next-version.mjs` | Works out the next release number, `yyyymmddnn` (CI runs it on `main`) |
| `.github/workflows/build.yml` | CI: `npm ci`, `npm run check`, `npm run build:site` |
| `.github/workflows/security.yml`, `.semgrep/`, `.gitleaks.toml`, `.github/dependabot.yml`, [`SECURITY.md`](SECURITY.md) | Security scanning: Semgrep (with our own rules in `.semgrep/rules.yml`, each tested), CodeQL, Gitleaks and `npm audit`, and Dependabot's update pull requests. See "Security scanning" |
| `.github/workflows/docker-full.yml` | Builds the whole `Dockerfile` from source and checks it serves the site: on changes to it and weekly |

**Read the module's own `AGENTS.md` before changing a module.** This file holds the rules for
every module; a module's file adds its own (slide numbering, its messages, its gotchas).

## Everything on the web, to language models, and through the API

**The policy:** everything this project provides is available in three ways, and a piece of
content or a feature isn't finished until it is:

| Channel | For | Where |
| --- | --- | --- |
| **Web** | People | The site's HTML pages: decks, module pages, "Who's who", the skills, the API docs |
| **Language models** | AI assistants and tools | `llms.txt`, a Markdown copy of every page at its address plus `.md` (`index.html.md` for a folder), `llms-full.txt`, and the `sre-education` MCP server |
| **API** | Scripts, other systems, and the MCP server | `api/v1/`: `{ data, meta }` answers, described by an OpenAPI document and validated against `schemas/api-v1.schema.json` |

Command-line tools (`npm run sre`, `npm run org`) are a fourth way in where they help
maintainers, and they print what the API serves.

**API-first.** The API is the content model, and the other channels are made from it:

1. **New content or data goes into the API first:** its shape in `schemas/api-v1.schema.json`,
   then a resource in an area under `scripts/api/` (see "Adding to the API").
2. **The web page, the Markdown copy, the `llms.txt` line and any MCP tool are generated from that
   resource,** not from the raw files again. Two code paths that produce the same answer drift
   apart.
3. **One rule, one implementation.** A lookup, a derivation (such as "a service's SRE is its
   team's") or a format lives in one module that every channel calls. Don't re-implement it in a
   page's script or a tool.
4. **The MCP server stays generic.** Its `api_index`, `list_resources` and `get_resource` tools
   reach every resource, so a new area needs no server change. Add a dedicated tool only for a
   question people ask often (as `find_sre` is).

**When you add or change something, check all three:**

- [ ] The API has it: a resource with a schema, and `npm run check:api` passes.
- [ ] The web shows it, linked from somewhere people will find it.
- [ ] Language models can read it: a Markdown copy, a line in `llms.txt` where it matters, and
      reachable through the MCP server. `npm run build:site` fails on a broken link in any page,
      copy or `llms.txt`.
- [ ] Each channel gives the same answer, from the same code.

**Where we fall short today** is listed in [`TODO.md`](TODO.md#5-every-channel-api-first)
(for example, the API has the curriculum's structure but not yet the slides' text). Close those
gaps before adding new ones.

## AI skills for SRE practice

`skills/` holds Claude Code skills that help teams practise what the curriculum teaches (a wheel
of misfortune designer, a postmortem drafter and more), reading data through the Datadog and
GitHub MCP servers. [`skills/README.md`](skills/README.md) is the index and the guide to writing
one: each skill has a `SKILL.md`, a `README.md` and a `CHANGELOG.md`, and a semver version that
must agree across them and the index. Text shared by many skills (the safety rules, the SRE
lookup) lives once in `skills/_shared/`: edit it there and run `npm run skills:sync`, which
rewrites the marked copies in each `SKILL.md` (every skill must stay complete on its own).
`npm run check` validates and lints them, and fails if a copy differs from its source;
`npm run format:skills` fixes formatting; `npm run skills:install` installs them.

## Security scanning

`.github/workflows/security.yml` runs on every pull request, every push to `main` and weekly
(its header comment lists the settings): **Semgrep** (Semgrep's packs plus our rules), **CodeQL**,
**Gitleaks** over the whole history, and **`npm audit`** on the lockfile. Dependabot opens update
pull requests (`.github/dependabot.yml`). [`SECURITY.md`](SECURITY.md) is the reporting policy.

```bash
npm run semgrep        # the same scan as CI (Docker); `npm run semgrep:test` tests our rules
npm run gitleaks       # every commit, secrets redacted
npm run audit          # advisories in package-lock.json
```

- **A Semgrep ERROR blocks a pull request;** warnings are reported. Fix the code if the finding is
  right. If it's a false alarm, put `nosemgrep: <rule id>` in a comment on the line (or the line
  before) **with the reason in the same comment** (see `QrCode.vue` and the `Dockerfile`). Never
  disable a rule or add a path to `.semgrepignore` to make a finding go away.
- **Our rules are in `.semgrep/rules.yml`,** each with an example that must be reported and one
  that must not, in `rules.mjs` and `rules.vue`. Add a rule when a mistake could repeat here
  (HTML built from data, a shell command built from a value, a path from the command line), and
  run `npm run semgrep:test`. Don't add one for what Semgrep's packs already cover.
- **A secret that reached a commit is revoked, not just deleted:** it's in the history. Only a
  value that merely looks like a secret goes in `.gitleaks.toml`'s allowlist, with a reason.
- **`npm audit` reports and doesn't block** until the repository variable
  `SECURITY_AUDIT_BLOCKING` is `true`, because a few advisories in build tools have no fix we can
  take yet. A bump that fixes one is a normal change: run the checks and the site build.
  Dependabot waits 7 days before proposing a new version (security updates don't), and keeps at
  most two pull requests open per ecosystem.
- **Code scanning needs a public repository,** or GitHub Code Security on a private one with the
  variable `CODE_SCANNING` set to `true`; otherwise CodeQL and dependency review are skipped and
  Semgrep still runs and blocks. A fork that stays private sets it, or leaves those two out.
- **The illustrative directory stays fictional:** `npm run check` fails if a person in
  `sre-assignments.json` has an email off the `.example` domain or a number outside Ofcom's drama
  range, while `organisation.illustrative` is set.

## Maintaining with Claude Code

The project skill **`maintain-sre-education`** (`.claude/skills/maintain-sre-education/`) is the
workflow for any change: orient, check the objectives and audiences, keep within 45 minutes,
write in the house style, keep the documents in step, and verify. Claude Code loads it
automatically for curriculum work; you can also ask for it by name. Its `sweep.js` is the
browser check for content that runs past the footer.

## Commands

```bash
npm ci               # once, at the root; Node.js 22.22 or later. Installs every module
npm run lockfile     # after adding a module or a dependency: regenerates package-lock.json safely
npm run check        # contrast and colour blindness, sessions and 45-minute plans, language, speaker notes
npm run build        # every module's decks
npm run build:site   # one combined site in site/, with an index page (about a minute)
npm run serve:site   # serve site/ at http://localhost:8770, never cached (npm run preview builds first)
npm run pdf          # PDFs of the modules that changed, into pdf/ (`-- --all` for every module)
npm run lint         # ESLint on the scripts, theme and components (part of check); lint:fix fixes
npm test             # unit tests (tests/*.test.mjs) with coverage limits: lines 84, branches 85, functions 88 (part of check)
npm run test:quick   # the same tests without coverage
npm run sre -- service <id>  # the API's answer for a service; also: team, department, person, sre <id>
npm run check:api    # build the API into a scratch folder and validate every answer against its schema
npm run check:mcp    # start the MCP server against a scratch API and test it, bad input and HTTP included
npm run org -- chart --format excalidraw   # also: mappings, directory; see npm run org for formats
SRE_ASSIGNMENTS_FILE=templates/sre-assignments.example.json npm run build:site  # preview the SRE tool and API with example data
npm run new-module -- <name> --title "…" [--track "…"] [--sessions n] [--single-role]
docker compose run --rm dev  # the same toolchain in a container (README: "Running in Docker")
```

The Python runbook tool in `tools/runbook/` uses [uv](https://docs.astral.sh/uv/) (the same
commands CI's `runbook.yml` runs, on Python 3.10 and 3.13):

```bash
cd tools/runbook
uv sync --locked              # .venv from uv.lock, with the dev tools; add --extra datadog for requests
uv run pytest                 # the tests
uv run pytest --cov --cov-report=term-missing   # with coverage; fails under 95%
uv run --python 3.10 pytest   # on the oldest supported Python
uv run runbook-maker -t "Title" -f file.md      # or: uv run runbook-builder
uv lock                       # after changing dependencies in pyproject.toml; uv lock --check verifies
```

In a module's folder: `npm run dev:1` (session 1, live preview), `npm run build`,
`npm run build:site`, `npm run check`. The SLO module also has `npm run dev:source`, for editing its
source deck: see its `AGENTS.md`.

`npm test` runs the unit tests in `tests/` (Node's test runner, no extra dependencies). They run
offline: scripts that write into the repository are tested in a sandbox copy (`sandbox()` in
`tests/helpers.mjs`), and tests that touch `HOME` replace it with a temporary folder.
`npm run check` runs them along with the automated checks (sessions, language, notes, contrast,
audiences, the API's answers against their schema, the MCP server, and fixtures for the
converters), and `npm run build:site` checks every link. **A change is done when `npm run check` and
the affected builds succeed, and you've looked at every slide you changed in a browser, with all its
clicks revealed.**

## Ámbar facts, processes and policies: still to be added

**Ámbar is a stand-in** for the organisation using the curriculum. Ámbar Island Biopark
("Ámbar" for short) is a fictional island dinosaur park: paddocks, a hatchery, tours, a guest
app and a lot of fences. This repository is the generic, public version, and every example is
the park's. An organisation's fork replaces "Ámbar" with its own name, swaps the park's examples
for its own, and fills the gaps below. The facts listed as confirmed are the example
organisation's; a fork checks each one and replaces any that aren't true there.

The curriculum teaches Google's methodology, but it must also say how things work at Ámbar:
who the department SREs are, the on-call and incident policies, the tools, the real services. Most
of that **hasn't been provided yet**. [`TODO.md`](TODO.md#1-organisation-facts-processes-and-policies)
lists every gap and where it's used.

- **Never invent an Ámbar fact.** Not a policy, process, tool, team, service, number, channel or
  incident. Not even a plausible one.
- **Mark the gap instead.** On a slide, use `<Placeholder label="To add: …">` with a
  `TODO (maintainers): …` line. In speaker notes, write `TODO (maintainers): …`. Then add the item
  to section 1 of `TODO.md`, with where it's used.
- **Examples may be illustrative,** if they're labelled so on the slide ("(illustrative)") and in
  the notes, and listed in `TODO.md` to replace.
- **Keep claims narrow.** Say only what is known. For example, the decks say Ámbar manages
  Datadog SLOs and alerts with Pulumi, not that all infrastructure is in Pulumi, because only
  the first has been confirmed.
- **When a fact arrives,** update every module that needs it (`TODO.md` says where), remove the
  matching placeholders and notes, and tick it off in `TODO.md`.

What the maintainers **have** confirmed for the example organisation, and may be used:

- Teams own their services. Each department has an SRE who advises and, when asked, reviews
  (names not yet given). Teams are unusually autonomous.
- **Departments contain teams, and teams contain people.** All SREs are in one team, in the
  **Infrastructure** department. `sre-assignments.json` records it; the SRE team's name and the
  other departments aren't confirmed yet.
- Tools: the **Ámbar AI skill** (uses the **Datadog MCP**, writes Pulumi in Ámbar's format), the
  **Backstage SLO generator**, and **Datadog** for monitoring. Ámbar also has an internal
  **Observability audit** and an **SLI/SLO designer**, which use production data and metrics
  (what each covers beyond that isn't confirmed: don't describe their scope).
- The **SLO policy on the Ámbar wiki** sets Ámbar's shared guidance on SLOs and error budgets
  (link not yet given).
- Every SLO and alert ends up managed with **Pulumi**: the expected default, for review, history and
  easy recreation. Prototypes in Datadog are fine, then deleted.
- **AI drafts; you decide:** the team owns what the AI produces, and the department's SRE can review
  it with them.
- **The aim is an SLI for each critical user journey** (CUJ): the things users come to do, such as
  buying a ticket. **Start with one microservice:** first SLOs are scoped to one service's own
  requests, the journey's first step; journey SLIs come next, built on them. The
  `critical-user-journey-mapper` skill finds a product's journeys from its code and behaviour.
- **Synthetic tests can't run inside Ámbar's Kubernetes clusters yet.** The SREs are working on
  it. Don't promise a date.
- **Code on slides is illustrative.** Teams use code from the AI skill or the SLO generator.

## The SRE directory

`sre-assignments.json` (schema: `schemas/sre-assignments.schema.json`) holds the departments, their
teams and each team's people (titles, emails, telephone numbers), the services each team owns, and
which SRE covers each department and team. A service's SRE is its team's; every SRE is a person in
the SRE team (`sreTeam`).

- **It holds illustrative data for now:** Ámbar Island Biopark, a fictional dinosaur park, with
  `organisation.illustrative` set, so every page, answer and file says it's fictional. Its emails
  use the reserved `.example` domain and its numbers Ofcom's range for drama (01632 960xxx).
- **Never mix real people into it, and never present it as Ámbar's.** Replacing it is in `TODO.md`;
  keeping a real one private is in `FORKING.md`.
- `npm run sre` and `npm run org` read it, and the site publishes it through the API.

## Audiences and tone: persuade, don't mandate

Teams at Ámbar are unusually autonomous. Nobody will be punished for not following a standard,
and the material must never imply they will. Its job is to help the platform and SRE teams earn
credibility and trust, so it persuades:

- **Ámbar isn't Google.** Every plan slide says so (`<NotGoogle compact />`): the scale, teams and
  needs differ, so the numbers and details will too, but the principles are the same. Keep that
  framing when you cite Google: "Google's SREs report…", then what it means here.
- **Lead with velocity.** The aim is to keep teams shipping fast and remove friction. Every
  session shows "How we'll work with you" early (`<OurCommitments>` from the theme; compact on the
  plan slide). Don't reword the commitments in a deck: they live in the component.
- **Give the reason for every default.** Say what problem it solves, what it costs teams, and
  what they take on if they leave the paved road. "Everything ends up in Pulumi" stays the
  expected default, always with its reasons (review, history, easy recreation).
- **Avoid mandate words** on slides and in notes: "must", "required", "the rule", "deadline",
  "enforce", "not allowed". Prefer "the default", "we suggest", "why", "you can".
- **Help is an offer.** Department SREs "can review it with you"; reviews are asked for, not imposed.
- **Asks are invitations.** Volunteer teams go first. Error budget policies are each team's own
  agreement with its product manager, not consequences imposed from outside.
- **Speak to every role.** Leaders want decisions and outcomes; managers, prioritisation; software
  and data engineers, hands-on steps with examples from their own kind of system; SREs, the
  practice itself. Don't make every example a request/response service.
- **Value the SREs, and be candid about what's new.** Ámbar runs on the SRE and platform team's
  work, and morale on that team has been low: the material should show their work as crucial
  and valued, never as remedial or behind. What's new here is the SRE *methodology*, not the
  people's expertise: everyone is adopting it together. Don't promise review capacity the team
  doesn't have: their time is limited and valuable.

## How sessions teach

Sessions follow the evidence-based principles in [`CURRICULUM.md`](CURRICULUM.md#how-sessions-teach).
When writing one:

- **Open with a prediction or a vote** (`<Activity kind="predict">`), before explaining anything.
- **One worked example per idea,** concrete and from Ámbar's kind of systems, then let the room
  apply it.
- **An activity in every part** (`<Activity minutes="2" kind="pairs|solo|room">`): sorting,
  spotting the problem, comparing with their own team. About systems and habits, never people.
- **Replace "What to remember" with "Check yourself":** three questions on screen, each answer in
  a `v-click`, so the room recalls before being told.
- **"What this means for you" closes the content:** one line per role (leaders, managers,
  software engineers, data engineers, SREs), specific to the session. Not needed in modules for
  one role.
- **"Try it this week" is one small, specific task** on their own service, doable in under an
  hour. The slide ends with `<QrCode deck="<module>/session-<n>" />`, so people can take it away
  on their phone (organisations that don't use phones in sessions turn it off: `qrCodes`).
- **Speaker notes say how to run each activity:** the instruction, the timing, and what to listen
  for in the answers.

## Rules for every module

1. **Google's SRE books are the reference,** with *Building Secure and Reliable Systems* and
   *Software Engineering at Google* where a session needs them (`CURRICULUM.md` lists all four).
   Cite chapters with `<SreRef>`. For the SRE book and workbook the slug is the last part of the
   chapter's URL on sre.google, and the table of contents is the place to check it; the other two
   are addressed by chapter number (`<SreRef book="bsrs" ch="8" title="…" />`, `book="swe-book"`).
   The SRE book's second edition (`book="sre-book-2e"`, by number) isn't free online: cite it only
   for what the first edition lacks, paraphrase it, quote it briefly, and redraw nothing from it.
   The books and their addresses live in the theme's `utils/books.js`; `npm run check` reports a
   citation it can't link.
   Attribute Google's numbers to Google ("Google's SREs report…"), never present them as Ámbar's.
2. **Sessions are 45 minutes,** on the template in
   [`CURRICULUM.md`](CURRICULUM.md#the-45-minute-session): cover, objectives, plan (with
   `<OurCommitments compact />`), hook, three parts (a `section` slide with `part:` and about two
   content slides each), what this means for you, try it this week, check yourself, further reading,
   questions. About 18 slides.
3. **Every slide keeps speaker notes** (the `<!-- … -->` comment at the end of the slide) and
   exactly one `# Title` heading. `scripts/check-notes.mjs` relies on both. Notes say what to do and
   say, not just what's on the slide.
4. **Code on slides is illustrative.** Label it so. Where Ámbar has a tool that generates the
   code, say teams use that tool, never code copied from a slide.
5. **Modules stand alone.** A deck may suggest another module, but must not need it. Don't make
   one module depend on another's files. Shared things go in the theme.
6. **One visual identity.** Every deck uses `theme: sre-education` and follows the
   [visual style](#visual-style). A theme change affects every module: rebuild them all and check
   light and dark mode.
7. **Keep the documents in step.** When a deck changes, update the module's `README.md`,
   `PRESENTER-GUIDE.md` and handouts, including slide numbers. When a module's status or
   sessions change, update its `package.json` (`"sreEducation"`), [`CURRICULUM.md`](CURRICULUM.md),
   [`TODO.md`](TODO.md) and the root [`README.md`](README.md).
8. **Don't commit build output** (`dist/`, `dist-*/`, `site/`, PDFs) or `node_modules/`. PDFs are
   never committed: `pdf/` is in `.gitignore`.

## Visual style

Every deck shares one visual style, defined by the theme. **The full style guide is the theme's
[README](packages/slidev-theme-sre-education/README.md)**; read it before writing or restyling
slides. The rules that matter most:

- **Use the theme, not hand-made styling.** Grids of ideas are `<Card>`s, highlighted points are
  `<Callout>`s, spoken examples are `<blockquote>`s, citations are `<SreRef>`s, gaps are
  `<Placeholder>`s. Don't build boxes from `div`s with borders.
- **No raw colours.** Never use Tailwind's named colours (`text-blue-500`, `bg-green-600`) or
  `opacity-*` to grey out text. Use the theme's classes (`text-muted`, `text-subtle`,
  `text-primary`, `text-accent`, `text-ok`, `text-warn`, `text-danger`, `bg-surface`,
  `eyebrow`, `lead`) or a token (`bg-[var(--sre-primary)]`).
- **Colour means something.** Teal (primary) is structure. Amber (accent) marks the one thing to
  notice on a slide, and the error budget. Green, yellow and red (`ok`, `warn`, `danger`) mean
  good, caution and bad: never decoration, never just to tell cards apart.
- **No emoji on slides.** Use Carbon line icons (`<span class="i-carbon-time" />`,
  `<Card icon="i-carbon-time">`), in cards, callouts and group headings only. Use the same icon
  for the same idea across modules (the theme README lists them), and check the name exists in
  `node_modules/@iconify-json/carbon/icons.json`: a wrong name renders nothing.
- **Title pages** show the course, the module and the session, top to bottom. Every deck's
  headmatter sets `module` (matching the module's title in `package.json` and `CURRICULUM.md`),
  `session` ("Session 1 of 2") and `duration` ("45min"). Don't repeat the course or module in the
  `#` title. See the theme README's "Title pages".
- **Type:** one `#` title per slide, sentence case, on one line; `###` for column and group
  headings; bold for the phrase to remember, not whole sentences.
- **Space:** stop well above the footer. Cut words before shrinking text; split the slide
  before going below `text-sm`.
- **Accessible by default (WCAG 2.2 AA), and colour-blind friendly.** Never use colour alone to
  carry meaning: an ok, warn or danger card always has an icon (`npm run check` enforces it), and
  coloured text has a word or icon that says the same; keep text at
  `text-sm` or larger except labels; give every table column a header; describe charts and
  diagrams (`role="img"` and an `aria-label`); write link text that makes sense on its own.
  Colour tokens must pass `scripts/check-contrast.mjs` (part of `npm run check`). The theme
  README's "Accessibility" section has the full list.
- **Change the theme, not the deck,** when something is missing, and check light and dark mode
  in every module afterwards.

## Adding to the API

The site publishes a read-only API under `api/v1/`, built at build time from the repository's
data (`scripts/api/`). Every JSON answer is `{ data, meta }`; references are `{ id, name, href }`
with `href` relative to `api/v1/`; lists are at `<area>/<resource>.json` and items at
`<area>/<resource>/<id>.json`; other formats at `<area>/exports/<file>`; a missing address answers
404 with problem details. The OpenAPI description, the docs page, `llms.txt` and the checks are
all generated from the same declarations, so adding an API is declaring it:

1. **Describe the shapes** in `schemas/api-v1.schema.json` (`$defs`), with a `description` for
   each field: tools and language models read them.
2. **Write the area** in `scripts/api/<area>.mjs`, like `org.mjs`: `collection()`, `document()`
   and `exportFile()` from `registry.mjs`, each with a title, a description and an operation id.
   Reference other resources as `{ id, name, href }`. Mark fictional data `illustrative`.
3. **Add it** to `scripts/api/areas.mjs`, then run `npm run check:api`, which validates every
   answer against its schema and checks every operation has a unique id and a description.
4. **Keep v1 additive.** Adding a field, a resource or an area is fine. Removing or renaming one,
   or changing a field's meaning, breaks clients: that's v2, and v1 stays published alongside it.
5. **Static first.** Build-time JSON works on every host and costs nothing to run. Move to a server
   only for sign-in per person, live data, search, or writes, and keep the same URLs.

## Scripts

Scripts are Node.js ES modules in `scripts/`, built on `scripts/lib.mjs`. Keep to its conventions:
`process.chdir(ROOT)` first; findings through `reporter()` (to stderr), exit code 0 for success, 1
for findings, 2 for a usage error (`usage()`); reuse `readModules()`, `deckSlides()` and the other
helpers rather than parsing again. `npm run lint` (ESLint, antfu's config) checks the style.

## Modules beyond the SRE core

An organisation can add modules outside the core tracks: `npm run new-module` with
`--track "<its own track>"`. Any track not in `CORE_TRACKS` (in `scripts/lib.mjs`) appears on the
site under "Beyond the SRE core". The same rules, template and checks apply. A module only one
role takes sets `"singleRole": true` under `"sreEducation"`, and has no "What this means for you"
slide.

## Writing a module from a placeholder

1. Read the module's `README.md` (outline) and `AGENTS.md`, and the Google chapters it cites.
2. Write each session on the template, replacing every `<Placeholder>` and `PLACEHOLDER` note.
   Keep Ámbar gaps as placeholders (see above).
3. Write `PRESENTER-GUIDE.md`, modelled on `modules/sre-foundations/PRESENTER-GUIDE.md`: timing
   per session, notes on the key slides, likely questions, things not to say.
4. In the README, replace the outline with the real slide list and a "Before it's ready" list.
   In the module's `AGENTS.md`, set the status and note which facts come from which chapters.
5. Set `"status": "draft"` in `package.json`, and update `CURRICULUM.md`, `TODO.md` and the root
   README.
6. Run `npm run check` and the module's `npm run build:site`, then check every slide in a
   browser with all clicks revealed (see below).

## Writing style

- Audience: engineers and engineering managers who don't know SRE. Plain words, short sentences,
  no unexplained jargon.
- British English (prioritise, colour, behaviour).
- Sentence case for titles. Numbers as digits, units spelled out where it helps ("43 minutes").
- One idea per slide. If a slide needs a scroll, it needs splitting.

### Don't write like a machine

A review in November 2026 found these in drafts written with AI help. Readers notice them, and some
are made-up facts:

- **No predictions about the room.** Sessions haven't been delivered, so notes don't say "most
  rooms pick B" or "this gets a laugh". Say what to do: "If most pick B, …". Add what rooms really <!-- language-check: ignore --> <!-- markdownlint-disable-line MD013 -->
  did after the dry runs.
- **No made-up figures.** No times ("an afternoon", "15 minutes a month"), percentages or counts
  without a source. A goal is fine if it reads as one ("aim for…"); otherwise mark the gap.
- **Sources you've checked.** Cite a chapter only for what it says; "research shows" needs a named <!-- language-check: ignore --> <!-- markdownlint-disable-line MD013 -->
  source. Never generalise Google's findings to "most organisations".
- **Plain statements, not slogans.** Don't end every hook or callout with a bold aphorism, a
  chiasmus or a "not just X, but Y". Use "X, not Y" only where the contrast carries a real
  distinction or the policy ("an offer, not a gate").
- **No formula sentences** repeated across notes ("The point is…", "This is the payoff", "One X,
  one Y"). Say plainly what to do or say.
- **Let the content set the shape.** Lists and card grids have as many items as there are things to
  say, not always three or four.
- **Changelogs say what changed,** not how it was reviewed or which model helped.

### Respectful, inclusive language

`npm run check` runs `scripts/check-language.mjs`, which fails on the clearest cases and warns
on the rest. The checker can't judge context, so these rules are yours to keep:

- **Gender-neutral.** "They" for anyone unnamed or hypothetical, never generic "he" or "she". <!-- language-check: ignore --> <!-- markdownlint-disable-line MD013 -->
  Address groups as "everyone" or "the room". Job titles without gender ("chair", "staff",
  "person-hours").
- **Examples reflect the people in the room.** Spread example names across cultures and
  genders, and keep them neutral: a named person in an example never makes the mistake (that's
  "the deploy", "a config change").
- **No ableist metaphors.** "Check" or "double-check", not "sanity check"; "surprising", not <!-- language-check: ignore --> <!-- markdownlint-disable-line MD013 -->
  "crazy"; "can't see", not "blind to". <!-- language-check: ignore -->
- **Neutral technical terms.** "Allowlist" and "denylist"; "primary" and "replica"; "facilitator"
  rather than "game master". <!-- language-check: ignore -->
- **About systems, never people.** Activities, examples and postmortem language describe what
  the system allowed, not who failed. Nobody is singled out: activities are in pairs or
  volunteered, never cold-called.
- **Respect every audience.** No role is the butt of a joke, and no team's experience is framed
  as remedial.
- **Plain English for every reader.** Many people at Ámbar read English as a second or third
  language: short sentences, no idioms that only work in one culture, acronyms spelled out once.

## Checking slides

- **Content overflowing the slide is silent.** Slidev clips anything below the footer without a
  warning. Check every changed slide with all clicks shown.
- **Serve the module's `site/` build** (it uses relative paths) with
  `SITE_DIR=modules PORT=8774 npm run serve:site`, and open
  `http://localhost:<port>/session-1/#/<n>?clicks=99`. After a rebuild, reload the page: the
  hash route alone doesn't re-render a slide you've already visited.
- **To check a whole deck,** load it in an iframe and step through `#/<n>?clicks=99`, measuring
  whether any element ends below the footer's top edge or past the slide's right edge.
- Usual fixes: `<div class="text-sm">` around tables, fewer words, or split the slide.

## Slidev gotchas found the hard way

- **Quote the YAML `title`** if it contains a colon, or the build fails with "Nested mappings
  are not allowed in compact mappings".
- **Avoid `v-mark`.** In the static build its highlights were drawn in the wrong place.
- **Mermaid diagrams overflow sideways** beyond about 5 nodes in a row. Use `{scale: 0.75}`, or
  a grid of `Card`s.
- **Long code lines are cut off,** not wrapped. Keep code under about 100 characters per line.
- **Click-highlighted code ends on its last step.** End the sequence with `all`
  (`{3-4|9|…|all}`).
- **`[click]` markers in speaker notes must match the slide's clicks.** Presenter mode highlights
  the notes after the nth marker on the nth click.
- **Mixing absolute and relative clicks:** after `v-click="1"`…`v-click="3"`, a following
  `<v-clicks>` restarts at 1 unless you give it `at="4"`.
- **A component can read the slide's click count but can't register clicks.** Its slide needs an
  element with `v-click="<n>"` for the highest click it uses.
- **`Card` fills its grid cell's height.** For cards of different heights (a staircase), wrap
  each in a `<div>` and use `items-end` on the grid.
- **Global layers draw under the slide's background** unless they set a `z-index` (the theme's
  footer does).
- **A new theme component needs a text form** in `scripts/deck-markdown.mjs`, or its content is
  dropped from the session's Markdown copy that language models read (`<module>/session-N/index.html.md`).
- **`p` and `f` are not shortcuts in this Slidev version.** Presenter mode and fullscreen are
  toolbar buttons; presenter mode is also at `/#/presenter`.
- **Don't build two sessions of one module at once.** Slidev writes a module's generated files to
  its `node_modules/.slidev/`, and concurrent builds there intermittently fail with
  `MISSING_EXPORT … import-glob`. `scripts/build-modules.mjs` builds modules in parallel and each
  module's sessions in turn.
- **Decks use `routerMode: hash`.** Build with `--base ./` to serve from any path. A build still
  has to be served over HTTP, not opened from disk.

## Tooling gotchas

- **Slidev is pinned** (`@slidev/cli` and `@slidev/addon-comark` 53.5.1 in every module; since 53.5,
  `mdc: true` needs the addon). Upgrade all modules together, on purpose, and re-check the slides.
- **Never regenerate `package-lock.json` on macOS with `node_modules` present.** npm then drops the
  other platforms' optional packages (such as `@rolldown/binding-linux-x64-gnu`), and CI's `npm ci`
  fails on Linux. Use `npm run lockfile` (`scripts/update-lockfile.mjs`): it resolves the lockfile
  in a clean copy of the manifests, checks it lists every platform's `@rolldown/binding-*` package,
  copies it back and runs `npm ci`. After adding an `overrides` entry, check `npm ls <package>`: the
  script can leave a nested copy at its old version, and `npm update <package> --package-lock-only`
  (in the same clean copy, before copying the lockfile back) re-resolves it.
- **CI/CD** (`.github/workflows/build.yml`): every push and pull request runs the checks and builds
  the site, uploading it as an artifact. On `main` it also publishes a GitHub Release numbered
  `yyyymmddnn` (the UTC date, then a zero-padded count of that day's releases from `01`;
  `scripts/next-version.mjs` works it out) with the site bundle and, if `VERCEL_TOKEN` is set,
  deploys the site to Vercel as prebuilt static output. A change that breaks any module fails it. A
  separate job puts the site the build job made into the image (`Dockerfile`, target
  `site-prebuilt`), checks the container serves it and, on `main`, publishes it. `docker-full.yml`
  builds the whole `Dockerfile` from source (target `site`) when it or a `package.json` changes, and
  weekly, so a change that breaks running in Docker fails too. Every job (build.yml,
  docker-full.yml, security.yml) runs on the self-hosted runner (`CI_RUNNER`, the homelab scale set:
  docker-in-docker on a dedicated CI node, up to eight jobs at once), except pull requests from
  forks, which always run on GitHub's runners. Every job has a `timeout-minutes`: a hung step would
  otherwise hold a runner for six hours. The workflow's header comment lists its settings.
- **PDFs are off for now:** with the repository variable `EXPORT_PDFS` set to `true`, CI exports
  a PDF of every deck, links them from the site, and adds them to the run's artifacts and the
  release. Nothing is committed back.
- **Vercel Web Analytics and Speed Insights are for the maintainer's hosted copy only, so the
  repository stays vendor-neutral.** With the repository variable `VERCEL_ANALYTICS` (or
  `VERCEL_SPEED_INSIGHTS`) set to `true`, the deploy step
  runs `scripts/inject-vercel-analytics.mjs` on `.vercel/output/static`, the copy it uploads, and
  nowhere else. The publish job has no checkout, only downloaded artifacts, so it sparse-checks-out
  just that file into `ci-src/`: keep the script free of imports from the repository. Never add
  the script, `@vercel/analytics` or any tracking to the decks, the theme, `scripts/build-site.mjs`
  or `site/`: clones, forks, the release zip and the Docker image must stay free of it. The
  project's Analytics tab uses the "Other" framework option, since the script is injected at deploy
  time.
- **Vercel's Hobby plan caps an upload at 100 MB.** The deploy step prints the site's size; if it
  nears the cap, look at what each module's build adds before adding more.
- **Lint the workflow after editing it:** `npm run lint:workflows` runs
  [actionlint](https://github.com/rhysd/actionlint) (`brew install actionlint`). A workflow can be
  valid YAML and still broken: a step inserted in the middle of another's `with:` block once put
  `cache: npm` inside a script.
- **The Docker image's nginx config is a template** (`docker/nginx.conf.template`): nginx fills in
  `SRE_CORS_ORIGIN` from the environment when the container starts (`*` by default; `""` for no
  cross-origin reads). Vercel's headers live in the workflow's inline `config.json`, and the local
  server's in `scripts/serve-site.mjs`: change all three together. One exception is deliberate:
  the year-long `immutable` cache on the decks' hashed `assets/` files is only in the Vercel
  `config.json` (the hosted copy), so the image and the local server, which is never cached, stay
  as they are. The deploy's post-check confirms it, and that HTML is not cached.
- **Deploy to Vercel with `--archive=tgz`:** the Hobby plan allows 5,000 file uploads a day and
  the site has about 3,000 files, so each deploy is one archive. A failed deploy is a warning in
  the run, not a failure (the release is already out); the run then checks the deployed site's
  routes.
- **PDF export needs Chromium:** `npx playwright install chromium` once, locally. Export uses
  Slidev's default mode (not `--per-slide`, which triples the size), shows every slide with all
  its clicks revealed, and adds a PDF outline (`--with-toc`). `pdf/manifest.json` holds a hash of
  each module's inputs, which is how unchanged modules are skipped.

## Working rules

- **Change things on a branch and open a pull request; don't push to `main`.** `main` is
  protected: "Check and build the site", "Semgrep" and "Gitleaks" must pass, and every push to
  `main` publishes (see "What merging to `main` does" below).
- **Never commit secrets, tokens, `.env` files, kubeconfigs or private keys.** `.gitignore` covers
  `.env*`, `.vercel/`, `*.pem` and `*.key`; Gitleaks scans every commit.
- **Commit messages** are short, imperative and sentence case, often prefixed with the area
  (`new-module: wrap the title…`, `README: correct when CI runs…`); Dependabot's are
  `Bump <package> from x to y`.
- **In Claude Code cloud sessions** use `gh api` (REST) rather than `gh pr` / `gh issue`: the
  GitHub proxy there blocks GraphQL.

### What merging to `main` does

A push to `main` runs `build.yml`, which publishes a GitHub Release numbered `yyyymmddnn` with
the site and skills bundles, pushes the Docker image `ghcr.io/m-d-johnson/sre-education` (the
release number and `latest`), and deploys the site to Vercel's production URL when `VERCEL_TOKEN`
is set. `security.yml` runs too; `runbook.yml` and `docker-full.yml` only when their paths change.

## Environment

**Cloud-ready.** Editing, checks, builds and tests need nothing on a private network: Node.js
(22.22 or later), npm's registry, uv and PyPI for `tools/runbook/`, and Docker for
`npm run semgrep`, `npm run gitleaks` and `docker compose run --rm dev`. uv isn't on the Claude
Code cloud VM, so in cloud sessions `.claude/hooks/cloud-setup.sh` (a SessionStart hook) installs
a pinned, checksum-verified uv into `~/.local/bin`; that needs GitHub release downloads. A few
other things need extra downloads that a restricted network may block:
`npx playwright install chromium` for `npm run pdf`, the Semgrep and Gitleaks images from Docker
Hub and ghcr.io, and `actionlint` for `npm run lint:workflows` (not installed by default).
Publishing (Releases, the image, Vercel) happens only in CI on `main`; never run a deploy by hand.

## Before you finish a change

- [ ] `npm run check` and the affected builds succeed (`npm run build:site` for theme changes).
- [ ] For `tools/runbook/` changes: `uv run pytest --cov --cov-report=term-missing` passes there.
- [ ] Every changed slide checked in a browser with all clicks revealed: nothing cut off.
- [ ] The visual style followed: theme components, no raw colours, no emoji, icons that render.
- [ ] Accessible: meaning never by colour alone, readable text sizes, table headers, charts
      described, and `npm run check` (which includes the contrast check) passes.
- [ ] Teaching principles applied: a prediction, an activity per part, "Check yourself".
- [ ] Persuasive, not mandating: reasons given, no mandate words, commitments shown early.
- [ ] No invented Ámbar facts. New gaps are marked `TODO (maintainers)` and listed in `TODO.md`.
- [ ] The module's README, presenter guide and `AGENTS.md` updated, and slide numbers correct.
- [ ] `CURRICULUM.md`, `TODO.md`, the root README and `"sreEducation"` agree on status and
      sessions.
- [ ] Nothing a security scan would flag: no secret or real personal detail, no HTML or shell command
      built from a value, a dependency bump that passed the checks. Semgrep ERRORs block (see
      "Security scanning").
- [ ] Available on the web, to language models and through the API, from one code path (see
      "Everything on the web, to language models, and through the API").
