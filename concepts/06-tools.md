---
id: tools
term: Tool calls & the agentic loop
act: 2
altitude: Harness
aliases:
  - function calling
gloss: The model requests an action, the harness runs it and the result feeds the next call.
relations:
  - type: uses
    target: definitions
  - type: returns_to
    target: context
visual:
  spatial_role: cycle
  metaphor: return track
  camera_move: trace a request out and a result back
  avoid: unbounded autonomy
---

## In the Running Story

Read the retry handler. Its output shows a fresh key on every attempt.

## Nuance

The harness validates arguments and checks permissions before execution. It appends the result to the next input. The loop can also stop with a reply, error or budget limit.
