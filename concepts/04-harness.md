---
id: harness
term: Harness
act: 2
altitude: Harness
aliases:
  - agent runtime
gloss: Software surrounds the model, assembles each call and carries out permitted actions.
relations:
  - type: contained_by
    target: graph
  - type: uses
    target: context
visual:
  spatial_role: enclosure
  metaphor: lathed instrument case
  camera_move: reveal the casing
  avoid: giving the model a shell
---

## In the Running Story

The model asks for the receipt service code. The harness opens receipts.py.

## Nuance

The model proposes an action as data. The runtime owns credentials, policy, execution and the decision to call the model again.
