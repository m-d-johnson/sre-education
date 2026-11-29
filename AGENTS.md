# AGENTS.md

Instructions for AI coding agents working on this repository. Humans: start with
[`README.md`](README.md).

## What this is

A curriculum for teaching site reliability engineering (SRE) across Acme's engineering
organisation, following Google's SRE methodology. The audiences are VPs and senior leaders,
engineering managers, software engineers, data engineers, and SREs and platform engineers (many
of whom came from DevOps and are new to the SRE methodology themselves). Each role has a learning
path in `CURRICULUM.md`. It's made of **modules**, grouped into
four **tracks**, and every module is made of **45-minute sessions**: [Slidev](https://sli.dev)
decks with speaker notes, a presenter guide, and handouts. All decks share one theme.

| File or folder | What it is |
|---|---|
| [`CURRICULUM.md`](CURRICULUM.md) | The framework: tracks, modules, the 45-minute session template, learning paths, statuses |
| [`TODO.md`](TODO.md) | What's left: above all, the **Acme facts, processes and policies** still to add |
| [`FORKING.md`](FORKING.md) | What another organisation customises when it forks this; `npm run fork:status` counts what's left |
| `modules/<name>/` | One module: `session-N.md` decks, `README.md`, `PRESENTER-GUIDE.md`, its own `AGENTS.md`, `package.json` |
| `packages/slidev-theme-sre-education/` | The shared theme and **style guide** (its README): tokens, fonts, layouts, footer, utility classes, and the `Card`, `Callout`, `SreRef`, `Placeholder`, `OurCommitments`, `NotGoogle`, `QrCode`, `NameWheel` and `SreLogo` components |
| `scripts/lib.mjs` | Shared helpers every script uses: modules, decks, slides, tokens, reporting. Read it before writing a script |
| `scripts/module.mjs` | A module's `dev`, `build`, `site` and `check` commands; every module's npm scripts call it |
| `scripts/new-module.mjs`, `templates/module/` | `npm run new-module` creates a module on the session template |
| `scripts/check-notes.mjs` | Checks a deck has one `# ` heading and one speaker-notes comment per slide |
| `scripts/build-site.mjs` | Assembles every module's `site/` into one site with an index page, filtered by role, and a "Find your SRE" tool |
| `scripts/sre-api.mjs` | The site's SRE assignments API: static JSON in `site/api/sre/`, an OpenAPI 3.1 description (`api/openapi.json`, `.yaml`), docs generated from it (`api/`), and `llms.txt` for language models. Keep the answers' shape in step with `sreLookups()` in `lib.mjs`, the skills that read it, and the OpenAPI schemas |
| `audiences.json` | Who each session and skill is for (the site's role filter); keep it in step with `CURRICULUM.md`'s learning paths. `npm run check` checks it |
| `sre-assignments.json` | Departments, their teams and each team's people, and which SRE each department, team and service has. Every SRE is a person in the SRE team (`sreTeam`). Each fact is held once (a department's SRE, a team's department, a service's team); `npm run sre` works out both directions. Holds only the Infrastructure department and the SRE team until the rest is given: never invent people, teams or assignments. `templates/sre-assignments.example.json` is illustrative |
| `.claude-plugin/` | The repository is a Claude Code plugin marketplace and the plugin (`sre-practice`), so the skills install in Claude Code and Copilot |
| `scripts/next-version.mjs` | Works out the next release number, `yyyymmddnn` (CI runs it on `main`) |
| `.github/workflows/build.yml` | CI: `npm ci`, `npm run check`, `npm run build:site` |

**Read the module's own `AGENTS.md` before changing a module.** This file holds the rules for
every module; a module's file adds its own (slide numbering, its messages, its gotchas).

## AI skills for SRE practice

`skills/` holds Claude Code skills that help teams practise what the curriculum teaches (a wheel
of misfortune designer, a postmortem drafter and more), reading data through the Datadog and
GitHub MCP servers. [`skills/README.md`](skills/README.md) is the index and the guide to writing
one: each skill has a `SKILL.md`, a `README.md` and a `CHANGELOG.md`, and a semver version that
must agree across them and the index. `npm run check` validates and lints them;
`npm run format:skills` fixes formatting; `npm run skills:install` installs them.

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
npm run sre -- service <id>  # a service's SRE as JSON; also: team <id>, sre <id>, map
SRE_ASSIGNMENTS_FILE=templates/sre-assignments.example.json npm run build:site  # preview the SRE tool and API with example data
npm run new-module -- <name> --title "…" [--track "…"] [--sessions n] [--single-role]
docker compose run --rm dev  # the same toolchain in a container (README: "Running in Docker")
```

In a module's folder: `npm run dev:1` (session 1, live preview), `npm run build`,
`npm run build:site`, `npm run check`. The SLO module also has `npm run dev:source`, for editing its source deck: see its `AGENTS.md`.

There are no tests. **A change is done when `npm run check` and the affected builds succeed, and
you've looked at every slide you changed in a browser, with all its clicks revealed.**

## Acme facts, processes and policies: still to be added

**Acme is a stand-in** for the organisation using the curriculum: this repository is the
generic, public version. An organisation's fork replaces "Acme" with its own name and fills the
gaps below. The facts listed as confirmed are the example organisation's; a fork checks each one
and replaces any that aren't true there.

The curriculum teaches Google's methodology, but it must also say how things work at Acme:
who the department SREs are, the on-call and incident policies, the tools, the real services. Most
of that **hasn't been provided yet**. [`TODO.md`](TODO.md#1-acme-facts-processes-and-policies)
lists every gap and where it's used.

- **Never invent an Acme fact.** Not a policy, process, tool, team, service, number, channel or
  incident. Not even a plausible one.
- **Mark the gap instead.** On a slide, use `<Placeholder label="To add: …">` with a
  `TODO (maintainers): …` line. In speaker notes, write `TODO (maintainers): …`. Then add the item
  to section 1 of `TODO.md`, with where it's used.
- **Examples may be illustrative,** if they're labelled so on the slide ("(illustrative)") and in
  the notes, and listed in `TODO.md` to replace.
- **Keep claims narrow.** Say only what is known. For example, the decks say Acme manages
  Datadog SLOs and alerts with Pulumi, not that all infrastructure is in Pulumi, because only
  the first has been confirmed.
- **When a fact arrives,** update every module that needs it (`TODO.md` says where), remove the
  matching placeholders and notes, and tick it off in `TODO.md`.

What the maintainers **have** confirmed, and may be used:

- Teams own their services. Each department has an SRE who advises and, when asked, reviews
  (names not yet given). Teams are unusually autonomous.
- **Departments contain teams, and teams contain people.** All SREs are in one team, in the
  **Infrastructure** department. `sre-assignments.json` records it; the SRE team's name and the
  other departments aren't confirmed yet.
- Tools: the **Acme AI skill** (uses the **Datadog MCP**, writes Pulumi in Acme's format), the
  **Backstage SLO generator**, and **Datadog** for monitoring. Acme also has an internal
  **Observability audit** and an **SLI/SLO designer**, which use production data and metrics
  (what each covers beyond that isn't confirmed: don't describe their scope).
- The **SLO policy on the Acme wiki** sets Acme's shared guidance on SLOs and error budgets (link not
  yet given).
- Every SLO and alert ends up managed with **Pulumi**: the expected default, for review, history and
  easy recreation. Prototypes in Datadog are fine, then deleted.
- **AI drafts; you decide:** the team owns what the AI produces, and the department's SRE can review
  it with them.
- **The aim is an SLI for each critical user journey** (CUJ): the things users come to do, such as
  getting a quote. **Start with one microservice:** first SLOs are scoped to one service's own
  requests, the journey's first step; journey SLIs come next, built on them. The
  `critical-user-journey-mapper` skill finds a product's journeys from its code and behaviour.
- **Synthetic tests can't run inside Acme's Kubernetes clusters yet.** The SREs are working on
  it. Don't promise a date.
- **Code on slides is illustrative.** Teams use code from the AI skill or the SLO generator.

## Audiences and tone: persuade, don't mandate

Teams at Acme are unusually autonomous. Nobody will be punished for not following a standard,
and the material must never imply they will. Its job is to help the platform and SRE teams earn
credibility and trust, so it persuades:

- **Acme isn't Google.** Every plan slide says so (`<NotGoogle compact />`): the scale, teams and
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
- **Value the SREs, and be candid about what's new.** Acme runs on the SRE and platform team's
  work, and morale on that team has been low: the material should show their work as crucial
  and valued, never as remedial or behind. What's new here is the SRE *methodology*, not the
  people's expertise: everyone is adopting it together. Don't promise review capacity the team
  doesn't have: their time is limited and valuable.

## How sessions teach

Sessions follow the evidence-based principles in [`CURRICULUM.md`](CURRICULUM.md#how-sessions-teach).
When writing one:

- **Open with a prediction or a vote** (`<Activity kind="predict">`), before explaining anything.
- **One worked example per idea,** concrete and from Acme's kind of systems, then let the room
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

1. **Google's SRE books are the reference.** Cite chapters with `<SreRef>`; the slug is the last
   part of the chapter's URL on sre.google, and the table of contents is the place to check it.
   Attribute Google's numbers to Google ("Google's SREs report…"), never present them as Acme's.
2. **Sessions are 45 minutes,** on the template in [`CURRICULUM.md`](CURRICULUM.md#the-45-minute-session):
   cover, objectives, plan (with `<OurCommitments compact />`), hook, three parts (a `section` slide with `part:` and about two
   content slides each), what this means for you, try it this week, check yourself, further
   reading, questions. About 18 slides.
3. **Every slide keeps speaker notes** (the `<!-- … -->` comment at the end of the slide) and
   exactly one `# ` heading. `scripts/check-notes.mjs` relies on both. Notes say what to do and
   say, not just what's on the slide.
4. **Code on slides is illustrative.** Label it so. Where Acme has a tool that generates the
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
   Keep Acme gaps as placeholders (see above).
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

### Respectful, inclusive language

`npm run check` runs `scripts/check-language.mjs`, which fails on the clearest cases and warns
on the rest. The checker can't judge context, so these rules are yours to keep:

- **Gender-neutral.** "They" for anyone unnamed or hypothetical, never generic "he" or "she". <!-- language-check: ignore -->
  Address groups as "everyone" or "the room". Job titles without gender ("chair", "staff",
  "person-hours").
- **Examples reflect the people in the room.** Spread example names across cultures and
  genders, and keep them neutral: a named person in an example never makes the mistake (that's
  "the deploy", "a config change").
- **No ableist metaphors.** "Check" or "double-check", not "sanity check"; "surprising", not <!-- language-check: ignore -->
  "crazy"; "can't see", not "blind to". <!-- language-check: ignore -->
- **Neutral technical terms.** "Allowlist" and "denylist"; "primary" and "replica"; "facilitator"
  rather than "game master". <!-- language-check: ignore -->
- **About systems, never people.** Activities, examples and postmortem language describe what
  the system allowed, not who failed. Nobody is singled out: activities are in pairs or
  volunteered, never cold-called.
- **Respect every audience.** No role is the butt of a joke, and no team's experience is framed
  as remedial.
- **Plain English for every reader.** Many people at Acme read English as a second or third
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
- **`p` and `f` are not shortcuts in this Slidev version.** Presenter mode and fullscreen are
  toolbar buttons; presenter mode is also at `/#/presenter`.
- **Decks use `routerMode: hash`.** Build with `--base ./` to serve from any path. A build still
  has to be served over HTTP, not opened from disk.

## Tooling gotchas

- **Slidev is pinned** (`@slidev/cli` 53.1.0 in every module). Upgrade all modules together, on
  purpose, and re-check the slides.
- **Never regenerate `package-lock.json` on macOS with `node_modules` present.** npm then drops
  the other platforms' optional packages (such as `@rolldown/binding-linux-x64-gnu`), and CI's
  `npm ci` fails on Linux. Use `npm run lockfile` (`scripts/update-lockfile.mjs`): it resolves the lockfile in a clean
  copy of the manifests, checks it lists every platform's `@rolldown/binding-*` package, copies it
  back and runs `npm ci`.
- **CI/CD** (`.github/workflows/build.yml`): every push and pull request runs the checks and
  builds the site, uploading it as an artifact. On `main` it also publishes a GitHub Release
  numbered `yyyymmddnn` (the UTC date, then a zero-padded count of that day's releases from `01`;
  `scripts/next-version.mjs` works it out) with the site bundle and, if `VERCEL_TOKEN` is set, deploys the site to Vercel as
  prebuilt static output. A change that breaks any module fails it. A separate job builds the Docker
  image (`Dockerfile`, target `site`) and checks the container serves the site, so a change
  that breaks running in Docker fails too. The workflow's header comment lists its settings.
- **PDFs are off for now:** with the repository variable `EXPORT_PDFS` set to `true`, CI exports
  a PDF of every deck, links them from the site, and adds them to the run's artifacts and the
  release. Nothing is committed back.
- **Vercel's Hobby plan caps an upload at 100 MB.** The deploy step prints the site's size; if it
  nears the cap, look at what each module's build adds before adding more.
- **Deploy to Vercel with `--archive=tgz`.** The Hobby plan also allows only 5,000 file uploads
  a day. The site has about 3,000 files, so uploading them one by one failed from the second
  deploy of a day ("api-upload-free"). As one archive, a deploy is a single upload. The step
  doesn't fail CI, so check its log or the site's `version.txt` when the site looks stale.
- **PDF export needs Chromium:** `npx playwright install chromium` once, locally. Export uses
  Slidev's default mode (not `--per-slide`, which triples the size), shows every slide with all
  its clicks revealed, and adds a PDF outline (`--with-toc`). `pdf/manifest.json` holds a hash of
  each module's inputs, which is how unchanged modules are skipped.

## Before you finish a change

- [ ] `npm run check` and the affected builds succeed (`npm run build:site` for theme changes).
- [ ] Every changed slide checked in a browser with all clicks revealed: nothing cut off.
- [ ] The visual style followed: theme components, no raw colours, no emoji, icons that render.
- [ ] Accessible: meaning never by colour alone, readable text sizes, table headers, charts
      described, and `npm run check` (which includes the contrast check) passes.
- [ ] Teaching principles applied: a prediction, an activity per part, "Check yourself".
- [ ] Persuasive, not mandating: reasons given, no mandate words, commitments shown early.
- [ ] No invented Acme facts. New gaps are marked `TODO (maintainers)` and listed in `TODO.md`.
- [ ] The module's README, presenter guide and `AGENTS.md` updated, and slide numbers correct.
- [ ] `CURRICULUM.md`, `TODO.md`, the root README and `"sreEducation"` agree on status and
      sessions.
