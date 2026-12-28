import { Badge, Card, CardContent, CardHeader, CardTitle, CodeBlock, SketchBox } from "inkwell-ui";
import type { Locale } from "../i18n";

const SKILLS = [
  { id: "inkwell-ui", descEn: "Core install, provider & non-pixel principles", descVi: "Hướng dẫn cài đặt, Provider & quy tắc không pixel" },
  { id: "ink-5-mediums", descEn: "5 art mediums × Light/Dark --ink-* tokens", descVi: "Hệ thống token cho 5 chất liệu × Sáng/Tối" },
  { id: "ink-sketch-engine", descEn: "Deterministic seeded Bézier & hachure geometry", descVi: "Động cơ nét vẽ SVG deterministic & hachure" },
  { id: "ink-watercolor-craft", descEn: "SVG feTurbulence pigment bloom & paper grain", descVi: "Bộ lọc SVG màu nước loang & vân giấy lạnh" },
  { id: "ink-dong-ho-woodblock", descEn: "Vietnamese giấy điệp palette & WoodblockSeal", descVi: "Bảng màu giấy điệp Đông Hồ & dấu triện mộc bản" },
  { id: "ink-bilingual-vietnamese", descEn: "Verified Vietnamese handwritten & serif pairings", descVi: "Phối font tiếng Việt có dấu hoàn hảo" },
  { id: "ink-illustrated-blocks", descEn: "Flowcharts, Flashcards, Canvas & Comic panels", descVi: "Cách ghép các khối minh họa tương tác" },
  { id: "ink-mcp-registry", descEn: "CLI, /r/*.json registry & stdio MCP integration", descVi: "Kết nối CLI, Registry JSON & MCP Server" },
];

export function DocsSection({ locale }: { locale: Locale }) {
  const vi = locale === "vi";

  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <h2 className="ink-font-display text-3xl font-bold">
          {vi ? "Tài Liệu Kỹ Thuật, Registry & Hệ Sinh Thái AI" : "Documentation, Registry JSON & AI Ecosystem"}
        </h2>
        <p className="text-sm text-[var(--ink-muted)]">
          {vi
            ? "Phân phối kép: npm package độc lập + shadcn Registry JSON + CLI + stdio MCP Server + 8 AI Skills."
            : "Dual distribution: standalone npm package + shadcn-compatible /r/*.json registry + CLI + built-in stdio MCP server + 8 modular AI skills."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{vi ? "1. Cài đặt npm & Provider" : "1. Standalone npm Setup"}</CardTitle>
          </CardHeader>
          <CardContent>
            <CodeBlock
              filename="src/main.tsx"
              code={`import { InkwellProvider } from "inkwell-ui";
import "inkwell-ui/styles.css";

<InkwellProvider
  defaultTheme="woodblock"
  defaultMode="light"
  defaultRoughness="hand"
  defaultAnimatedStrokes
  defaultSound={false}
>
  <App />
</InkwellProvider>`}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{vi ? "2. Kết nối stdio MCP Server cho AI Agent" : "2. Connect Built-in stdio MCP Server"}</CardTitle>
          </CardHeader>
          <CardContent>
            <CodeBlock
              language="json"
              filename="mcp.json"
              code={`{
  "mcpServers": {
    "inkwell-ui": {
      "command": "npx",
      "args": ["-y", "@inkwell-ui/cli", "mcp"]
    }
  }
}
// Tools: list_components, search_components, get_component,
// list_themes_and_tokens, generate_sketch_spec,
// get_illustration_guide, list_skills, get_skill`}
            />
          </CardContent>
        </Card>
      </div>

      {/* Modular AI Skills Grid */}
      <SketchBox seed="docs-skills" fillStyle="wash" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="ink-font-display text-xl font-bold">
            {vi ? "8 Kỹ Năng AI Mô-đun (skills/ink-*)" : "8 Modular AI Skills (skills/ink-*)"}
          </h3>
          <Badge variant="accent">npx @inkwell-ui/cli skill install --all</Badge>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s) => (
            <div key={s.id} className="ink-surface p-3.5">
              <div className="ink-font-mono text-xs font-semibold text-[var(--ink-accent)]">
                {s.id}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                {vi ? s.descVi : s.descEn}
              </p>
            </div>
          ))}
        </div>
      </SketchBox>

      {/* Endpoints & Architecture */}
      <Card>
        <CardHeader>
          <CardTitle>{vi ? "3. Liên kết Registry & llms.txt" : "3. Static Registry & llms.txt Endpoints"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            <strong>Registry Index:</strong>{" "}
            <a
              href="./r/registry.json"
              target="_blank"
              rel="noreferrer"
              className="ink-font-mono text-[var(--ink-accent)] underline"
            >
              /r/registry.json
            </a>
          </p>
          <p>
            <strong>LLMs Context Guide:</strong>{" "}
            <a
              href="./llms.txt"
              target="_blank"
              rel="noreferrer"
              className="ink-font-mono text-[var(--ink-accent)] underline"
            >
              /llms.txt
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
