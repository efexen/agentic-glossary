---
id: loops
term: Loop engineering
act: 5
altitude: Orchestration
aliases:
  - bounded retry loop
gloss: An outer loop runs the agent, checks the change and retries within a budget.
relations:
  - type: uses
    target: harness
  - type: uses
    target: verification
visual:
  spatial_role: outer cycle
  metaphor: ratchet
  camera_move: shrink the whole harness into one run
  avoid: retry forever
---

## In the Running Story

The first patch still sends twice. Feed the failure back for another attempt.

## Nuance

Unlike a tool turn, this loop can start a fresh agent run. Stop on success, a hard error or the attempt limit; escalate unresolved failures.
