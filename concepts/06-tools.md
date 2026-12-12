---
id: tools
term: Tool calls & the agentic loop
act: 2
altitude: Harness
aliases:
  - function calling
gloss: The model requests a file, the harness reads it and the returned code enters context for the next call.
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

Line 18 of receipts.py creates a new key inside the retry loop. We’re reading source, not running it.

## Nuance

This is an illustrated turn, not a live file read. The harness checks arguments and permissions before acting. The next model call can request another tool or reply. An error or budget limit can also end the loop.
