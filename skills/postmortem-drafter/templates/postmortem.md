# Postmortem: {service}, {what users experienced}, {date}

> Draft by the postmortem-drafter skill, for the team to review and own. Items marked
> *(inferred)* weren't seen directly in the data: confirm or correct them.

## Summary

{Two or three sentences: what happened, the impact, and how it was resolved.}

## Impact

| | |
| --- | --- |
| Who was affected | {users, callers or teams} |
| What they experienced | {errors, slowness, missing or wrong data} |
| Duration | {first symptom to resolution} |
| Scale | {requests, users or records affected} |
| Error budget used | {share of the SLO's budget, if it has one} |

## Timeline

<!-- A Mermaid timeline of the key times goes here, with one sentence describing it. -->

All times {timezone}.

| Time | What happened | Source |
| --- | --- | --- |
| {hh:mm} | {first symptom} | {metric or monitor} |
| {hh:mm} | {detected: how} | {monitor or report} |
| {hh:mm} | {mitigated: what was done} | {deploy, flag or event} |
| {hh:mm} | {resolved} | {metric} |

Key times: first symptom {t}, detected {t}, mitigated {t}, resolved {t}.

## Contributing factors

- **{Factor}:** {what about the system allowed it} *(seen in {source} / inferred)*

## What went well

- {What helped detection, response or recovery}

## Where we got lucky

- {What could have made it worse, and didn't}

## Action items

| Action | Type | Suggested owner | Priority |
| --- | --- | --- | --- |
| {specific action someone could start tomorrow} | Prevent / Detect / Mitigate | {role} | {by risk to users} |

## Questions for the postmortem meeting

1. {What the data couldn't answer}

## Evidence and gaps

- Read: {monitors, dashboards, events, pull requests, notes}
- Couldn't find: {for example: Ámbar's severity levels, or where the team publishes postmortems}
