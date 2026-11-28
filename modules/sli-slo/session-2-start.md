---
---

# What you'll be able to do

<v-clicks>

- Choose an SLI for one microservice, and define its good and valid events
- Set a target from real data, not from what sounds impressive
- Turn a prototype into an SLO and alerts managed in Pulumi, with the tools doing the legwork
- Agree an error budget policy with your product manager

</v-clicks>

<!--
This slide is only in session 2 of the 45-minute version. Read the objectives out, and come back to them in "Check yourself".
-->

---

# The next 45 minutes

<div class="text-sm">

| Segment | Minutes |
|---|---|
| Recall, then predict | 3 |
| Steps 1–2 · From service to SLI | 12 |
| Your turn: draft an SLI | 5 |
| Steps 3–7 · Target, Pulumi, alerts, policy | 11 |
| What this means for you, try it this week, check yourself, and the invitation | 6 |
| Questions | 6 |

</div>

<OurCommitments compact />

<NotGoogle compact />

<!--
This slide is only in session 2 of the 45-minute version. Point at "How we'll work with you": every default in this session comes with its reason, and the tools do most of the work.
-->

---

# Recall, then predict

<Activity minutes="3" kind="predict" title="Two quick ones">First, explain an error budget to the person next to you, in one sentence. Then: for a quote service, which SLI would you set first?</Activity>

<div class="grid grid-cols-4 gap-3 mt-4 text-sm">
<Card title="CPU usage" icon="i-carbon-meter" tone="muted" />
<Card title="Pods up" icon="i-carbon-container-services" tone="muted" />
<Card title="Quotes answered, without error, in time" icon="i-carbon-user-multiple" tone="muted" />
<Card title="Number of deploys" icon="i-carbon-deploy" tone="muted" />
</div>

<div v-click class="mt-5 text-center text-lg">The third: <b>measure what users feel.</b> The others describe machines, not users.</div>

<!--
This slide is only in session 2 of the 45-minute version.

The recall comes first: give pairs 30 seconds to explain an error budget, then ask one pair to say theirs. Recalling it fixes it far better than hearing it again.

Then take a vote on the SLI. Most rooms pick the third, and that's the point to confirm: CPU and pods can look healthy while users get errors, and the reverse. The rest of the session turns that answer into a real SLO.
-->
