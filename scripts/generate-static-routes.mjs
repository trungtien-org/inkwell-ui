#!/usr/bin/env node
/**
 * Inkwell UI Static Route HTML Generator (Wave 7 P0)
 *
 * Emits real per-route static index.html files inside apps/web/dist/ for every
 * valid public route (/components, /blocks, /studios, /templates, /icons,
 * /skills, /docs, /releases, and /docs/<slug> for all 114 registry items).
 *
 * Guarantees HTTP 200 on direct page loads and browser reloads on GitHub Pages
 * and pure static HTTP servers WITHOUT SPA catch-all fallback, while leaving
 * unknown routes genuinely returning HTTP 404.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "apps", "web", "dist");
const REGISTRY_PATH = path.join(ROOT, "apps", "web", "public", "r", "registry.json");

const PUBLIC_ORIGIN = "https://trungtien-org.github.io/inkwell-ui";

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeText(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function patchHtml(template, { title, description, canonicalUrl }) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeText(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(description)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
  );
  return html;
}

if (!fs.existsSync(path.join(DIST_DIR, "index.html"))) {
  console.error("[generate-static-routes] Missing apps/web/dist/index.html — run vite build first.");
  process.exit(1);
}

if (!fs.existsSync(REGISTRY_PATH)) {
  console.error("[generate-static-routes] Missing apps/web/public/r/registry.json — run npm run build:registry first.");
  process.exit(1);
}

const template = fs.readFileSync(path.join(DIST_DIR, "index.html"), "utf8");
const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));

const staticPages = [
  {
    route: "components",
    title: "UI Component Specimen Book — Inkwell UI",
    description:
      "Browse 66 interactive hand-drawn UI & foundation components across Fountain Ink, Architect Draft, Watercolor, Đông Hồ Woodblock, and Atelier Chalk.",
  },
  {
    route: "blocks",
    title: "Illustrated Blocks, Studios & Templates — Inkwell UI",
    description:
      "Explore 47 illustrated application blocks, art studios, and full-app templates built with Inkwell UI for React 19 & Tailwind CSS v4.",
  },
  {
    route: "studios",
    title: "Interactive Art Studios — Inkwell UI",
    description:
      "Sketch freehand on SketchCanvasStudio, tune living pigment washes on WatercolorGalleryStudio, and carve custom SVG Đông Hồ seals.",
  },
  {
    route: "templates",
    title: "Application Templates — Inkwell UI",
    description:
      "4 full interactive application templates including Sumi Ink Dev Studio, EdTech Lesson, Travel Journal, and Mindmap Workspace.",
  },
  {
    route: "icons",
    title: "65 Hand-Drawn Organic SVG Icons — Inkwell UI",
    description:
      "Browse and copy JSX for 65 organic hand-drawn SVG icons crafted to inherit currentColor across all 5 art mediums.",
  },
  {
    route: "skills",
    title: "8 Modular AI Skills & stdio MCP — Inkwell UI",
    description:
      "Modular AI coding skills and standalone stdio MCP server bundled in @trungtien-org/inkwell-ui-cli.",
  },
  {
    route: "docs",
    title: "Documentation, Install & Registry — Inkwell UI",
    description:
      "Install Inkwell UI components directly via shadcn registry JSON, standalone CLI, stdio MCP server, and Vietnamese typography setup.",
  },
  {
    route: "releases",
    title: "Release Notes — Inkwell UI",
    description:
      "Changelog and release milestones for Inkwell UI, the non-pixel hand-drawn React 19 component library.",
  },
];

let written = 0;

for (const page of staticPages) {
  const outDir = path.join(DIST_DIR, page.route);
  fs.mkdirSync(outDir, { recursive: true });
  const canonicalUrl = `${PUBLIC_ORIGIN}/${page.route}/`;
  const html = patchHtml(template, {
    title: page.title,
    description: page.description,
    canonicalUrl,
  });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
  written += 1;
}

for (const item of registry.items) {
  const slug = item.name;
  const outDir = path.join(DIST_DIR, "docs", slug);
  fs.mkdirSync(outDir, { recursive: true });
  const title = `${item.title || slug} — Inkwell UI`;
  const description =
    item.description ||
    `Interactive documentation, 5-medium playground, TypeScript Props API, and shadcn install for ${slug} in Inkwell UI.`;
  const canonicalUrl = `${PUBLIC_ORIGIN}/docs/${encodeURIComponent(slug)}/`;
  const html = patchHtml(template, { title, description, canonicalUrl });
  fs.writeFileSync(path.join(outDir, "index.html"), html, "utf8");
  written += 1;
}

console.log(
  `[generate-static-routes] Generated ${written} static route entrypoints (${staticPages.length} section routes + ${registry.items.length} /docs/:slug routes) in apps/web/dist/`,
);
