# Contributing

Thank you for helping. This curriculum gets better when the people who teach it, and the people
who sit through it, change it. This guide says how to make a change, and what a change needs
before it's merged.

The detailed rules live in [`AGENTS.md`](AGENTS.md) (written for AI agents, and just as useful
for people) and the theme's [style guide](packages/slidev-theme-sre-education/README.md). This
page is the short version.

## How a change flows

```mermaid
flowchart LR
  A["Branch from main"] --> B["Make the change"]
  B --> C["npm run check"]
  C --> D["Build and look at<br/>every changed slide"]
  D --> E["Update the module's<br/>README and presenter guide"]
  E --> F["Pull request"]
  F --> G["CI: checks and site build"]
  G --> H["Review"]
  H --> I["Merge: numbered release<br/>and deploy"]
```

*A change goes from a branch, through the checks and a look in the browser, to a pull request;
merging to `main` publishes a numbered release.*

## Set up

You need [Node.js](https://nodejs.org) 22.22 or later.

```bash
npm ci               # once, at the repository root (installs exactly what the lockfile says)
cd modules/on-call
npm run dev:1        # session 1, live preview with hot reload
```

To see the whole site as it will be published: `npm run preview`, then open
<http://localhost:8770/>.

With only Docker installed: `docker compose run --rm --build dev` runs the checks, and
`docker compose up --build site` serves the site. See "Running in Docker" in the README.

## What kind of change?

| You want to… | Do this |
| --- | --- |
| Fix a typo, a link or a fact | Edit the deck, check it, open a pull request |
| Improve a slide or an activity | Keep it tied to the session's objectives, and within 45 minutes |
| Add a session or a module | `npm run new-module -- <name> --title "…"` (see "Adding a module" in the [README](README.md#adding-a-module)) |
| Add a module outside the SRE methodology | The same, with `--track "<your track>"` |
| Change the look | Change the theme, never a single deck, and check every module in light and dark mode |
| Add or change an AI skill | Follow [`skills/README.md`](skills/README.md#write-or-change-a-skill), and bump its version |
| Add your organisation's facts | Replace the matching `TODO (maintainers)` gaps, everywhere [`TODO.md`](TODO.md) lists them |

## The rules that matter most

- **Sessions are 45 minutes,** on the template in [`CURRICULUM.md`](CURRICULUM.md#the-45-minute-session).
  Adding something means cutting something else. `npm run check` adds up every plan.
- **Teach, don't tell:** a prediction to open, an activity in every part, "Check yourself" to
  close. Speaker notes say how to run each activity.
- **Persuade, don't mandate.** Teams are autonomous. Give the reason for every default; avoid
  "must", "required" and "enforce"; help is an offer.
- **Never invent the organisation's facts:** no made-up policy, team, tool, number or incident.
  Mark the gap with `<Placeholder>` on the slide and `TODO (maintainers)` in the notes, and add
  it to [`TODO.md`](TODO.md).
- **Google's SRE books are the reference,** with *Building Secure and Reliable Systems* and
  *Software Engineering at Google*. Cite chapters with `<SreRef>`, and attribute
  Google's numbers to Google.
- **Use the theme:** `Card`, `Callout`, `Activity`, `Placeholder`, `SreRef`; theme colours, never
  raw ones; Carbon icons, never emoji.
- **Accessible and inclusive:** never colour alone for meaning, text no smaller than `text-sm`,
  gender-neutral and blameless language, plain English. British English throughout.
- **Code on slides is illustrative,** and labelled so.

## Before you open a pull request

- [ ] `npm run check` passes: lint, contrast, session structure and timing, language, skills,
      speaker notes. Read the warnings, too.
- [ ] The affected build succeeds: the module's `npm run build:site`, or `npm run build:site`
      at the root for theme or script changes.
- [ ] You've looked at every slide you changed in a browser, with all its clicks revealed:
      Slidev cuts off anything that runs past the footer without a warning. The maintainer
      skill's [`sweep.js`](.claude/skills/maintain-sre-education/sweep.js) checks a whole deck.
- [ ] The module's `README.md` (slide list), `PRESENTER-GUIDE.md` (timings, slide numbers) and
      handouts still match the decks.
- [ ] If a module's status or sessions changed: its `package.json`, `CURRICULUM.md`, `TODO.md`
      and the root `README.md` agree.
- [ ] No build output (`site/`, `dist/`, PDFs) or `node_modules/` committed, and no secret or real
      personal detail. CI runs Semgrep, CodeQL and Gitleaks on every pull request: `npm run semgrep`
      and `npm run gitleaks` run them first (they need Docker). See [`SECURITY.md`](SECURITY.md).

## Working with Claude Code

The repository has a maintainer skill, `maintain-sre-education`, in `.claude/skills/`. Claude
Code loads it for any change to the curriculum: it orients on the session's objectives and
audiences, keeps to 45 minutes, writes in the house style and runs the checks. Ask for the change
in plain words; you still review what it produces, as you would anyone's.

## Commits and pull requests

- One change per pull request, with a message that says **what changed and why**, in British
  English.
- Pull requests run the checks and build the site; the built site is attached to the run, so
  reviewers can look at the slides without building them.
- For changes to what a session teaches, ask an SRE or the module's presenter to review.
- Merging to `main` publishes a release numbered `yyyymmddnn` and deploys the site.

## Things that catch people out

- **Don't regenerate `package-lock.json` on macOS with `node_modules` present:** CI on Linux then
  fails. After adding a module or changing a dependency, run `npm run lockfile`, which does it
  safely.
- **Slidev is pinned** in every module. Upgrade them all together, on purpose.
- **The SLO module composes its sessions from a source deck** by slide number. Read its
  [`AGENTS.md`](modules/sli-slo/AGENTS.md) before changing it.
- More in "Slidev gotchas found the hard way" in [`AGENTS.md`](AGENTS.md#slidev-gotchas-found-the-hard-way).

## Questions

Open an issue, or ask the curriculum's maintainers.
