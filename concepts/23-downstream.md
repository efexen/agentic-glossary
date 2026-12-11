---
id: downstream
term: "Downstream: release & observation"
act: 6
altitude: Factory
aliases:
  - CI/CD
  - canary rollout
gloss: After execution, verify the change, release it gradually and watch what happens to real deliveries.
relations:
  - type: uses
    target: verification
  - type: returns_to
    target: upstream
visual:
  spatial_role: outlet
  metaphor: pulse recorder
  camera_move: pan right to a live trace
  avoid: deploy as finish line
---

## In the Running Story

CI passes and a small cohort gets the fix. Watch duplicates and missing receipts.

## Nuance

Run integration checks and evals before a canary. Compare delivery rates against a baseline, pause or roll back on regression, and feed production evidence into triage.
