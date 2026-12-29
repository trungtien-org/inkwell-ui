#!/usr/bin/env node
/**
 * Inkwell UI Registry Integrity Verifier
 *
 * Enforces:
 * 1. Valid registry.json and matching per-item /r/<name>.json files
 * 2. 100% of registryDependencies are full HTTPS URLs pointing to /r/<dep>.json
 * 3. ZERO relative imports (../ or ./) inside any emitted .ts/.tsx registry file
 * 4. Every file specifies an explicit target path
 * 5. All referenced third-party packages exist in item.dependencies
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const REGISTRY_DIR = path.join(ROOT, "apps", "web", "public", "r");
const INDEX_PATH = path.join(REGISTRY_DIR, "registry.json");

if (!fs.existsSync(INDEX_PATH)) {
  console.error("[verify-registry-integrity] Missing registry.json");
  process.exit(1);
}

const index = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
const itemNames = new Set(index.items.map((i) => i.name));
const errors = [];

const relativeImportRe = /\b(?:from|import)\s+["'](\.\.?\/[^"']+)["']/g;
const thirdPartyRe = /\b(?:from|import)\s+["']([^"']+)["']/g;

for (const meta of index.items) {
  const itemPath = path.join(REGISTRY_DIR, `${meta.name}.json`);
  if (!fs.existsSync(itemPath)) {
    errors.push(`Missing JSON file for item "${meta.name}"`);
    continue;
  }
  const item = JSON.parse(fs.readFileSync(itemPath, "utf8"));

  // Check registryDependencies are 100% full HTTPS URLs and target exists
  for (const dep of item.registryDependencies ?? []) {
    if (!/^https:\/\/.+\/r\/[a-z0-9-]+\.json$/.test(dep)) {
      errors.push(`${meta.name}: registryDependency is not a full HTTPS /r/<slug>.json URL: "${dep}"`);
    } else {
      const slug = dep.slice(dep.lastIndexOf("/") + 1, -".json".length);
      if (!itemNames.has(slug)) {
        errors.push(`${meta.name}: registryDependency "${dep}" references unknown item "${slug}"`);
      }
    }
  }

  // Check files
  const declaredDeps = new Set(item.dependencies ?? []);
  for (const file of item.files ?? []) {
    if (!file.target) {
      errors.push(`${meta.name}: file "${file.path}" is missing explicit target`);
    }
    if (file.path.endsWith(".ts") || file.path.endsWith(".tsx")) {
      relativeImportRe.lastIndex = 0;
      let relMatch;
      while ((relMatch = relativeImportRe.exec(file.content || "")) !== null) {
        errors.push(`${meta.name} (${file.path}): forbidden relative import "${relMatch[1]}"`);
      }

      thirdPartyRe.lastIndex = 0;
      let pkgMatch;
      while ((pkgMatch = thirdPartyRe.exec(file.content || "")) !== null) {
        const spec = pkgMatch[1];
        if (
          spec.startsWith(".") ||
          spec.startsWith("@/") ||
          spec.startsWith("node:") ||
          spec === "react" ||
          spec === "react-dom" ||
          spec.startsWith("react/") ||
          spec.startsWith("react-dom/")
        ) {
          continue;
        }
        const pkg = spec.startsWith("@")
          ? spec.split("/").slice(0, 2).join("/")
          : spec.split("/")[0];
        if (!declaredDeps.has(pkg)) {
          errors.push(`${meta.name} (${file.path}): missing npm dependency "${pkg}"`);
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`[verify-registry-integrity] FAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 40)) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `[verify-registry-integrity] PASS: ${index.items.length} items verified (0 relative imports, 100% full-URL registryDependencies, all targets & npm deps valid)`,
);
