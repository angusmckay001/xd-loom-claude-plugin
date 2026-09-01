# X/D Loom Agent Plugin

Create, inspect, safely edit, render, and export automotive wiring diagrams in
X/D Loom from compatible AI coding agents. The plugin connects to X/D Loom's
hosted MCP server and includes workflow guidance for reliable diagram changes.

All tools connect to:

```text
https://xdloom.com/api/mcp
```

Authentication uses X/D Loom's OAuth consent flow. This repository contains no
client secret, bearer token, diagram data, application source, or backend
source.

## Included

- An Agent Plugins 1.0 manifest and Streamable HTTP MCP configuration.
- A wiring-diagrams skill for safe create, read, edit, render, and export flows.
- GitHub Copilot agent and routing instructions for VS Code and Copilot hosts.
- Compatibility metadata for Claude and Codex plugin hosts.

## Installation

In VS Code, run **Chat: Install Plugin From Source** and enter:

```text
https://github.com/angusmckay001/xd-loom-agent-plugin
```

After installation, start the X/D Loom MCP server and complete the OAuth flow
when your agent asks you to authenticate. An X/D Loom account is required;
available service features depend on that account's plan.

## Development

```sh
node --test plugin.test.mjs
claude plugin validate . --strict
```

## Source and releases

This repository is an automatically published projection of X/D Loom's private
monorepo. Only the portable plugin manifests, client compatibility metadata,
remote connector reference, diagram skill, tests, documentation, assets, and
licence are published here.

Official releases are written by the private repository's GitHub Actions deploy
key. Direct changes to this generated repository will be replaced by the next
automated publication.

## Licence

This plugin is proprietary software distributed under the included X/D Loom
Plugin Licence Agreement. X/D Loom's Terms of Service and Privacy Policy also
apply:

- https://xdloom.com/terms-of-service
- https://xdloom.com/privacy-policy
