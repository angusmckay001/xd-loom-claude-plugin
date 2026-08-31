import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import test from "node:test";

const currentRoot = new URL("./", import.meta.url);
const packageRoot = existsSync(new URL(".claude-plugin/plugin.json", currentRoot))
  ? currentRoot
  : new URL("../", import.meta.url);

async function json(path) {
  return JSON.parse(await readFile(new URL(path, packageRoot), "utf8"));
}

test("public Claude package uses the production X/D Loom connector", async () => {
  const [manifest, mcp, skill] = await Promise.all([
    json(".claude-plugin/plugin.json"),
    json(".mcp.json"),
    readFile(new URL("skills/wiring-diagrams/SKILL.md", packageRoot), "utf8"),
  ]);

  assert.equal(manifest.name, "xd-loom");
  assert.equal(
    manifest.repository,
    "https://github.com/angusmckay001/xd-loom-claude-plugin"
  );
  assert.deepEqual(mcp, {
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
});
