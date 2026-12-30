import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILLS_VERSION = "2.4.0";

export interface SkillMeta {
  id: string;
  title: string;
  description: string;
  tags: string[];
  path: string;
}

export interface SkillCatalog {
  name: string;
  version: string;
  homepage: string;
  skills: SkillMeta[];
}

export function locateSkillsDir(cwd = process.cwd()): string | null {
  const candidates = [
    path.resolve(__dirname, "assets/skills"),
    path.resolve(__dirname, "../assets/skills"),
    path.resolve(__dirname, "../../dist/assets/skills"),
    path.resolve(cwd, "skills"),
    path.resolve(__dirname, "../../../skills"),
    path.resolve(__dirname, "../../../../skills"),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, "catalog.json"))) {
      return dir;
    }
  }
  return null;
}

export function loadSkillCatalog(cwd = process.cwd()): SkillCatalog {
  const dir = locateSkillsDir(cwd);
  if (!dir) {
    return {
      name: "inkwell-ui-skills",
      version: SKILLS_VERSION,
      homepage: "https://trungtien-org.github.io/inkwell-ui/",
      skills: [],
    };
  }
  return JSON.parse(fs.readFileSync(path.join(dir, "catalog.json"), "utf8")) as SkillCatalog;
}

export function readSkillContent(id: string, cwd = process.cwd()): string | null {
  const dir = locateSkillsDir(cwd);
  if (!dir) return null;
  const catalog = loadSkillCatalog(cwd);
  const entry = catalog.skills.find((s) => s.id === id);
  if (!entry) return null;
  const fullPath = path.join(dir, entry.path);
  return fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : null;
}

export function handleSkillCommand(args: string[], cwd: string): number {
  const sub = args[0] || "list";
  const catalog = loadSkillCatalog(cwd);

  if (sub === "list") {
    console.log(`Inkwell UI AI Skills v${catalog.version} (${catalog.skills.length}):\n`);
    for (const s of catalog.skills) {
      console.log(`  ${s.id.padEnd(26)} ${s.title}`);
      console.log(`  ${"".padEnd(26)} ${s.description}`);
    }
    return 0;
  }

  if (sub === "show") {
    const id = args[1];
    if (!id) {
      console.error("Usage: inkwell-ui skill show <skill-id>");
      return 1;
    }
    const content = readSkillContent(id, cwd);
    if (!content) {
      console.error(`Skill not found: ${id}`);
      return 1;
    }
    console.log(content);
    return 0;
  }

  if (sub === "install") {
    const installAll = args.includes("--all") || args.length === 1;
    const requested = installAll
      ? catalog.skills.map((s) => s.id)
      : args.slice(1).filter((a) => !a.startsWith("-"));
    const targetRoot = path.join(cwd, ".agents", "skills");
    let count = 0;

    for (const id of requested) {
      const content = readSkillContent(id, cwd);
      if (!content) {
        console.warn(`Skipping unknown skill: ${id}`);
        continue;
      }
      const destDir = path.join(targetRoot, id);
      fs.mkdirSync(destDir, { recursive: true });
      fs.writeFileSync(path.join(destDir, "SKILL.md"), content, "utf8");
      console.log(`Installed skill -> ${path.relative(cwd, path.join(destDir, "SKILL.md"))}`);
      count++;
    }
    console.log(`\nInstalled ${count} Inkwell UI skill(s) into .agents/skills/`);
    return count > 0 ? 0 : 1;
  }

  console.error(`Unknown skill subcommand: ${sub}. Expected list | show | install.`);
  return 1;
}
