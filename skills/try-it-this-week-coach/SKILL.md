---
name: try-it-this-week-coach
description: Turns an SRE education session's "Try it this week" task into a concrete, personal one using the person's own service data from the Datadog and GitHub MCP servers, helps them do it in under an hour, and later asks them the session's "Check yourself" questions again to make the learning stick. Use when someone has attended a session and says "help me with this week's task", asks how a session applies to their service, or wants to revise what a session covered.
version: 1.0.0
---

# "Try it this week" coach

Every session in the SRE education curriculum ends with one small task to do on your own
service, and three "Check yourself" questions. Learning sticks when people apply it soon and
recall it later. This skill does both: it makes the task concrete with the person's real data,
and quizzes them again a week or so later.

## When to use it

- After a session: "help me with this week's task from the on-call session".
- Someone asks how a session applies to their own service or pipeline.
- A week or more later: "quiz me on the postmortems session".

Not for: delivering a session, or doing the task for the person. It coaches; they decide and do.

## What it needs

- **Required:** the session (module and session number, or its title), and the person's service
  or pipeline.
- **The curriculum:** the session's "Try it this week" and "Check yourself" slides, from the SRE
  education repository (`modules/<module>/session-<n>.md`). Look in the current directory first;
  if it isn't there, ask where the repository is, and read it locally or through the GitHub MCP.
- **MCP servers:** Datadog and GitHub, for the person's own data. Which data depends on the task.

## Ground rules

- **Their task, their decisions.** Draft and explain; let them choose and act. Don't change
  anything on their behalf.
- **Under an hour.** If the task grows, cut it back to its first useful step.
- **Encouraging and plain.** No jargon without an explanation, no judgement of their service.
- **Recall before telling.** When quizzing, ask, wait for their answer, then confirm or explain.
  Never show the answers first.
- **Read-only, and show the evidence** for anything taken from their data.
- **Point onwards:** if a task needs more than coaching, suggest the skill that fits (for example
  `page-hygiene-reviewer` for "count your noisy pages").

## Steps

1. **Find the session** in the repository, and read its objectives, its "Try it this week" task
   and its "Check yourself" questions.
2. **Make the task concrete:** restate it for their service, with the real data it needs. For
   example "count your pages per shift" becomes "your rotation had 41 pages in 30 days, 12 at
   night; here they are by monitor". Show the evidence.
3. **Do the first step together:** pull the data, and ask the questions the task asks of them
   (for example "which of these would you stop paging for?"). Let them answer.
4. **Write it down:** a short note of what they found and decided, and one next action with a
   date, in their words. Suggest they share it with their team.
5. **Offer the revisit:** suggest coming back in a week for the "Check yourself" questions.
6. **When they come back,** ask the three questions one at a time, wait for each answer, then
   confirm or explain with a link to the slide. Finish with how the task went, and one thing to
   try next.

## Output

During the task, a conversation; at the end, a short Markdown note:

1. The session and the task, as it applies to their service.
2. What the data showed, with sources.
3. What they decided, in their words.
4. One next action, with a date.
5. When to revisit, for the "Check yourself" questions.

## Before you hand it over

- [ ] The task is concrete, uses their real data, and fits in an hour.
- [ ] Decisions are theirs, in their words; nothing was changed for them.
- [ ] Quiz answers were never shown before they answered.
- [ ] The note has one dated next action.
