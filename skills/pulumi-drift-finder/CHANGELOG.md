# Changelog: pulumi-drift-finder

## 1.0.0

2026-11-28. First version: compares live Datadog monitors and SLOs with the Pulumi that defines
them, and classifies each as managed, drifted, prototype or missing. The scope narrows by team,
service, Pulumi resource type (include or exclude), Datadog kind, tag and name, in words or a
saved scope file.
