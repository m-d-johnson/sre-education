# AGENTS.md: the dependencies-journeys module

Read the repository's [`AGENTS.md`](../../AGENTS.md) first: its rules, writing style and Slidev
gotchas apply here too.

- **Status: draft.** Every session is written. The remaining `<Placeholder>` boxes and
  `TODO (maintainers)` notes wait on Ámbar facts: see the README's "Before it's ready" list.
- **Track: Design for resilience.** Not a fundamental: it builds on the SLO module (one service's
  SLO first), and must not present a journey SLO as a team's first SLO.
- **Slide numbers:** `PRESENTER-GUIDE.md` and the README refer to slides by number. Keep them in
  step if you add, remove or reorder slides.
- **Keep the template:** cover, objectives, plan, hook, three parts (a `section` slide with
  `part:` and two content slides each), what this means for you, try it this week, check yourself,
  further reading, questions. If a part needs more, cut something else: each session is 45 minutes.
- **`TODO (maintainers)` marks Ámbar facts** we don't have yet. Never fill them with guesses.
- Update `README.md` and `PRESENTER-GUIDE.md` when you change a session.

## Where the facts come from

- **Session 1.** The dependency arithmetic (availability multiplies, "can't be more available
  than the intersection of its critical dependencies", the extra nine, the 99.99% worked example
  of 53, 26 and 27 minutes, copies helping only if they fail independently, asynchronous calls)
  is from Treynor, Dahlin, Rau and Beyer, "The Calculus of Service Availability" (ACM Queue, 2017).
  The definition of a critical dependency, and the two views on a dependency-caused miss, are from
  workbook chapter 2. Failing open or closed, and security checks failing closed, are from BSRS
  chapter 8. Evernote (provider numbers hiding a regional outage, independent probes) and Home
  Depot (services publishing SLOs) are from workbook chapter 3. SWE at Google chapter 21 is cited
  for libraries as dependencies.
- **Session 2.** Modelling user journeys and grading interaction importance are from workbook
  chapter 2; the Home Depot end-user latency wish and Evernote's probes from workbook chapter 3.
  Ámbar's approach (an SLI per critical user journey, starting from one microservice) and the
  synthetics limit are confirmed facts in the repository's `AGENTS.md`.
- **Overlap:** Handling overload (session 2) covers slow dependencies causing cascades; this module
  points to it rather than repeating it. The SLO module covers measuring one service.
