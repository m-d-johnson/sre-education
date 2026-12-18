# Presenter guide: Debugging with traces

For whoever delivers "Debugging with traces". It has two 45-minute sessions, best run a week
apart:

1. **Following a request:** what a trace is, what OpenTelemetry standardises, and what to record
   on a span.
2. **From alert to root cause:** why some questions need traces or logs, a path from an SLO alert
   to the cause, and the telemetry to build in before the next page.

Both are for anyone joining an on-call rotation (the On-call add-on), software engineers and data
engineers who own a service, and SREs and platform engineers. Monitoring and alerting is the
natural module before it. Every session follows the template in
[`CURRICULUM.md`](../../CURRICULUM.md#how-sessions-teach): a prediction to open, an activity in each
part, "What this means for you" (slide 14), "Try it this week" (slide 15) and "Check yourself"
(slide 16).

## Before the module

- [ ] Fill the gaps listed in the README's "Before it's ready", above all how teams find their
      service's traces (session 1, slide 9) and Ámbar's policy on what may be recorded (session 2,
      slide 13).
- [ ] Read SRE book chapter 12 and OpenTelemetry's concept pages on traces, context propagation
      and sampling (session 1); Workbook chapter 4's "Sources of Monitoring Data" and *Building
      Secure and Reliable Systems* chapter 15 (session 2).
- [ ] If you can, open a real trace from one of Ámbar's services before session 1, so you can
      answer "what does it look like in our tool?" without guessing.

## Running the decks

Install once at the repository root, then from `modules/debugging-traces`: `npm run dev:1` or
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

## Session 1: Following a request

- **Slide 2:** say the session is vendor-neutral. Where Ámbar's tool matters, the slides say so.
- **Slide 4:** the third option is the point: per-service averages can't show where one request
  spent its time.
- **Slide 7:** the trace is illustrative. Teach how to read it (rows, indentation, one time axis)
  before asking for the answer. Retries and deadlines are covered in Handling overload.
- **Slide 9:** keep it vendor-neutral until Ámbar's instrumentation and tool are added.
- **Slide 10:** prompt data engineers to draw a pipeline, and software engineers to include
  asynchronous work.
- **Slide 12:** if anyone names a personal detail as an attribute, point at the callout.
- **Slide 13:** the volumes on the notes are OpenTelemetry's guidance, not Ámbar's.

## Session 2: From alert to root cause

- **Slide 4:** open with a recall question from session 1 before the vote. Say that mitigation
  still comes first when there's an obvious change to undo.
- **Slide 6:** make sure "cardinality" is clear before moving on: few values or millions.
- **Slide 7:** the numbers are illustrative. Point out that ruling out version, region and device
  is useful too.
- **Slide 9:** six steps, one per click. Mention exemplars and trace IDs in logs as the links
  between steps.
- **Slide 10:** the same example, followed through. Take answers from volunteers; each "we'd have
  been stuck at…" is a fix for part 3.
- **Slide 13:** the wallet icon is a storage budget here, not the error budget.

## Questions you'll get

| Question | Suggested answer |
| --- | --- |
| "Isn't this what our monitoring tool already does?" | Many tools show traces. The session is about reading them and making them useful. |
| "Do traces replace logs?" | No. Traces show where; logs show exactly what happened. A trace ID in each log line joins them. |
| "Won't tracing slow the service down?" | It has a cost, and sampling controls it. Measure it on your own service. |
| "Our tool finds the odd attribute for us. Why do it by hand?" | Use the tool. Knowing what it compares helps you judge its answer. |
| "Where do I start with no traces at all?" | The endpoint behind your SLO, with zero-code instrumentation. |

## Things not to say

- Don't present the illustrative traces, services, numbers or partner as Ámbar's.
- Don't name Ámbar's tracing tool, sampling settings or telemetry policy until the maintainers have
  provided them.
- Don't promise that tracing finds every cause: chapter 15 of *Building Secure and Reliable
  Systems* says observability is no substitute for understanding the system.
- Don't ask anyone to describe a past incident in detail in the room: ask for the change, not the
  incident.

## After each session

- [ ] Send the further-reading links and the "Try it this week" task.
- [ ] A week later, send the three "Check yourself" questions again.
