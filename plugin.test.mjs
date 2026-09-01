import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import test from "node:test";

const currentRoot = new URL("./", import.meta.url);
const packageRoot = existsSync(new URL("plugin.json", currentRoot))
  ? currentRoot
  : new URL("../", import.meta.url);

async function json(path) {
  return JSON.parse(await readFile(new URL(path, packageRoot), "utf8"));
}

test("public package exposes one production connector through the canonical manifest", async () => {
  const [plugin, mcp, claude, claudeMcp, codex, skill] = await Promise.all([
    json("plugin.json"),
    json("mcp.json"),
    json(".claude-plugin/plugin.json"),
    json(".mcp.json"),
    json(".codex-plugin/plugin.json"),
    readFile(new URL("skills/wiring-diagrams/SKILL.md", packageRoot), "utf8"),
  ]);

  assert.equal(plugin.name, "xd-loom");
  assert.equal(plugin.version, claude.version);
  assert.equal(plugin.version, codex.version);
  assert.equal(
    plugin.repository,
    "https://github.com/angusmckay001/xd-loom-agent-plugin"
  );
  assert.equal(plugin.license, "LicenseRef-XDLoom-Proprietary");
  assert.deepEqual(mcp.mcpServers, {
    "xd-loom": {
      type: "streamable-http",
      url: "https://xdloom.com/api/mcp",
    },
  });
  assert.deepEqual(claudeMcp, {
    mcpServers: {
      "xd-loom": {
        type: "http",
        url: "https://xdloom.com/api/mcp",
      },
    },
  });
  assert.match(skill, /get_wiring_diagram/);
  assert.match(skill, /edit_wiring_diagram/);
  assert.match(skill, /render_wiring_diagram` exactly once/);
  assert.equal(
    existsSync(
      new URL("com.github.copilot/agents/xd-loom.agent.md", packageRoot)
    ),
    true
  );
  assert.equal(
    existsSync(
      new URL(
        "com.github.copilot/rules/xd-loom.instructions.md",
        packageRoot
      )
    ),
    true
  );
  assert.equal(existsSync(new URL("assets/icon.png", packageRoot)), true);
});
