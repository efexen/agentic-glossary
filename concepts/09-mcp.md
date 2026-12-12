---
id: mcp
term: Model Context Protocol
act: 2
altitude: Harness
aliases:
  - MCP
gloss: MCP gives the harness a standard way to request tools or data from external servers.
relations:
  - type: uses
    target: tools
  - type: contained_by
    target: harness
visual:
  spatial_role: connector
  metaphor: an exchange with a reference library
  camera_move: follow a request to the docs server and the excerpt back
  avoid: implying trust
---

## In the Running Story

The harness requests the provider’s retry rules. The docs say to reuse the original key.

## Nuance

An MCP client in the harness sends requests to a server that exposes resources, tools or prompts. The protocol defines the exchange; it doesn’t run the tool or grant access. Treat returned text as evidence, not authority.
