import fs from "node:fs";
import path from "node:path";
import { runMcpServer } from "./commands/mcp";
import { handleSkillCommand } from "./commands/skill";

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

function getRegistrySource(argv: string[]): string {
  const idx = argv.findIndex((a) => a === "--registry" || a === "-r");
  if (idx !== -1 && argv[idx + 1]) return argv[idx + 1];
  return (
    process.env.INKWELL_REGISTRY_URL ||
    (process.env.INKWELL_REGISTRY_BASE_URL
      ? `${process.env.INKWELL_REGISTRY_BASE_URL.replace(/\/+$/, "")}/r`
      : DEFAULT_REGISTRY_URL)
  );
}

async function fetchJson<T>(source: string, file: string): Promise<T> {
  if (!source.startsWith("http://") && !source.startsWith("https://")) {
    const localPath = path.resolve(source, file);
    return JSON.parse(fs.readFileSync(localPath, "utf8")) as T;
  }
  const url = `${source.replace(/\/+$/, "")}/${file}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url} (${res.status})`);
  }
  return (await res.json()) as T;
}

function printHelp(): void {
  console.log(`@inkwell-ui/cli — Hand-drawn Ink, Watercolor & Dong Ho Woodblock UI CLI

Usage:
  inkwell-ui init                      Configure components.json with @inkwell-ui registry
  inkwell-ui list [--registry <url>]   List available components and signature blocks
  inkwell-ui add <names...>            Install registry items + dependencies into src/components/
  inkwell-ui skill <list|show|install> Manage modular Inkwell UI AI skills
  inkwell-ui mcp                       Start the built-in stdio MCP server for AI agents
`);
}

async function runInit(cwd: string, registry: string): Promise<number> {
  const configPath = path.join(cwd, COMPONENTS_CONFIG_FILE);
  let config: Record<string, unknown> = {};
  if (fs.existsSync(configPath)) {
    config = JSON.parse(fs.readFileSync(configPath, "utf8")) as Record<string, unknown>;
  }
  const registries = (config.registries as Record<string, string>) || {};
  registries["@inkwell-ui"] = `${registry.replace(/\/+$/, "")}/{name}.json`;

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
      utils: "@/lib/utils",
    },
    ...config,
    registries,
  };

  fs.writeFileSync(configPath, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  console.log(`Configured ${COMPONENTS_CONFIG_FILE} with @inkwell-ui registry (${registry})`);
  return 0;
}

async function runList(registry: string): Promise<number> {
  const index = await fetchJson<{ items: RegistryIndexItem[] }>(registry, "registry.json");
  console.log(`Inkwell UI Registry (${index.items.length} items):\n`);
  for (const item of index.items) {
    console.log(`  ${item.name.padEnd(30)} [${item.type.replace("registry:", "")}] ${item.title ?? ""}`);
  }
  return 0;
}

async function runAdd(
  names: string[],
  cwd: string,
  registry: string,
  overwrite: boolean,
): Promise<number> {
  if (names.length === 0) {
    console.error("Usage: inkwell-ui add <component-name> [...]");
    return 1;
  }

  const visited = new Set<string>();
  const queue = [...names];
  const npmDeps = new Set<string>();
  let written = 0;

  while (queue.length > 0) {
    const name = queue.shift()!;
    if (visited.has(name)) continue;
    visited.add(name);

    const payload = await fetchJson<RegistryItemPayload>(registry, `${name}.json`);
    for (const dep of payload.dependencies ?? []) npmDeps.add(dep);
    for (const rdep of payload.registryDependencies ?? []) {
      if (!visited.has(rdep)) queue.push(rdep);
    }

    for (const file of payload.files ?? []) {
      const relOut = file.target || path.join("src/components", file.path);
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
    console.log(`Required npm packages: npm install ${Array.from(npmDeps).join(" ")}`);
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
  const registry = getRegistrySource(argv);
  const overwrite = argv.includes("--overwrite") || argv.includes("-f");

  if (!cmd || cmd === "--help" || cmd === "-h") {
    printHelp();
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
      process.exitCode = await runList(registry);
      return;
    }
    if (cmd === "add") {
      const names = extractPositionals(argv);
      process.exitCode = await runAdd(names, cwd, registry, overwrite);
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
