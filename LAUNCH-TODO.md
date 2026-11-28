# Launch TODO: "Reliability you can measure"

What the deck (`slo-intro.md`), worksheet (`public/slo-worksheet.md`) and presenter guide
(`PRESENTER-GUIDE.md`) still need before the first real delivery. Slide numbers refer to the
current 47-slide full deck; the 60-minute version (`slo-intro-60.md`) takes its slides from it.

## Must do before launch

### The AI tools and Acme help (the heart of Part 3)

- [ ] **Acme AI skill:** its exact name, how to install or invoke it, and a link. Use them on
      slides 26, 27, 29–40 (🤖 callouts), 42, 44–45, the worksheet and the guide.
- [ ] **Acme AI skill:** check every example prompt on the slides works and gives a sensible
      answer, including the ones that use Datadog through the MCP: slides 29, 32, 33, 34, 39,
      40 and 42, and the worksheet.
- [ ] **Acme AI skill:** run it end to end on a real service: SLIs, a prototype SLO via the MCP,
      then the Pulumi. Use its real Pulumi output on slides 36 and 38 instead of the hand-written
      code.
- [ ] **Metrics advice:** confirm whether "what should we add to emit this metric?" is the same
      AI skill or a separate one, and get its name and link. Used on slides 24, 31 and 42 and
      in the worksheet.
- [ ] **Datadog MCP:** link to the setup guide, and say how the AI skill gets access to it.
- [ ] **Datadog MCP:** confirm what data it can access and who may use it, so presenters can
      answer "is it safe?" (presenter guide, "AI questions").
- [ ] **Slide 27:** replace the illustrative AI conversation with a real transcript, made with
      the AI skill and the Datadog MCP on a real service. Keep "AI drafts; you decide".
- [ ] **Backstage SLO generator:** link to the template, and its exact name in Backstage.
- [ ] **Backstage SLO generator:** confirm what it produces: Pulumi in Python? Which resources?
      Does it include the burn-rate monitors (slides 26, 28 and 35 say it's an alternative to the
      AI skill for the code)? Is it still needed now the AI skill writes the Pulumi?
- [ ] **The Pulumi rule:** check the deck states it the way the policy does (slides 35, 36, 38,
      41). Decide how prototypes are marked (a tag or name prefix?), and who deletes ones left
      behind. Add it to slide 35 and the worksheet.
- [ ] **Synthetic tests:** keep the "can't run from inside our Kubernetes clusters yet" warning
      on slide 31 and in the worksheet up to date. When the SREs ship it, change slide 31 and
      add synthetics back as a source.
- [ ] **SLO policy on the Acme wiki:** add the link. Check the deck agrees with it:
  - [ ] the error budget thresholds on slide 39 (currently an example: <50%, 50–75%, 75–100%, >100%);
  - [ ] the alerting thresholds on slide 37 (14.4× and 6× page, 75% budget ticket);
  - [ ] the default window (30 days) and the monthly review on slide 40;
  - [ ] anything the policy requires that the deck doesn't mention (tags, naming, ownership,
        sign-off).
- [ ] **Domain SREs:** a list of domains → SRE names and channels, to link from slides 26 and 44
      and include in the follow-up email.

### Acme examples (they're illustrative placeholders)

- [ ] Replace `quote-api`, `team:quotes`, `@oncall-quotes`, "pricing" and the
      "vehicle-data provider" with real Acme services, team tags and notification handles, or
      label them clearly as made up. Slides 6–9, 14, 18, 22–23, 27 and 29–40, plus the worksheet.
- [ ] Check the insurance-ecosystem claims match how Acme works in each market (Italy, Spain,
      UK):
  - [ ] the comparison-site traffic and timeouts (slides 16, 18, 23 and 30);
  - [ ] policy registration with the national insurance database (slide 30);
  - [ ] renewal notice deadlines (slide 30);
  - [ ] tariff freshness as an SLI (slide 30).
- [ ] **Slide 18:** add one real number from Datadog, e.g. the quote error rate last month or a
      customer-facing incident.
- [ ] **Slide 14:** use a real burn-down from an Acme SLO instead of the illustrative one, or
      keep "(illustrative)" in the title.
- [ ] **Slide 22:** replace the made-up "vehicle-data lookup used 60% of the budget" quote with a
      real example, or keep it clearly hypothetical.

### Datadog and Pulumi details nobody has checked

- [ ] The APM span names Acme services actually use (`trace.http.request` on slides 31 and 36).
- [ ] The `burn_rate(...)` query syntax and window limits (slides 37–38).
- [ ] Time slice SLOs are available on Acme's Datadog plan (slide 35).
- [ ] Run the Pulumi code once against a sandbox Datadog org (`pulumi preview`), unless the
      generator output replaces it. The arguments have been checked against `pulumi_datadog`,
      but it hasn't been run.

### The ask (slide 44)

- [ ] Set the deadline for each team's first SLO, and say it on the slide.
- [ ] Decide who tracks adoption and how (e.g. a Datadog SLO list filtered by `team:`).
- [ ] Name the support channel for questions.

### Clean-up left over from the tool comparison

- [x] Remove the "Rendered with Slidev" footer.
- [x] Rename the page title: drop "(Slidev)".
- [x] Drop the Marp, Quarto and Typst versions and the comparison decks; this repo is just this deck.
- [x] Add a footer (`global-bottom.vue`): the current part, slide number and progress bar.
- [ ] Optional: add the support channel to the footer once it has a name.

## Should do

- [ ] **Branding:** apply Acme's colours, fonts and logo through a Slidev theme or
      `style.css`. Check brand guidelines first.
- [ ] **Light mode and projectors:** check every slide in light mode (`d`), especially the
      coloured cards (slides 7, 21, 26) and the purple 🤖 callouts.
- [ ] **Accessibility:** check colour contrast, and that nothing relies on colour alone.
- [ ] **Language:** decide whether Italian and Spanish teams need translated versions.
- [ ] **PDF export** for people who missed the session: `npm i -D playwright-chromium`, then
      `npx slidev export slo-intro.md`. Export with clicks expanded.
- [ ] **Hosting:** publish `site/` (`npm run build:site`) somewhere internal. Private GitHub
      Pages isn't available. Not TechDocs (it renders Markdown, not an interactive deck), and
      not a public host. Ask a domain SRE:
  - [ ] Which cloud, and is there an internal Kubernetes ingress with Acme sign-in? If so,
        serve `site/` from a small nginx container behind it: probably the least work.
  - [ ] If not, a private bucket behind a CDN (on AWS: S3 + CloudFront with origin access
        control), restricted to office and VPN addresses or behind sign-in. Add a CloudFront
        Function that maps `/60/` to `/60/index.html`, and don't cache `index.html`.
  - [ ] Either way, build it with Pulumi, and link the result from Backstage and the follow-up
        email.
- [ ] **Dry run** of both versions with at least one domain SRE and one engineering manager.
      Time each section: the 90-minute and 60-minute timings in the presenter guide are
      estimates, not measured. Correct them afterwards.
- [ ] **A worked Acme example:** one real service taken through all 8 steps with the tools,
      as a backup slide or an appendix. It's the most convincing thing you can show.
- [ ] **Feedback form** linked from the last slide.
- [ ] **Recording:** record one delivery for people who can't attend.
- [ ] **Pin versions:** pin `@slidev/cli` and the theme in `package.json`, so a later Slidev
      release doesn't change the layout.

## Nice to have

- [ ] Calculator (slide 15): presets for real Acme traffic volumes.
- [ ] A short "SLOs at Acme so far" slide once the first teams have shipped, as social proof.
- [ ] A one-page handout combining the worksheet and the prompts cheat sheet.
