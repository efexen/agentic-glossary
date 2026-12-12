---
id: upstream
term: "Upstream: signal & intent"
act: 6
altitude: Factory
aliases:
  - issue triage
  - acceptance criteria
gloss: Intent states the outcome we want, the constraints we must respect and how we’ll recognize success.
relations:
  - type: triggers
    target: graph
  - type: uses
    target: curation
visual:
  spatial_role: origin
  metaphor: a report beside a statement of intent
  camera_move: pan left from execution to evidence
  avoid: starting with code
---

## In the Running Story

A buyer reports two receipts for 1042. After a lost acknowledgement, retry within the provider’s window and count one delivery.

## Nuance

Triage matches the report to a retry. Intent is to deliver the receipt once without suppressing other messages. A specification can express that intent as acceptance criteria: replay the lost acknowledgement within the provider’s deduplication window and observe one delivery. Intent need not be an executable test.
