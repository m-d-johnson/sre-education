---
part: Wrap-up
---

# What this means for you

<div>

| Your role | One thing to take away |
|---|---|
| **Leaders** | Ask "how would we know if it got worse?": SLOs are the answer |
| **Engineering managers** | The error budget is your tool for features-versus-reliability decisions |
| **Software engineers** | Pick the service you'd start with, and what its users notice when it breaks |
| **Data engineers** | Freshness and completeness are SLIs too: the same method works for pipelines |
| **SREs and platform engineers** | Be ready to help teams choose their first SLI: that's where most go wrong |

</div>

<!--
One line per role. Don't read them all: ask people to find their own row, then invite one or two volunteers from different roles to say what they'll do first. About a minute.
-->

---

# Try it this week

<Callout kind="key" title="Your turn">Pick the service you'd start with. Which failure would its users notice first? Ask the Ámbar AI skill (through the Datadog MCP) for its success rate over the last 30 days. Is that good enough?</Callout>

<div class="mt-6 text-muted">
Bring the answer to session 2: it's step 1 of setting up your first SLO.
</div>

<QrCode deck="sli-slo/session-1" />

<!--
This slide is only in session 1 of the 45-minute version. Its task should take under an hour. The guess-then-check habit matters more than the exact number.

If someone hasn't set up the Datadog MCP, they can read the numbers off an APM dashboard instead.
-->

---

# Check yourself

<div class="grid gap-3 mt-2">
<Card title="1. What is an SLI, as a formula?" icon="i-carbon-help"><div v-click class="text-muted">Good events ÷ valid events, measured the way users feel it.</div></Card>
<Card title="2. Why isn't 100% the right target?" icon="i-carbon-help"><div v-click class="text-muted">Each nine costs more and slows change, and past a point users can't tell the difference.</div></Card>
<Card title="3. What is the error budget for?" icon="i-carbon-help"><div v-click class="text-muted">Spending: on releases and experiments. When it runs low, the focus moves to reliability.</div></Card>
</div>

<!--
This slide is only in session 1 of the 45-minute version. Ask each question, wait for answers from the room, then reveal. Recalling an answer fixes it far better than hearing it again.

Then say: session 2 shows how to set one up, step by step, with the tools doing the legwork. A week later, send the three questions again.
-->
