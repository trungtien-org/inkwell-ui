#!/usr/bin/env node
/**
 * Inkwell UI Registry & llms.txt Generator
 *
 * Scans packages/ui/src/components/*.tsx and packages/ui/src/blocks/*.tsx for @registry
 * JSDoc pragmas, combines them with core base items (inkwell-styles, inkwell-provider,
 * ink-icons), and emits shadcn-compatible JSON files plus llms.txt into apps/web/public/.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const UI_SRC = path.join(ROOT, "packages", "ui", "src");
const PUBLIC_DIR = path.join(ROOT, "apps", "web", "public");
const REGISTRY_DIR = path.join(PUBLIC_DIR, "r");

const ITEM_SCHEMA = "https://ui.shadcn.com/schema/registry-item.json";
const REGISTRY_SCHEMA = "https://ui.shadcn.com/schema/registry.json";

const DEFAULT_BASE_URL = (
  process.env.INKWELL_REGISTRY_BASE_URL ||
  "https://trungtien-org.github.io/inkwell-ui"
).replace(/\/+$/, "");

function parseRegistryPragma(source) {
  const blockMatch = source.match(/\/\*\*[\s\S]*?@registry([\s\S]*?)\*\//);
  if (!blockMatch) return null;
  const body = blockMatch[1];
  const attrs = {};
  const attrRegex = /(\w+)\s*=\s*"([^"]*)"/g;
  let match;
  while ((match = attrRegex.exec(body)) !== null) {
    attrs[match[1]] = match[2].trim();
  }
  return attrs.name ? attrs : null;
}

function splitCsv(value) {
  if (!value) return [];
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function toRegistryType(rawType) {
  switch (rawType) {
    case "block":
      return "registry:block";
    case "style":
      return "registry:style";
    case "lib":
      return "registry:lib";
    case "ui":
    default:
      return "registry:ui";
  }
}

function toFileType(relPath, fallback) {
  if (relPath.endsWith(".css")) return "registry:file";
  if (relPath.startsWith("lib/")) return "registry:lib";
  return fallback;
}

function readUiFile(relPath) {
  return fs.readFileSync(path.join(UI_SRC, relPath), "utf8");
}

function countInkIcons() {
  const source = readUiFile("icons/InkIcon.tsx");
  const mapMatch = source.match(/export const INK_ICONS\s*=\s*\{([\s\S]*?)\}\s*as const;/);
  if (!mapMatch) return 45;
  const entries = mapMatch[1].match(/^\s*[A-Za-z0-9_]+Icon\s*(?::|,)/gm);
  return entries ? entries.length : 45;
}

const INK_ICON_COUNT = countInkIcons();

function collectBaseItems() {
  const themeNames = ["ink", "draft", "watercolor", "woodblock", "chalk"];
  const styleFiles = [
    "styles/tokens.css",
    ...themeNames.map((t) => `styles/themes/${t}.css`),
    "styles/index.css",
  ].map((relPath) => ({
    path: `inkwell-ui/${relPath}`,
    type: "registry:file",
    target: `src/${relPath}`,
    content: readUiFile(relPath),
  }));

  const providerFiles = [
    "lib/types.ts",
    "lib/cn.ts",
    "lib/sketch-engine.ts",
    "lib/sound.ts",
    "lib/svg-filters.tsx",
    "lib/use-viewport-animation.ts",
    "provider/InkwellProvider.tsx",
  ].map((relPath) => ({
    path: `inkwell-ui/${relPath}`,
    type: toFileType(relPath, "registry:ui"),
    content: readUiFile(relPath),
  }));

  const iconFiles = ["icons/InkIcon.tsx", "icons/index.ts"].map((relPath) => ({
    path: `inkwell-ui/${relPath}`,
    type: "registry:ui",
    content: readUiFile(relPath),
  }));

  return [
    {
      $schema: ITEM_SCHEMA,
      name: "inkwell-styles",
      type: "registry:style",
      title: "Inkwell Styles & 5 Art Mediums",
      description:
        "Core --ink-* CSS tokens, organic primitives (.ink-paper, .ink-surface, .ink-frame, .ink-wash, .ink-hatch, .ink-ruled-paper), and all 5 hand-drawn art mediums (ink, draft, watercolor, woodblock, chalk) in Light & Dark modes.",
      dependencies: [],
      registryDependencies: [],
      files: styleFiles,
    },
    {
      $schema: ITEM_SCHEMA,
      name: "inkwell-provider",
      type: "registry:ui",
      title: "InkwellProvider, Sketch Engine & Foley Synth",
      description:
        "Context provider for switching 5 art mediums, light/dark modes, roughness (subtle/hand/expressive), animated strokes, deterministic sketchy geometry engine, SVG watercolor/woodblock filters, and zero-asset Web Audio foley.",
      dependencies: ["clsx", "tailwind-merge"],
      registryDependencies: ["inkwell-styles"],
      files: providerFiles,
    },
    {
      $schema: ITEM_SCHEMA,
      name: "ink-icons",
      type: "registry:ui",
      title: `Hand-Drawn Ink Icons (${INK_ICON_COUNT} organic SVG icons)`,
      description: `${INK_ICON_COUNT} custom hand-drawn organic SVG icons (fountain pen, brush, lotus, bamboo, woodblock seal, compass, sketchbook, UI controls) with rounded calligraphic strokes.`,
      dependencies: ["clsx", "tailwind-merge"],
      registryDependencies: [],
      files: iconFiles,
    },
  ];
}

function inferRegistryDeps(content, declared) {
  const deps = new Set(declared);
  const importRe = /(?:from|import)\s+["'](\.[^"']+)["']/g;
  let match;
  while ((match = importRe.exec(content)) !== null) {
    const spec = match[1];
    if (spec.startsWith("../lib/") || spec.startsWith("../provider/")) {
      deps.add("inkwell-provider");
    } else if (spec.startsWith("../icons")) {
      deps.add("ink-icons");
    } else if (spec.startsWith("../components/")) {
      const target = spec.slice("../components/".length).split("/")[0];
      if (target && target !== "index") {
        deps.add(target.replace(/\.(ts|tsx)$/, ""));
      }
    } else if (spec.startsWith("./")) {
      const target = spec.slice(2).split("/")[0];
      if (target && target !== "index") {
        deps.add(target.replace(/\.(ts|tsx)$/, ""));
      }
    }
  }
  return Array.from(deps);
}

function scanDirectoryItems(subdir, defaultType) {
  const dir = path.join(UI_SRC, subdir);
  if (!fs.existsSync(dir)) return [];

  const entries = fs
    .readdirSync(dir)
    .filter(
      (file) =>
        file.endsWith(".tsx") &&
        !file.endsWith(".test.tsx") &&
        !file.endsWith(".spec.tsx") &&
        file !== "index.tsx",
    )
    .sort();

  const items = [];
  for (const file of entries) {
    const fullPath = path.join(dir, file);
    const content = fs.readFileSync(fullPath, "utf8");
    const pragma = parseRegistryPragma(content);
    if (!pragma) {
      console.warn(`[build-registry] Skipping ${subdir}/${file}: missing @registry pragma`);
      continue;
    }
    const type = toRegistryType(pragma.type || defaultType);
    const registryDependencies = inferRegistryDeps(
      content,
      splitCsv(pragma.registryDependencies),
    );
    items.push({
      $schema: ITEM_SCHEMA,
      name: pragma.name,
      type,
      title: pragma.title || pragma.name,
      description: pragma.description || "",
      dependencies: splitCsv(pragma.dependencies),
      registryDependencies,
      files: [
        {
          path: `inkwell-ui/${subdir}/${file}`,
          type,
          content,
        },
      ],
    });
  }
  return items;
}

function generateLlmsTxt(items) {
  const baseItems = items.filter((i) =>
    ["inkwell-styles", "inkwell-provider", "ink-icons"].includes(i.name),
  );
  const uiItems = items.filter(
    (i) => i.type === "registry:ui" && !["inkwell-provider", "ink-icons"].includes(i.name),
  );
  const blockItems = items.filter((i) => i.type === "registry:block");

  const fmt = (list) =>
    list
      .map(
        (item) =>
          `- **${item.title}** (\`${item.name}\`): ${item.description} — Registry: \`${DEFAULT_BASE_URL}/r/${item.name}.json\``,
      )
      .join("\n");

  return `# Inkwell UI

> Hand-drawn ink, architectural draft, watercolor, East Asian & Vietnamese Đông Hồ woodblock, and chalkboard UI library for React 19 & Tailwind CSS v4. Strictly non-pixel — built on deterministic sketchy SVG paths, SVG watercolor/woodblock filters, zero-asset foley Web Audio, and ${INK_ICON_COUNT} hand-drawn organic icons.

## Installation

### Option 1: Standalone npm package
\`\`\`bash
npm install inkwell-ui
\`\`\`

\`\`\`tsx
import { InkwellProvider, SketchBox, WoodblockSeal, Button } from "inkwell-ui";
import "inkwell-ui/styles.css";

export function App() {
  return (
    <InkwellProvider defaultTheme="woodblock" defaultMode="light">
      <SketchBox seed="welcome" fillStyle="hachure">
        <WoodblockSeal text={"ĐÔNG\\nHỒ"} />
        <Button variant="primary">Explore Craft</Button>
      </SketchBox>
    </InkwellProvider>
  );
}
\`\`\`

### Option 2: Inkwell CLI & stdio MCP Server
\`\`\`bash
npx @inkwell-ui/cli init
npx @inkwell-ui/cli add inkwell-provider sketch-box woodblock-seal
npx @inkwell-ui/cli skill list
npx @inkwell-ui/cli mcp
\`\`\`

### Option 3: shadcn-compatible Registry JSON
\`\`\`bash
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/inkwell-provider.json
\`\`\`

## 5 Art Mediums × Light/Dark Modes
Switch via \`<InkwellProvider>\` (\`target="root"\` or scoped \`target="self"\`):
- \`data-inkwell-theme\`: \`"ink"\` | \`"draft"\` | \`"watercolor"\` | \`"woodblock"\` | \`"chalk"\`
- \`data-inkwell-mode\`: \`"light"\` | \`"dark"\`
- \`data-inkwell-roughness\`: \`"subtle"\` | \`"hand"\` | \`"expressive"\`
- \`data-inkwell-animated\`: \`"true"\` | \`"false"\`

## Core CSS Tokens
\`--ink-bg\`, \`--ink-surface\`, \`--ink-surface-alt\`, \`--ink-fg\`, \`--ink-muted\`, \`--ink-border\`, \`--ink-border-subtle\`, \`--ink-accent\`, \`--ink-accent-fg\`, \`--ink-secondary\`, \`--ink-wash-a\`, \`--ink-wash-b\`, \`--ink-wash-c\`, \`--ink-seal\`, \`--ink-font-display\`, \`--ink-font-hand\`, \`--ink-font-serif\`, \`--ink-font-body\`, \`--ink-font-mono\`.

## Foundation Items (${baseItems.length})
${fmt(baseItems)}

## Accessible Base UI Components (${uiItems.length})
${fmt(uiItems)}

## Signature Illustrated Blocks, Studios & Templates (${blockItems.length})
${fmt(blockItems)}

## Full Registry Index
- Registry JSON: \`${DEFAULT_BASE_URL}/r/registry.json\`
- LLMs guide: \`${DEFAULT_BASE_URL}/llms.txt\`
`;
}

function main() {
  const baseItems = collectBaseItems();
  const componentItems = scanDirectoryItems("components", "ui");
  const blockItems = scanDirectoryItems("blocks", "block");
  const allItems = [...baseItems, ...componentItems, ...blockItems];

  fs.rmSync(REGISTRY_DIR, { recursive: true, force: true });
  fs.mkdirSync(REGISTRY_DIR, { recursive: true });

  for (const item of allItems) {
    fs.writeFileSync(
      path.join(REGISTRY_DIR, `${item.name}.json`),
      `${JSON.stringify(item, null, 2)}\n`,
      "utf8",
    );
  }

  const registryIndex = {
    $schema: REGISTRY_SCHEMA,
    name: "inkwell-ui",
    homepage: DEFAULT_BASE_URL,
    items: allItems.map(({ $schema: _s, files, ...meta }) => ({
      ...meta,
      files: files.map(({ path: filePath, type, target }) => ({
        path: filePath,
        type,
        ...(target ? { target } : {}),
      })),
    })),
  };

  fs.writeFileSync(
    path.join(REGISTRY_DIR, "registry.json"),
    `${JSON.stringify(registryIndex, null, 2)}\n`,
    "utf8",
  );

  fs.writeFileSync(path.join(PUBLIC_DIR, "llms.txt"), generateLlmsTxt(allItems), "utf8");

  console.log(
    `[build-registry] Generated ${allItems.length} registry items (${baseItems.length} base, ${componentItems.length} ui, ${blockItems.length} blocks), registry.json, and llms.txt`,
  );
}

main();
