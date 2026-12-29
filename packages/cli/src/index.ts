import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runMcpServer } from "./commands/mcp";
import { handleSkillCommand } from "./commands/skill";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_VERSION = "2.3.0";
const DEFAULT_REGISTRY_URL = "https://trungtien-org.github.io/inkwell-ui/r";
const COMPONENTS_CONFIG_FILE = "components.json";

interface RegistryIndexItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
}

interface RegistryFile {
  path: string;
  type: string;
  target?: string;
  content: string;
}

interface RegistryItemPayload extends RegistryIndexItem {
  dependencies?: string[];
  registryDependencies?: string[];
  files?: RegistryFile[];
}

export function locateBundledRegistryDir(cwd = process.cwd()): string | null {
  const candidates = [
    path.resolve(__dirname, "assets/r"),
    path.resolve(__dirname, "../dist/assets/r"),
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

function getExplicitRegistrySource(argv: string[]): string | null {
  const idx = argv.findIndex((a) => a === "--registry" || a === "-r");
  if (idx !== -1 && argv[idx + 1]) return argv[idx + 1];
  if (process.env.INKWELL_REGISTRY_URL) return process.env.INKWELL_REGISTRY_URL;
  if (process.env.INKWELL_REGISTRY_BASE_URL) {
    return `${process.env.INKWELL_REGISTRY_BASE_URL.replace(/\/+$/, "")}/r`;
  }
  return null;
}

function extractSlug(depOrName: string): string {
  if (depOrName.startsWith("http://") || depOrName.startsWith("https://")) {
    const clean = depOrName.split("?")[0];
    const base = clean.slice(clean.lastIndexOf("/") + 1);
    return base.replace(/\.json$/, "");
  }
  return depOrName.replace(/\.json$/, "");
}

async function fetchJson<T>(source: string | null, file: string, cwd: string): Promise<T> {
  // 1. Explicit registry source (local path or URL)
  if (source) {
    if (!source.startsWith("http://") && !source.startsWith("https://")) {
      const localPath = path.resolve(source, file);
      return JSON.parse(fs.readFileSync(localPath, "utf8")) as T;
    }
    const url = `${source.replace(/\/+$/, "")}/${file}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${url} (${res.status})`);
    return (await res.json()) as T;
  }

  // 2. Bundled offline assets in dist/assets/r (works 100% outside monorepo)
  const bundledDir = locateBundledRegistryDir(cwd);
  if (bundledDir) {
    const bundledFile = path.join(bundledDir, file);
    if (fs.existsSync(bundledFile)) {
      return JSON.parse(fs.readFileSync(bundledFile, "utf8")) as T;
    }
  }

  // 3. Fallback to live GitHub Pages registry
  const fallbackUrl = `${DEFAULT_REGISTRY_URL}/${file}`;
  const res = await fetch(fallbackUrl);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${fallbackUrl} (${res.status})`);
  }
  return (await res.json()) as T;
}

function printHelp(): void {
  console.log(`@trungtien-org/inkwell-ui-cli v${CLI_VERSION} — Hand-drawn Ink, Watercolor & Dong Ho Woodblock UI CLI

Usage:
  inkwell-ui init                      Configure components.json with @inkwell-ui registry
  inkwell-ui list [--registry <url>]   List available components and signature blocks
  inkwell-ui add <names...>            Install registry items + dependencies into src/
  inkwell-ui diff [names...]           Compare local installed files against registry source
  inkwell-ui skill <list|show|install> Manage modular Inkwell UI AI skills
  inkwell-ui mcp                       Start the built-in stdio MCP server for AI agents
`);
}

async function runInit(cwd: string, registry: string | null): Promise<number> {
  const effectiveRegistry = registry || DEFAULT_REGISTRY_URL;
  const configPath = path.join(cwd, COMPONENTS_CONFIG_FILE);
  let config: Record<string, unknown> = {};
  if (fs.existsSync(configPath)) {
    config = JSON.parse(fs.readFileSync(configPath, "utf8")) as Record<string, unknown>;
  }
  const registries = (config.registries as Record<string, string>) || {};
  registries["@inkwell-ui"] = `${effectiveRegistry.replace(/\/+$/, "")}/{name}.json`;

  const next = {
    $schema: "https://ui.shadcn.com/schema.json",
    style: "default",
    tsx: true,
    tailwind: {
      css: "src/index.css",
      cssVariables: true,
    },
    aliases: {
      components: "@/components",
      ui: "@/components/ui",
      lib: "@/lib",
      utils: "@/lib/utils",
    },
    ...config,
    registries,
  };

  fs.writeFileSync(configPath, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  console.log(`Configured ${COMPONENTS_CONFIG_FILE} with @inkwell-ui registry (${effectiveRegistry})`);
  return 0;
}

async function runList(registry: string | null, cwd: string): Promise<number> {
  const index = await fetchJson<{ items: RegistryIndexItem[] }>(registry, "registry.json", cwd);
  console.log(`Inkwell UI Registry v${CLI_VERSION} (${index.items.length} items):\n`);
  for (const item of index.items) {
    console.log(`  ${item.name.padEnd(32)} [${item.type.replace("registry:", "")}] ${item.title ?? ""}`);
  }
  return 0;
}

async function runAdd(
  names: string[],
  cwd: string,
  registry: string | null,
  overwrite: boolean,
): Promise<number> {
  if (names.length === 0) {
    console.error("Usage: inkwell-ui add <component-name> [...]");
    return 1;
  }

  const visited = new Set<string>();
  const queue = names.map(extractSlug);
  const npmDeps = new Set<string>();
  let written = 0;

  while (queue.length > 0) {
    const slug = queue.shift()!;
    if (visited.has(slug)) continue;
    visited.add(slug);

    const payload = await fetchJson<RegistryItemPayload>(registry, `${slug}.json`, cwd);
    for (const dep of payload.dependencies ?? []) npmDeps.add(dep);
    for (const rdep of payload.registryDependencies ?? []) {
      const depSlug = extractSlug(rdep);
      if (!visited.has(depSlug)) queue.push(depSlug);
    }

    for (const file of payload.files ?? []) {
      const relOut = file.target || path.join("src/components/ui", file.path);
      const outPath = path.resolve(cwd, relOut);
      if (fs.existsSync(outPath) && !overwrite) {
        console.log(`Skipped existing ${relOut} (use --overwrite to replace)`);
        continue;
      }
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, file.content, "utf8");
      console.log(`Wrote ${relOut}`);
      written++;
    }
  }

  console.log(`\nInstalled ${visited.size} item(s), wrote ${written} file(s).`);
  if (npmDeps.size > 0) {
    console.log(`Required npm packages: npm install ${Array.from(npmDeps).sort().join(" ")}`);
  }
  return 0;
}

async function runDiff(names: string[], cwd: string, registry: string | null): Promise<number> {
  const index = await fetchJson<{ items: RegistryIndexItem[] }>(registry, "registry.json", cwd);
  const targets =
    names.length > 0 ? names.map(extractSlug) : index.items.map((item) => item.name);

  let checked = 0;
  let modified = 0;
  let missing = 0;

  for (const slug of targets) {
    const payload = await fetchJson<RegistryItemPayload>(registry, `${slug}.json`, cwd);
    for (const file of payload.files ?? []) {
      const relOut = file.target || path.join("src/components/ui", file.path);
      const localPath = path.resolve(cwd, relOut);
      if (!fs.existsSync(localPath)) {
        if (names.length > 0) {
          console.log(`[missing]  ${slug} -> ${relOut}`);
          missing++;
        }
        continue;
      }
      checked++;
      const localContent = fs.readFileSync(localPath, "utf8");
      if (localContent === file.content) {
        console.log(`[up-to-date] ${slug} -> ${relOut}`);
      } else {
        const localLines = localContent.split("\n").length;
        const remoteLines = file.content.split("\n").length;
        console.log(
          `[modified]  ${slug} -> ${relOut} (local ${localLines} lines vs registry ${remoteLines} lines)`,
        );
        modified++;
      }
    }
  }

  if (checked === 0 && missing === 0) {
    console.log("No installed Inkwell UI files found in current workspace.");
  } else {
    console.log(
      `\nDiff summary: ${checked} checked, ${modified} modified, ${missing} missing.`,
    );
  }
  return 0;
}

function extractPositionals(argv: string[]): string[] {
  const out: string[] = [];
  for (let i = 1; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--cwd" || arg === "--registry" || arg === "-r") {
      i++;
      continue;
    }
    if (arg.startsWith("-")) continue;
    out.push(arg);
  }
  return out;
}

async function main(): Promise<void> {
  const argv = process.argv.slice(2);
  const cmd = argv[0];
  const cwdIdx = argv.indexOf("--cwd");
  const cwd = cwdIdx !== -1 && argv[cwdIdx + 1] ? path.resolve(argv[cwdIdx + 1]) : process.cwd();
  const registry = getExplicitRegistrySource(argv);
  const overwrite = argv.includes("--overwrite") || argv.includes("-f");

  if (!cmd || cmd === "--help" || cmd === "-h") {
    printHelp();
    return;
  }
  if (cmd === "--version" || cmd === "-v") {
    console.log(CLI_VERSION);
    return;
  }

  try {
    if (cmd === "mcp") {
      runMcpServer(cwd);
      return;
    }
    if (cmd === "skill") {
      process.exitCode = handleSkillCommand(argv.slice(1), cwd);
      return;
    }
    if (cmd === "init") {
      process.exitCode = await runInit(cwd, registry);
      return;
    }
    if (cmd === "list") {
      process.exitCode = await runList(registry, cwd);
      return;
    }
    if (cmd === "add") {
      const names = extractPositionals(argv);
      process.exitCode = await runAdd(names, cwd, registry, overwrite);
      return;
    }
    if (cmd === "diff") {
      const names = extractPositionals(argv);
      process.exitCode = await runDiff(names, cwd, registry);
      return;
    }
    console.error(`Unknown command: ${cmd}`);
    printHelp();
    process.exitCode = 1;
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  }
}

main();
