## Feature Flags and Kill Switches

Feature flags and kill switches that can be used to disable specific functionality without a full rollback or restart. These are often the fastest mitigation available.

| Flag / Switch | Platform | What it Does | Safe to Toggle Mid-Incident? |
|--------------|----------|-------------|------------------------------|
| `[e.g. DISABLE_SOLAR_FLARE_PROCESSING]` | `[e.g. LaunchDarkly]` | `[e.g. Disables the solar flare processing pipeline]` | `[Yes/No — and why]` |
| `[e.g. MOON_FALLBACK_ENABLED]` | `[e.g. LaunchDarkly]` | `[e.g. Routes light requests to the moon service]` | `[Yes/No]` |

**How to toggle a feature flag:**

1. `[Step 1 — e.g. Navigate to LaunchDarkly at this URL]`
2. `[Step 2 — e.g. Select the production environment]`
3. `[Step 3 — e.g. Toggle the flag and confirm]`

**Things to be aware of:**

* `[e.g. Flag changes take up to 30 seconds to propagate]`
* `[e.g. Some flags require a service restart to take effect — these are marked in the table above]`
