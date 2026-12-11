---
id: verification
term: Verification & evals
act: 5
altitude: Orchestration
aliases:
  - backpressure
  - LLM-as-a-judge
gloss: Checks return evidence that can stop a change or guide another attempt.
relations:
  - type: gates
    target: loops
  - type: returns_to
    target: graph
visual:
  spatial_role: measurement
  metaphor: counter and dial
  camera_move: split a count from a judgment
  avoid: judgment as proof
---

## In the Running Story

Drop the first acknowledgement. Count one delivery, then judge whether the test resembles a real failure.

## Nuance

A fixed assertion checks the observed count in this fixture. A model judge can critique realism but can disagree across runs. Neither proves production correctness.
