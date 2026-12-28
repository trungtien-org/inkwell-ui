import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../../../..");
const CLI_BIN = path.join(ROOT, "packages/cli/dist/index.js");

describe("@inkwell-ui/cli & MCP server", () => {
  it("lists skills via CLI", () => {
    const res = spawnSync(process.execPath, [CLI_BIN, "skill", "list"], {
      cwd: ROOT,
      encoding: "utf8",
    });
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /ink-dong-ho-woodblock/);
    assert.match(res.stdout, /inkwell-ui/);
  });

  it("initializes components.json and installs a registry item from local registry", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "inkwell-cli-test-"));
    const localReg = path.join(ROOT, "apps/web/public/r");

    const initRes = spawnSync(
      process.execPath,
      [CLI_BIN, "init", "--cwd", tmp, "--registry", localReg],
      { cwd: ROOT, encoding: "utf8" },
    );
    assert.equal(initRes.status, 0, initRes.stderr);
    assert.ok(fs.existsSync(path.join(tmp, "components.json")));

    const addRes = spawnSync(
      process.execPath,
      [CLI_BIN, "add", "woodblock-seal", "--cwd", tmp, "--registry", localReg],
      { cwd: ROOT, encoding: "utf8" },
    );
    assert.equal(addRes.status, 0, addRes.stderr);
    assert.ok(fs.existsSync(path.join(tmp, "src/components/inkwell-ui/blocks/woodblock-seal.tsx")));
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  it("responds to JSON-RPC MCP initialize, tools/list, and tools/call", () => {
    const input = [
      JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
      JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }),
      JSON.stringify({
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: { name: "list_themes_and_tokens", arguments: {} },
      }),
      JSON.stringify({
        jsonrpc: "2.0",
        id: 4,
        method: "tools/call",
        params: { name: "search_components", arguments: { query: "woodblock" } },
      }),
      JSON.stringify({
        jsonrpc: "2.0",
        id: 5,
        method: "tools/call",
        params: { name: "list_components", arguments: { type: "all" } },
      }),
    ].join("\n") + "\n";

    const res = spawnSync(process.execPath, [CLI_BIN, "mcp"], {
      cwd: ROOT,
      input,
      encoding: "utf8",
    });
    assert.equal(res.status, 0, res.stderr);

    const lines = res.stdout.trim().split("\n").map((l) => JSON.parse(l));
    assert.equal(lines.length, 5);
    assert.equal(lines[0].result.serverInfo.name, "inkwell-ui-mcp");
    assert.ok(lines[1].result.tools.length >= 8);
    assert.match(lines[2].result.content[0].text, /woodblock/);
    assert.match(lines[3].result.content[0].text, /woodblock-seal/);
    const listed = JSON.parse(lines[4].result.content[0].text);
    assert.ok(listed.count >= 98, `Expected >=98 registry items, got ${listed.count}`);
  });
});
