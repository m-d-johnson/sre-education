# AGENTS.md: the security-reliability module

Read the repository's [`AGENTS.md`](../../AGENTS.md) first: its rules, writing style and Slidev
gotchas apply here too.

- **Status: draft.** Every session is written. The remaining `<Placeholder>` boxes and
  `TODO (maintainers)` notes wait on Ámbar facts: see the README's "Before it's ready" list.
- **Track: Design for resilience.** Part of the Service owner add-on.
- **Slide numbers:** `PRESENTER-GUIDE.md` and the README refer to slides by number. Keep them in
  step if you add, remove or reorder slides.
- **Keep the template:** cover, objectives, plan, hook, three parts (a `section` slide with
  `part:` and two content slides each), what this means for you, try it this week, check yourself,
  further reading, questions. If a part needs more, cut something else: each session is 45 minutes.
- **Where the facts come from:**
  - Session 1: *Building Secure and Reliable Systems* chapter 1 (what each discipline assumes,
    invisibility, simplicity, the tensions: fail open or closed, redundancy, incident size),
    chapter 4 (bolting on later, initial and sustained velocity, emergent properties), chapter 5
    (least privilege: risk classes, small functional APIs, temporary access, multi-party
    authorisation, Zero Touch, usability, the configuration distribution example) and the
    "Controlling the Blast Radius" section of chapter 8 (role, location and time separation).
  - Session 2: *Building Secure and Reliable Systems* chapter 6 (understandability, invariants,
    mental models, centralised responsibility, typed interfaces, safe types, idempotency),
    chapter 1 (simplicity), chapter 20 (everyone's responsibility, when to bring in specialists)
    and chapter 21 (the six cultures, changing culture through good practice, aligning
    incentives); *Software Engineering at Google* chapter 8 (optimise for the reader, consistency,
    tooling) and chapter 9 (comprehension, small changes).
- **Overlap:** disaster recovery, crisis management and resilience testing (*Building Secure and
  Reliable Systems* chapters 9 and 16 to 18, and chapter 8's failure domains and degradation) are
  in Disaster recovery and resilience testing and Handling overload. This module only takes
  chapter 8's compartments. Postmortems and error budgets are mentioned, not taught: they have
  their own modules.
- **Security facts are Ámbar facts.** How access, secrets, emergency access and security reviews
  work at Ámbar are `TODO (maintainers)` until the maintainers provide them. Never describe Ámbar's
  security controls from a guess, and keep activities from asking people to share details of what
  a leaked credential could reach.
- **`TODO (maintainers)` marks facts** about your organisation that you don't have yet. Never fill
  them with guesses.
- Update `README.md` and `PRESENTER-GUIDE.md` when you change a session.
