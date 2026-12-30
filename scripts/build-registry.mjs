#!/usr/bin/env node
/**
 * Inkwell UI Registry, Props Manifest, Sitemap & llms.txt Generator (v2.4.0)
 *
 * Scans packages/ui/src/components/*.tsx and packages/ui/src/blocks/*.tsx for @registry
 * JSDoc pragmas, combines them with core base items (inkwell-styles, inkwell-provider,
 * ink-icons), rewrites all internal relative imports to @/lib/inkwell/* and
 * @/components/ui/inkwell/*, emits full HTTPS registryDependencies URLs, auto-infers
 * npm dependencies, generates props-manifest.json, sitemap.xml, and llms.txt.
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
const PROPS_MANIFEST_PATH = path.join(ROOT, "apps", "web", "src", "data", "props-manifest.json");

const VERSION = "2.4.0";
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

function readUiFile(relPath) {
  return fs.readFileSync(path.join(UI_SRC, relPath), "utf8");
}

function countInkIcons() {
  const source = readUiFile("icons/InkIcon.tsx");
  const mapMatch = source.match(/export const INK_ICONS\s*=\s*\{([\s\S]*?)\}\s*as const;/);
  if (!mapMatch) return 65;
  const entries = mapMatch[1].match(/^\s*[A-Za-z0-9_]+Icon\s*(?::|,)/gm);
  return entries ? entries.length : 65;
}

const INK_ICON_COUNT = countInkIcons();

/**
 * Map a resolved POSIX path relative to packages/ui/src (without extension)
 * to its shadcn target alias specifier (@/lib/inkwell/* or @/components/ui/inkwell/*).
 */
function resolveInternalAlias(sourceRelPath, specifier) {
  const sourceDir = path.posix.dirname(sourceRelPath);
  const joined = path.posix.normalize(path.posix.join(sourceDir, specifier));
  const clean = joined.replace(/\.(ts|tsx)$/, "");

  if (clean.startsWith("lib/")) {
    return `@/lib/inkwell/${clean.slice("lib/".length)}`;
  }
  if (clean === "provider/InkwellProvider" || clean === "provider/index") {
    return "@/lib/inkwell/inkwell-provider";
  }
  if (clean === "icons/InkIcon") {
    return "@/components/ui/inkwell/ink-icon";
  }
  if (clean === "icons" || clean === "icons/index") {
    return "@/components/ui/inkwell/icons";
  }
  if (clean.startsWith("components/")) {
    return `@/components/ui/inkwell/${clean.slice("components/".length)}`;
  }
  if (clean.startsWith("blocks/")) {
    return `@/components/ui/inkwell/${clean.slice("blocks/".length)}`;
  }
  if (clean.startsWith("styles/")) {
    return "@/styles/inkwell.css";
  }
  return specifier;
}

/**
 * Rewrite all relative import/export specifiers in a TypeScript/TSX source file
 * to @/lib/inkwell/* and @/components/ui/inkwell/* aliases (0 relative ../ imports).
 */
function rewriteImportsToAliases(content, sourceRelPath) {
  return content.replace(
    /(\b(?:from|import)\s+["'])(\.[^"']+)(["'])/g,
    (_full, prefix, spec, suffix) => {
      const next = resolveInternalAlias(sourceRelPath, spec);
      return `${prefix}${next}${suffix}`;
    },
  );
}

/**
 * Extract third-party npm dependencies from import specifiers.
 */
function inferNpmDependencies(contents, declared = []) {
  const deps = new Set(declared);
  const importRe = /\b(?:from|import)\s+["']([^"']+)["']/g;
  for (const content of contents) {
    let match;
    while ((match = importRe.exec(content)) !== null) {
      const spec = match[1];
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
      if (spec.startsWith("@")) {
        const parts = spec.split("/");
        if (parts.length >= 2) deps.add(`${parts[0]}/${parts[1]}`);
      } else {
        deps.add(spec.split("/")[0]);
      }
    }
  }
  return Array.from(deps).sort();
}

/**
 * Build a self-contained inkwell.css combining tokens.css and all 5 art medium themes
 * (no @import "tailwindcss" preflight, no relative CSS @import).
 */
function buildBundledInkwellCss() {
  const themeNames = ["ink", "draft", "watercolor", "woodblock", "chalk"];
  const parts = [
    `/* Inkwell UI v${VERSION} — Core Tokens & 5 Hand-Drawn Art Mediums (No Preflight) */`,
    readUiFile("styles/tokens.css").trim(),
    ...themeNames.map((t) => readUiFile(`styles/themes/${t}.css`).trim()),
  ];
  return `${parts.join("\n\n")}\n`;
}

/**
 * Convert short registry slugs to full HTTPS registry item URLs.
 */
function toRegistryDepUrl(dep) {
  if (dep.startsWith("http://") || dep.startsWith("https://")) return dep;
  return `${DEFAULT_BASE_URL}/r/${dep}.json`;
}

function collectBaseItems() {
  const bundledCss = buildBundledInkwellCss();
  const styleFiles = [
    {
      path: "styles/inkwell.css",
      type: "registry:file",
      target: "src/styles/inkwell.css",
      content: bundledCss,
    },
  ];

  const providerSourceMap = [
    { src: "lib/types.ts", path: "inkwell/types.ts", target: "src/lib/inkwell/types.ts", type: "registry:lib" },
    { src: "lib/cn.ts", path: "inkwell/cn.ts", target: "src/lib/inkwell/cn.ts", type: "registry:lib" },
    { src: "lib/sketch-engine.ts", path: "inkwell/sketch-engine.ts", target: "src/lib/inkwell/sketch-engine.ts", type: "registry:lib" },
    { src: "lib/sound.ts", path: "inkwell/sound.ts", target: "src/lib/inkwell/sound.ts", type: "registry:lib" },
    { src: "lib/svg-filters.tsx", path: "inkwell/svg-filters.tsx", target: "src/lib/inkwell/svg-filters.tsx", type: "registry:lib" },
    { src: "lib/use-viewport-animation.ts", path: "inkwell/use-viewport-animation.ts", target: "src/lib/inkwell/use-viewport-animation.ts", type: "registry:lib" },
    { src: "provider/InkwellProvider.tsx", path: "inkwell/inkwell-provider.tsx", target: "src/lib/inkwell/inkwell-provider.tsx", type: "registry:lib" },
  ];

  const providerFiles = providerSourceMap.map((entry) => ({
    path: entry.path,
    type: entry.type,
    target: entry.target,
    content: rewriteImportsToAliases(readUiFile(entry.src), entry.src),
  }));

  const iconSourceMap = [
    { src: "icons/InkIcon.tsx", path: "inkwell/ink-icon.tsx", target: "src/components/ui/inkwell/ink-icon.tsx", type: "registry:ui" },
    { src: "icons/index.ts", path: "inkwell/icons.ts", target: "src/components/ui/inkwell/icons.ts", type: "registry:ui" },
  ];

  const iconFiles = iconSourceMap.map((entry) => ({
    path: entry.path,
    type: entry.type,
    target: entry.target,
    content: rewriteImportsToAliases(readUiFile(entry.src), entry.src),
  }));

  return [
    {
      $schema: ITEM_SCHEMA,
      name: "inkwell-styles",
      type: "registry:style",
      title: "Inkwell Styles & 5 Art Mediums",
      description:
        "Self-contained --ink-* CSS tokens, organic primitives (.ink-paper, .ink-surface, .ink-frame, .ink-wash, .ink-hatch, .ink-ruled-paper), and all 5 hand-drawn art mediums (ink, draft, watercolor, woodblock, chalk) in Light & Dark modes.",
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
        "Context provider for switching 5 art mediums, light/dark modes, roughness (subtle/hand/expressive), reduced-motion aware animated strokes, deterministic sketchy geometry engine, SVG watercolor/woodblock filters, and zero-asset Web Audio foley.",
      dependencies: inferNpmDependencies(
        providerFiles.map((f) => f.content),
        ["clsx", "tailwind-merge"],
      ),
      registryDependencies: [toRegistryDepUrl("inkwell-styles")],
      files: providerFiles,
    },
    {
      $schema: ITEM_SCHEMA,
      name: "ink-icons",
      type: "registry:ui",
      title: `Hand-Drawn Ink Icons (${INK_ICON_COUNT} organic SVG icons)`,
      description: `${INK_ICON_COUNT} custom hand-drawn organic SVG icons (fountain pen, brush, lotus, bamboo, woodblock seal, compass, sketchbook, UI controls) with rounded calligraphic strokes.`,
      dependencies: inferNpmDependencies(
        iconFiles.map((f) => f.content),
        ["clsx", "tailwind-merge"],
      ),
      registryDependencies: [],
      files: iconFiles,
    },
  ];
}

function buildFileToSlugMap(subdirs) {
  const map = new Map();
  for (const subdir of subdirs) {
    const dir = path.join(UI_SRC, subdir);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".tsx") || file === "index.tsx") continue;
      const content = fs.readFileSync(path.join(dir, file), "utf8");
      const pragma = parseRegistryPragma(content);
      if (pragma?.name) {
        map.set(`${subdir}/${file.replace(/\.tsx$/, "")}`, pragma.name);
      }
    }
  }
  return map;
}

function inferRegistryDeps(content, sourceRelPath, declared, fileToSlug, selfName) {
  const deps = new Set(declared);
  const sourceDir = path.posix.dirname(sourceRelPath);
  const importRe = /\b(?:from|import)\s+["'](\.[^"']+)["']/g;
  let match;
  while ((match = importRe.exec(content)) !== null) {
    const spec = match[1];
    const resolved = path.posix
      .normalize(path.posix.join(sourceDir, spec))
      .replace(/\.(ts|tsx)$/, "");
    if (resolved.startsWith("lib/") || resolved.startsWith("provider/")) {
      deps.add("inkwell-provider");
    } else if (resolved === "icons" || resolved.startsWith("icons/")) {
      deps.add("ink-icons");
    } else if (fileToSlug.has(resolved)) {
      const targetSlug = fileToSlug.get(resolved);
      if (targetSlug && targetSlug !== selfName) deps.add(targetSlug);
    } else if (resolved.startsWith("components/") || resolved.startsWith("blocks/")) {
      const target = resolved.split("/")[1];
      if (target && target !== "index" && target !== selfName) deps.add(target);
    }
  }
  return Array.from(deps).sort().map(toRegistryDepUrl);
}

/**
 * Extract lightweight TypeScript Props metadata from exported *Props interfaces/types.
 */
function extractPropsFromSource(source) {
  const props = [];
  const seen = new Set();
  const ifaceRe = /export\s+interface\s+([A-Za-z0-9_]*Props[A-Za-z0-9_]*)(?:\s+extends\s+[^{]+)?\s*\{([\s\S]*?)\n\}/g;
  let match;
  while ((match = ifaceRe.exec(source)) !== null) {
    const interfaceName = match[1];
    const body = match[2];
    const lines = body.split("\n");
    let pendingDoc = "";
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith("/**") || line.startsWith("*") || line.startsWith("//")) {
        const cleaned = line
          .replace(/^\/\*\*?/, "")
          .replace(/\*\/$/, "")
          .replace(/^\*/, "")
          .replace(/^\/\//, "")
          .trim();
        if (cleaned) pendingDoc = pendingDoc ? `${pendingDoc} ${cleaned}` : cleaned;
        continue;
      }
      const propMatch = line.match(/^([A-Za-z0-9_]+)(\??)\s*:\s*([^;]+);?/);
      if (propMatch) {
        const propName = propMatch[1];
        const key = `${interfaceName}:${propName}`;
        if (!seen.has(key)) {
          seen.add(key);
          props.push({
            interfaceName,
            name: propName,
            required: propMatch[2] !== "?",
            type: propMatch[3].trim(),
            description: pendingDoc || "",
          });
        }
        pendingDoc = "";
      } else {
        pendingDoc = "";
      }
    }
  }
  return props;
}

function scanDirectoryItems(subdir, defaultType, fileToSlug, propsManifest) {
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
    const rawContent = fs.readFileSync(fullPath, "utf8");
    const pragma = parseRegistryPragma(rawContent);
    if (!pragma) {
      console.warn(`[build-registry] Skipping ${subdir}/${file}: missing @registry pragma`);
      continue;
    }
    const sourceRelPath = `${subdir}/${file}`;
    const rewrittenContent = rewriteImportsToAliases(rawContent, sourceRelPath);
    const type = toRegistryType(pragma.type || defaultType);
    const registryDependencies = inferRegistryDeps(
      rawContent,
      sourceRelPath,
      splitCsv(pragma.registryDependencies),
      fileToSlug,
      pragma.name,
    );
    const dependencies = inferNpmDependencies([rewrittenContent], splitCsv(pragma.dependencies));

    propsManifest[pragma.name] = extractPropsFromSource(rawContent);

    items.push({
      $schema: ITEM_SCHEMA,
      name: pragma.name,
      type,
      title: pragma.title || pragma.name,
      description: pragma.description || "",
      dependencies,
      registryDependencies,
      files: [
        {
          path: `inkwell/${file}`,
          type: "registry:ui",
          target: `src/components/ui/inkwell/${file}`,
          content: rewrittenContent,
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

  return `# Inkwell UI (v${VERSION})

> Hand-drawn ink, architectural draft, watercolor, East Asian & Vietnamese Đông Hồ woodblock, and chalkboard UI library for React 19 & Tailwind CSS v4. Strictly non-pixel — built on deterministic sketchy SVG paths, SVG watercolor/woodblock filters, zero-asset foley Web Audio, and ${INK_ICON_COUNT} hand-drawn organic icons.

## Installation

### Option 1: shadcn-compatible Registry (Recommended — Works Immediately)
\`\`\`bash
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/inkwell-provider.json
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/sketch-box.json
npx shadcn@latest add ${DEFAULT_BASE_URL}/r/woodblock-seal.json
\`\`\`

Import the generated theme stylesheet in your app entry (e.g., \`src/index.css\`):
\`\`\`css
@import "tailwindcss";
@import "./styles/inkwell.css";
\`\`\`

### Option 2: Standalone CLI, AI Skills & stdio MCP Server (\`@trungtien-org/inkwell-ui-cli\`)
> Note: \`@trungtien-org/inkwell-ui\` and \`@trungtien-org/inkwell-ui-cli\` are currently distributed via GitHub / local tarball (not yet published on \`npmjs.org\`). The CLI bundles all registry JSON files, \`llms.txt\`, and 8 AI skills inside \`dist/assets/\` so it runs 100% standalone outside the monorepo.

\`\`\`bash
# From a local tarball or cloned repo build:
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add inkwell-provider sketch-box woodblock-seal
node packages/cli/dist/index.js diff woodblock-seal
node packages/cli/dist/index.js skill install --all
node packages/cli/dist/index.js mcp
\`\`\`

## 5 Art Mediums × Light/Dark Modes
Switch via \`<InkwellProvider>\` (\`target="root"\` or scoped \`target="self"\`):
- \`data-inkwell-theme\`: \`"ink"\` | \`"draft"\` | \`"watercolor"\` | \`"woodblock"\` | \`"chalk"\`
  - \`chalk\` Light: Warm limestone plaster wall with charcoal & mineral chalk strokes (WCAG AA)
  - \`chalk\` Dark: Classic moss-green classroom chalkboard with dusty white & pastel chalk
- \`data-inkwell-mode\`: \`"light"\` | \`"dark"\`
- \`data-inkwell-roughness\`: \`"subtle"\` | \`"hand"\` | \`"expressive"\`
- \`data-inkwell-animated\`: \`"true"\` | \`"false"\` (automatically reflects \`prefers-reduced-motion: reduce\`)

## Core CSS Tokens
\`--ink-bg\`, \`--ink-surface\`, \`--ink-surface-alt\`, \`--ink-paper-tint\`, \`--ink-fg\`, \`--ink-muted\`, \`--ink-border\`, \`--ink-border-strong\`, \`--ink-border-subtle\`, \`--ink-ring\`, \`--ink-accent\`, \`--ink-accent-fg\`, \`--ink-secondary\`, \`--ink-secondary-fg\`, \`--ink-wash-a\`, \`--ink-wash-b\`, \`--ink-wash-c\`, \`--ink-seal\`, \`--ink-seal-fg\`, \`--ink-shadow-offset\`, \`--ink-font-display\`, \`--ink-font-hand\`, \`--ink-font-serif\`, \`--ink-font-body\`, \`--ink-font-mono\`.

## Foundation Items (${baseItems.length})
${fmt(baseItems)}

## Accessible Base UI Components (${uiItems.length})
${fmt(uiItems)}

## Signature Illustrated Blocks, Studios & Templates (${blockItems.length})
${fmt(blockItems)}

## Full Registry Index & Routes
- Live Docs: \`${DEFAULT_BASE_URL}/\`
- Registry JSON: \`${DEFAULT_BASE_URL}/r/registry.json\`
- Component Detail Pages: \`${DEFAULT_BASE_URL}/docs/<slug>\`
- LLMs guide: \`${DEFAULT_BASE_URL}/llms.txt\`
`;
}

function generateSitemapXml(items) {
  const staticRoutes = [
    "",
    "/components",
    "/blocks",
    "/docs",
    "/studios",
    "/templates",
    "/icons",
    "/skills",
    "/releases",
  ];
  const docRoutes = items
    .filter((i) => i.type === "registry:ui" || i.type === "registry:block" || i.type === "registry:style")
    .map((i) => `/docs/${i.name}`);
  const allUrls = [...staticRoutes, ...docRoutes].map((route) => {
    const loc = route ? `${DEFAULT_BASE_URL}${route}/` : `${DEFAULT_BASE_URL}/`;
    const priority = route === "" ? "1.0" : route.startsWith("/docs/") ? "0.7" : "0.85";
    return `  <url>\n    <loc>${loc}</loc>\n    <priority>${priority}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls.join("\n")}\n</urlset>\n`;
}

function main() {
  const fileToSlug = buildFileToSlugMap(["components", "blocks"]);
  const propsManifest = {};
  propsManifest["inkwell-provider"] = extractPropsFromSource(
    readUiFile("provider/InkwellProvider.tsx"),
  );
  propsManifest["ink-icons"] = extractPropsFromSource(readUiFile("icons/InkIcon.tsx"));

  const baseItems = collectBaseItems();
  const componentItems = scanDirectoryItems("components", "ui", fileToSlug, propsManifest);
  const blockItems = scanDirectoryItems("blocks", "block", fileToSlug, propsManifest);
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
    version: VERSION,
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
  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), generateSitemapXml(allItems), "utf8");
  fs.writeFileSync(PROPS_MANIFEST_PATH, `${JSON.stringify(propsManifest, null, 2)}\n`, "utf8");

  console.log(
    `[build-registry] Generated ${allItems.length} registry items (${baseItems.length} base, ${componentItems.length} ui, ${blockItems.length} blocks), registry.json, props-manifest.json, sitemap.xml, and llms.txt`,
  );
}

main();
