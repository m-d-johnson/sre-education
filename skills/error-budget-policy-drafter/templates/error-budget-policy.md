# Error budget policy: {service}

<!-- Drafted with the error-budget-policy-drafter skill. Until the team and its product manager
agree a choice, it stays a question: "Decide: …". Replace each {placeholder}. -->

**Between:** {the team} and {its product manager}. **Agreed:** {date}. **Review:** {date}.

**SLOs:** {each SLO: what it measures, target, window}.

## Why we have this policy

- To balance shipping features with keeping users happy, using a number we agreed in advance.
- To decide calmly, before an incident, what we'll do when reliability slips.

It isn't a punishment. Decide: {what always goes ahead, whatever the budget: for example, urgent
fixes and security changes}.

## What we do as the budget is spent

| Budget spent (over {window}) | What we've agreed to do | Who decides |
| --- | --- | --- |
| Less than {50%} | Ship as normal. | The team |
| {50%} or more | Decide: {for example, put the top reliability item in the next plan} | {role} |
| {75%} or more | Decide: {for example, pause risky or non-urgent releases} | {role} |
| All of it | Decide: {for example, focus on reliability until the budget recovers} | {role} |

**What the last {two quarters} say:** {how often each threshold would have been reached, and when}.

## Single large incidents

Decide: {for example, when one incident uses more than {20%} of the budget, we write a postmortem
with at least one high-priority action}.

## Exceptions

Decide: {how we count failures of dependencies, planned maintenance, and incidents outside our
control}.

## When we disagree

Decide: {who the team and product manager turn to if they can't agree}.

## How this compares

- **The organisation's SLO policy:** {where this follows it, and where it differs and why}.
- **Google's example policy** (SRE workbook, appendix B) was one of the options we considered.

## To set up once agreed

- [ ] {An alert or a dashboard marker at each threshold}
- [ ] {A check in the release process, if we agreed to pause releases}
- [ ] {A reminder for the review date}
- [ ] {A link to this policy from the service's README and SLO document}
