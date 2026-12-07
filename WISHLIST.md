# Wishlist: modules to add

Topics for new modules, ranked, from a gap analysis in December 2026 of the 15 modules against
Google's books and current practice. Nothing here is scheduled. [`TODO.md`](TODO.md) is what's
left for the modules that exist; this is what could come next. When a topic is picked, create it
with `npm run new-module` and move it to `CURRICULUM.md` and `TODO.md`.

## Sources in scope

Decks draw on four of Google's books:

- *Site Reliability Engineering* (the SRE book) and *The Site Reliability Workbook*, already cited
  throughout.
- *Building Secure and Reliable Systems* (BSRS). Disaster recovery and resilience testing cites it.
- *Software Engineering at Google* (SWE at Google). Disaster recovery and resilience testing
  cites it.

`<SreRef>` cites all four (`book="bsrs"` and `book="swe-book"`, by chapter number).

Google published a second edition of the SRE book in November 2026. Decks cite the first
edition's chapters on sre.google, which still resolve. The second edition's chapter numbers
haven't been checked, so the chapter numbers below are the first edition's.

## Ranked topics

| Rank | Topic | The gap it fills | Sources |
| --- | --- | --- | --- |
| 1 | Dependencies and journey SLOs | Availability across dependencies, third parties and journeys that span several services. The next step after one service's SLOs; already in `TODO.md` section 2 | Workbook 3; SRE book 3 and 22; Treynor et al., ["The Calculus of Service Availability"](https://queue.acm.org/detail.cfm?id=3096459) (ACM Queue, 2017) |
| 2 | Security and reliability as one discipline | Least privilege, designing for understandability, limiting blast radius. Covers the BSRS gap | BSRS 1, 4, 5, 6, 20 and 21 |
| 4 | Debugging with traces | Distributed tracing, OpenTelemetry, investigating with high-cardinality data. Monitoring and alerting stops at what to monitor and when to page | SRE book 6 and 12; Workbook 4; BSRS 15 |
| 5 | Reliability of AI-powered features | SLIs for outputs that aren't deterministic, model and provider dependencies, AI in incident work | SRE book, second edition (chapters not yet checked) |
| 6 | Configuration as a change | Config design, rolling out config safely, feature flag hygiene. Releasing safely cites Workbook 14 but only touches it | Workbook 14 and 15; SRE book 8 |
| 7 | Systems-theoretic hazard analysis (STAMP and STPA) | Google SRE's current approach to finding hazards before incidents. One advanced session for SREs | Falzone and Treynor Sloss, ["The Evolution of SRE at Google"](https://www.usenix.org/publications/loginonline/evolution-sre-google) (;login:, 2024); [STPA on sre.google](https://sre.google/resources/practices-and-processes/stpa/); SRE book 33 |

## Picked

Topics taken from the table above, now modules. Ranks of the others are unchanged.

- **Disaster recovery and resilience testing** (was rank 3): now
  [`modules/disaster-recovery/`](modules/disaster-recovery/), in the Design for resilience track,
  with the EU's Digital Operational Resilience Act (Regulation (EU) 2022/2554) added to its
  sources.

## Left out, and why

- **Load balancing and distributed consensus** (SRE book 19, 20 and 23): product teams on a
  managed platform rarely own those decisions.

## Still to map

- **SWE at Google** chapters for each topic above (for example, testing and code review for
  topic 6, deprecation for topic 1), once `<SreRef>` can cite it.
