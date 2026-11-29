# "Try it this week" coach

Every SRE education session ends with one small task on your own service and three "Check
yourself" questions. This skill makes the task concrete with your real data, helps you do the
first step in under an hour, and quizzes you again a week later, so the learning sticks.

## How to use it

After a session, ask Claude Code. For example:

- "Help me with this week's task from Being on-call, session 1. My service is quote-api."
- "How does the data pipelines session apply to the renewal pricing pipeline?"
- A week later: "Quiz me on Postmortems, session 1."

It reads the session's task and questions from the curriculum repository, so run it from a
checkout of the repository, or tell it where the repository is.

## What it needs

- Claude Code, GitHub Copilot, Codex or ChatGPT, with the skill installed (see [the skills
  index](../README.md#install)).
- The SRE education repository (this one), locally or through the GitHub MCP.
- The **Datadog** and **GitHub MCPs**, for your own service's data.
- Any other MCP servers and skills you've connected (paging, tickets, chat, documentation): it
  checks what's there and uses what helps.

## What you get

A short conversation that does the first step of the task with you, and a note of what you found,
what you decided and one dated next action. When you come back, a quiz on the session's three
"Check yourself" questions, asked one at a time.

Where they help, outputs also have a Mermaid diagram (a small flowchart where it helps them see their
own service, such as what the SLI measures along the request path), ranked next steps, and the
documentation worth creating or updating. It reads the code and configuration as well as logs and
metrics, because telemetry doesn't show everything, and it never writes to any tool: drafts stay in
the conversation.

## Limits

- It coaches; you decide and do. It changes nothing for you.
- It keeps the task to an hour: bigger work goes to the skill that fits.

## Versions

See [`CHANGELOG.md`](CHANGELOG.md).
