---
id: mcp
term: Model Context Protocol
act: 2
altitude: Harness
aliases:
  - MCP
gloss: A shared protocol connects a host to servers offering tools, resources and prompts.
relations:
  - type: uses
    target: tools
  - type: contained_by
    target: harness
visual:
  spatial_role: connector
  metaphor: matched sockets
  camera_move: dock a documentation feed
  avoid: implying trust
---

## In the Running Story

The harness finds the mail provider’s documentation. A retry must reuse the original key.

## Nuance

An MCP client inside the host speaks to a server. Discovery does not establish trust, and returned text is not a new source of authority.
