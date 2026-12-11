---
id: permissions
term: Permissions & safety gates
act: 3
altitude: Control
aliases:
  - auto-permission classifier
  - human-in-the-loop
gloss: Rules can block an action, a model can flag risk and a person can authorize an exception.
relations:
  - type: gates
    target: tools
  - type: uses
    target: harness
visual:
  spatial_role: junction
  metaphor: three distinct seals
  camera_move: split a decision into rule, estimate and approval
  avoid: one universal green light
---

## In the Running Story

Reading tests is allowed. Sending real mail is blocked; a fixture edit needs review.

## Nuance

A separate classifier can misjudge a request. Here a risk flag routes a permitted exception to a person; approval is scoped to that edit and cannot override a hard deny. Enforcement belongs in code.
