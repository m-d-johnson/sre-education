---
part: Close
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Make room in plans: aim for a first draft in an afternoon |
| **Engineering managers** | Agree the error budget policy with your product manager, from the wiki policy |
| **Software engineers** | Draft one SLO with the AI skill, prototype it, then put it in Pulumi |
| **Data engineers** | Start with one dataset's freshness, and follow the same steps |
| **SREs and platform engineers** | Review drafts when asked: ask questions, and leave the decision with the team |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.

The leaders' afternoon is a goal: nobody has measured it yet. TODO (maintainers): confirm how long this takes once a pilot team has done it.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Finish the SLI you drafted today. Ask the Ámbar AI skill for its last 30 days in Datadog and a suggested target, then show the draft to one teammate.</Callout>

<QrCode deck="sli-slo/session-2" />

<!--
This slide is only in session 2 of the 45-minute version. One small task, under an hour, on their own service. The invitation at the end is the bigger ask: this is the first step towards it.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What does a first SLO cover?" icon="i-carbon-help"><div v-click class="text-muted">One microservice, and only its own requests: the first step towards an SLI for each critical user journey.</div></Card>
<Card title="2. Why alert on burn rate, not on every error?" icon="i-carbon-help"><div v-click class="text-muted">You're paged only when the error budget is at real risk, so pages are fewer and all matter.</div></Card>
<Card title="3. Where does the final SLO live, and why?" icon="i-carbon-help"><div v-click class="text-muted">In Pulumi, by default: for review, history and easy recreation.</div></Card>
</div>

<!--
This slide is only in session 2 of the 45-minute version, in place of "Four things to remember". Ask each question, wait for answers, then reveal.

Then move to the invitation: one SLO for one service is this week's task. A week later, send the three questions again.
-->
