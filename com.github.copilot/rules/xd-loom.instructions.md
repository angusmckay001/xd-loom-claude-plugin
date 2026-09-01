---
name: X/D Loom MCP routing
description: Use for requests containing an xdloom.com/d/ URL or asking to create, inspect, edit, render, or export an X/D Loom wiring diagram.
---

Route X/D Loom diagram work through the `xd-loom` MCP server instead of browser
automation. Read an existing diagram with `get_wiring_diagram` before editing,
then render only the final state after all requested writes succeed.
