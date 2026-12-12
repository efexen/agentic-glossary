---
id: factories
term: Light & dark factories
act: 6
altitude: Factory
aliases:
  - lights-out software delivery
gloss: People can approve individual changes or design the rules that let routine changes flow unattended.
relations:
  - type: uses
    target: upstream
  - type: uses
    target: downstream
visual:
  spatial_role: whole
  metaphor: closed circuit
  camera_move: pull back and move people from line to oversight
  avoid: zero accountability
---

## In the Running Story

One team reviews this retry patch. Another preapproves the path and investigates exceptions.

## Nuance

In a light factory, people may sign off on intent, diffs and releases. A dark path can run from signal to observation without per-change approval. Humans still own policy, monitoring, rollback and incidents.
