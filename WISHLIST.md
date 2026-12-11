# Wishlist: modules to add

Topics for new modules, ranked, from a gap analysis in December 2026 of the 15 modules against
Google's books and current practice. Nothing here is scheduled. [`TODO.md`](TODO.md) is what's
left for the modules that exist; this is what could come next. When a topic is picked, create it
with `npm run new-module` and move it to `CURRICULUM.md` and `TODO.md`.

## Sources in scope

Decks draw on four of Google's books:

- *Site Reliability Engineering* (the SRE book) and *The Site Reliability Workbook*, already cited
  throughout.
- *Building Secure and Reliable Systems* (BSRS). Dependencies and journey SLOs, Disaster recovery
  and resilience testing, Security and reliability as one discipline, Reliable code changes,
  Debugging with traces and Reliability of AI features cite it.
- *Software Engineering at Google* (SWE at Google). All of those except Debugging with traces and
  Reliability of AI features cite it; Reliable code changes draws mainly on it.

`<SreRef>` cites all four (`book="bsrs"` and `book="swe-book"`, by chapter number).

Google published a second edition of the SRE book in 2026. It isn't free online. Decks cite the
first edition's chapters on sre.google, which still resolve, and cite the second edition
(`book="sre-book-2e"`, by chapter number, linking to O'Reilly) only for what's new in it:
Reliability of AI features cites its chapter 20, and AI for SRE its chapter 21. The chapter
numbers below are the first edition's.

## Ranked topics

| Rank | Topic | The gap it fills | Sources |
| --- | --- | --- | --- |
| 6 | Configuration as a change | Config design, rolling out config safely, feature flag hygiene. Releasing safely cites Workbook 14 but only touches it | Workbook 14 and 15; SRE book 8 |
| 7 | Systems-theoretic hazard analysis (STAMP and STPA) | Google SRE's current approach to finding hazards before incidents. One advanced session for SREs | Falzone and Treynor Sloss, ["The Evolution of SRE at Google"](https://www.usenix.org/publications/loginonline/evolution-sre-google) (;login:, 2024); [STPA on sre.google](https://sre.google/resources/practices-and-processes/stpa/); SRE book 33 |

## Picked

Topics taken from the table above, now modules. Ranks of the others are unchanged.

- **Disaster recovery and resilience testing** (was rank 3): now
  [`modules/disaster-recovery/`](modules/disaster-recovery/), in the Design for resilience track,
  with the EU's Digital Operational Resilience Act (Regulation (EU) 2022/2554) added to its
  sources.
- **Dependencies and journey SLOs** (was rank 1): now
  [`modules/dependencies-journeys/`](modules/dependencies-journeys/), in the Design for resilience
  track.
- **Security and reliability as one discipline** (was rank 2): now
  [`modules/security-reliability/`](modules/security-reliability/), in the Design for resilience
  track, with *Software Engineering at Google* 8 and 9 added to its sources.
- **Code review, testing and large-scale changes** (not ranked here; added in December 2026 to
  cover *Software Engineering at Google*): now [`modules/code-changes/`](modules/code-changes/),
  "Reliable code changes", in the Change safely track, from *Software Engineering at Google* 9, 11
  to 14, 22 and 23, SRE book 17 and BSRS 13.
- **Debugging with traces** (was rank 4): now [`modules/debugging-traces/`](modules/debugging-traces/),
  in the Observe and respond track, with OpenTelemetry's documentation added to its sources.
- **Reliability of AI-powered features** (was rank 5): now [`modules/ai-features/`](modules/ai-features/),
  "Reliability of AI features", in the Reliability by kind of system track, from chapter 20 of
  the SRE book's second edition ("How SRE Supports AI"), with the OWASP Top 10 for LLM
  Applications added to its sources. Using AI in incident work moved to its own module.
- **AI in incident work** (split from rank 5): now [`modules/ai-for-sre/`](modules/ai-for-sre/),
  "AI for SRE", in the Observe and respond track, from chapter 21 of the SRE book's second edition,
  Google's published accounts of AI in its SRE work, and research on automation bias.

## Left out, and why

- **Load balancing and distributed consensus** (SRE book 19, 20 and 23): product teams on a
  managed platform rarely own those decisions.

## Still to map

- **SWE at Google** chapters for each topic above. Code review, testing and large-scale changes
  now have their own module; for topic 6, chapter 14's configuration testing is a candidate.
