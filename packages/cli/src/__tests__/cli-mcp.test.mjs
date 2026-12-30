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

describe("@trungtien-org/inkwell-ui-cli & standalone MCP server", () => {
  it("lists 114+ registry items and 8 skills completely OUTSIDE the monorepo (cwd = os.tmpdir())", () => {
    const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), "inkwell-outside-"));
    try {
      const listRes = spawnSync(process.execPath, [CLI_BIN, "list"], {
        cwd: outsideDir,
        encoding: "utf8",
      });
      assert.equal(listRes.status, 0, listRes.stderr);
      assert.match(listRes.stdout, /Inkwell UI Registry v2\.4\.0/);
      assert.match(listRes.stdout, /template-sumi-dev/);
      assert.match(listRes.stdout, /woodblock-seal/);

      const skillRes = spawnSync(process.execPath, [CLI_BIN, "skill", "list"], {
        cwd: outsideDir,
        encoding: "utf8",
      });
      assert.equal(skillRes.status, 0, skillRes.stderr);
      assert.match(skillRes.stdout, /Inkwell UI AI Skills v2\.4\.0 \(8\)/);
      assert.match(skillRes.stdout, /ink-dong-ho-woodblock/);
    } finally {
      fs.rmSync(outsideDir, { recursive: true, force: true });
    }
  });

  it("initializes components.json, installs woodblock-seal + deps, and runs diff outside monorepo", () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "inkwell-cli-test-"));
    try {
      const initRes = spawnSync(process.execPath, [CLI_BIN, "init", "--cwd", tmp], {
        cwd: tmp,
        encoding: "utf8",
      });
      assert.equal(initRes.status, 0, initRes.stderr);
      assert.ok(fs.existsSync(path.join(tmp, "components.json")));

      const addRes = spawnSync(
        process.execPath,
        [CLI_BIN, "add", "woodblock-seal", "--cwd", tmp],
        { cwd: tmp, encoding: "utf8" },
      );
      assert.equal(addRes.status, 0, addRes.stderr);
      const sealFile = path.join(tmp, "src/components/ui/inkwell/woodblock-seal.tsx");
      assert.ok(fs.existsSync(sealFile), `Expected ${sealFile} to exist`);
      assert.ok(fs.existsSync(path.join(tmp, "src/lib/inkwell/inkwell-provider.tsx")));
      assert.ok(fs.existsSync(path.join(tmp, "src/styles/inkwell.css")));

      const diffClean = spawnSync(
        process.execPath,
        [CLI_BIN, "diff", "woodblock-seal", "--cwd", tmp],
        { cwd: tmp, encoding: "utf8" },
      );
      assert.equal(diffClean.status, 0, diffClean.stderr);
      assert.match(diffClean.stdout, /\[up-to-date\] woodblock-seal/);

      fs.appendFileSync(sealFile, "\n// local customization\n", "utf8");
      const diffMod = spawnSync(
        process.execPath,
        [CLI_BIN, "diff", "woodblock-seal", "--cwd", tmp],
        { cwd: tmp, encoding: "utf8" },
      );
      assert.equal(diffMod.status, 0, diffMod.stderr);
      assert.match(diffMod.stdout, /\[modified\]\s+woodblock-seal/);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it("responds to JSON-RPC MCP tools completely OUTSIDE the monorepo (cwd = os.tmpdir())", () => {
    const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), "inkwell-mcp-outside-"));
    try {
      const input =
        [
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
            params: { name: "search_components", arguments: { query: "sumi" } },
          }),
          JSON.stringify({
            jsonrpc: "2.0",
            id: 5,
            method: "tools/call",
            params: { name: "list_components", arguments: { type: "all" } },
          }),
          JSON.stringify({
            jsonrpc: "2.0",
            id: 6,
            method: "tools/call",
            params: { name: "list_skills", arguments: {} },
          }),
        ].join("\n") + "\n";

      const res = spawnSync(process.execPath, [CLI_BIN, "mcp"], {
        cwd: outsideDir,
        input,
        encoding: "utf8",
      });
      assert.equal(res.status, 0, res.stderr);

      const lines = res.stdout.trim().split("\n").map((l) => JSON.parse(l));
      assert.equal(lines.length, 6);
      assert.equal(lines[0].result.serverInfo.name, "inkwell-ui-mcp");
      assert.equal(lines[0].result.serverInfo.version, "2.4.0");
      assert.ok(lines[1].result.tools.length >= 8);
      assert.match(lines[2].result.content[0].text, /limestone/i);
      assert.match(lines[3].result.content[0].text, /template-sumi-dev/);

      const listed = JSON.parse(lines[4].result.content[0].text);
      assert.ok(listed.count >= 114, `Expected >=114 registry items, got ${listed.count}`);

      const skills = JSON.parse(lines[5].result.content[0].text);
      assert.equal(skills.skills.length, 8, `Expected 8 skills outside repo, got ${skills.skills.length}`);
    } finally {
      fs.rmSync(outsideDir, { recursive: true, force: true });
    }
  });
});
