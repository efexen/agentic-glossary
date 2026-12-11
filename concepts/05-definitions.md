---
id: definitions
term: System prompt & tool definitions
act: 2
altitude: Harness
aliases:
  - system message
  - tool schema
gloss: Instructions set priorities; tool descriptions tell the model which actions it can request.
relations:
  - type: contained_by
    target: context
  - type: uses
    target: harness
visual:
  spatial_role: insert
  metaphor: two index slips
  camera_move: slide rules and signatures into the prefix
  avoid: depicting policy enforcement
---

## In the Running Story

Keep customer data out of tests. Offer file reads and a test runner.

## Nuance

A tool definition names an operation and describes its arguments. Stable definitions and instructions can sit early for reuse. Neither constitutes enforcement.
