---
name: stakeholder-comms-drafter
description: Drafts plain-language incident updates for people outside the response - customers, the business, support and leaders - from the incident's state (from incident-commander-copilot or pasted) and its impact in the Datadog MCP - what's affected, what to do meanwhile, and when the next update comes, without jargon, blame or guesses about the cause. Use when, during an incident, someone needs to tell customers or the business what's happening, or at the end for a closing summary. Read-only; it never publishes.
version: 1.0.0
---

# Stakeholder comms drafter

During an incident, the people fixing it are the worst placed to explain it to everyone else, and
the people who need to know (customers, support, the business, leaders) each need something
different. This skill drafts those updates from what's known, in plain words, so the incident
commander only has to check and send them.

## When to use it

- During an incident, when customers, support, the business or leaders need an update.
- At the end, for a closing summary.
- When the communications lead asks for a draft to adapt.

Not for: coordinating the response (use `incident-commander-copilot`), or writing the postmortem
(use `postmortem-drafter`).

## What it needs

- **Required:** the incident's current state: from `incident-commander-copilot`'s state document, or
  pasted.
- **Asked for if missing:** who each update is for, and the organisation's update cadence and
  channels. If unknown, use sensible defaults and say they're defaults.
- **MCP servers:** Datadog (the impact metric: how many users or requests are affected, since when,
  and whether it's improving). A status page tool's MCP, if connected, to read the last published
  update (never to publish).
- **Other tools:** check which other MCP servers and skills are connected (a paging tool, a ticket
  tracker, chat, a documentation wiki, or the other skills here) and use them where they add
  evidence. Say which you used, and what a missing one would have added.

## Ground rules

- **Never publishes.** Drafts only; a person checks and sends every update.
- **Facts, not guesses.** No cause until the responders confirm one; "we're investigating" is fine.
  Never promise a time to fix.
- **No blame and no internal detail:** no team names, people, internal systems or jargon in anything
  for customers.
- **Each audience gets what it needs:** customers, what's affected and what to do; support, what to
  tell people; the business, the impact; leaders, the decision they might need to make.
- **Read-only, everywhere.** Read from every connected server; never write to one: no comments,
  tickets, messages, wiki edits, or changes to monitors, code or configuration. Drafts go in the
  conversation, or in a local file if the person asks, for people to review and publish.
- **No secrets or personal data.** Never quote tokens, passwords, keys or connection strings from
  code, configuration or logs; summarise logs; leave out customer data and people's names.
- **Read the code, not only the telemetry.** Logs and metrics show what happened, not why, or what
  the system would do next time. Read the code and configuration too, through the GitHub MCP: only
  when an update needs a precise fact the data can't give (for example, which features use the
  failing service); otherwise leave the code to the responders. Never quote it in an update. Say
  where the code and the data disagree.
- **Keep the data manageable.** Start from totals and the top few items, and fetch detail only for
  what ranks highest. Say what you sampled and what you left out.
- **Suggestions are next steps.** Where you suggest something, say what to change, where (the file,
  monitor or document), who by role, roughly how big, and why, ranked. They're for the team to
  decide on.
- **A Mermaid diagram where it helps.** About 12 nodes at most, plain-word labels, never colour
  alone to carry meaning, and one sentence describing it for anyone who can't see it.

## Steps

**First, check what you can reach.** Confirm the Datadog and GitHub MCP servers respond, and see
which other servers are connected. If one this skill needs is missing, say what you can't do without
it, then stop or carry on with what you have, marking each assumption.

1. **Read the state:** what's affected, since when, what's being done, and what's confirmed versus
   suspected.
2. **Measure the impact** in terms people recognise: which features, roughly how many users or
   requests, and whether it's getting better.
3. **Check what was last said:** the last update for each audience, so the new one moves the story
   on and doesn't contradict it.
4. **Check the documentation:** the organisation's incident communication guidance and templates, if
   they exist. Note any gap (no customer template, no agreed cadence) for the output.
5. **Draft an update for each audience asked for:**
   - what's happening and what's affected, in one or two plain sentences;
   - what people can do meanwhile, if anything;
   - when the next update will come.
6. **At the end,** draft the closing summary: what happened, how long, what was affected, and where
   the follow-up will be shared.

## Output

Short drafts, one per audience, each ready to check and send:

1. Customers: what's affected, what to do, the next update time.
2. Support: what to tell people, and what not to promise.
3. The business and leaders: the impact, and any decision needed.
4. The closing summary, at the end.
5. Further reading: SRE book chapter 14 (Managing incidents); Managing incidents, session 2.

Where they add something, also:

- **A Mermaid diagram:** a timeline (Mermaid `timeline`) of the incident's key moments, for the
  closing summary only.
- **Next steps,** ranked: what, where, who by role, roughly how big, and why.
- **Documentation** to create or update, with an offer to draft it here.

## Before you hand it over

- [ ] No unconfirmed cause, no promised fix time, no blame.
- [ ] No internal names, systems or jargon in anything for customers.
- [ ] Each update says when the next one comes.
- [ ] Nothing was published: every draft is for a person to send.
- [ ] Nothing was written to any connected tool, and no secrets or personal data are quoted.
- [ ] Suggestions are ranked next steps; the code was read where it matters; any diagram is
      described; documentation gaps are named.
