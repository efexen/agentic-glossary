---
id: compaction
term: Context bloat & compaction
act: 3
altitude: Control
aliases:
  - context summarization
gloss: When history crowds the window, a summary can replace older turns to make room.
relations:
  - type: uses
    target: context
  - type: contrasts_with
    target: caching
visual:
  spatial_role: compression
  metaphor: concertina
  camera_move: fold traces into a checkpoint
  avoid: lossless compression
---

## In the Running Story

Retry traces fill the desk. Keep the lost acknowledgement and discard repeated lines.

## Nuance

A harness may compact near a threshold, on request or before a large next call. Summaries can omit evidence. Rewriting history may lose cache hits from the first changed token; an unchanged beginning can still match.
