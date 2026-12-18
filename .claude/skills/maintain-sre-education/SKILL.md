---
name: maintain-sre-education
description: Use for any change to the SRE education curriculum in this repository: writing or editing slides, speaker notes, sessions, modules, presenter guides, handouts, the theme, or CURRICULUM.md. It keeps every change in the house style, tied to the session's objectives, within the 45-minute cap, aimed at the curriculum's six audiences, accessible, persuasive rather than mandating, and free of invented Ámbar facts, and it says how to verify the result.
---

# Maintaining the SRE education curriculum

This curriculum teaches Google's SRE methodology to six audiences at Ámbar, in 45-minute
Slidev sessions. Every change should leave a session that a presenter can deliver in 45 minutes
and a participant can leave from knowing something useful for **their** job.

The rules live in the repository (`AGENTS.md` above all); this skill is the workflow that applies
them. Section 4 recalls the rules changes break most often; read `AGENTS.md` for the full set.

## 1. Orient before you change anything

Read, in this order (skim what you've read this session):

1. [`AGENTS.md`](../../../AGENTS.md): the rules for every module, tone, teaching principles,
   visual style, gotchas, and the "Before you finish a change" checklist.
2. The module's own `AGENTS.md` and `PRESENTER-GUIDE.md`.
3. [`CURRICULUM.md`](../../../CURRICULUM.md): "How sessions teach", the 45-minute template,
   the **learning paths** and **"What each path covers"**.
4. For anything visual, the theme's
   [style guide](../../../packages/slidev-theme-sre-education/README.md), including
   "Accessibility".

Then answer three questions before writing a word:

- **Which session, and which of its objectives does this serve?** The objectives are on each
  session's slide 2. If the change serves none of them, it belongs elsewhere: say where, or
  change the objectives deliberately (and the "Check yourself" questions that test them).
- **Who is in the room?** Find the session in the learning paths. A session on the software
  engineers' path needs hands-on steps; one on the leaders' path needs decisions.
- **What does it cost in minutes, and what will you cut to pay for it?** See section 3.

## 2. Write for the audiences

| Audience | They need | Use examples from | Avoid |
| --- | --- | --- | --- |
| **VPs, directors, senior leaders** | Decisions, trade-offs, what to ask, how to sponsor | Business outcomes, customer impact | Mechanics, code, steps |
| **Engineering managers** | Prioritisation, team health, agreements with product | Backlogs, on-call load, error budget policies | Heavy implementation detail |
| **SRE managers** | How their SREs engage with teams, where their time goes, and how to sponsor the practice | Review requests, on-call health, the SRE team's load | Anything that treats the SRE team's work as remedial |
| **Software engineers** | Hands-on steps on their own service | Request-driven services (bookings, tickets, the guest app) | Abstract principles with no "how" |
| **Data engineers** | The same ideas for pipelines and data | Freshness, completeness, backfills, restores | Request/response-only examples |
| **SREs and platform engineers** | The practice itself, and how to help others | Platform services, reviews, facilitation | Anything that treats their experience as remedial |

- **Speak to every role in the room.** Sessions more than one role takes end their content with
  "What this means for you": one line per role, specific to the session.
- **Don't make every example a request/response service.** Data engineers should see themselves.
- **The SRE team's morale matters.** Show their work as crucial and valued. What's new here is
  the SRE *methodology*, not their expertise.

## 3. Keep every session within 45 minutes

The template (see `CURRICULUM.md`): cover, objectives and plan (1) · hook with a prediction (4) ·
three parts of 10 · "What this means for you", "Try it this week" and "Check yourself" (4) ·
questions (6). About 18 slides.

- **The plan slide ("The next 45 minutes") must add up to 45 or less.** `npm run check`
  enforces it. If you add minutes anywhere, take them from somewhere else and update the plan
  slide and the presenter guide's timing table.
- **Budget roughly** 2 minutes per content slide, an activity's stated minutes plus a minute to
  debrief, 1 minute for a section slide.
- **When it doesn't fit, cut in this order:** words on the slide; a slide (move its content to
  the notes, the presenter guide or a handout); a whole idea (to another session or module).
  **Never cut** the activities, "Check yourself", or questions below 6 minutes.
- **If an idea needs more than a part, it needs its own session.** Split rather than squeeze.

## 4. Write in the house style

The full rules are in `AGENTS.md`; these are the ones changes most often break:

- **Teach, don't tell:** a prediction or vote in the hook; at least one `<Activity>` per part;
  one worked example per idea; "Try it this week" is one task under an hour; "Check yourself"
  is three questions with answers in `v-click`s. Speaker notes say how to run each activity and
  what to listen for.
- **Persuade, don't mandate.** Give the reason for every default. Avoid "must", "required",
  "the rule", "enforce", "deadline" aimed at people. Help is an offer; asks are invitations.
- **Never invent an Ámbar fact.** Use `<Placeholder label="To add: …">` on the slide,
  `TODO (maintainers): …` in the notes, and add the gap to section 1 of `TODO.md`. Illustrative
  examples are labelled "(illustrative)" and listed in `TODO.md` to replace.
- **Google's numbers are Google's.** Cite with `<SreRef>`; check the slug on sre.google. `book="bsrs"`
  (*Building Secure and Reliable Systems*) and `book="swe-book"` (*Software Engineering at Google*)
  take a chapter number and no slug.
- **Don't write like a machine:** no predictions of how a room will react, no made-up effort
  figures, no slogan endings or "X, not Y" on every slide. See "Don't write like a machine" in
  `AGENTS.md`.
- **Code on slides is illustrative.** Teams use code from the AI skill or the SLO generator.
- **Visual style:** theme components (`Card`, `Callout`, `Activity`, `Placeholder`, `SreRef`),
  theme colour classes, Carbon icons that exist, no emoji, one `#` title per slide on one line,
  sentence case, British English.
- **Respectful, inclusive language:** "they" for anyone unnamed; examples with a range of names,
  and a named person never makes the mistake; no ableist metaphors ("sanity check", "crazy"); <!-- language-check: ignore --> <!-- markdownlint-disable-line MD013 -->
  neutral technical terms ("allowlist", "primary/replica"); about systems, never people; plain
  English for readers of English as a second language. `AGENTS.md` has the list.
- **Accessible (WCAG 2.2 AA) and colour-blind friendly:** never colour alone for meaning (an ok,
  warn or danger card always has an icon); text no smaller than `text-sm`
  except labels; a header for every table column; charts and diagrams described with
  `role="img"` and an `aria-label`; link text that makes sense alone. Colour changes go in
  `tokens.css` and must pass the contrast check.

## 5. Keep the documents in step

Everything is available on the web, to language models and through the API, and the API comes
first: see "Everything on the web, to language models, and through the API" in `AGENTS.md`. A
change that adds content or a feature isn't done until all three have it.

**A new module** starts from `npm run new-module` (see "Adding a module" in the README), never
from a copy of another module. A module outside the SRE methodology gets its own `--track`.

A slide change usually touches more than the deck:

- The module's `README.md` slide list (regenerate it from the deck's `# Title` headings) and
  "Before it's ready" list.
- `PRESENTER-GUIDE.md`: slide numbers, the timing table, notes on changed slides.
- `package.json` (`"sreEducation"`), `CURRICULUM.md` (module table, learning paths, coverage),
  `TODO.md` (Ámbar gaps, module status) and the root `README.md` when sessions or status change.
- **AI skills in `skills/`** follow [`skills/README.md`](../../../skills/README.md): change the
  version in `SKILL.md`, add a `CHANGELOG.md` entry and update the index, in the same change.
- **The SLO module is different:** its sessions take slides from the source deck
  `slo-intro.md` by number. Add new slides at the **end** of that file and give each its own
  `src:` block in the session (Slidev sorts numbers within one `src:` list). Session-only slides
  go in the `session-*-start.md`, `-activity.md` and `-end.md` files. See its `AGENTS.md`.

Changing a skill: shared rules live in `skills/_shared/`; edit them there and run
`npm run skills:sync`. Bump the skill's version and add a changelog entry that says what changed.

## 6. Verify

1. `npm run check` from the repository root: colour contrast and colour blindness, session structure
   and timing, inclusive language, and speaker notes. Fix every **error**. Read every **warning**:
   mandate words may be fine in a quotation; a long activity may be a planned workshop.
2. Build: the module's `npm run build:site`, or `npm run build:site` at the root for theme
   changes.
3. **Look at every changed slide in a browser, with all clicks revealed.** Serve with
   `SITE_DIR=modules PORT=8774 npm run serve:site`, then run [`sweep.js`](sweep.js) in the page (it
   explains how) on the sessions you changed: `__sw.problems` must be `[]`. Screenshot the
   changed slides; for theme changes, check light and dark mode.
4. Go through "Before you finish a change" in `AGENTS.md`, and the review below.

## 7. Review before you finish

Answer each, and put any "no" in your summary to the user:

- Does every changed slide serve one of its session's objectives?
- Would each audience in the room know what this means for their job?
- Does the plan still add up to 45 minutes or less, with the activities intact?
- Does the room predict, do or decide something in every part?
- Is every Ámbar fact confirmed, or marked `TODO (maintainers)`?
- Is every default given with its reason, and nothing worded as a mandate?
- Does it follow the visual style and pass the accessibility rules?
- Is the language respectful, gender-neutral and plain enough for second-language readers?
- Are the README, presenter guide, `TODO.md` and `CURRICULUM.md` still true?

Commit with a message that says what changed and why, in British English. Don't commit build
output (`site/`, `dist/`) or PDFs. Pushes to `main` publish a numbered release (`yyyymmddnn`)
and deploy the site.
