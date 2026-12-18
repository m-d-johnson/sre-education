# Security and reliability as one discipline

The `security-reliability` module of [SRE education](../../README.md), in the **Design for
resilience** track. See the [curriculum](../../CURRICULUM.md) for where it fits.

> **Status: draft.** Every session is written and checked in a browser. It hasn't been
> dry-run or reviewed by an SRE or a security colleague yet, and some slides wait on Ámbar facts:
> see [Before it's ready](#before-its-ready).

Least privilege, designing for understandability, limiting blast radius, and one shared culture
for security and reliability. It draws mainly on *Building Secure and Reliable Systems*, with
*Software Engineering at Google* on code review and readable code. Disaster recovery, crisis
management and resilience testing are in
[Disaster recovery and resilience testing](../disaster-recovery/), not here.

## Sessions

| # | Session | Length | By the end, people can |
| --- | --- | --- | --- |
| 1 | [Least privilege and blast radius](session-1.md) | 45 minutes | Say where security and reliability share failures and fixes, and where they pull apart<br>Cut the access a service and its pipeline hold to what they need<br>Limit the blast radius of a mistake or a stolen credential, with compartments |
| 2 | [Understandable systems, shared culture](session-2.md) | 45 minutes | Design a service so its key properties are easy to reason about and hard to break<br>Keep changes simple enough to review, and safe to retry<br>Know when to bring in security specialists, and how a shared culture helps |

## Commands

Install once at the repository root (`npm ci`), then from this folder:

```bash
npm run dev:1       # session 1, live preview
npm run dev:2       # session 2, live preview
npm run build       # every session, into dist/
npm run check       # one title and speaker notes per slide
```

Presenting? Read [`PRESENTER-GUIDE.md`](PRESENTER-GUIDE.md).

## What's in each session

**Session 1** (18 slides): 1. Least privilege and blast radius · 2. What you'll be able to do ·
3. The next 45 minutes · 4. One credential, two threats · 5. Part 1 · 6. Same damage, different
causes · 7. Where they pull apart · 8. Part 2 · 9. The least access that does the job · 10. A
worked example: pushing config · 11. Part 3 · 12. Compartments · 13. A worked example: the booking
service · 14. What this means for you · 15. Try it this week · 16. Check yourself · 17. Further
reading · 18. Questions?

**Session 2** (18 slides): 1. Understandable systems, shared culture · 2. What you'll be able to
do · 3. The next 45 minutes · 4. How sure are you? · 5. Part 1 · 6. Invariants and mental models ·
7. Make the safe way the only way · 8. Part 2 · 9. Written for the next reader · 10. A worked
example: the retry · 11. Part 3 · 12. Everyone's job, with specialists · 13. What a healthy
culture looks like · 14. What this means for you · 15. Try it this week · 16. Check yourself ·
17. Further reading · 18. Questions?

Each session follows the template in `CURRICULUM.md`: a prediction to open, an activity in every
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and a "Check yourself"
retrieval quiz (slide 16).

## Before it's ready

- [ ] **Production access:** session 1, slide 9 (speaker notes): how access to production works
      at Ámbar, and whether temporary access or a second approver exists for risky actions.
- [ ] **Credentials and secrets:** session 1, slides 10 and 13 (speaker notes): how Ámbar manages
      them, how environments are separated, and how short-lived credentials are issued, if they
      are.
- [ ] **Emergency access:** session 1, slide 18 (speaker notes): how it works at Ámbar, if it can
      be described in a session.
- [ ] **Shared frameworks:** session 2, slide 7 and slide 18 (speaker notes): whether Ámbar's
      platform offers frameworks or libraries that handle sign-in, permissions and logging.
- [ ] **Security colleagues:** session 2, slide 12, and slide 18 (speaker notes): who teams
      contact for a security design review, and how security reviews work.
- [ ] Have a security colleague review both sessions.
- [ ] Dry-run each session with a small audience and time it.
- [ ] Review by an SRE. Then set `"status": "ready"` in `package.json`.

Find every gap with `grep -rn "TODO (maintainers)\|<Placeholder" modules/security-reliability/*.md`.
