---
id: graph
term: Graph engineering
act: 5
altitude: Orchestration
aliases:
  - workflow DAG
  - state machine
gloss: Code routes work between steps, reserving model calls for decisions that need judgment.
relations:
  - type: uses
    target: loops
  - type: uses
    target: verification
visual:
  spatial_role: network
  metaphor: branching rail
  camera_move: fork and rejoin around the run
  avoid: a model at every node
---

## In the Running Story

Run the retry test and a data scan in parallel. Join both results before review.

## Nuance

A directed acyclic graph can fan out and join. Add retry cycles with a state machine and explicit limits. The router need not be a model.
