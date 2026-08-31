# X/D Loom plugin for Claude

Create, inspect, safely edit, render, and export automotive wiring diagrams in
X/D Loom from Claude. This plugin connects Claude to X/D Loom's hosted MCP
server and adds workflow guidance for reliable diagram changes.

All tools connect to:

```text
https://xdloom.com/api/mcp
```

Authentication uses X/D Loom's OAuth consent flow. This repository contains no
client secret, bearer token, diagram data, application source, or backend
source.

## Development

From the parent directory:

```sh
node --test xd-loom-claude-plugin/plugin.test.mjs
claude plugin validate xd-loom-claude-plugin --strict
claude --plugin-dir ./xd-loom-claude-plugin
```

Open `/mcp` in Claude Code to authenticate. Run `/reload-plugins` after changing
the manifest or skill.

## Source and releases

This repository is an automatically published projection of X/D Loom's private
monorepo. Only the Claude manifest, remote connector reference, diagram skill,
tests, documentation, and license are published here.

Official releases are written by the private repository's GitHub Actions deploy
key. Pull requests are welcome for discussion, but changes must be applied to
the canonical source before the next automated publication or they will be
replaced.

## License

This plugin is proprietary software distributed under the included X/D Loom
Plugin License Agreement. X/D Loom's Terms of Service and Privacy Policy also
apply:

- https://xdloom.com/terms-of-service
- https://xdloom.com/privacy-policy
