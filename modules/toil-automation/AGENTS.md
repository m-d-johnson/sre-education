# AGENTS.md: the toil-automation module

Read the repository's [`AGENTS.md`](../../AGENTS.md) first: its rules, writing style and Slidev
gotchas apply here too.

- **Status: draft.** Both sessions are written. The remaining `<Placeholder>` boxes and
  `TODO (maintainers)` notes wait on Ámbar facts: see the README's "Before it's ready" list.
- **Slide numbers:** `PRESENTER-GUIDE.md` and the README refer to slides by number. Keep them in
  step if you add, remove or reorder slides.
- **Facts from Google's books** (the six properties of toil, the 50% cap, toil averaging about a
  third of SRE time, the automation scale and the decommissioning story, the complexity
  measures) are cited to SRE book chapters 5, 7 and 9 and workbook chapters 6 and 7. Don't
  present them as Ámbar's numbers.
- **Ámbar claims are deliberately narrow:** session 2 only says Datadog SLOs and alerts are
  managed with Pulumi. Don't widen it until the maintainers confirm.
- **Keep the template:** cover, objectives, plan, hook, three parts (a `section` slide with
  `part:` and two content slides each), what this means for you, try it this week, check yourself,
  further reading, questions.
  If a part needs more than two content slides, cut something else: each session is 45 minutes.
- **The reference is Google's SRE books.** Cite chapters with `<SreRef>`. Where Ámbar does things
  differently, say so on the slide.
- **`TODO (maintainers)` marks Ámbar facts** we don't have yet. Never fill them with guesses.
- Update `README.md` (outline and status) and `PRESENTER-GUIDE.md` when you change a session.
