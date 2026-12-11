---
id: context
term: Context window
act: 1
altitude: Call
aliases:
  - context length
gloss: A model can only work with the material that fits in one call.
relations:
  - type: contained_by
    target: harness
  - type: uses
    target: prompt
visual:
  spatial_role: boundary
  metaphor: finite writing desk
  camera_move: pull back to the edges
  avoid: infinite scroll
---

## In the Running Story

The prompt sits beside the mail worker code. Leave room for the answer.

## Nuance

The limit is measured in tokens, not files. Input and generated output must respect the model’s budget and any separate output cap.
