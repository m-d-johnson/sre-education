# Wheel of misfortune: {service}, {scenario in a few words}

> Facilitator pack. Sections marked **facilitator only** contain the answer: don't share them
> before the session. Numbers are illustrative, based on the service's real behaviour.

## Summary

| | |
| --- | --- |
| Service | {service} ({repository}) |
| Scenario | {one sentence, without the cause} |
| Length | {30 or 45} minutes: 5 setup, {15 to 25} play, 10 debrief |
| For | {new to on-call / experienced responders} |
| Practises | {for example: triage, declaring an incident, rolling back, communicating} |

## Evidence

What this scenario is based on, so the facilitator can check it:

- {Monitor, dashboard, SLO, pull request or event, with a link, and what it showed}
- Assumptions: {anything not confirmed in the data}
- To fill in: {Ámbar facts the skill couldn't find, such as severity levels or channels}

## Participant brief

Share this before the session.

- You're on call for {service}. It's {time and day}. You get the page below.
- Think out loud. Ask for any graph, log, dashboard or person you'd use in real life: the
  facilitator will tell you what you'd see.
- There's no wrong answer. This tests our playbooks and tools, not you.
- You can ask for help or hand over at any point, as you would for real.

## Facilitator only

### Ground truth

{What actually broke, when, and why it's plausible for this service.}

| Time | What happens in the system |
| --- | --- |
| T+0 | {first symptom} |
| T+{n} | {how it develops if nobody acts} |

### Scenario diagram

<!-- A Mermaid flowchart of the opening page, the reveals and the mitigation paths, with one
sentence describing it. Facilitator only: it gives the scenario away. -->

### Opening page

```text
{The alert, worded as the real monitor would word it}
```

### Reveal table

| If they ask for or do… | Show or say… | Real source |
| --- | --- | --- |
| {the error dashboard} | {what it would show} | {dashboard or query} |
| {recent deploys} | {what they'd find} | {deploy history} |

### Injects

| When | Inject |
| --- | --- |
| T+{5} | {a stakeholder asks for an update} |
| T+{10} | {a second alert, or the red herring} |

### Mitigation paths

| They try… | Result |
| --- | --- |
| {the right mitigation} | {recovery, and how they'd verify it} |
| {a plausible wrong move} | {what happens instead} |

### What good looks like

- **Triage:** {impact confirmed: how many users, growing or not}
- **Roles:** {an incident declared if needed; someone coordinating}
- **Communication:** {an update within N minutes, to the right place}
- **Mitigation:** {stop the impact before finding the cause}
- **Verification:** {how they'd know it's fixed}

### Timebox

Stop at {T+n} or when {condition}, whichever comes first.

## Debrief

Questions, in this order:

1. What went well?
2. Where did you have to guess, or look for something you couldn't find?
3. What would have made the first five minutes easier?
4. What would we change: in playbooks, dashboards, alerts or access?

Gaps this scenario was designed to expose:

- {for example: the playbook doesn't cover the dependency failing}

| Action | Owner | By |
| --- | --- | --- |
| | | |

## Further reading

- Google SRE book, chapter 28: [Accelerating SREs to On-Call and Beyond](https://sre.google/sre-book/accelerating-sre-on-call/)
- SRE education: Managing incidents, session 3, "Practising for incidents"
