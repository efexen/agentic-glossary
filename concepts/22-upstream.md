---
id: upstream
term: "Upstream: signal & specification"
act: 6
altitude: Factory
aliases:
  - issue triage
  - acceptance criteria
gloss: Before execution, someone turns a reported problem into a change with a clear acceptance condition.
relations:
  - type: triggers
    target: graph
  - type: uses
    target: curation
visual:
  spatial_role: origin
  metaphor: source reel
  camera_move: pan left from execution to evidence
  avoid: starting with code
---

## In the Running Story

A buyer reports two receipts for 1042. Support matches the timestamps to a retry.

## Nuance

Triage combines feedback with delivery telemetry. The specification requires one delivery after a lost acknowledgement within the provider’s deduplication window. Attach a redacted trace and the contract.
