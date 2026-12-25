# TODO

What's left before the SRE education curriculum can be delivered. This is the project-wide
list. Each module's README has its own "Before it's ready" list, and the SLO module has a
detailed [`LAUNCH-TODO.md`](modules/sli-slo/LAUNCH-TODO.md). New modules that could come next are
in [`WISHLIST.md`](WISHLIST.md).

## Where things stand

| Module | Track | Sessions | Status | Next |
| --- | --- | --- | --- | --- |
| [What SRE is](modules/sre-foundations/) | Fundamentals | 2 | draft | Ámbar facts, dry run, review |
| [Service level objectives](modules/sli-slo/) | Fundamentals | 2 | draft | Ámbar facts ([launch TODO](modules/sli-slo/LAUNCH-TODO.md)), dry run, review |
| [Monitoring and alerting](modules/monitoring-alerting/) | Fundamentals | 2 | draft | Ámbar facts, dry run, review |
| [Toil and automation](modules/toil-automation/) | Fundamentals | 2 | draft | Ámbar facts, dry run, review |
| [Postmortems](modules/postmortems/) | Fundamentals | 2 | draft | Ámbar facts, dry run, review |
| [Being on-call](modules/on-call/) | Observe and respond | 2 | draft | Ámbar facts, dry run, review |
| [Managing incidents](modules/incident-response/) | Observe and respond | 3 | draft | Ámbar facts, dry run, review |
| [Debugging with traces](modules/debugging-traces/) | Observe and respond | 2 | draft | Ámbar facts, dry run, review |
| [AI for SRE](modules/ai-for-sre/) | Observe and respond | 2 | draft | Ámbar facts, check against SRE book 2nd edition chapter 21, dry run, review |
| [Releasing safely](modules/release-engineering/) | Change safely | 2 | draft | Ámbar facts, dry run, review |
| [Production readiness](modules/production-readiness/) | Change safely | 2 | draft | Ámbar facts, dry run, review |
| [Reliable code changes](modules/code-changes/) | Change safely | 2 | draft | Ámbar facts, dry run, review |
| [Handling overload](modules/overload/) | Design for resilience | 2 | draft | Ámbar facts, dry run, review |
| [Capacity planning](modules/capacity-planning/) | Design for resilience | 2 | draft | Ámbar facts, dry run, review |
| [Dependencies and journey SLOs](modules/dependencies-journeys/) | Design for resilience | 2 | draft | Ámbar facts, dry run, review |
| [Disaster recovery and resilience testing](modules/disaster-recovery/) | Design for resilience | 2 | draft | Ámbar facts, DORA check, dry run, review |
| [Security and reliability as one discipline](modules/security-reliability/) | Design for resilience | 2 | draft | Ámbar facts, security review, dry run, review |
| [Reliability for data pipelines](modules/data-pipelines/) | Reliability by kind of system | 2 | draft | Ámbar facts, dry run, review |
| [Reliability of AI features](modules/ai-features/) | Reliability by kind of system | 2 | draft | Ámbar facts, check against SRE book 2nd edition chapter 20, dry run, review |
| [Reliability for leaders](modules/reliability-for-leaders/) | Roles and ways of working | 2 | draft | Ámbar facts, dry run, review |
| [Practising SRE](modules/practising-sre/) | Roles and ways of working | 4 | draft | Ámbar facts, dry run, review |
| [Working with the platform](modules/working-with-platform/) | Roles and ways of working | 1 | draft | Ámbar facts, dry run, review |

`draft` means written and checked in a browser, but not dry-run or reviewed. `placeholder`
means an outline on the 45-minute template. See [`CURRICULUM.md`](CURRICULUM.md#module-status).

## 1. Organisation facts, processes and policies

**The biggest gap.** The material follows Google's SRE methodology, but it has to say how
things work at Ámbar, and nobody may invent that. Everything below must come from the
maintainers, SREs or the owners of each policy. Until then, slides show a `<Placeholder>` or a
`TODO (maintainers)` note, or label an example as illustrative.

To list every gap in the decks:

```bash
grep -rn "TODO (maintainers)" modules/*/*.md
```

When a fact arrives, add it everywhere it's needed ("Used in"), tick it off here, and remove
the matching `TODO (maintainers)` notes and `<Placeholder>` boxes. "S1" means session 1, and
slide numbers are the session deck's (the SLO module's are its source deck's).

### People and how SREs work with teams

- [ ] The list of departments, their SREs, and the channel to ask in. Record them in
  [`sre-assignments.json`](sre-assignments.json), **replacing its illustrative data** (Ámbar Island
  Biopark, a fictional dinosaur park, shown on the site's "Find your SRE" box, the "Who's who" page
  and the API): each department's SRE and teams, each team's people with their emails and telephone
  numbers, the SREs in the SRE team (in Infrastructure; confirm its name), and the services each
  team owns. Then remove `organisation.illustrative`. `npm run sre` then answers both ways. *Used
  in: What SRE is (S1, slides 13 and 16); SLO module (slides 24 and 42); Production readiness.*
- [ ] Ámbar's SRE engagement model: how SREs work with teams, from advice to reviews. *Used in:
      What SRE is (S1, slide 13); Production readiness (S1).*
- [ ] A support channel for questions after a session. *Used in: every module's follow-up; SLO
      module (the ask).*
- [ ] Who owns cloud cost and capacity. *Used in: Capacity planning (S1).*

### Policies

- [ ] The security and privacy incident process: who owns it, and who approves external wording
      when an incident may involve personal data. *Used in: the `stakeholder-comms-drafter`
      skill.*
- [ ] What may be recorded in logs and traces (above all personal data), who can read them, and
      how long they're kept. *Used in: Debugging with traces (S1, slide 12; S2, slides 13 and
      18).*
- [ ] What data may be sent to AI tools and providers (above all personal data and customer
      details in logs, traces and incident chat). *Used in: AI for SRE (S1, slides 9 and 18).*
- [ ] Whether any AI tool can change production today, who approves its actions, and Ámbar's
      guidance on AI tools in production. *Used in: AI for SRE (S2, slides 10 and 15).*

- [ ] The SLO policy on the Ámbar wiki: its link, and a check that the decks agree with it (error
      budget thresholds, alert thresholds, the 30-day window, monthly review, tags and naming).
      *Used in: SLO module; What SRE is (both further-reading slides).*
- [ ] On-call policy: response times, compensation and rest, and who owns it. *Used in: Being on-call
      (S1); Reliability for leaders (S2).*
- [ ] Incident severity levels, and how to declare an incident. *Used in: Managing incidents
      (S1); Reliability for leaders (S2).*
- [ ] Postmortem triggers and template, where actions are tracked, where postmortems
      are published, and any existing reading or review sessions. *Used in: Postmortems
      (S1, S2).*
- [ ] Rules for testing in production. *Used in: Managing incidents (S3); Disaster recovery and
      resilience testing (S2, slide 9).*
- [ ] Whether any regulation or contract sets recovery and resilience-testing requirements for
      Ámbar (the decks use the EU's DORA, Regulation (EU) 2022/2554, as an example): who owns
      them, which services support critical functions, where response and recovery plans live,
      and how a team's own tests feed in. *Used in:
      Disaster recovery and resilience testing (S1, slide 7; S2, slides 7 and 18).*
- [ ] Ámbar's business impact analysis, and any recovery time and recovery point objectives
      already set. *Used in: Disaster recovery and resilience testing (S1, slide 6).*
- [ ] How emergency (break-glass) access works, if it can be described in a session. *Used in:
      Disaster recovery and resilience testing (S1, slide 10); Security and reliability as one
      discipline (S1, slide 18).*
- [ ] How access to production works: who can access what, and whether temporary access or a
      second approver exists for risky actions. *Used in: Security and reliability as one
      discipline (S1, slide 9).*
- [ ] How security reviews work, and who teams contact for a security design review. *Used in:
      Security and reliability as one discipline (S2, slides 12 and 18).*
- [ ] Ámbar's policy on using AI models, including what data may be sent to a model provider, and
      on recording prompts and answers in logs and traces (who can read them, how long they're
      kept). *Used in: Reliability of AI features (S1, slide 13; S2, slide 13).*
- [ ] Rules on storing real inputs for AI evaluation sets, and where teams keep them. *Used in:
      Reliability of AI features (S2, slide 15).*
- [ ] Whether the SLO policy says anything about AI features, and how the SLO generator would
      handle a quality SLI. *Used in: Reliability of AI features (S1, slide 9).*
- [ ] The launch process, if there is one. *Used in: Releasing safely (S2).*
- [ ] The production readiness checklist, if there is one. *Used in: Production readiness (S1).*
- [ ] Whether Pulumi is the standard for all infrastructure, or only some (the decks only claim
      Datadog SLOs and alerts). *Used in: Toil and automation (S2, slide 10); Releasing safely
      (S1).*

### Processes and tools

- [ ] How credentials and secrets are managed, where a team can see what its service's roles can
      do, whether environments are separate accounts or projects, and how short-lived credentials
      are issued, if they are. *Used in: Security and reliability as one discipline (S1, slides 10
      and 13).*
- [ ] Whether the platform offers shared frameworks or libraries that handle sign-in,
      permissions and logging for services. *Used in: Security and reliability as one discipline
      (S2, slides 7 and 18).*

- [ ] The Ámbar AI skill: exact name, how to install or invoke it, a link, and whether it also
      advises on missing metrics. *Used in: SLO module (throughout); What SRE is (S1); Toil and
      automation (S2).*
- [ ] The Datadog MCP: setup guide, what data it can see, and who may use it. *Used in: SLO
      module.*
- [ ] The Backstage SLO generator: name, link, and exactly what it produces. *Used in: SLO
      module; What SRE is (S1).*
- [ ] Monitoring standards: what every service is expected to have in Datadog. *Used in:
      Monitoring and alerting (S1).*
- [ ] Debugging tools: Datadog APM, logs, and any others. *Used in: Managing incidents (S2).*
- [ ] How services are instrumented for tracing (OpenTelemetry, a vendor's agent, or both), which
      tool teams open to see traces (Datadog APM, if that's it), and how a team finds its
      service's traces. *Used in: Debugging with traces (S1, slides 9, 15 and 18; S2, slide 18).*
- [ ] Trace sampling and retention: what share of traces is kept, whether errors and slow traces
      are always kept, and for how long. *Used in: Debugging with traces (S1, slide 13).*
- [ ] Whether SLO alerts and dashboards link to example traces, and how teams get from one to the
      other. *Used in: Debugging with traces (S2, slide 9).*
- [ ] On-call tooling. *Used in: Being on-call (S1).*
- [ ] Which AI tools teams may use with incident data, beyond the Ámbar AI skill and the Datadog
      MCP, and how a team gets access. *Used in: AI for SRE (S1, slides 9 and 15).*
- [ ] Tools for injecting faults, if any. *Used in: Disaster recovery and resilience testing
      (S2, slide 9).*
- [ ] Whether Ámbar runs a cross-team disaster recovery exercise, who organises it, and how teams
      join. *Used in: Disaster recovery and resilience testing (S2, slide 12).*
- [ ] The incident channel and tooling. *Used in: Managing incidents (S1).*
- [ ] Ticketing and request channels, and where ticket and page data can be found. *Used in:
      Toil and automation (S1, slides 9 and 16); Being on-call (S2).*
- [ ] CI/CD and deployment tooling. *Used in: Releasing safely (S1); Reliable code changes (S2,
      slide 6: the CI system, and whether teams can run tests after merge as well as before).*
- [ ] Code review conventions shared across teams, if any (approvals, code owners, review time).
      *Used in: Reliable code changes (S1, slide 7).*
- [ ] The environments teams can run integration and load tests in, and how to get one. *Used
      in: Reliable code changes (S1, slide 13).*
- [ ] How changes across many services or repositories are run (tools such as dependency update
      bots, who opens them, how teams are told), if there's a shared way. *Used in: Reliable code
      changes (S2, slides 12 and 13).*
- [ ] Shared automation and infrastructure-as-code guides, and Pulumi conventions. *Used in:
      Toil and automation (S2, slides 10 and 16); Releasing safely (S1).*
- [ ] When synthetic tests will run inside the Kubernetes clusters (until then, keep saying they
      can't, without a date). *Used in: SLO module; Monitoring and alerting (S1); Dependencies and
      journey SLOs (S2, slide 10).*
- [ ] Whether synthetic probes from outside the clusters are an option for journeys today. *Used
      in: Dependencies and journey SLOs (S2, slide 10).*
- [ ] How teams measure outbound calls to third parties in Datadog, if there's a standard way.
      *Used in: Dependencies and journey SLOs (S1, slide 12).*
- [ ] Ámbar's agreed list of critical user journeys, if there is one (only "booking a tour" is
      confirmed), and how teams agree ownership of a journey that crosses several teams, including
      who pays for its probes and dashboards. *Used in: Dependencies and journey SLOs (S2, slides 6
      and 12; presenter guide).*

- [ ] The AI models and providers Ámbar's features use: whether Ámbar calls hosted models, hosts
      its own or both; which ones; their quotas and any contracted service levels; whether
      features share provider accounts and quotas; how teams request more capacity; and how AI
      costs are reported to teams. *Used in: Reliability of AI features (S1, slide 12; S2, slides
      10 and 12).*

### Real examples and data, to replace illustrative ones

- [ ] Real services, team tags and notification handles to replace `booking-api`, `team:bookings`
      and `@oncall-bookings`. *Used in: SLO module.*
- [ ] Checks on the park examples: reseller timeouts, the national wildlife registry, feeding
      schedule deadlines. *Used in: SLO module; What SRE
      is (S2, slide 9).*
- [ ] An internal service whose callers need different things. *Used in: What SRE is (S2, slide
      10).*
- [ ] An Ámbar example at each step from manual to autonomous automation. *Used in: Toil and
      automation (S2, slide 10).*
- [ ] Real numbers from Datadog: an error rate, a burn-down, page volume. *Used in: SLO module
      (slides 13 and 17); Monitoring and alerting (S2).*
- [ ] Traffic peaks: seasonal, campaigns, reseller sites. *Used in: Handling overload (S1);
      Capacity planning (S1).*
- [ ] Incidents that can be shared: a misleading cause, a cascade. *Used in: Managing incidents
      (S2); Handling overload (S2).*
- [ ] A real transcript of the AI skill on a real service. *Used in: SLO module (slide 25).*
- [ ] Real Ámbar examples for each kind of SLI, and a real pipeline for the good-and-valid example
      (now the nightly feeding plan, illustrative). *Used in: SLO module (slides 29 and 45).*
- [ ] Ámbar's AI features and who owns each, to replace the illustrative veterinary records
      assistant. *Used in: Reliability of AI features (S1, slides 4, 7 and 10; S2, slides 4 and 7).*
- [ ] An Ámbar-like system, with real numbers if they can be shared, for the design examples.
      *Used in: Capacity planning (S2, slides 9 and 12).*

- [ ] A real Ámbar journey's dependencies, to replace the illustrative booking dependencies
      (pricing engine, tour vehicles, hotel lookup, marketing preferences, payment provider), and a
      real journey SLI to replace the illustrative "book a tour" one (10 seconds). *Used in:
      Dependencies and journey SLOs (S1, slide 10; S2, slide 9).*

### The platform team's commitments and ways of working

- [ ] Confirm the wording of "How we'll work with you" (the theme's `OurCommitments` component):
      keep you shipping fast and remove friction; explain the reasoning behind every standard;
      change a standard that doesn't work for you, or explain why not; you own your service.
      It's a promise, so only promise what the teams can keep. *Used in: every session.*
- [ ] Where teams send feedback and friction, and how "you said, we did" is reported. *Used in:
      Working with the platform; Practising SRE (S4).*
- [ ] Office hours or channels for help from the platform and SRE teams. *Used in: Working with
      the platform; every module's follow-up.*
- [ ] The platform services teams use, and which get their own published SLOs first (for
      example deployment, clusters, observability). *Used in: Working with the platform;
      Practising SRE (S1); Dependencies and journey SLOs (S1, questions slide); later as examples
      in the SLO module.*
- [ ] Shared review checklists for SLOs and readiness reviews. *Used in: Practising SRE (S2);
      Production readiness.*
- [ ] What the platform team asks of leaders, and offers in return. *Used in: Reliability for
      leaders.*

### Data platform

- [ ] Ámbar's main data consumers, and its data platform: warehouse, orchestrator, and where
      pipeline metrics live. *Used in: Reliability for data pipelines (S1).*
- [ ] The backup and restore policy for data. *Used in: Reliability for data pipelines (S2).*
- [ ] Backup tooling for services' datastores, and where teams can restore to (a scratch account
      or environment). *Used in: Disaster recovery and resilience testing (S1, slide 13).*
- [ ] Whether the Ámbar AI skill and the Backstage SLO generator support data SLOs
      (freshness, completeness). *Used in: Reliability for data pipelines (S1).*
- [ ] Real Ámbar pipelines to replace the illustrative data SLI examples. *Used in:
      Reliability for data pipelines (S1, slides 9, 10 and 12).*

### Links for "Further reading"

- [ ] Each module's "Further reading" slide asks for Ámbar's policies, runbooks and tools for its
      topic. Collect them as they're confirmed.

## 2. Module content

- [ ] **How long a first SLO takes:** the SLO and leaders' decks now say "we aim for an afternoon"
      rather than stating it. Confirm the real time once a pilot team has done one, then update
      `sli-slo/slo-intro.md`, `sli-slo/session-2-end.md`, `sli-slo/PRESENTER-GUIDE.md`,
      `reliability-for-leaders/session-1.md` and its presenter guide (search for "pilot team").
- [ ] **Find a source, or soften:** Reliability for leaders, session 2, the table cell "Late
      declaration is the most common way a small problem becomes a big one" isn't sourced. Check
      it against SRE book chapter 14 (Managing incidents) and the workbook's chapter 9.
- [ ] **After the first dry runs,** add what rooms actually did to the speaker notes: they now say
      what to do if the room answers one way, rather than predicting it.

  1. **Practising SRE**, because the SREs and platform engineers go through the material first,
     and **Working with the platform**, which every role takes.
  2. **Reliability for leaders**, so leaders can sponsor the pilots.
  3. Monitoring and alerting, then Managing incidents (session 1), Postmortems (session 1) and
     Reliable code changes, which complete the software engineers' path. Then **Reliability for
     data pipelines** for data engineers.
  4. Being on-call, the rest of Managing incidents, Debugging with traces, and AI for SRE, for
     the **On-call** add-on.
  5. Releasing safely, Reliable code changes, Handling overload, Capacity planning, Dependencies
     and journey SLOs, Disaster recovery and resilience testing, Security and reliability as one
     discipline, Reliability of AI features, and Production readiness, for the **Service owner**
     add-on.
- [ ] **Each draft module:** fill its Ámbar facts (section 1), dry-run each session with a small
      audience and time it, have an SRE review it, then set its status to `ready`.
- [ ] **The SLO module:** work through its [launch TODO](modules/sli-slo/LAUNCH-TODO.md).
- [ ] **Overlap between modules:** "What SRE is" (session 2) and the SLO module both cover why 100%
  is the wrong target and what an error budget is. The SLO presenter guide says how to recap instead
  of repeating. Check for similar overlap as each new module is written. Known so far: Postmortems
  and Practising SRE (session 3) both cover postmortems, the first for writing them, the second for
  facilitating; Releasing safely (session 2) and Production readiness (session 1) both use a launch
  or readiness checklist; Handling overload and Capacity planning both cover load tests; Disaster
  recovery and resilience testing goes further on game days (introduced in Managing incidents,
  session 3) and restore drills (Reliability for data pipelines, session 2); Handling overload
  (session 2) and Dependencies and journey SLOs (session 1) both cover slow or failing
  dependencies, the first for cascades, the second for availability; Security and reliability as
  one discipline takes only the compartments from *Building Secure and Reliable Systems* chapter 8,
  leaving failure domains to Handling overload and recovery to Disaster recovery and resilience
  testing; Reliable code changes stops at the merge and leaves builds, rollouts and rollback to
  Releasing safely, and its review slide covers what review gives the team, leaving writing for the
  reader to Security and reliability as one discipline (session 2); Managing incidents (session 2,
  slide 13) introduces traces, metrics and logs, and Debugging with traces goes deeper, leaving
  mitigation and incident roles to Managing incidents; AI for SRE (session 1, slides 12 and 13)
  covers reviewing AI-drafted postmortems and leaves writing them to Postmortems, and its levels of
  autonomy (session 2) are about who decides, next to the automation ladder in Toil and automation;
  Reliability of AI features applies SLIs,
  canaries, fallbacks and overload limits to AI features and points back to the modules that
  teach them, and leaves using AI for SRE work to AI for SRE.
- [x] **A journey-level SLO session** (customer journeys across several services), once teams
      have SLOs on their own services: the Dependencies and journey SLOs module, session 2.

## 3. Delivery

- [ ] **Hosting:** publish the combined `site/` (`npm run build:site`) somewhere internal,
      behind Ámbar sign-in, not on a public host. TODO (maintainers): where Ámbar hosts internal
      sites, and what's available (an internal Kubernetes ingress with sign-in, private static
      hosting, a private bucket behind a CDN). The Docker image (`docker/nginx.conf.template`)
      suits a Kubernetes ingress; see FORKING.md for keeping the directory private.
- [ ] **Branding:** decide whether the decks should carry Ámbar's brand. If so, change the
      theme's `styles/tokens.css` and check every module in light and dark mode.
- [ ] **Projectors and accessibility:** check every module in light mode on a real projector,
      and check colour contrast.
- [ ] **Language:** decide whether any teams need the sessions translated. TODO (maintainers):
      which languages Ámbar's teams work in.
- [ ] **Recordings** of one delivery of each session.
- [ ] **Feedback:** a feedback form linked from every session's last slide, and a way to collect
      what presenters learn.
- [ ] **Ownership:** decide who maintains the curriculum, who signs off a module as `ready`, and
      how often modules are reviewed.

## 4. Repository and tooling

- [ ] **Move the repository** from the personal GitHub account to Ámbar's organisation, if it
      should live there.
- [ ] **Upgrade Slidev deliberately.** `@slidev/cli` and `@slidev/addon-comark` are pinned to
      53.5.1 in every module. To upgrade, change every module together, regenerate the lockfile
      from clean manifests
      (see [`AGENTS.md`](AGENTS.md#tooling-gotchas)), rebuild every module and re-check the
      slides.

## 5. Every channel, API-first

The policy in [`AGENTS.md`](AGENTS.md#everything-on-the-web-to-language-models-and-through-the-api):
everything on the web, to language models and through the API, with the API as the content
model. Gaps found by the architecture review (November 2026):

- [ ] **Session content in the API:** each session's slides (title, text, speaker notes), so the
      Markdown copies, `llms-full.txt` and the MCP server are generated from it. Today the API has
      sessions' names, addresses and roles only.
- [ ] **Presenter guides, handouts and worksheets in the API,** and as HTML pages on the web (today
      they're Markdown files only).
- [ ] **Skills' content in the API:** the guide, `SKILL.md`, templates and changelog, not only
      their addresses.
- [ ] **Learning paths and add-ons** (`audiences.json` `addons`, the order in `CURRICULUM.md`) in
      the API, on the web and in `llms.txt`.
- [ ] **The runbook template** (`tools/runbook/`) on the web, in the API and in `llms.txt`: its
      core and optional sections, so people and the `playbook-writer` skill can use it
      without installing the Python command.
- [ ] **MCP tools to read and search the course:** reading a session or skill, and searching the
      slides and notes (from a search index built with the site).
- [ ] **Generate the web pages, Markdown copies and `llms.txt` from the API's resources,** so
      session titles, skills' stage names and module lists can't differ between channels.
- [ ] **One SRE lookup** shared by the site's finder, the MCP server and `npm run sre` (today three
      implementations with different matching).
- [ ] **A command line for the curriculum,** like `npm run sre` for the organisation.
- [ ] **One table of hosting rules** generated into `docker/nginx.conf.template`, Vercel's
      `config.json` and `scripts/serve-site.mjs`, with one check run against all three.
