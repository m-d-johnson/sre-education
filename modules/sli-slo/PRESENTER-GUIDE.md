# Presenter guide: "Reliability you can measure"

For anyone delivering the SLI/SLO material to an Ámbar team. It's delivered as **two 45-minute
sessions**, like every module in the curriculum: `session-1.md` (what SLOs are, and why) and
`session-2.md` (how to set one up), ideally a few days apart.

Most of their slides come from `slo-intro.md`, the **source deck**: every slide and its speaker
notes, in one place. It isn't presented on its own. **Slide numbers in this guide are the source
deck's,** unless it says "session slide"; [the session tables](#timing) map them.
Before your first delivery, read this end to end and do one dry run. Check
[`LAUNCH-TODO.md`](LAUNCH-TODO.md): until it's done, some slides still carry placeholder examples.

## What the session is for

**Audience:** software engineers and engineering managers who don't know SRE.
You don't need to be an SRE to present it.

**By the end, people should:**

1. Be able to explain an SLI, an SLO and an error budget to a colleague.
2. Believe it's worth doing for their own service, and why.
3. Know that **they won't be doing it from scratch**: the Ámbar AI skill (which uses the
   Datadog MCP and writes the Pulumi) can help with almost every step, alongside the Backstage
   SLO generator, the SLO policy on the Ámbar wiki and their department's SRE.
4. Know the default, and why: prototype freely, then manage every SLO and alert with Pulumi, for
   review, history and easy recreation.
5. Know the scope: start with one microservice, and an SLO that covers only its own requests. The
   aim is an SLI for each critical user journey; journey SLIs come next, built on the services' own
   SLOs.
6. Leave with a clear ask: one SLO for one of their services.

**The one sentence to land:** SLOs turn "is it reliable enough?" from an opinion into a
number we agreed on before anything broke.

**The second sentence to land:** you don't start from a blank page. AI drafts; you decide.

## Before the session

### A week before

- [ ] Find out who's coming and which services they own. Pick **one real service** from the
      audience to use as the running example and the live demo.
- [ ] Know the **department's SRE** for each department in the room, and name them on slide 24.
- [ ] Run the live AI demo (below) on that service. Save screenshots or a transcript as a
      fallback.
- [ ] Use the Datadog MCP to pull **one real number** for slide 17 ("Why this matters at
      Ámbar"): for example, last month's booking error rate, or an incident customers noticed.
- [ ] Check the links on slides 24 and 44 work for the audience: AI skill, Backstage
      template, wiki policy, Datadog MCP setup.
- [ ] Tell the engineering managers that slides 19 and 36 are theirs: the error budget policy
      is what they'll agree with their product manager afterwards.

### On the day

- [ ] Build and serve the deck (see "Running the deck"). Open presenter mode on your screen.
- [ ] Click through slide 13 (the burn-down), slide 14 (the calculator) and slide 25 (the AI
      conversation) once.
- [ ] Have the worksheet link ready to paste into the meeting chat for session 2's activity.
- [ ] Have your AI tools signed in and the Datadog MCP connected, if you're doing the live demo.

## Running the deck

Install once at the repository root, then run the rest from `modules/sli-slo`:

```bash
npm install        # at the repository root, first time only
npm run dev:1      # session 1, live preview
npm run dev:2      # session 2, live preview
npm run build      # both sessions, into dist/session-1 and dist/session-2
```

To serve a built session, run `python3 -m http.server -d dist/session-1 8767` and open
<http://localhost:8767>.

| Key | What it does |
| --- | --- |
| `→` / `space` | Next click or slide |
| `←` | Back |
| `o` | Overview of every slide (jump around in Q&A) |
| `g` | Go to a slide by number or title |
| `d` | Toggle dark and light mode. Use light mode on washed-out projectors |

Most slides reveal content one click at a time. If you jump around, check that everything has
appeared before you talk about it.

**Use presenter mode.** Move the mouse to the bottom-left corner of the deck and press the
presenter button on the toolbar (or open `/#/presenter`). Put that window on your laptop and the
plain deck on the shared screen: they stay in step. Presenter mode gives you:

- **A countdown timer** set to 45 minutes. Start it when you start talking. It
  turns red when you're over.
- **Notes that follow your clicks.** On the busiest slides (10, 13, 33 and 35) the notes are
  split by click, and the part for the click you're on is highlighted.
- **A click counter** under the slide, so you know how many reveals are left.

The same toolbar has **fullscreen** and a **drawing pen**: use the pen to circle a number or
sketch on the burn-down chart. The audience sees what you draw.

**The footer** on every slide shows the part of the talk, the slide number and a progress bar.
When someone asks a question later, they can say the number on the footer: that's the
session's slide number, not the source-deck number this guide uses.

To edit any slide with live reload, `npm run dev:source` opens the whole source deck.

## Timing

The minutes are estimates from the amount of material, not from a rehearsal: time your dry run
and adjust. Both sessions leave a minute or two spare.

### Session 1: what they are, and why (26 slides)

| Session slides | Source slides | Content | Minutes |
| --- | --- | --- | --- |
| 1–3 | 1, `session-1-start.md` | Cover, objectives, plan | 2 |
| 4–6 | 2–4 | A quick question, pain points, the one sentence, "How we'll work with you" | 5 |
| 7–16 | 5–9, 45, 10–13 | Part 1 · What they are: terms, kinds of SLI, Netflix, 100%, the budget, burn-down | 16 |
| 17–21 | 16–19, 21 | Part 2 · Why it's worth it, and objections | 9 |
| 22–24 | `session-1-end.md` | What this means for you, Try it this week, Check yourself | 5 |
| 25 | 43 | Questions | 6 |
| 26 | 44 | Further reading (appendix) | |

That's 43 minutes. Left out to fit: the budget calculator (14), "Not everything needs the same
target" (15) and "Reliability work gets funded" (20). If you have time to spare, show the calculator
after the burn-down. Say in one line, on the features-versus-reliability slide (19), that the budget
is also the evidence that gets reliability work funded.

### Session 2: how to set one up (23 slides)

| Session slides | Source slides | Content | Minutes |
| --- | --- | --- | --- |
| 1–3 | 1, `session-2-start.md` | Cover, objectives, plan and "How we'll work with you" | 2 |
| 4 | `session-2-start.md` | Recall, then predict: explain an error budget; which SLI first? | 3 |
| 5–10 | 22–25, 27, 29 | Steps 1–2: the process and scope, the toolkit, AI drafts, choosing and defining the SLI | 10 |
| 11 | `session-2-activity.md` | Your turn: draft an SLI for your own service, in pairs | 5 |
| 12–17 | 30–34, 36 | Steps 3–7: measure, target, prototype then Pulumi, the final Pulumi (illustrative), burn-rate alerts, policy | 13 |
| 18–21 | `session-2-end.md`, 42 | What this means for you, Try it this week, Check yourself, then the invitation | 6 |
| 22 | 43 | Questions | 6 |
| 23 | 44 | Further reading (appendix) | |

That's 45 minutes, the cap. Keep the toolkit (24) to a minute: point at the cards, and say the AI
skill is where to start; that's what makes room for the Pulumi code (33). Left out to fit: step 1's
own slide (26: its questions open the activity), "Where to measure it" (28), the alerts' Pulumi code
(35), the monthly review (37), common mistakes (38), the prompts (39), the one-page summary (40) and
"Four things to remember" (41). The worksheet covers all of them: point people to it during the
activity and in the follow-up email.

### Running both

- **Each session opens with objectives and a plan, and ends with "What this means for you"** (one
  line per role: ask people to find theirs, and ask one or two what they'll do first) **and "Check
  yourself":** three questions on screen. Ask, wait for answers, then reveal. These slides live in
  the `session-*-start.md`, `session-*-end.md` and `session-2-activity.md` files, because they
  aren't in the source deck.
- **Session 1 ends before the ask.** Its "Try it this week" asks people to pick the service
  they'd start with, and check its success rate: they bring it to session 2.
- **Session 2's activity is the heart of it.** Protect its five minutes: if you're running late,
  shorten the toolkit (24) or the AI conversation (25), and keep the activity.
- **If you're running late in either session,** shorten the burn-down (13) or the toolkit (24),
  never the activities, "Check yourself" or questions.

### If the audience has done "What SRE is"

This material stands alone, so session 1 re-teaches a few ideas from the "What SRE is" module's
session 2, Embracing risk. If the audience has already been through that, don't teach them
twice. Use the time saved (about five minutes) on the kinds of SLI (45), the burn-down (13), and
the calculator (14) if you want to add it back.

| Slide | Already covered in "What SRE is" | What to do |
| --- | --- | --- |
| 8, an SLI is a ratio | Measuring availability by requests (its slide 7) | Say "you've seen this as availability by requests", then focus on what counts as **valid** |
| 11, why not aim for 100%? | The same argument and the same downtime table (its slide 6) | Don't re-argue it. Ask the room for the reason, confirm it, and move on in under a minute |
| 12, the error budget | What an error budget is (its slides 12–13) | Recap in one sentence, then spend the time on the three cards: requests, time and refills |

## Section by section

### Hook (1–4)

- **Slide 2:** really ask the question, and wait. Invite two or three volunteers to answer about the
  *same* service. The answers will differ: there's no shared definition of "reliable".
- **Slide 3:** ask for a show of hands on each pain point. If people nod, they'll listen for the fix.
- **Slide 4:** say the one sentence, then pause. Then click for "How we'll work with you" and say it
  in your own words: we want to keep you shipping fast and remove friction; every default in this
  talk comes with its reasoning; if one doesn't work for your team, tell us. In a company of
  autonomous teams, this sets the tone for everything after it.

### Part 1 · What they are (5–15)

- **Slide 6, trains:** nobody expects 100% punctuality. Use this analogy throughout.
- **Slide 45, kinds of SLI** (in session 1, just before Netflix; it's numbered 45 because it was
  added after the rest of the deck): requests (availability, latency, quality), data (freshness,
  correctness, coverage), scheduled jobs (completion) and storage (durability). Each is still
  good ÷ valid. Make sure the data engineers in the room see their row.
- **Slide 10, Netflix:** have the room guess the "good" event before you reveal each row, and
  call out the kind of SLI from the slide before.
  Buffering is the crowd-pleaser. Draw out the recommendations fallback (degraded, but still working)
  and payments (a card the bank declines isn't a valid event).
- If the audience has done "What SRE is", recap slides 8, 11 and 12 quickly: see
  [the table above](#if-the-audience-has-done-what-sre-is).
- **Slide 12, the error budget:** this is where the idea is properly introduced; slide 7
  only named it. Say that it's a resource to spend, so nobody needs to feel guilty about
  spending it. Use the mobile-data-allowance analogy: you don't aim to use none, you spend it
  on things you value and change behaviour when it runs low. Failure means anything that misses
  the SLI, including slow responses.
- **Slide 13, the burn-down:** start by naming the dashed line: a burn rate of 1×. The term
  comes back on the calculator and in the alerting step. The chart then builds over three
  clicks. After the first (the bad deploy), stop and ask: "47% left, 18 days to go: do we ship
  the risky migration?" Let people disagree before you click on. The next two clicks answer it.
- **Slide 14, the calculator:** ask people to guess the 99.99% budget before you click. Then
  enter real traffic for the audience's service.
- **Slide 15, different targets:** the instinct is to give everything 99.99%. Use Netflix to
  show the target depends on how much a failure hurts. The paddock-gate-versus-gift-shop-email
  example brings it home to Ámbar.
- The Netflix targets are **illustrative**. Say so if anyone asks; never present them as
  Netflix's real numbers.

### Part 2 · Why it's worth it (16–21)

- **Slide 17:** make it concrete with the real number you pulled. This slide is about why
  *Ámbar* cares.
- **Slides 18–20:** three benefits: fewer pages, an end to the features-versus-reliability
  argument, and evidence that gets reliability work funded.
- **Slide 19:** for engineering managers, it's the agreement they make with their product
  manager. Point out the green card: SLOs also stop us over-investing in reliability.
- **Slide 21, objections:** ask for objections **before** clicking through. On "we'll be
  blamed", be explicit, and get leadership in the room to back you: an SLO is not a
  performance review. If SLOs become a stick, teams set them too low to be useful.

### Part 3 · How to do it (22–40): lean on the tools

This part decides whether teams try it. Repeat on every slide: **you don't have to work
this out alone.**

- **Slide 23, the whole process:** show the eight steps first, so the tools on the next slide
  have something to hang on. **Read the scope line out:** one microservice, measured on its own
  requests. Journeys across several services come next: the aim is an SLI for each critical user journey.
- **Slide 24, the toolkit:** go through all five cards. Name each department's SRE if you can. If
  you only remember one slide in Part 3, make it this one.
- **Slide 25, the AI conversation:** better still, **replace it with a live demo** (below).
  Stress the closing line: **AI drafts; you decide.** The team owns the SLO.
- **Session 2's activity (in place of slide 26, step 1):** say the scope again: one service, and
  what its users (customers or other services) need from it. See the session's notes for what to
  listen for.
- **Slides 27–36, the steps:** each step has an AI tip callout with an example prompt. Read
  the prompt out. It shows people how little effort the first draft takes.
- **Slide 29, good and valid:** two worked examples side by side: a service (booking availability
  and latency) and a pipeline (the nightly feeding plan, freshness; illustrative). For pipelines,
  valid events are what you *expected* to process, so missing input counts as bad. For services,
  leave out only the 4xx that are the caller's mistake (400, 404 for something that doesn't exist);
  429 Too Many Requests, 408 and 499 are failures to count as bad, and a jump in 401, 403 or 404
  usually means our bug.
- **Slide 31, the target:** the dependency maths works both ways: your SLO is also what the
  teams that depend on you can plan around.
- **Slide 32, prototype then Pulumi:** give the reasons with the default. Prototyping in
  Datadog through the AI skill is encouraged; the finished SLO and alerts go into Pulumi for
  review, history and easy recreation, and the
  prototype is deleted afterwards.
- **Slides 33 and 35, Pulumi code** (33 is in session 2; 35 isn't, so keep it for questions): it's
  **illustrative**: nobody copies code from a slide. Teams always use the code the AI skill or the
  Backstage SLO generator writes, in Ámbar's format, and it's reviewed like any other change. Don't
  read the code line by line.
- **Slide 39, prompts cheat sheet** (not in the sessions): paste it into the chat, and send it in
  the follow-up email.

### Close (42–44)

- **Slide 42, the ask** (session 2 only): the last slide before questions, so the ask is what people
  leave with. It's an invitation, not a mandate: ask for volunteer teams to go first, and say who to
  go to for help (department's SRE). If there's a date for the pilots, say it, but not as a deadline
  for everyone.
- **Slide 43, questions:** if the prompts come up, paste the cheat sheet (39) into the chat.
- **Slide 44, further reading:** an appendix. Don't present it; it goes in the follow-up email.

## The live AI demo (optional, in session 2)

Only if you can keep it to 3 minutes: do it in place of the AI conversation slide (25), and take
the time from the toolkit (24), never from the activity. Otherwise use the slide, and offer the
demo afterwards to anyone who wants it. Use a real service
owned by someone in the room, and ask that person first.

1. **Ámbar AI skill:** "I own `<service>`. Help me choose SLIs and an SLO for it." Let the room
   react to the suggested SLIs. Ask the owner: "Is that what your users care about?"
2. **Ámbar AI skill:** "Using Datadog, what has the 5xx rate for `<service>` been over the last
   90 days? Show the worst days." It goes through the Datadog MCP for you. Ask the owner whether
   the worst days match incidents they remember.
3. **Ámbar AI skill:** "Suggest a target from that, and check it against its dependencies."
4. **Ámbar AI skill:** "Write the Pulumi for this SLO and its burn-rate alerts." Show the code,
   and point out that this, not a hand-made SLO, is what gets merged. Don't open the PR in the
   session.
5. Close with: "That's a first draft in a few minutes. Now it goes to your department's SRE."

**If it goes wrong** (auth, the MCP isn't connected, slow answers): switch to your saved
screenshots or transcript, and say it's a recording. Don't debug live.

**Watch for:** the demo may show real production data. Check with the service owner that it's
fine to show to this audience.

## AI questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Can I trust the AI's numbers?" | Treat them as a draft. Check them in Datadog before they go into an SLO. AI drafts; you decide. |
| "Won't AI-suggested SLOs all be generic?" | The suggestion is a starting point. Your knowledge of your users is what makes it right, and your department's SRE reviews it. |
| "What data can the Datadog MCP see? Is it safe?" | Don't guess. Point them to the tool's owners and documentation (add the link: see LAUNCH-TODO). |
| "I don't use AI tools." | Everything works without them: the worksheet, Datadog and the Backstage generator. The AI just makes the first draft faster. |
| "Who decides if the AI and the SRE disagree?" | The team that owns the service, with advice from the department's SRE. |

## Other questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Can I copy the Pulumi from the slides?" | No: it's illustrative. Use the code the AI skill or the Backstage SLO generator writes for your service. |
| "Is this mandatory?" | No. It's an invitation. We think SLOs will help, we'll explain the reasoning behind every default, and volunteer teams go first. If something doesn't work for your team, tell us. |
| "Can I just create the SLO in the Datadog UI?" | To prototype, yes: the AI skill can create one through the MCP. The finished SLO and its alerts go into Pulumi, so they get review and history, and the generators make that the easy path. Then delete the prototype. If Pulumi doesn't work for your team, tell us why. |
| "Our service doesn't export the metrics we'd need." | Common. Ask the AI skill what the service needs to emit, add it, then come back to the SLO. |
| "Can we use synthetic tests?" | Not from inside our Kubernetes clusters yet. The SREs are working on it. Start from APM or load balancer metrics. Don't promise a date. |
| "Is this an SLA?" | No. An SLA is a contract with customers. An SLO is our internal goal, set tighter. |
| "What happens if we miss it?" | The error budget policy kicks in: a conversation about priorities, not blame. See the wiki policy. |
| "How many SLOs should we have?" | Start with one service, and one or two SLIs for it. |
| "What about end-to-end journeys, like booking a tour?" | They're the aim: an SLI for each critical user journey. They come next. First each microservice gets its own SLO, scoped to its own requests. Journey SLOs build on those. |
| "Should we delete our CPU alerts?" | Not straight away. Move them from paging to dashboards once the burn-rate alerts are trusted. |
| "Our service is internal." | Other teams are its users. Measure what they experience. |
| "How long will it take?" | We aim for an afternoon for the first draft with the tools, plus a conversation with product about the policy. TODO (maintainers): confirm how long this takes once a pilot team has done it. |
| "Where do the 14.4× and 6× come from?" | The Google SRE Workbook, "Alerting on SLOs" (slide 44). |

If you don't know an answer, say so and follow up. Refer SLO-design questions to the department's SRE.

## Things not to say

- Don't present illustrative numbers as Ámbar facts or Netflix facts. Slides 10, 13, 15 and 25
  are illustrative.
- Don't imply teams will be measured or ranked on their SLOs.
- Don't promise a tool does something you haven't seen it do. Demo it or describe it carefully.
- Don't call the SLO a guarantee to customers.
- Don't suggest a hand-made SLO or alert in Datadog is the finished article: prototypes only.
- Don't promise in-cluster synthetic tests or a date for them.

## After the session

- [ ] Within a day: send the slides, the worksheet, the prompts cheat sheet, and links to the
      AI skill, the Backstage generator, the wiki policy and the Datadog MCP setup.
- [ ] Send each team the name and channel of its department's SRE.
- [ ] Follow adoption: in Datadog, filter SLOs by `team:` tag. Check in with the pilot teams, and
      ask what got in their way.
- [ ] Collect feedback, and share what to improve with the other presenters.
- [ ] Ask the first team to finish to present their SLO next time. One success story sells it
      better than this deck.

## Glossary

| Term | Meaning |
| --- | --- |
| **SLI** | Service Level Indicator: good events ÷ valid events, as a percentage |
| **SLO** | Service Level Objective: an SLI, a target and a window, e.g. 99.9% over 30 days |
| **Error budget** | 100% − SLO: how much failure you can afford in the window |
| **Burn rate** | How fast the budget is being spent. 1× runs out exactly at the end of the window |
| **SLA** | Service Level Agreement: a contract with customers, with penalties. Not this session's topic |
| **Error budget policy** | What the team agrees to do as the budget runs low. Ámbar's is on the Ámbar wiki |
| **Department's SRE** | The SRE who supports your department. Ask them for help with SLIs and SLOs |
