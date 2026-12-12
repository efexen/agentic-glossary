---
id: engineering
term: Harness engineering
act: 3
altitude: Control
aliases:
  - agent environment design
gloss: Design the tools and test environment to shape what the agent can do and what feedback it gets.
relations:
  - type: uses
    target: hooks
  - type: uses
    target: sandbox
visual:
  spatial_role: assembly
  metaphor: a test clock and a private letterbox
  camera_move: follow a simulated timeout out and the delivery count back
  avoid: more prose
---

## In the Running Story

The test inbox got the email but the acknowledgement was lost. Advance the clock to trigger a retry without waiting.

## Nuance

Instead of asking the agent to be careful in a longer prompt, expose a clock it can advance and an inbox it can count. Replace the live sender with a fake and block real network access separately. A git worktree separates edits, not processes or secrets.
