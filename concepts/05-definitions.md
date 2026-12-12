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

“Use fake data” is an instruction. The read tool takes a file path, but no file has been requested yet.

## Nuance

A schema advertises a tool and the arguments it accepts. Here read requires a path string. The model supplies an actual path in a later call. Neither instructions nor a schema enforce access policy.
