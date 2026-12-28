#!/usr/bin/env node
/**
 * Inkwell UI 100% Live Showcase Coverage Verifier
 *
 * Ensures EVERY registry:ui and registry:block item in apps/web/public/r/registry.json
 * has a live interactive demo registered in apps/web/src/data/{ui,blocks}-showcase.tsx.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const REGISTRY_PATH = path.join(ROOT, "apps", "web", "public", "r", "registry.json");
const DATA_FILES = [
  path.join(ROOT, "apps", "web", "src", "data", "ui-showcase.tsx"),
  path.join(ROOT, "apps", "web", "src", "data", "blocks-showcase.tsx"),
];

if (!fs.existsSync(REGISTRY_PATH)) {
  console.error(`[verify-showcase-coverage] Missing ${REGISTRY_PATH}. Run npm run build:registry first.`);
  process.exit(1);
}

const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
const expectedItems = registry.items.filter(
  (i) => i.type === "registry:ui" || i.type === "registry:block",
);
const expectedSlugs = new Set(expectedItems.map((i) => i.name));

const showcasedSlugs = new Set();
const duplicates = [];

for (const file of DATA_FILES) {
  if (!fs.existsSync(file)) {
    console.error(`[verify-showcase-coverage] Missing showcase data file: ${file}`);
    process.exit(1);
  }
  const source = fs.readFileSync(file, "utf8");
  const slugRe = /slug:\s*"([^"]+)"/g;
  let match;
  while ((match = slugRe.exec(source)) !== null) {
    const slug = match[1];
    if (showcasedSlugs.has(slug)) duplicates.push(slug);
    showcasedSlugs.add(slug);
  }
}

const missing = Array.from(expectedSlugs).filter((s) => !showcasedSlugs.has(s)).sort();
const unknown = Array.from(showcasedSlugs).filter((s) => !expectedSlugs.has(s)).sort();

if (missing.length > 0 || unknown.length > 0 || duplicates.length > 0) {
  console.error("[verify-showcase-coverage] FAILED!");
  if (missing.length > 0) {
    console.error(`  Missing live demos (${missing.length}): ${missing.join(", ")}`);
  }
  if (unknown.length > 0) {
    console.error(`  Unknown/stale slugs (${unknown.length}): ${unknown.join(", ")}`);
  }
  if (duplicates.length > 0) {
    console.error(`  Duplicate slugs (${duplicates.length}): ${duplicates.join(", ")}`);
  }
  process.exit(1);
}

console.log(
  `[verify-showcase-coverage] PASS: ${showcasedSlugs.size}/${expectedSlugs.size} registry:ui + registry:block items live (100% coverage, 0 missing; total registry: ${registry.items.length} items)`,
);
