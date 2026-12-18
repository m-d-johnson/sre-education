# AGENTS.md: the sli-slo module

Instructions for AI coding agents working on this module. Read the repository's
[`AGENTS.md`](../../AGENTS.md) first: its rules, writing style and Slidev gotchas apply here
too. Humans: start with [`README.md`](README.md).

## What this is

A [Slidev](https://sli.dev) talk that introduces SLIs, SLOs and error budgets to Ámbar software
engineers and engineering managers who don't know SRE. It sells the idea, teaches it, and points
teams to Ámbar's tools: the Ámbar AI skill, the Datadog MCP, the Backstage SLO generator, the SLO
policy on the Ámbar wiki and each department's SRE. The deck, the presenter guide, the worksheet and
the launch TODO list are written to stay in step with each other.

| File | What it is |
| --- | --- |
| `slo-intro.md` | The source deck: every slide and its speaker notes. Not presented on its own |
| `components/*.vue` | `BudgetCalculator`, `BurnDown`, `AiTip`; usable on any slide without importing |
| `session-1.md`, `session-2.md` | The two 45-minute sessions: no content, only `src:` lists of slides from `slo-intro.md` and the files below |
| `session-*-start.md`, `session-2-activity.md`, `session-*-end.md` | The sessions' own slides: objectives and plan, session 2's prediction and pair activity, "Try it this week" and "Check yourself". They aren't in the source deck |
| `public/slo-worksheet.md` | Worksheet linked from the deck; served next to `index.html` as `slo-worksheet.md` |
| `PRESENTER-GUIDE.md` | How to deliver the talk; refers to slides **by number** |
| `LAUNCH-TODO.md` | What's left before launch; refers to slides **by number** |

## Commands

Run `npm ci` once at the repository root, then these from this folder:

```bash
npm run dev:1        # session 1, live preview with hot reload (dev:2 for session 2)
npm run dev:source   # the whole source deck, for editing any slide
npm run build        # both sessions, into dist/session-1 and dist/session-2
npm run check        # one heading and one speaker-notes comment per slide, in every file
```

`npm run build:site` builds both sessions into `site/` with relative paths, plus the worksheet;
the repository's `npm run build:site` copies that into the combined site.

**A change is done when `npm run build` and `npm run check` succeed and you've looked at every
slide you changed in a browser, in the sessions that use it, with all its clicks revealed.**

## Rules for this module

1. **Keep slide numbers in sync.** `PRESENTER-GUIDE.md` and `LAUNCH-TODO.md` refer to slides by
   number. If you add, remove or reorder slides, update every reference in both files, and the
   slide count in `README.md` and `LAUNCH-TODO.md`. List the slides in order with:

   ```bash
   awk '/^```/{c=!c} !c && /^# /{n++; print n, substr($0,3)}' slo-intro.md
   ```

   Slide numbers in the documents are always the source deck's. **Add new slides at the end of
   `slo-intro.md`** (like "Kinds of SLI", slide 45) so existing numbers don't change, and place
   them in a session with their own `src:` block: Slidev sorts the numbers inside one `src:`
   list, so `#2-9,45,10-13` would not keep 45 where you put it.
2. **Keep the sessions in sync, and within 45 minutes.** `session-1.md` and `session-2.md` pick
   slides from `slo-intro.md` by number. If you add, remove or reorder slides, update their
   `src:` lists, and the timing tables in `PRESENTER-GUIDE.md`. Never put slide content in those
   two files: session-only slides go in the `session-*-start.md`, `-activity.md` and `-end.md`
   files. Speaker notes may be seen in either session, so don't write slide numbers or "the next
   slide" in them: refer to slides by name. Adding a slide to a session means cutting another:
   the timing tables must still add up to 45 minutes or less.
3. **Keep the documents consistent.** A change to what the deck says (a tool, a rule, a target,
   an example) usually needs the same change in the presenter guide, the worksheet and possibly
   the TODO list. Anything illustrative gets a TODO entry to replace it.
4. **Keep the deck's messages intact:**
   - *AI drafts; you decide.* The Ámbar AI skill (which uses the Datadog MCP and writes Pulumi in
     Ámbar's format) helps with almost every step; the team owns the result; the department's SRE
     can review it with them.
   - *Everything ends up in Pulumi, for good reasons.* Prototyping SLOs in Datadog is fine; the
     finished SLO and its alerts are managed with Pulumi and the prototype deleted. Always give
     the reasons (review, history, easy recreation, and the generators write Pulumi anyway).
     Never present a hand-made SLO or a UI click-path as the finished article, and never present
     Pulumi as a rule that will be enforced.
   - *An invitation, not a mandate.* The ask is an invitation; volunteer teams go first. Error
     budget policies are each team's own agreement with its product manager. See the root
     `AGENTS.md`, "Persuade, don't mandate".
   - *Code on slides is illustrative.* Label it so, and say teams always use the code the Ámbar AI
     skill or the Backstage SLO generator writes. Never suggest copying code from a slide.
   - *Start with one microservice.* A team's first SLIs and SLOs cover a single microservice,
     scoped to its own requests. The aim is an SLI for each critical user
     journey; journeys across several services come next, built on the services' own SLOs.
     Never present a journey-level SLO as the first step.
5. **Known limits to keep stating:** synthetic tests can't run from inside Ámbar's Kubernetes
   clusters yet (the SREs are working on it). Don't promise a date.
6. **The Netflix examples and targets are illustrative,** and labelled so.

## Gotchas specific to this deck

- **Dense tables** use a slide-scoped `<style>` that cuts table padding: see slides 21 and 39.
- **`[click]` markers** are used in the notes of slides 10, 13, 33 and 35. If you add or remove a
  click on those slides, update the markers.
- **`BurnDown` uses three clicks.** Its slide (13) needs an element with `v-click="3"`, or the
  chart stops at its first stage.
- **The footer takes about 24 pixels at the bottom.** Content that used to fit just above the
  edge can collide with it: check dense slides.
- **`part:` in a slide's front matter** starts a new segment of the footer's progress bar and
  names it. The three section slides and "Four things to remember" (the close) have one.

## Before you finish a change

- [ ] `npm run build` and `npm run check` succeed.
- [ ] Every changed slide checked in a browser with all clicks revealed: nothing cut off.
- [ ] Slide numbers in `PRESENTER-GUIDE.md` and `LAUNCH-TODO.md` still correct, and the
      `src:` lists in `session-1.md` and `session-2.md`, and both sessions still add up to 45
      minutes or less.
- [ ] Speaker notes, presenter guide and worksheet updated if the message changed.
- [ ] Anything illustrative is labelled, with a TODO entry to replace it.
