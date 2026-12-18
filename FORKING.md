# Using this curriculum in your own organisation

This repository is the curriculum as written for **Ámbar** (Ámbar Island Biopark), a fictional
island dinosaur park standing in for the organisation that adopts it. Its teaching follows
Google's SRE books and works anywhere; its facts, tools, examples and tone are Ámbar's. This
checklist is everything to change when you fork it. Work top to bottom: the early items affect
everything after them.

`npm run fork:status` counts what's left in each part of this list. Run it as you go.

## 1. Before you start

- [ ] **Decide who maintains your fork,** and who can confirm facts about your organisation
      (policies, tools, teams). Nothing in section 4 may be guessed.
- [ ] **Check the licence.** This repository is under the MIT licence ([`LICENSE`](LICENSE)):
      keep its copyright notice in your fork, and add your own terms for your changes if you'll
      share it. The material cites Google's SRE books (free to read at
      [sre.google](https://sre.google/books/)), *Building Secure and Reliable Systems* and
      *Software Engineering at Google*, and paraphrases them; keep the citations.
- [ ] **Read [`AGENTS.md`](AGENTS.md):** its rules apply to your changes too, and the
      `maintain-sre-education` skill helps if you use Claude Code.

## 2. Names

- [ ] **Your organisation's name.** "Ámbar" appears in about 100 files (slides, speaker notes,
      guides, skills). Replace it, then read the result: some sentences may need rewording.

      ```bash
      git grep -l "Ámbar" -- . ':!FORKING.md' ':!scripts/fork-status.mjs' \
        | xargs sed -i '' 's/Ámbar/YourOrg/g'   # macOS; on Linux, use sed -i without ''
      ```

- [ ] **"The Ámbar wiki"** stands for the place your SLO policy lives. Replace it with the real
      name (about 14 files).
- [ ] **The organisation's name on the slides' "isn't Google" line:** `organisation` in the theme's
      `package.json` under `slidev.defaults`.
- [ ] **The course name and tagline** ("SRE education", "A course in site reliability
      engineering"): set `course` and `courseTagline` once, in
      `packages/slidev-theme-sre-education/package.json` under `slidev.defaults`. The cover, the
      end slide and the site's index page all read them.
- [ ] **The site's address** (`siteUrl`, in the same place): where your site is published. The
      QR codes on "Try it this week" slides link there. **No phones in your sessions?** Set
      `qrCodes` to `false` there, and every QR code disappears.
- [ ] **The repository and package names** (`sre-education` in the root `package.json`, the
      theme's package name if you rename it, and links in `README.md`).
- [ ] **The repository URL** under `"repository"` in the root `package.json`. The site links to
      files outside `skills/` on GitHub through it.

## 3. Look and feel

- [ ] **Colours:** change `packages/slidev-theme-sre-education/styles/tokens.css` only. The
      site's index page reads the same tokens.
      `npm run check` fails if text contrast drops below WCAG AA, or if the status colours
      become hard to tell apart with colour blindness: adjust until it passes.
- [ ] **Logo:** `packages/slidev-theme-sre-education/components/SreLogo.vue`, and the inline
      copy in `scripts/site-html.mjs`. Keep `aria-hidden="true"`: it's decorative.
- [ ] **Fonts,** if your brand has its own: the theme bundles Inter and JetBrains Mono
      (`styles/index.ts` and the theme's `package.json`). Bundle fonts rather than loading them
      from a CDN, so decks work offline.
- [ ] **Language:** the material is in British English, and pages are marked `en-GB` (the theme's
      `package.json`, and `scripts/site-html.mjs`). If you translate, update both, and the
      spelling rules in `AGENTS.md`.

## 4. Facts about your organisation

The slides say how things work at Ámbar. Every one of these must come from your organisation:

- [ ] **Work through section 1 of [`TODO.md`](TODO.md):** policies, processes, tools, real
      examples, the platform team's commitments and the data platform. Each item says where
      it's used.
- [ ] **Fill every gap** marked in the decks (about 60 files):

      ```bash
      git grep -n "TODO (maintainers)" -- modules
      git grep -n "<Placeholder" -- modules
      ```

- [ ] **Replace Ámbar's confirmed facts,** listed in `AGENTS.md` under "What the maintainers have
      confirmed". The decks present these as true, so check each against your organisation:
  - [ ] **Datadog and its MCP server** for monitoring. If you use something else, the SLO
        module's steps, code and prompts change most. (`npm run fork:status` counts the files for
        each of these.)
  - [ ] **Pulumi** as the default for managing SLOs and alerts, and its reasons.
  - [ ] **The Ámbar AI skill**, the **Backstage SLO generator**, the **Observability audit** and the
        **SLI/SLO designer**. Name your own tools, or remove the references.
  - [ ] **The SLO policy** and where it lives.
  - [ ] **Department SREs** who advise teams. If your SRE model differs (a central
        team, embedded SREs, none yet), the "How we'll work with you" slides and many speaker
        notes change. Record who covers what in `sre-assignments.json`: your departments (each with
        its SRE), your teams (each with its department and its people, with their
        emails and telephone numbers), the team your SREs are in (`sreTeam`) and your services
        (each with its team: a service's SRE is its team's). A team can name its own SRE instead
        of its department's. **The file ships with illustrative data** (Ámbar Island Biopark, a
        fictional dinosaur park): replace all of it, and remove `organisation.illustrative`.
        `npm run sre` looks up a service, team, department, person or SRE, and `npm run org`
        makes the mappings, directory and organisation chart.
        The site publishes it as an API (`api/` on the site) and on its index page, and the AI
        skills look the team's SRE up there: they name `m-d-johnson/sre-education` and
        `https://sre-education.vercel.app`, so change both in `skills/` to your repository and
        site. The plugin's `sre-education` MCP server reads the same API: change `SRE_API_BASE`
        in `.claude-plugin/plugin.json` (and the default in `mcp/sre-education.mjs`) to an address
        assistants can reach without signing in (`npm run fork:status` counts them all).
  - [ ] **Before you add real people, keep the directory private.** Names, emails and telephone
        numbers in `sre-assignments.json` are published everywhere the site goes:
    - **The repository:** keep your fork private. The file is in git, so a public repository
      publishes it, whatever the site does.
    - **Releases and the image:** every release attaches the built site, and CI pushes a Docker
      image to GHCR. Keep the GHCR package private, and the releases stay private with a private
      repository.
    - **Hosting:** serve the site behind your sign-in, not on a public host such as Vercel.
    - **Other websites:** the Docker image lets any origin read the API, `llms.txt` and the
      Markdown copies (`SRE_CORS_ORIGIN`, default `*`). If the site is reachable without sign-in
      (for the MCP server, say), set `SRE_CORS_ORIGIN=""`: otherwise any website an employee visits
      could read the directory through their browser. The MCP server doesn't need it.
    - **Search engines and AI crawlers** index what they can reach: another reason for sign-in.
  - [ ] **Synthetic tests can't run inside the clusters yet:** a known limit at Ámbar, stated in
        several decks. Remove it or replace it with yours.
- [ ] **"How we'll work with you":** the commitments in
      `packages/slidev-theme-sre-education/components/OurCommitments.vue` appear in every
      session. Agree your own with your platform team; change the component, not the decks.

## 5. Examples

- [ ] **The running examples come from the park:** ticket sales, tour bookings, the guest app,
      paddock gates and fences, the hatchery, feeding schedules and ticket resellers. They're
      labelled illustrative, and `TODO.md` lists them. Swap them for your own domain,
      consistently across modules (`ticket-api` alone is in about 14 files).
- [ ] **Names in examples:** keep them varied, and keep the rule that a named person never
      makes the mistake.
- [ ] **Google's numbers stay Google's.** Don't present them as yours; add your own data beside
      them where you have it.

## 6. Audiences and tone

- [ ] **Learning paths:** check the roles and paths in [`CURRICULUM.md`](CURRICULUM.md) match
      your organisation (leaders, managers, software and data engineers, SREs), and the
      "What this means for you" slide in each session.
- [ ] **Tone:** the material persuades rather than mandates, because Ámbar's teams are unusually
      autonomous. If your organisation sets standards centrally, decide whether to keep that
      tone (it still works) and update `AGENTS.md` if you change it.
- [ ] **The SRE team's morale:** Practising SRE (session 1, slide 7, and its presenter guide)
      was written for a team whose morale was low. Keep it if it fits; adapt it if not.

## 7. Builds, hosting and releases

- [ ] **CI** (`.github/workflows/build.yml`): read its header comment. Then:
  - [ ] **`CI_RUNNER`:** leave unset to use GitHub's runners, or set your own runner label for
        every job (build.yml, docker-full.yml, security.yml). Your runner needs Docker (the
        Docker image jobs, Gitleaks and Semgrep's container); pull requests from forks always
        run on GitHub's runners. Remove the comment about the maintainer's homelab runner. If you run
        self-hosted runners in Kubernetes, give them a NetworkPolicy that blocks your private
        ranges, no service-account token, and a dedicated node: docker-in-docker is privileged.
  - [ ] **Hosting:** set `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` for Vercel, or
        replace the deploy step for your host. The site is static and works at any path. Host
        it internally if your facts aren't public. Leave `VERCEL_ANALYTICS` and
        `VERCEL_SPEED_INSIGHTS` unset unless you want Vercel's analytics on your own deployment.
  - [ ] **PDFs:** set `EXPORT_PDFS` to `true` if you want PDF copies in each release.
- [ ] **The Docker image** is published to `ghcr.io/<owner>/sre-education` from CI (the `docker`
      job): your repository's owner is used automatically. Make the package public, or give
      whatever runs it a pull secret.
- [ ] **Releases** are numbered `yyyymmddnn` automatically on every push to `main`. Nothing to
      change unless you want another scheme (`scripts/next-version.mjs`).
- [ ] **Branch protection:** require the "Check and build the site" job before merging, and the
      "Semgrep" and "Gitleaks" jobs of `security.yml`.
- [ ] **Security scanning** (`.github/workflows/security.yml`, read its header comment):
  - [ ] Turn on secret scanning with push protection, Dependabot alerts and private vulnerability
        reporting (Settings → Code security), so `SECURITY.md`'s way of reporting works.
  - [ ] A private repository needs GitHub Code Security for CodeQL and the Security tab: if you
        have it, set the variable `CODE_SCANNING` to `true`. Without it, CodeQL is skipped and
        Semgrep and Gitleaks still run.
  - [ ] If your Semgrep organisation uses the Semgrep AppSec Platform, add `SEMGREP_APP_TOKEN` and
        run `semgrep ci` in place of `semgrep scan`, so findings show there too.
  - [ ] Replace `SECURITY.md`'s way of reporting if you have your own security contact.
  - [ ] When you replace the illustrative `sre-assignments.json` with real people, keep it
        private (see section 4), and remove `organisation.illustrative` so the `.example` check
        stops applying.

- [ ] **Your own modules,** outside the SRE methodology (secure coding, your platform, your
      tooling): `npm run new-module -- <name> --title "…" --track "<your track>"`. They appear on
      the site under "Beyond the SRE core". See "Adding a module" in the README.

## 8. AI skills

- [ ] **The plugin marketplace:** `.claude-plugin/marketplace.json` and `plugin.json` name the
      marketplace, the plugin and its owner, and the skills' docs give
      `m-d-johnson/sre-education` as the repository to add. Change them to your repository.
- [ ] **Who sees what:** `audiences.json` lists each role's sessions and skills for the site's
      filter. Adjust it with your learning paths.

- [ ] **Decide which skills in [`skills/`](skills/) you want.** They assume the **Datadog** and
      **GitHub** MCP servers. If you use other tools, adapt each skill's "What it needs" and
      steps, and bump its version.
- [ ] **Ámbar's own tools** are mentioned by name (an Observability audit, an SLI/SLO designer,
      the Ámbar wiki's SLO policy). Replace them with yours, or remove them.
- [ ] **Install them** for your maintainers: `npm run skills:install`.

## 9. Before your first session

- [ ] `npm run check` passes: contrast, colour blindness, session structure and timing,
      inclusive language, skills and speaker notes.
- [ ] `npm run build:site` succeeds, and every changed slide looks right in a browser with all
      clicks revealed (see "Checking slides" in `AGENTS.md`).
- [ ] **Dry-run each session** with a small audience, time it, and have one of your SREs review
      it. Then set its module's status to `ready` in its `package.json`.
- [ ] `npm run fork:status` shows nothing left that you meant to change.
