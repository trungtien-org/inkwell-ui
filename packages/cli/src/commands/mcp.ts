import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadSkillCatalog, readSkillContent } from "./skill";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MCP_VERSION = "2.4.0";
const DEFAULT_REGISTRY_URL = "https://trungtien-org.github.io/inkwell-ui/r";

interface RegistryItemSummary {
  name: string;
  type: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
}

interface RegistryIndex {
  name: string;
  version?: string;
  homepage: string;
  items: RegistryItemSummary[];
}

function locateRegistryDir(cwd = process.cwd()): string | null {
  const candidates = [
    path.resolve(__dirname, "assets/r"),
    path.resolve(__dirname, "../assets/r"),
    path.resolve(__dirname, "../../dist/assets/r"),
    path.resolve(cwd, "apps/web/public/r"),
    path.resolve(__dirname, "../../../apps/web/public/r"),
    path.resolve(__dirname, "../../../../apps/web/public/r"),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, "registry.json"))) {
      return dir;
    }
  }
  return null;
}

function loadRegistryIndex(cwd = process.cwd()): RegistryIndex {
  const dir = locateRegistryDir(cwd);
  if (!dir) {
    return {
      name: "inkwell-ui",
      version: MCP_VERSION,
      homepage: "https://trungtien-org.github.io/inkwell-ui/",
      items: [],
    };
  }
  return JSON.parse(fs.readFileSync(path.join(dir, "registry.json"), "utf8")) as RegistryIndex;
}

function loadRegistryItem(name: string, cwd = process.cwd()): unknown | null {
  const dir = locateRegistryDir(cwd);
  if (!dir) return null;
  const filePath = path.join(dir, `${name}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

const MCP_TOOLS = [
  {
    name: "list_components",
    description: "List all Inkwell UI foundation items, base UI components, and signature illustrated blocks.",
    inputSchema: {
      type: "object",
      properties: {
        type: { type: "string", enum: ["all", "ui", "block", "style"] },
      },
    },
  },
  {
    name: "search_components",
    description: "Search 114+ Inkwell UI components and illustrated blocks by keyword (e.g., watercolor, seal, sumi, calendar, kanban, pricing, chat, terminal, segmented, stepper, sparkline, meter).",
    inputSchema: {
      type: "object",
      required: ["query"],
      properties: {
        query: { type: "string" },
      },
    },
  },
  {
    name: "get_component",
    description: "Get full registry JSON including source files and dependencies for an Inkwell UI component or block.",
    inputSchema: {
      type: "object",
      required: ["name"],
      properties: {
        name: { type: "string" },
      },
    },
  },
  {
    name: "list_themes_and_tokens",
    description: "Return Inkwell UI's 5 art mediums (ink, draft, watercolor, woodblock, chalk), Light/Dark modes, and --ink-* CSS tokens.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "generate_sketch_spec",
    description: "Generate a recommended Inkwell UI art-medium, roughness, and component composition spec for a screen or feature.",
    inputSchema: {
      type: "object",
      required: ["goal"],
      properties: {
        goal: { type: "string" },
        medium: { type: "string", enum: ["ink", "draft", "watercolor", "woodblock", "chalk"] },
        locale: { type: "string", enum: ["en", "vi"] },
      },
    },
  },
  {
    name: "get_illustration_guide",
    description: "Return hand-drawn SVG/Canvas guidelines for deterministic sketchy paths, watercolor edge bloom, and Dong Ho woodblock craft.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_skills",
    description: "List all modular Inkwell UI AI skills.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "get_skill",
    description: "Read the full markdown content of a specific Inkwell UI skill.",
    inputSchema: {
      type: "object",
      required: ["id"],
      properties: {
        id: { type: "string" },
      },
    },
  },
];

export function executeMcpTool(
  toolName: string,
  args: Record<string, unknown> = {},
  cwd = process.cwd(),
): { content: { type: "text"; text: string }[]; isError?: boolean } {
  const index = loadRegistryIndex(cwd);

  switch (toolName) {
    case "list_components": {
      const filterType = String(args.type || "all");
      const items = index.items.filter((i) =>
        filterType === "all" ? true : i.type === `registry:${filterType}`,
      );
      return {
        content: [{ type: "text", text: JSON.stringify({ count: items.length, items }, null, 2) }],
      };
    }

    case "search_components": {
      const q = String(args.query || "").trim().toLowerCase();
      const matches = index.items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          (i.title || "").toLowerCase().includes(q) ||
          (i.description || "").toLowerCase().includes(q),
      );
      return {
        content: [{ type: "text", text: JSON.stringify({ query: q, count: matches.length, matches }, null, 2) }],
      };
    }

    case "get_component": {
      const name = String(args.name || "").trim();
      const item = loadRegistryItem(name, cwd);
      if (!item) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Component not found in local registry: ${name}. Direct shadcn URL: ${DEFAULT_REGISTRY_URL}/${name}.json`,
            },
          ],
        };
      }
      return {
        content: [{ type: "text", text: JSON.stringify(item, null, 2) }],
      };
    }

    case "list_themes_and_tokens": {
      const payload = {
        version: MCP_VERSION,
        themes: [
          { id: "ink", medium: "Fountain pen iron-gall ink & cross-hatching on cotton paper" },
          { id: "draft", medium: "2B graphite architectural drafting with corner overshoots & grid" },
          { id: "watercolor", medium: "Cold-press watercolor paper with translucent pigment edge bloom" },
          { id: "woodblock", medium: "Vietnamese Dong Ho woodblock on giay diep with mineral pigments" },
          {
            id: "chalk",
            medium: "Warm limestone plaster with charcoal/mineral chalk (Light) & classic moss-green blackboard with white/pastel chalk (Dark)",
          },
        ],
        modes: ["light", "dark"],
        roughness: ["subtle", "hand", "expressive"],
        attributes: [
          "data-inkwell-theme",
          "data-inkwell-mode",
          "data-inkwell-roughness",
          "data-inkwell-animated",
        ],
        tokens: [
          "--ink-bg",
          "--ink-surface",
          "--ink-surface-alt",
          "--ink-paper-tint",
          "--ink-fg",
          "--ink-muted",
          "--ink-border",
          "--ink-border-strong",
          "--ink-border-subtle",
          "--ink-ring",
          "--ink-accent",
          "--ink-accent-fg",
          "--ink-secondary",
          "--ink-secondary-fg",
          "--ink-wash-a",
          "--ink-wash-b",
          "--ink-wash-c",
          "--ink-seal",
          "--ink-seal-fg",
          "--ink-shadow-offset",
          "--ink-font-display",
          "--ink-font-hand",
          "--ink-font-serif",
          "--ink-font-body",
          "--ink-font-mono",
        ],
      };
      return { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] };
    }

    case "generate_sketch_spec": {
      const goal = String(args.goal || "Interactive hand-drawn workspace");
      const medium = String(args.medium || "woodblock");
      const locale = String(args.locale || "en");
      const spec = {
        goal,
        installViaShadcn: `npx shadcn@latest add ${DEFAULT_REGISTRY_URL}/inkwell-provider.json`,
        recommendedProvider: `<InkwellProvider defaultTheme="${medium}" defaultMode="light" defaultRoughness="hand" defaultAnimatedStrokes>`,
        recommendedBlocks: [
          "SketchBox",
          "WatercolorWashCard",
          "WoodblockSeal",
          "DoodleUnderline",
          "LivingBotanicalCanvas",
          "TemplateSumiDevStudio",
        ],
        typography:
          locale === "vi"
            ? "Shantell Sans / Lora headings + Be Vietnam Pro body (full Vietnamese diacritic fidelity)"
            : "Shantell Sans / Lora headings + Be Vietnam Pro body",
        accessibility: "Base UI primitives, >=4.5:1 contrast, automatic prefers-reduced-motion pause",
      };
      return { content: [{ type: "text", text: JSON.stringify(spec, null, 2) }] };
    }

    case "get_illustration_guide": {
      const guide = [
        "# Inkwell UI Illustration & Procedural Craft Guide",
        "1. Strictly non-pixel: organic hand-drawn SVG Bézier paths with round caps.",
        "2. Deterministic seeding: always pass a stable `seed` prop so sketchRect / sketchHachureRect never jitter on React re-render.",
        "3. Watercolor washes: layer subtle radial washes + SVG filter `url(#inkwell-watercolor-edge)`.",
        "4. Dong Ho woodblock: pair warm giay diep `#EFE0BD` with bamboo-ash charcoal `#1B1612`, Thien Thai vermilion `#C03221`, pagoda-tree ochre `#D99B26`, and indigo `#1F565A`.",
        "5. Viewport safety: use `useViewportAnimation` for all Canvas RAF scenes.",
      ].join("\n");
      return { content: [{ type: "text", text: guide }] };
    }

    case "list_skills": {
      const catalog = loadSkillCatalog(cwd);
      return { content: [{ type: "text", text: JSON.stringify(catalog, null, 2) }] };
    }

    case "get_skill": {
      const id = String(args.id || "").trim();
      const content = readSkillContent(id, cwd);
      if (!content) {
        return { isError: true, content: [{ type: "text", text: `Skill not found: ${id}` }] };
      }
      return { content: [{ type: "text", text: content }] };
    }

    default:
      return { isError: true, content: [{ type: "text", text: `Unknown tool: ${toolName}` }] };
  }
}

export function handleJsonRpcMessage(
  msg: { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> },
  cwd = process.cwd(),
): Record<string, unknown> | null {
  const { id, method, params } = msg;
  if (!method) return null;

  if (method === "notifications/initialized") {
    return null;
  }

  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id: id ?? null,
      result: {
        protocolVersion: "2024-11-05",
        serverInfo: { name: "inkwell-ui-mcp", version: MCP_VERSION },
        capabilities: { tools: {} },
      },
    };
  }

  if (method === "ping") {
    return { jsonrpc: "2.0", id: id ?? null, result: {} };
  }

  if (method === "tools/list") {
    return {
      jsonrpc: "2.0",
      id: id ?? null,
      result: { tools: MCP_TOOLS },
    };
  }

  if (method === "tools/call") {
    const toolName = String(params?.name || "");
    const toolArgs = (params?.arguments as Record<string, unknown>) || {};
    const result = executeMcpTool(toolName, toolArgs, cwd);
    return {
      jsonrpc: "2.0",
      id: id ?? null,
      result,
    };
  }

  return {
    jsonrpc: "2.0",
    id: id ?? null,
    error: { code: -32601, message: `Method not found: ${method}` },
  };
}

export function runMcpServer(cwd = process.cwd()): void {
  let buffer = "";
  let useContentLength = false;

  const writeResponse = (payload: Record<string, unknown>) => {
    const json = JSON.stringify(payload);
    if (useContentLength) {
      const len = Buffer.byteLength(json, "utf8");
      process.stdout.write(`Content-Length: ${len}\r\n\r\n${json}`);
    } else {
      process.stdout.write(`${json}\n`);
    }
  };

  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk: string) => {
    buffer += chunk;

    while (buffer.length > 0) {
      if (buffer.startsWith("Content-Length:")) {
        useContentLength = true;
        const sepIdx = buffer.indexOf("\r\n\r\n");
        if (sepIdx === -1) break;
        const header = buffer.slice(0, sepIdx);
        const match = header.match(/Content-Length:\s*(\d+)/i);
        if (!match) {
          buffer = "";
          break;
        }
        const length = Number(match[1]);
        const bodyStart = sepIdx + 4;
        if (Buffer.byteLength(buffer.slice(bodyStart), "utf8") < length) break;
        const body = buffer.slice(bodyStart, bodyStart + length);
        buffer = buffer.slice(bodyStart + length);
        try {
          const res = handleJsonRpcMessage(JSON.parse(body), cwd);
          if (res) writeResponse(res);
        } catch {
          // Ignore malformed packet
        }
      } else {
        const nl = buffer.indexOf("\n");
        if (nl === -1) break;
        const line = buffer.slice(0, nl).trim();
        buffer = buffer.slice(nl + 1);
        if (!line) continue;
        try {
          const res = handleJsonRpcMessage(JSON.parse(line), cwd);
          if (res) writeResponse(res);
        } catch {
          // Ignore non-JSON line
        }
      }
    }
  });
}
