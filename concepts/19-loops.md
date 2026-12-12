---
id: loops
term: Loop engineering
act: 5
altitude: Orchestration
aliases:
  - bounded retry loop
  - human-directed loop
  - scheduled polling
  - event-driven routine
gloss: An outer loop decides when to start another agent run, using evidence from outside the agent’s own tool calls.
patterns:
  - name: Goal
    trigger: One receipt on retry
    input: Trace + code
    work: Agent run 1/3
    check: Inbox test
    repeat: Reuse key and retry
    stop: Stop at 3 tries or 5 min · Ask if stuck
  - name: Manual
    trigger: You request a patch
    input: Your prompt
    work: One agent run
    check: You inspect
    repeat: You request changes
    stop: Stop when you accept or cancel
    example: You inspect the fake inbox after each patch. Only your next instruction starts another run.
    caption: Human-directed turns
  - name: Timer
    trigger: Every five minutes
    input: Latest logs
    work: Poll once
    check: Mail log
    repeat: Wait for next tick
    stop: End each poll · Cancel timer to stop
    example: Each tick checks for duplicates and reports the count. A timer can start a bounded fix but doesn’t solve it.
    caption: Scheduled polling
  - name: Event
    trigger: A duplicate alert arrives
    input: Alert + logs
    work: Triage once
    check: Mail log
    repeat: Wait for a new alert
    stop: File or escalate · Disable to stop
    example: Each new alert starts a case without a prompt. The task ends with a report or escalation; the listener stays on.
    caption: Event-driven routine
relations:
  - type: uses
    target: harness
  - type: uses
    target: verification
  - type: contrasts_with
    target: tools
visual:
  spatial_role: outer cycle
  metaphor: a notebook run and a separate delivery tally
  camera_move: shrink the harness into one run and return evidence to the next
  avoid: retry forever
---

## In the Running Story

An independent test counts deliveries after a lost acknowledgement. Two means revise the patch; one sends it to review.

## Nuance

Inside one run the model may request many tools. Outside it, assemble the goal, patch and latest failure for each attempt. Stop on the agreed count, a hard error, three tries or five minutes. Escalate unresolved failures or repeated attempts with no progress. A passing fixture or confident transcript doesn’t prove quality; people still review the change. A timer can launch a goal loop with its own limits.
