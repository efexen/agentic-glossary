---
id: sandbox
term: Sandboxes & isolation
act: 3
altitude: Control
aliases:
  - execution sandbox
gloss: An execution boundary limits what running code can reach, even when the code misbehaves.
relations:
  - type: gates
    target: tools
  - type: contrasts_with
    target: permissions
visual:
  spatial_role: perimeter
  metaphor: double fence
  camera_move: close the network boundary
  avoid: worktree as security
---

## In the Running Story

Run the retry test with a fake inbox. Keep the real mail service out of reach.

## Nuance

Use a configured container or microVM with restricted mounts, network and credentials. A git worktree separates edits, not processes or secrets. Isolation depends on configuration.
