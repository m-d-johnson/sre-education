# Presenter guide: "Reliability you can measure"

For anyone delivering the SLI/SLO session to an Acme team. There are three forms: two
**45-minute sessions** (`session-1.md` and `session-2.md`, the curriculum's standard), the full
deck for a **90-minute** slot (`slo-intro.md`) and a shorter one for a **60-minute** slot
(`slo-intro-60.md`). Slide numbers in this guide are the full deck's, unless it says otherwise.
Before your first delivery, read this end to end and do one dry run. Check
[`LAUNCH-TODO.md`](LAUNCH-TODO.md): until it's done, some slides still carry placeholder examples.

## What the session is for

**Audience:** software engineers and engineering managers who don't know SRE.
You don't need to be an SRE to present it.

**By the end, people should:**

1. Be able to explain an SLI, an SLO and an error budget to a colleague.
2. Believe it's worth doing for their own service, and why.
3. Know that **they won't be doing it from scratch**: the Acme AI skill (which uses the
   Datadog MCP and writes the Pulumi) can help with almost every step, alongside the Backstage
   SLO generator, the SLO policy on the Acme wiki and their domain SRE.
4. Know the default, and why: prototype freely, then manage every SLO and alert with Pulumi, for
   review, history and easy recreation.
5. Know the scope: start with one microservice, and an SLO that covers only its own requests.
   SLOs for customer journeys that cross several services come later.
6. Leave with a clear ask: one SLO for one of their services.

**The one sentence to land:** SLOs turn "is it reliable enough?" from an opinion into a
number we agreed on before anything broke.

**The second sentence to land:** you don't start from a blank page. AI drafts; you decide.

## Before the session

**A week before**

- [ ] Find out who's coming and which services they own. Pick **one real service** from the
      audience to use as the running example and the live demo.
- [ ] Know the **domain SRE** for each domain in the room, and name them on slide 24.
- [ ] Run the live AI demo (below) on that service. Save screenshots or a transcript as a
      fallback.
- [ ] Use the Datadog MCP to pull **one real number** for slide 17 ("Why this matters at
      Acme"): for example, last month's quote error rate, or an incident customers noticed.
- [ ] Check the links on slides 24 and 44 work for the audience: AI skill, Backstage
      template, wiki policy, Datadog MCP setup.
- [ ] Tell the engineering managers that slides 19 and 36 are theirs: the error budget policy
      is what they'll agree with their product manager afterwards.

**On the day**

- [ ] Build and serve the deck (see "Running the deck"). Open presenter mode on your screen.
- [ ] Click through slide 13 (the burn-down), slide 14 (the calculator) and slide 25 (the AI
      conversation) once.
- [ ] Have the worksheet link ready to paste into the meeting chat (slide 40).
- [ ] Have your AI tools signed in and the Datadog MCP connected, if you're doing the live demo.

## Running the deck

Install once at the repository root, then run the rest from `modules/sli-slo`:

```bash
npm install        # at the repository root, first time only
npm run build      # the 90-minute deck, builds dist/
npm run serve      # http://localhost:8767
```

For the 60-minute version, use `npm run build:60` and `npm run serve:60`
(http://localhost:8768).

| Key | What it does |
|---|---|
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

- **A countdown timer** set to your slot: 90 or 60 minutes. Start it when you start talking. It
  turns red when you're over.
- **Notes that follow your clicks.** On the busiest slides (10, 13, 33 and 35) the notes are
  split by click, and the part for the click you're on is highlighted.
- **A click counter** under the slide, so you know how many reveals are left.

The same toolbar has **fullscreen** and a **drawing pen**: use the pen to circle a number or
sketch on the burn-down chart. The audience sees what you draw.

**The footer** on every slide shows the part of the talk, the slide number and a progress bar.
When someone asks a question later, they can say "slide 19".

For a dev server with live editing: `npm run dev` (or `npm run dev:60`).

## Timing

Pick the version that fits your slot. Every version includes Q&A time. The minutes are
estimates from the amount of material, not from a rehearsal: time your dry run and adjust.

### If the audience has done "What SRE is"

This talk stands alone, so it re-teaches a few ideas from the "What SRE is" module's session 2,
Embracing risk. If the audience has already been through that, don't teach them twice. Use the
time saved (about five minutes) on the burn-down (13), the calculator (14), or Part 3.

| Slide | Already covered in "What SRE is" | What to do |
|---|---|---|
| 8, an SLI is a ratio | Measuring availability by requests (its slide 7) | Say "you've seen this as availability by requests", then focus on what counts as **valid** |
| 11, why not aim for 100%? | The same argument and the same downtime table (its slide 6) | Don't re-argue it. Ask the room for the reason, confirm it, and move on in under a minute |
| 12, the error budget | What an error budget is (its slides 12–13) | Recap in one sentence, then spend the time on the three cards: requests, time and refills |

Keep everything from slide 13 on as it is: the burn-down, the calculator and Part 3 go well
beyond what "What SRE is" covers. Don't hide or delete slides for this: the deck has to work for
audiences who haven't done the other module.

### The 90-minute version (`slo-intro.md`, 44 slides)

| Section | Slides | Minutes | Key message |
|---|---|---|---|
| Hook | 1–4 | 6 | We have no shared answer to "is it reliable?" |
| Part 1 · What they are | 5–15 | 18 | SLI = good ÷ valid; 100% is the wrong target; the budget is there to spend |
| Part 2 · Why it's worth it | 16–21 | 11 | Fewer pages, faster shipping, funded reliability work; objections answered |
| Part 3 · How to do it | 22–40 | 36 | **The tools do the heavy lifting**; 8 steps; AI drafts, you decide |
| Close | 41–42 | 3 | Four things to remember, then the ask |
| Q&A | 43 | 10 | |

That's 84 minutes, leaving about 6 spare: room for the live demo or a good discussion. Slide 44
(further reading) is an appendix after the questions: don't present it.

Check the clock at the start of each part: you should reach Part 2 at about 0:24, Part 3 at
0:35 and the close at 1:11.

- Part 3 is 19 slides in 36 minutes: under 2 minutes each. Don't read the tables or the code
  aloud.
- **If you do the live AI demo** (below), keep it to 5 minutes and skip slides 25, 33 and 35:
  the demo shows the same conversation and code.
- **If you're running late,** skip slides 14, 20 and 38 as you go (press `o` and jump).
  Never cut the ask (42) or Q&A.

### The 60-minute version (`slo-intro-60.md`, 30 slides)

| Section | 60-min slides | Full-deck slides | Minutes |
|---|---|---|---|
| Hook | 1–4 | 1–4 | 5 |
| Part 1 · What they are | 5–12 | 5–12 | 14 |
| Part 2 · Why it's worth it | 13–17 | 16–19, 21 | 8 |
| Part 3 · How to do it | 18–26 | 22–25, 32, 34, 36, 39, 40 | 18 |
| Close | 27–28 | 41–42 | 3 |
| Q&A | 29 | 43 | 10 |

That leaves 2 minutes spare. Slide 30 (further reading) is an appendix after the questions. You
should reach Part 2 at about 0:19, Part 3 at 0:27 and the close at 0:45.

What it leaves out, and what to say instead:

- **The burn-down, the calculator and "different targets" (13–15).** Slide 12 already gives
  the budget in requests and minutes. Say once that less critical services get looser targets.
- **One of the "why" slides: reliability work gets funded (20).** Mention on the
  features-versus-reliability slide that the budget is also the evidence that gets reliability
  work prioritised.
- **The detail of steps 1–4, 6 and 8 (26–31, 33, 35, 37) and common mistakes (38).** The process
  slide (23), the prompts (39) and the worksheet cover them. Tell people the full deck and the
  worksheet have the detail.

To keep to time in this version:

- **No live demo.** Use the AI conversation slide, and offer the demo as a follow-up.
- **Slide 3:** one show of hands for the whole list, not one per line.
- **Slide 10, Netflix:** have the room guess one or two rows, not all six.
- **Objections:** click through them; don't ask the room for more until Q&A.
- **The process slide:** read its scope line out. Step 1's slide isn't in this version, so this
  is where people hear it.
- **Burn-rate alerts:** explain the table, skip the query. "Burn rate" isn't introduced earlier
  in this version: say it's how fast the budget is being spent, where 1× uses it up exactly at
  the end of the 30 days.

Slide by slide, the 60-minute version is:

| 60-min | Full deck | Slide |
|---|---|---|
| 1–12 | 1–12 | Title to "The gap below 100% is your error budget" |
| 13–16 | 16–19 | Part 2, why Acme, fewer pages, the features-versus-reliability argument |
| 17 | 21 | "But…" |
| 18–21 | 22–25 | Part 3, the whole process, the toolkit, the AI conversation |
| 22 | 32 | Step 5 · Prototype, then put it in Pulumi |
| 23 | 34 | Step 6 · Alert on burn rate |
| 24 | 36 | Step 7 · Write the error budget policy |
| 25–26 | 39–40 | Prompts to get you started; your SLO on one page |
| 27–30 | 41–44 | Four things to remember, the ask, questions, further reading |

### The two 45-minute sessions (`session-1.md`, `session-2.md`)

The curriculum delivers every module in 45-minute sessions. These two split the full deck at
the start of Part 3, ideally a few days apart so teams can think about their service in between.

| Session | 45-min slides | Full-deck slides | Content | Minutes |
|---|---|---|---|---|
| 1: what they are, and why | 1–4 | 1–4 | Hook | 6 |
| | 5–15 | 5–15 | Part 1 · What they are | 18 |
| | 16–20 | 16–19, 21 | Part 2 · Why it's worth it | 9 |
| | 21–22 | `session-1-end.md` | Try it this week, Check yourself | 4 |
| | 23 | 43 | Questions | 7 |
| | 24 | 44 | Further reading (appendix) | |
| 2: how to set one up | 1–2 | 1, 4 | Cover, and the one-sentence recap | 2 |
| | 3–14 | 22–27, 29–34 | Part 3, up to the burn-rate alerts | 23 |
| | 15–16 | 36–37 | Policy and monthly review | 4 |
| | 17–18 | 39–40 | Prompts, and your SLO on one page | 3 |
| | 19 | `session-2-end.md` | Check yourself | 3 |
| | 20 | 42 | The invitation: this week's task | 2 |
| | 21 | 43 | Questions | 7 |
| | 22 | 44 | Further reading (appendix) | |

Both add up to 44 minutes, leaving a minute spare. To fit 45 minutes with a proper close, the
sessions leave out "Reliability work gets funded" (20), "Where to measure it" (28), "All three
alerts in Pulumi" (35), "Common mistakes" (38) and "Four things to remember" (41). Say in one
line, on the features-versus-reliability slide, that the budget is also the evidence that gets
reliability work funded; and point people to the worksheet for where to measure.

- **Each session ends with "Check yourself":** three questions on screen. Ask, wait for answers,
  then reveal. These slides live in `session-1-end.md` and `session-2-end.md`, because they
  aren't in the full deck. Session 1 also has its own "Try it this week".
- **Session 1 ends before the ask.** Tell people that session 2 shows how to set one up, and to
  bring the service they'd start with.
- **Session 2 starts with a recap:** slide 2 is the one sentence from session 1. Ask the room to
  explain an error budget in their own words before you move on.

## Section by section

### Hook (1–4)

- **Slide 2:** really ask the question, and wait. Ask two or three people about the *same*
  service. The answers will differ, which is the point.
- **Slide 3:** ask for a show of hands on each pain point. If people nod, you're halfway there.
- **Slide 4:** say the one sentence, then pause. Then click for "How we'll work with you" and say it
  in your own words: we want to keep you shipping fast and remove friction; every default in this
  talk comes with its reasoning; if one doesn't work for your team, tell us. In a company of
  autonomous teams, this sets the tone for everything after it.

### Part 1 · What they are (5–15)

- **Slide 6, trains:** nobody expects 100% punctuality. Use this analogy throughout.
- **Slide 10, Netflix:** have the room guess the "good" event before you reveal each row.
  Buffering is the crowd-pleaser. Draw out the recommendations fallback (degraded, not down)
  and payments (a card the bank declines isn't a valid event).
- If the audience has done "What SRE is", recap slides 8, 11 and 12 quickly: see
  [the table above](#if-the-audience-has-done-what-sre-is).
- **Slide 12, the error budget:** this is where the idea is properly introduced; slide 7
  only named it. Land the reframe: it's a resource to spend, not a failure allowance to feel
  guilty about. Use the mobile-data-allowance analogy: you don't aim to use none, you spend it
  on things you value and change behaviour when it runs low. Failure means anything that misses
  the SLI, including slow responses.
- **Slide 13, the burn-down:** start by naming the dashed line: a burn rate of 1×. The term
  comes back on the calculator and in the alerting step. The chart then builds over three
  clicks. After the first (the bad deploy), stop and ask: "47% left, 18 days to go: do we ship
  the risky migration?" Let people disagree before you click on. The next two clicks answer it.
- **Slide 14, the calculator:** ask people to guess the 99.99% budget before you click. Then
  enter real traffic for the audience's service.
- **Slide 15, different targets:** the instinct is to give everything 99.99%. Use Netflix to
  show the target depends on how much a failure hurts. The claims-versus-renewal-email
  example brings it home to Acme.
- The Netflix targets are **illustrative**. Say so if anyone asks; never present them as
  Netflix's real numbers.

### Part 2 · Why it's worth it (16–21)

- **Slide 17:** make it concrete with the real number you pulled. This slide is why *Acme*
  cares, not why Google does.
- **Slides 18–20:** three benefits: fewer pages, an end to the features-versus-reliability
  argument, and evidence that gets reliability work funded.
- **Slide 19:** the slide for engineering managers: it's the agreement they make with their product
  manager. Point out the green card: SLOs also stop us over-investing in reliability.
- **Slide 21, objections:** ask for objections **before** clicking through. On "we'll be
  blamed", be explicit, and get leadership in the room to back you: an SLO is not a
  performance review. If SLOs become a stick, teams set them too low to be useful.

### Part 3 · How to do it (22–40): lean on the tools

This is where adoption is won or lost. The message on every slide: **you don't have to work
this out alone.**

- **Slide 23, the whole process:** show the eight steps first, so the tools on the next slide
  have something to hang on. **Read the scope line out:** one microservice, measured on its own
  requests. Journeys across several services come later.
- **Slide 24, the toolkit:** go through all five cards. Name each domain SRE if you can. If
  you only remember one slide in Part 3, make it this one.
- **Slide 25, the AI conversation:** better still, **replace it with a live demo** (below).
  Stress the closing line: **AI drafts; you decide.** The team owns the SLO.
- **Slide 26, step 1:** say the scope again: one service, and what its users (customers or
  other services) need from it.
- **Slides 26–37, the steps:** each step has a 🤖 callout with an example prompt. Read
  the prompt out. It shows people how little effort the first draft takes.
- **Slide 31, the target:** the dependency maths works both ways: your SLO is also what the
  teams that depend on you can plan around.
- **Slide 32, prototype then Pulumi:** give the reasons, not just the default. Prototyping in
  Datadog through the AI skill is encouraged; the finished SLO and alerts go into Pulumi for
  review, history and easy recreation, and the
  prototype is deleted afterwards.
- **Slides 33 and 35, Pulumi code:** say it's **illustrative**: nobody copies code from a slide.
  Teams always use the code the AI skill or the Backstage SLO generator writes, in Acme's
  format, and it's reviewed like any other change. Don't read the code line by line.
- **Slide 39, prompts cheat sheet:** go back to it for Q&A, and paste it into the chat.

### Close (41–44)

- **Slide 41:** read the four lines slowly. The fourth is the AI message.
- **Slide 42, the ask:** the last slide before questions, so the ask is what people leave with.
  It's an invitation, not a mandate: ask for volunteer teams to go first, and say who to go to for
  help (domain SRE). If there's a date for the pilots, say it, but not as a deadline for everyone.
- **Slide 43, questions:** go back to the prompts slide (39) and leave it up.
- **Slide 44, further reading:** an appendix. Don't present it; it goes in the follow-up email.

## The live AI demo (90-minute version only, 5 minutes)

Do it in place of slide 25, and skip the code slides (33 and 35) afterwards. Use a real service
owned by someone in the room, and ask that person first.

1. **Acme AI skill:** "I own `<service>`. Help me choose SLIs and an SLO for it." Let the room
   react to the suggested SLIs. Ask the owner: "Is that what your users care about?"
2. **Acme AI skill:** "Using Datadog, what has the 5xx rate for `<service>` been over the last
   90 days? Show the worst days." It goes through the Datadog MCP for you. Ask the owner whether
   the worst days match incidents they remember.
3. **Acme AI skill:** "Suggest a target from that, and check it against its dependencies."
4. **Acme AI skill:** "Write the Pulumi for this SLO and its burn-rate alerts." Show the code,
   and point out that this, not a hand-made SLO, is what gets merged. Don't open the PR in the
   session.
5. Close with: "That's a first draft in five minutes. Now it goes to your domain SRE."

**If it goes wrong** (auth, the MCP isn't connected, slow answers): switch to your saved
screenshots or transcript, and say it's a recording. Don't debug live.

**Watch for:** the demo may show real production data. Check with the service owner that it's
fine to show to this audience.

## AI questions you'll get

| Question | Suggested answer |
|---|---|
| "Can I trust the AI's numbers?" | Treat them as a draft. Check them in Datadog before they go into an SLO. AI drafts; you decide. |
| "Won't AI-suggested SLOs all be generic?" | The suggestion is a starting point. Your knowledge of your users is what makes it right, and your domain SRE reviews it. |
| "What data can the Datadog MCP see? Is it safe?" | Don't guess. Point them to the tool's owners and documentation (add the link: see LAUNCH-TODO). |
| "I don't use AI tools." | Everything works without them: the worksheet, Datadog and the Backstage generator. The AI just makes the first draft faster. |
| "Who decides if the AI and the SRE disagree?" | The team that owns the service, with advice from the domain SRE. |

## Other questions you'll get

| Question | Suggested answer |
|---|---|
| "Can I copy the Pulumi from the slides?" | No: it's illustrative. Use the code the AI skill or the Backstage SLO generator writes for your service. |
| "Is this mandatory?" | No. It's an invitation. We think SLOs will help, we'll explain the reasoning behind every default, and volunteer teams go first. If something doesn't work for your team, tell us. |
| "Can I just create the SLO in the Datadog UI?" | To prototype, yes: the AI skill can create one through the MCP. The finished SLO and its alerts go into Pulumi, so they get review and history, and the generators make that the easy path. Then delete the prototype. If Pulumi doesn't work for your team, tell us why. |
| "Our service doesn't export the metrics we'd need." | Common. Ask the AI skill what the service needs to emit, add it, then come back to the SLO. |
| "Can we use synthetic tests?" | Not from inside our Kubernetes clusters yet. The SREs are working on it. Start from APM or load balancer metrics. Don't promise a date. |
| "Is this an SLA?" | No. An SLA is a contract with customers. An SLO is our internal goal, set tighter. |
| "What happens if we miss it?" | The error budget policy kicks in: a conversation about priorities, not blame. See the wiki policy. |
| "How many SLOs should we have?" | Start with one service, and one or two SLIs for it. |
| "What about end-to-end journeys, like getting a quote?" | They matter, and they come later. First each microservice gets its own SLO, scoped to its own requests. Journey SLOs build on those. |
| "Should we delete our CPU alerts?" | Not straight away. Move them from paging to dashboards once the burn-rate alerts are trusted. |
| "Our service is internal." | Other teams are its users. Measure what they experience. |
| "How long will it take?" | An afternoon for the first draft with the tools, plus a conversation with product about the policy. |
| "Where do the 14.4× and 6× come from?" | The Google SRE Workbook, "Alerting on SLOs" (slide 44). |

If you don't know an answer, say so and follow up. Refer SLO-design questions to the domain SRE.

## Things not to say

- Don't present illustrative numbers as Acme facts or Netflix facts. Slides 10, 13, 15 and 25
  are illustrative.
- Don't imply teams will be measured or ranked on their SLOs.
- Don't promise a tool does something you haven't seen it do. Demo it or describe it carefully.
- Don't call the SLO a guarantee to customers.
- Don't suggest a hand-made SLO or alert in Datadog is the finished article: prototypes only.
- Don't promise in-cluster synthetic tests or a date for them.

## After the session

- [ ] Within a day: send the slides, the worksheet, the prompts cheat sheet, and links to the
      AI skill, the Backstage generator, the wiki policy and the Datadog MCP setup.
- [ ] Send each team its domain SRE's name and channel.
- [ ] Follow adoption: in Datadog, filter SLOs by `team:` tag. Check in with the pilot teams, and
      ask what got in their way.
- [ ] Collect feedback, and share what to improve with the other presenters.
- [ ] Ask the first team to finish to present their SLO next time. One success story sells it
      better than this deck.

## Glossary

| Term | Meaning |
|---|---|
| **SLI** | Service Level Indicator: good events ÷ valid events, as a percentage |
| **SLO** | Service Level Objective: an SLI, a target and a window, e.g. 99.9% over 30 days |
| **Error budget** | 100% − SLO: how much failure you can afford in the window |
| **Burn rate** | How fast the budget is being spent. 1× runs out exactly at the end of the window |
| **SLA** | Service Level Agreement: a contract with customers, with penalties. Not this session's topic |
| **Error budget policy** | What the team agrees to do as the budget runs low. Acme's is on the Acme wiki |
| **Domain SRE** | The SRE who supports your domain. Ask them for help with SLIs and SLOs |
