# Presenter guide: "Reliability you can measure"

For anyone delivering the SLI/SLO session (`slo-intro.md`) to an Acme team.
Before your first delivery, read this end to end and do one dry run. Check
[`LAUNCH-TODO.md`](LAUNCH-TODO.md): until it's done, some slides still carry placeholder examples.

## What the session is for

**Audience:** engineers, engineering managers and product managers who don't know SRE.
You don't need to be an SRE to present it.

**By the end, people should:**

1. Be able to explain an SLI, an SLO and an error budget to a colleague.
2. Believe it's worth doing for their own service, and why.
3. Know that **they won't be doing it from scratch**: the Acme AI skill (which uses the
   Datadog MCP and writes the Pulumi) can help with almost every step, alongside the Backstage
   SLO generator, the SLO policy on the Acme wiki and their domain SRE.
4. Know the rule: prototype freely, but every SLO and alert ends up managed with Pulumi.
5. Leave with a clear ask: one SLO for one journey on their service.

**The one sentence to land:** SLOs turn "is it reliable enough?" from an opinion into a
number we agreed on before anything broke.

**The second sentence to land:** you don't start from a blank page. AI drafts; you decide.

## Before the session

**A week before**

- [ ] Find out who's coming and which services they own. Pick **one real service** from the
      audience to use as the running example and the live demo.
- [ ] Know the **domain SRE** for each domain in the room, and name them on slide 26.
- [ ] Run the live AI demo (below) on that service. Save screenshots or a transcript as a
      fallback.
- [ ] Use the Datadog MCP to pull **one real number** for slide 18 ("Why this matters at
      Acme"): for example, last month's quote error rate, or an incident customers noticed.
- [ ] Check the links on slides 26 and 46 work for the audience: AI skill, Backstage
      template, wiki policy, Datadog MCP setup.
- [ ] Ask the team's product manager to attend. Slides 21 and 39 are for them.

**On the day**

- [ ] Build and serve the deck (see "Running the deck"). Open presenter mode on your screen.
- [ ] Click through slide 15 (the calculator) and slide 27 (the AI conversation) once.
- [ ] Have the worksheet link ready to paste into the meeting chat (slide 43).
- [ ] Have your AI tools signed in and the Datadog MCP connected, if you're doing the live demo.

## Running the deck

```bash
npm install        # first time only
npm run build      # builds dist/
npm run serve      # http://localhost:8767
```

| Key | What it does |
|---|---|
| `→` / `space` | Next click or slide |
| `←` | Back |
| `p` | Presenter mode: your notes, the next slide, a timer |
| `o` | Overview of every slide (jump around in Q&A) |
| `d` | Toggle dark and light mode. Use light mode on washed-out projectors |
| `f` | Fullscreen |

Most slides reveal content one click at a time. If you jump around, check that everything has
appeared before you talk about it. Every slide has speaker notes: use presenter mode.

For a dev server with live editing: `npm run dev`.

## Timing

The full deck runs to about **60 minutes** including Q&A. Spend the time on Part 3 and the
AI demo, not on definitions.

| Section | Slides | Minutes | Key message |
|---|---|---|---|
| Hook | 1–4 | 5 | We have no shared answer to "is it reliable?" |
| Part 1 · What they are | 5–16 | 15 | SLI = good ÷ valid; 100% is the wrong target; the budget is there to spend |
| Part 2 · Why it's worth it | 17–24 | 12 | Fewer pages, faster shipping, funded reliability work; objections answered |
| Part 3 · How to do it | 25–43 | 20 | **The tools do the heavy lifting**; 8 steps; AI drafts, you decide |
| Close | 44–47 | 8 | The ask, four things to remember, Q&A |

**For a 30-minute version**, hide slides by adding `hide: true` to their front matter:

- 8, 13 and 14 (ratio detail, the "43 minutes" slide and the burn-down), and 20–23: keep one
  "why" slide.
- 31–32 and 35–38: steps 2 and 5–6 detail. The cheat sheet on slide 42 covers them.

Keep the hook, the Netflix slide (10), the Acme slide (18), objections (24), the AI slides
(26–27), the process (28), the prompts (42) and the ask (44).

## Section by section

### Hook (1–4)

- **Slide 2:** really ask the question, and wait. Ask two or three people about the *same*
  service. The answers will differ, which is the point.
- **Slide 3:** ask for a show of hands on each pain point. If people nod, you're halfway there.
- **Slide 4:** say the one sentence, then pause.

### Part 1 · What they are (5–16)

- **Slide 6, trains:** nobody expects 100% punctuality. Use this analogy throughout.
- **Slide 10, Netflix:** have the room guess the "good" event before you reveal each row.
  Buffering is the crowd-pleaser. Draw out the recommendations fallback (degraded, not down)
  and payments (a card the bank declines isn't a valid event).
- **Slide 12, the error budget:** this is where the idea is properly introduced; slide 7
  only named it. Use the mobile-data-allowance analogy: you don't aim to use none, you spend it
  on things you value and change behaviour when it runs low. Failure means anything that misses
  the SLI, including slow responses.
- **Slide 15, the calculator:** ask people to guess the 99.99% budget before you click. Then
  enter real traffic for the audience's service.
- **Slide 16, different targets:** the instinct is to give everything 99.99%. Use Netflix to
  show the target depends on how much a failure hurts. The claims-versus-renewal-email
  example brings it home to Acme.
- The Netflix targets are **illustrative**. Say so if anyone asks; never present them as
  Netflix's real numbers.

### Part 2 · Why it's worth it (17–24)

- **Slide 18:** make it concrete with the real number you pulled. This slide is why *Acme*
  cares, not why Google does.
- **Slide 19:** tailor it to the room: on-call, engineers, product, leadership.
- **Slide 21:** the slide for product managers. Point out the green box: SLOs also stop us
  over-investing in reliability.
- **Slide 24, objections:** ask for objections **before** clicking through. On "we'll be
  blamed", be explicit, and get leadership in the room to back you: an SLO is not a
  performance review. If SLOs become a stick, teams set them too low to be useful.

### Part 3 · How to do it (25–43): lean on the tools

This is where adoption is won or lost. The message on every slide: **you don't have to work
this out alone.**

- **Slide 26, the toolkit:** go through all five cards. Name each domain SRE if you can. If
  you only remember one slide in Part 3, make it this one.
- **Slide 27, the AI conversation:** better still, **replace it with a live demo** (below).
  Stress the closing line: **AI drafts; you decide.** The team owns the SLO.
- **Slides 29–40, the steps:** each step has a 🤖 callout with an example prompt. Read
  the prompt out. It shows people how little effort the first draft takes.
- **Slide 35, prototype then Pulumi:** state the rule plainly. Prototyping in Datadog through
  the AI skill is encouraged, but **every SLO and alert must end up managed with Pulumi**, and the
  prototype is deleted afterwards.
- **Slides 36 and 38, Pulumi code:** don't read the code line by line. The point is "the AI skill
  writes this for you in our format, and it's reviewed like any other change".
- **Slide 42, prompts cheat sheet:** leave it up during Q&A, and paste it into the chat.

### Close (44–47)

- **Slide 44, the ask:** say the deadline out loud, and say who to go to for help (domain SRE).
- **Slide 45:** read the four lines slowly. The fourth is the AI message.

## The live AI demo (recommended, 5–8 minutes)

Do it on slide 27, using a real service owned by someone in the room. Ask that person first.

1. **Acme AI skill:** "I own `<service>`. Help me choose SLIs and an SLO for it." Let the room
   react to the suggested journeys and SLIs. Ask the owner: "Is that what your users care about?"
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
| "Can I just create the SLO in the Datadog UI?" | To prototype, yes: the AI skill can create one through the MCP. The final SLO and its alerts must be managed with Pulumi, and the prototype deleted. |
| "Our service doesn't export the metrics we'd need." | Common. Ask the AI skill what the service needs to emit, add it, then come back to the SLO. |
| "Can we use synthetic tests?" | Not from inside our Kubernetes clusters yet. The SREs are working on it. Start from APM or load balancer metrics. Don't promise a date. |
| "Is this an SLA?" | No. An SLA is a contract with customers. An SLO is our internal goal, set tighter. |
| "What happens if we miss it?" | The error budget policy kicks in: a conversation about priorities, not blame. See the wiki policy. |
| "How many SLOs should we have?" | Start with one. One or two per critical journey at most. |
| "Should we delete our CPU alerts?" | Not straight away. Move them from paging to dashboards once the burn-rate alerts are trusted. |
| "Our service is internal." | Other teams are its users. Measure what they experience. |
| "How long will it take?" | An afternoon for the first draft with the tools, plus a conversation with product about the policy. |
| "Where do the 14.4× and 6× come from?" | The Google SRE Workbook, "Alerting on SLOs" (slide 46). |

If you don't know an answer, say so and follow up. Refer SLO-design questions to the domain SRE.

## Things not to say

- Don't present illustrative numbers as Acme facts or Netflix facts. Slides 10, 14, 16 and 27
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
- [ ] Track adoption: in Datadog, filter SLOs by `team:` tag. Check in at the deadline.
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
