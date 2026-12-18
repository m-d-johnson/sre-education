# Presenter guide: Reliability of AI features

For whoever delivers "Reliability of AI features". It has two 45-minute sessions, best run a week
apart:

1. **Measuring an AI feature:** how AI features fail differently, SLIs for availability, latency
   and quality, and the model as a dependency.
2. **Changing and running an AI feature:** releasing changes to models, prompts and data,
   fallbacks and limits, and planning for capacity, cost and misuse.

Both are for tech leads and engineers who own a feature that calls an AI model (the Service owner
add-on), data engineers whose data feeds one, and SREs and platform engineers. Service level
objectives is the natural module before it. Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in each
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself"
(slide 16).

## Before the module

- [ ] Fill the gaps listed in the README's "Before it's ready", above all which models and
      providers Ámbar uses (session 1, slide 12) and how Ámbar gets model capacity (session 2,
      slide 12).
- [ ] Read chapter 20 of the second edition of the SRE book, "How SRE Supports AI". It isn't
      free online.
- [ ] If Ámbar has an AI feature, find out from its team what it measures today, so you can answer
      "what do we do?" without guessing.

## Running the decks

Install once at the repository root, then from `modules/ai-features`: `npm run dev:1` or
`npm run dev:2`. Open presenter mode from the toolbar (bottom-left) for notes and the timer.

## Timing (every session)

| Segment | Slides | Minutes |
| --- | --- | --- |
| Cover, objectives, plan and commitments | 1–3 | 1 |
| Hook: a prediction | 4 | 4 |
| Part 1 | 5–7 | 10 |
| Part 2 | 8–10 | 10 |
| Part 3 | 11–13 | 10 |
| What this means for you, Try it this week, Check yourself | 14–16 | 4 |
| Questions (slide 18; slide 17, further reading, isn't presented) | 18 | 6 |

## Session 1: Measuring an AI feature

- **Slide 2:** define "AI feature" broadly: anything that calls a model to produce its answer.
- **Slide 4:** the vet records assistant is illustrative. The third option is the session's point:
  success and speed looked fine while the answers got worse.
- **Slide 6:** four differences, one per click. For data engineers, mention that classic machine
  learning features share the first two.
- **Slide 7:** walk through the six steps before the activity. Take one answer per step.
- **Slide 9:** the suggestion to page on availability and latency, not quality, comes with its
  reason: quality is measured on a sample, later.
- **Slide 10:** if someone has no AI feature, they can pick one they use.
- **Slide 12:** don't name a provider until the placeholder is filled.
- **Slide 13:** the callout matters: prompts and answers can hold personal data.

## Session 2: Changing and running an AI feature

- **Slide 4:** the second and third options are both partly right; the third is the full answer.
- **Slide 6:** point data engineers at "the data it reads": a new index is a release.
- **Slide 7:** the "much longer answers" in the activity are illustrative. If pairs say "ask the
  product manager", agree.
- **Slide 9:** the callout is the key point: the fallback is a product decision, made before
  launch.
- **Slide 10:** prompt data engineers to list batch jobs that call a model.
- **Slide 12:** remove whichever card doesn't apply to Ámbar once the placeholder is filled.
- **Slide 13:** keep it about systems. The activity is about what the feature can read and change,
  not about who built it.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Can we set an SLO on quality if it's measured on a sample?" | Yes, over a longer window, for trends and release decisions rather than paging. Measure first, then set a target. |
| "Isn't the provider responsible for quality?" | For the model in general. Only you can measure how well it answers your users, with your prompt and data. |
| "Should we use AI to grade AI?" | It scales. Check it against expert review from time to time. |
| "How big should an evaluation set be?" | Start small and real, and add every answer that goes wrong. |
| "Can we rely on the provider's benchmarks?" | They measure general tasks, not your inputs. Use your own set. |
| "What about using AI in incidents?" | A different subject: point to the AI for SRE module. |

## Things not to say

- Don't present the vet records assistant, its numbers or its failures as Ámbar's.
- Don't name a model, provider or AI vendor as Ámbar's until the maintainers have confirmed it.
- Don't quote Google's capacity or accelerator practices as what Ámbar does: Google runs its own
  fleet.
- Don't promise that any prompt wording stops prompt injection: design as if it sometimes works.
- Don't show figures, tables or long passages from the second edition of the SRE book: paraphrase
  and cite it.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
