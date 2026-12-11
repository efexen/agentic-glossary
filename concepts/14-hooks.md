---
id: hooks
term: Hooks
act: 3
altitude: Control
aliases:
  - pre-commit hook
  - PostToolUse
gloss: A hook runs a configured action before or after a specific event.
relations:
  - type: triggers
    target: verification
  - type: contained_by
    target: engineering
visual:
  spatial_role: interceptor
  metaphor: trip wires
  camera_move: snap stops onto the action path
  avoid: promising perfect detection
---

## In the Running Story

After an edit, format the fixture. Before commit, scan for customer data.

## Nuance

A blocking hook must propagate failure and the harness must respect it. A deterministic trigger does not mean every scanner catches every mistake.
