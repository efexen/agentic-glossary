---
id: engineering
term: Harness engineering
act: 3
altitude: Control
aliases:
  - agent environment design
gloss: Design the working environment so the agent has a reliable path to a good result.
relations:
  - type: uses
    target: hooks
  - type: uses
    target: sandbox
visual:
  spatial_role: assembly
  metaphor: fitted jig
  camera_move: lock fixtures around the call
  avoid: more prose
---

## In the Running Story

Supply a fake inbox and a controllable clock. Make the retry reproducible without waiting.

## Nuance

Tool design, scoped permissions, hooks and useful error messages change what actions are possible. A longer prompt alone cannot make time deterministic.
