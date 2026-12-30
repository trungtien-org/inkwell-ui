import { ArrowRightIcon, Badge, Button, Card, CardContent, CardHeader, CardTitle, CodeBlock } from "inkwell-ui";
import { REGISTRY_BASE_URL } from "../components/ShowcaseCard";
import type { Locale } from "../i18n";
import { withBase } from "../lib/router";

const SKILLS = [
  { id: "inkwell-ui", descEn: "Core install, provider & non-pixel principles", descVi: "Hướng dẫn cài đặt, Provider & quy tắc không pixel" },
  { id: "ink-5-mediums", descEn: "5 art mediums × Light/Dark --ink-* tokens", descVi: "Hệ thống token cho 5 chất liệu × Sáng/Tối" },
  { id: "ink-sketch-engine", descEn: "Deterministic seeded Bézier & hachure geometry", descVi: "Động cơ nét vẽ SVG deterministic & hachure" },
  { id: "ink-watercolor-craft", descEn: "SVG feTurbulence pigment bloom & paper grain", descVi: "Bộ lọc SVG màu nước loang & vân giấy lạnh" },
  { id: "ink-dong-ho-woodblock", descEn: "Vietnamese giấy điệp palette & WoodblockSeal", descVi: "Bảng màu giấy điệp Đông Hồ & dấu triện mộc bản" },
  { id: "ink-bilingual-vietnamese", descEn: "Verified Vietnamese handwritten & serif pairings", descVi: "Phối font tiếng Việt có dấu hoàn hảo" },
  { id: "ink-illustrated-blocks", descEn: "Flowcharts, Flashcards, Sumi IDE & Studios", descVi: "Cách ghép các khối minh họa & Sumi Dev Studio" },
  { id: "ink-mcp-registry", descEn: "Standalone CLI, /r/*.json registry & stdio MCP", descVi: "CLI độc lập, Registry JSON & MCP Server" },
];

export function DocsSection({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate: (path: string) => void;
}) {
  const vi = locale === "vi";

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="seal" className="ink-tabular">v2.4.0</Badge>
            <Badge variant="wash" className="ink-tabular">114 Registry Items · 0 ../ Imports</Badge>
          </div>
          <h1 className="ink-font-display text-3xl font-bold">
            {vi ? "Tài Liệu Kỹ Thuật, Registry & Hệ Sinh Thái AI" : "Documentation, shadcn Registry & AI Ecosystem"}
          </h1>
          <p className="max-w-3xl text-sm text-[var(--ink-muted)]">
            {vi
              ? "Đường cài số 1 chạy thật 100% ngay lập tức qua shadcn Registry JSON. Gói @trungtien-org/inkwell-ui & @trungtien-org/inkwell-ui-cli hiện phân phối qua GitHub / tarball nội bộ (chưa publish lên npmjs.org)."
              : "Primary 100%-working installation via live shadcn Registry JSON. @trungtien-org/inkwell-ui & @trungtien-org/inkwell-ui-cli are currently distributed via GitHub / local tarball (not yet published to npmjs.org)."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="primary" onClick={() => onNavigate("/docs/woodblock-seal")}>
            <span>{vi ? "Xem trang /docs/woodblock-seal" : "View /docs/woodblock-seal"}</span>
            <ArrowRightIcon size={13} />
          </Button>
          <Button size="sm" variant="outline" onClick={() => onNavigate("/icons")}>
            {vi ? "65 Biểu Tượng" : "65 Icons"}
          </Button>
          <Button size="sm" variant="outline" onClick={() => onNavigate("/releases")}>
            {vi ? "Lịch Sử Phát Hành" : "Releases"}
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>
              {vi ? "1. Cài đặt ngay qua shadcn Registry (Khuyên dùng)" : "1. Install via shadcn Registry (Works Immediately)"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <CodeBlock
              language="bash"
              filename="Terminal (Vite 6 + React 19 + Tailwind CSS v4)"
              code={`npx shadcn@latest add ${REGISTRY_BASE_URL}/inkwell-provider.json
npx shadcn@latest add ${REGISTRY_BASE_URL}/sketch-box.json
npx shadcn@latest add ${REGISTRY_BASE_URL}/woodblock-seal.json`}
            />
            <CodeBlock
              filename="src/main.tsx"
              code={`import { InkwellProvider } from "@/lib/inkwell/inkwell-provider";
import "./styles/inkwell.css";

<InkwellProvider defaultTheme="woodblock" defaultMode="light">
  <App />
</InkwellProvider>`}
            />
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>
              {vi ? "2. CLI Độc Lập & stdio MCP Server" : "2. Standalone CLI & stdio MCP Server"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
              {vi
                ? "@trungtien-org/inkwell-ui-cli đóng gói sẵn toàn bộ 114 mục registry & 8 skill trong dist/assets/ nên chạy độc lập ngoài monorepo (phân phối qua GitHub / tarball, chưa lên npmjs.org)."
                : "@trungtien-org/inkwell-ui-cli bundles all 114 registry items & 8 skills inside dist/assets/ so it runs 100% standalone outside the monorepo (via GitHub / local tarball, not yet on npmjs.org)."}
            </p>
            <CodeBlock
              language="json"
              filename="mcp.json"
              code={`{
  "mcpServers": {
    "inkwell-ui": {
      "command": "node",
      "args": ["/path/to/inkwell-ui/packages/cli/dist/index.js", "mcp"]
    }
  }
}
// Tools: list_components (114), search_components, get_component,
// list_themes_and_tokens, generate_sketch_spec,
// get_illustration_guide, list_skills (8), get_skill`}
            />
          </CardContent>
        </Card>
      </div>

      {/* Fonts Setup Card (Fixes Review #12) */}
      <Card className="min-w-0">
        <CardHeader>
          <CardTitle>{vi ? "3. Nạp Bộ Font Tiếng Việt Chuẩn Đẹp" : "3. Typography & Vietnamese Font Setup"}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
            {vi
              ? "Thư viện không tự ép tải font ngoài. Dán thẻ Google Fonts dưới đây vào index.html để đủ 5 lớp font cho cả 5 chất liệu và hiển thị dấu tiếng Việt sắc nét:"
              : "Inkwell UI never forces external network font loads. Add this link in your index.html for full Vietnamese diacritics across all 5 art mediums:"}
          </p>
          <CodeBlock
            language="html"
            filename="index.html"
            code={`<link
  href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lora:ital,wght@0,500;0,600;0,700;1,400&family=Patrick+Hand&family=Shantell+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>`}
          />
        </CardContent>
      </Card>

      {/* Modular AI Skills Panel (Fixed frame alignment — Review #17) */}
      <section className="ink-frame ink-wash space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="ink-font-display text-xl font-bold">
            {vi ? "8 Kỹ Năng AI Mô-đun (skills/ink-*)" : "8 Modular AI Skills (skills/ink-*)"}
          </h2>
          <Button size="sm" variant="primary" onClick={() => onNavigate("/skills")}>
            <span>{vi ? "Mở trang Kỹ Năng AI" : "Open AI Skills Explorer"}</span>
            <ArrowRightIcon size={13} />
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((s) => (
            <div key={s.id} className="ink-well border-t-2 border-t-[var(--ink-accent)]/60 p-3.5">
              <div className="ink-font-mono text-xs font-semibold text-[var(--ink-accent)]">
                {s.id}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                {vi ? s.descVi : s.descEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Endpoints & Architecture */}
      <Card>
        <CardHeader>
          <CardTitle>{vi ? "4. Liên kết Registry, Sitemap & llms.txt" : "4. Static Registry, Sitemap & llms.txt Endpoints"}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-6 text-sm">
          <a
            href={withBase("/r/registry.json")}
            target="_blank"
            rel="noreferrer"
            className="ink-font-mono text-[var(--ink-accent)] underline underline-offset-4"
          >
            /r/registry.json
          </a>
          <a
            href={withBase("/llms.txt")}
            target="_blank"
            rel="noreferrer"
            className="ink-font-mono text-[var(--ink-accent)] underline underline-offset-4"
          >
            /llms.txt
          </a>
          <a
            href={withBase("/sitemap.xml")}
            target="_blank"
            rel="noreferrer"
            className="ink-font-mono text-[var(--ink-accent)] underline underline-offset-4"
          >
            /sitemap.xml
          </a>
          <a
            href={withBase("/robots.txt")}
            target="_blank"
            rel="noreferrer"
            className="ink-font-mono text-[var(--ink-accent)] underline underline-offset-4"
          >
            /robots.txt
          </a>
        </CardContent>
      </Card>
    </div>
  );
}
