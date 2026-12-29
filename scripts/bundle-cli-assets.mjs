#!/usr/bin/env node
/**
 * Bundle registry JSON files, llms.txt, and modular AI skills directly into
 * packages/cli/dist/assets/ so @trungtien-org/inkwell-ui-cli works 100% standalone
 * outside the monorepo (including when installed from an npm tarball or run from /tmp).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const PUBLIC_R = path.join(ROOT, "apps", "web", "public", "r");
const PUBLIC_LLMS = path.join(ROOT, "apps", "web", "public", "llms.txt");
const SKILLS_DIR = path.join(ROOT, "skills");
const DEST_ASSETS = path.join(ROOT, "packages", "cli", "dist", "assets");

if (!fs.existsSync(path.join(PUBLIC_R, "registry.json"))) {
  console.error("[bundle-cli-assets] Missing apps/web/public/r/registry.json. Run npm run build:registry first.");
  process.exit(1);
}

fs.rmSync(DEST_ASSETS, { recursive: true, force: true });
fs.mkdirSync(DEST_ASSETS, { recursive: true });

fs.cpSync(PUBLIC_R, path.join(DEST_ASSETS, "r"), { recursive: true });
if (fs.existsSync(PUBLIC_LLMS)) {
  fs.copyFileSync(PUBLIC_LLMS, path.join(DEST_ASSETS, "llms.txt"));
}
if (fs.existsSync(SKILLS_DIR)) {
  fs.cpSync(SKILLS_DIR, path.join(DEST_ASSETS, "skills"), { recursive: true });
}

const rCount = fs.readdirSync(path.join(DEST_ASSETS, "r")).filter((f) => f.endsWith(".json")).length;
const skillsCatalog = JSON.parse(
  fs.readFileSync(path.join(DEST_ASSETS, "skills", "catalog.json"), "utf8"),
);
console.log(
  `[bundle-cli-assets] Bundled ${rCount} registry JSON files, llms.txt, and ${skillsCatalog.skills.length} AI skills into packages/cli/dist/assets/`,
);
