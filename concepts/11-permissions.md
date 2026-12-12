---
id: permissions
term: Permissions & safety gates
act: 3
altitude: Control
aliases:
  - auto-permission classifier
  - human-in-the-loop
gloss: Fixed rules allow or deny actions; optional automatic approval uses a risk estimate to decide when to ask someone.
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

A separate, faster model estimates risk for a fixture edit. Policy allows low risk and sends uncertainty to a person.

## Nuance

Some harnesses use a smaller model to estimate how a proposed action fits policy. It can be wrong. Policy code decides whether to approve or escalate; the estimate itself grants nothing. A human can approve just this edit, never override the mail ban. A sandbox separately limits execution.
