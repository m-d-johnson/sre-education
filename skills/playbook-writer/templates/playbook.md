# Playbook: {monitor name}

**Service:** {service} · **Pages:** {who, by role} · **Last reviewed:** {date}

## What it means

{One or two sentences: what's wrong for users when this fires.}

## 1. Check the impact (2 minutes)

- Open {dashboard link}. Is {metric} above {threshold}, and is it growing?
- If it has already recovered and isn't growing: note it, and stop here.

## 2. What changed? (3 minutes)

- Recent deploys: {where to look}
- Feature flags: {where to look}
- Traffic: {dashboard link}
- Known dependency problems: {where to look}

## 3. Mitigate

| If… | Do this | Check it worked | To undo |
| --- | --- | --- | --- |
| {a deploy in the last hour} | **(changes production)** {roll back: how} | {metric back below threshold} | {redeploy} |
| {flag {name} turned on recently} | **(changes production)** {turn it off: how} | {…} | {turn it on} |

Steps marked **(changes production)** need care: say what you did in the incident channel.

## 4. Escalate

- Not improving after 15 minutes, or users badly affected: {declare an incident: how}.
- Call {the secondary / the owning team, by role}: {how to reach them}.

## 5. Afterwards

- Note what you did, and when, in {where}.
- If users were affected: {when Ámbar writes a postmortem}.

## Gaps to fill

- {anything the skill couldn't find}
