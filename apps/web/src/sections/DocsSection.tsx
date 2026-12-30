import { ArrowRightIcon, Button, CodeBlock } from "inkwell-ui";
import { REGISTRY_BASE_URL } from "../components/ShowcaseCard";
import { BLOCKS_SHOWCASE_ITEMS } from "../data/blocks-showcase";
import { UI_SHOWCASE_ITEMS } from "../data/ui-showcase";
import type { Locale } from "../i18n";
import { withBase } from "../lib/router";

const SKILLS = [
  { id: "inkwell-ui", descEn: "Core install, provider & non-pixel principles", descVi: "Hướng dẫn cài đặt, Provider & quy tắc không pixel" },
  { id: "ink-5-mediums", descEn: "5 art mediums × Light/Dark --ink-* tokens", descVi: "Hệ thống token cho 5 chất liệu × Sáng/Tối" },
  { id: "ink-sketch-engine", descEn: "Deterministic seeded Bézier & hachure geometry", descVi: "Động cơ nét vẽ SVG deterministic & hachure" },
  { id: "ink-watercolor-craft", descEn: "SVG feTurbulence pigment bloom & paper grain", descVi: "Bộ lọc SVG màu nước loang & vân giấy lạnh" },
  { id: "ink-dong-ho-woodblock", descEn: "Vietnamese giấy điệp palette & WoodblockSeal", descVi: "Bảng màu giấy điệp Đông Hồ & dấu triện mộc bản" },
  { id: "ink-bilingual-vietnamese", descEn: "Verified Vietnamese handwritten & serif pairings", descVi: "Phối font tiếng Việt có dấu hài hòa" },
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
  const uiControls = UI_SHOWCASE_ITEMS.length - 2;

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 border-b border-dashed border-[var(--ink-border-subtle)] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <h1 className="ink-font-serif text-3xl font-bold text-[var(--ink-fg)]">
            {vi ? "Tài liệu, Cài đặt & Registry" : "Documentation, Install & Registry"}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
            {vi
              ? "Hướng dẫn đọc gọn trên nền giấy tĩnh. Cách cài chạy ngay là qua shadcn Registry JSON; gói CLI & thư viện hiện phân phối qua GitHub hoặc tarball nội bộ."
              : "Calm, readable setup reference. The fastest working path is the live shadcn Registry JSON; scoped packages and CLI are distributed via GitHub or local tarball."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="primary" onClick={() => onNavigate("/docs/button")}>
            <span>/docs/button</span>
            <ArrowRightIcon size={13} />
          </Button>
          <Button size="sm" variant="outline" onClick={() => onNavigate("/docs/inkwell-styles")}>
            {vi ? "Token 5 Chất Liệu" : "Theme Tokens"}
          </Button>
          <Button size="sm" variant="outline" onClick={() => onNavigate("/icons")}>
            {vi ? "65 Biểu Tượng" : "65 Icons"}
          </Button>
          <Button size="sm" variant="outline" onClick={() => onNavigate("/skills")}>
            {vi ? "8 AI Skills" : "8 AI Skills"}
          </Button>
          <Button size="sm" variant="outline" onClick={() => onNavigate("/releases")}>
            {vi ? "Phát Hành" : "Releases"}
          </Button>
        </div>
      </header>

      {/* Honest Inventory Breakdown */}
      <section className="ink-reading-surface space-y-3 border border-[var(--ink-border-subtle)] p-5 [border-radius:var(--ink-radius-md)]">
        <h2 className="ink-font-serif text-lg font-bold text-[var(--ink-fg)]">
          {vi ? "Cấu trúc 114 mục trong Registry" : "What makes up the 114 Registry Items"}
        </h2>
        <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          <div className="space-y-0.5">
            <div className="ink-tabular ink-font-serif text-2xl font-bold text-[var(--ink-fg)]">{uiControls}</div>
            <div className="text-xs text-[var(--ink-muted)]">{vi ? "Thành phần UI tương tác" : "Interactive UI controls"}</div>
          </div>
          <div className="space-y-0.5">
            <div className="ink-tabular ink-font-serif text-2xl font-bold text-[var(--ink-fg)]">3</div>
            <div className="text-xs text-[var(--ink-muted)]">
              {vi ? "Nền tảng (Styles, Provider, 65 Icon)" : "Foundation (Styles, Provider, 65 Icons)"}
            </div>
          </div>
          <div className="space-y-0.5">
            <div className="ink-tabular ink-font-serif text-2xl font-bold text-[var(--ink-fg)]">{BLOCKS_SHOWCASE_ITEMS.length}</div>
            <div className="text-xs text-[var(--ink-muted)]">
              {vi ? "Khối minh họa, 3 Xưởng & 4 Mẫu App" : "Illustrated blocks, 3 Studios & 4 Templates"}
            </div>
          </div>
          <div className="space-y-0.5">
            <div className="ink-tabular ink-font-serif text-2xl font-bold text-[var(--ink-fg)]">8</div>
            <div className="text-xs text-[var(--ink-muted)]">{vi ? "Kỹ năng AI mô-đun" : "Modular AI skills"}</div>
          </div>
        </div>
      </section>

      {/* Main Guides on Calm Reading Surfaces */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="ink-reading-surface min-w-0 space-y-3 border border-[var(--ink-border-subtle)] p-5 [border-radius:var(--ink-radius-md)]">
          <h2 className="ink-font-serif text-lg font-bold text-[var(--ink-fg)]">
            {vi ? "1. Cài qua shadcn Registry (Khuyên dùng)" : "1. Install via shadcn Registry"}
          </h2>
          <CodeBlock
            language="bash"
            filename="Vite 6 + React 19 + Tailwind CSS v4"
            code={`npx shadcn@latest add ${REGISTRY_BASE_URL}/inkwell-provider.json
npx shadcn@latest add ${REGISTRY_BASE_URL}/button.json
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
        </section>

        <section className="ink-reading-surface min-w-0 space-y-3 border border-[var(--ink-border-subtle)] p-5 [border-radius:var(--ink-radius-md)]">
          <h2 className="ink-font-serif text-lg font-bold text-[var(--ink-fg)]">
            {vi ? "2. CLI độc lập & máy chủ stdio MCP" : "2. Standalone CLI & stdio MCP Server"}
          </h2>
          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
            {vi
              ? "@trungtien-org/inkwell-ui-cli đóng gói sẵn toàn bộ 114 mục registry & 8 skill trong dist/assets/ nên chạy độc lập ngoài monorepo."
              : "@trungtien-org/inkwell-ui-cli bundles all 114 registry items & 8 skills inside dist/assets/ so it runs standalone outside the monorepo."}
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
// Tools: list_components, search_components, get_component,
// list_themes_and_tokens, generate_sketch_spec,
// get_illustration_guide, list_skills, get_skill`}
          />
        </section>
      </div>

      {/* Fonts Setup */}
      <section className="ink-reading-surface space-y-3 border border-[var(--ink-border-subtle)] p-5 [border-radius:var(--ink-radius-md)]">
        <h2 className="ink-font-serif text-lg font-bold text-[var(--ink-fg)]">
          {vi ? "3. Nạp bộ font tiếng Việt có dấu" : "3. Typography & Vietnamese Diacritic Fonts"}
        </h2>
        <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
          {vi
            ? "Thư viện không ép tải font ngoài. Dán đoạn link dưới vào index.html để giữ Be Vietnam Pro & Lora rõ nét cho thân bài, còn Shantell Sans / Patrick Hand chỉ dùng làm điểm nhấn."
            : "Inkwell never forces external font requests. Include this stylesheet in index.html for crisp Be Vietnam Pro & Lora reading text, keeping Shantell Sans / Patrick Hand for selective handwritten accents."}
        </p>
        <CodeBlock
          language="html"
          filename="index.html"
          code={`<link
  href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lora:ital,wght@0,500;0,600;0,700;1,400&family=Patrick+Hand&family=Shantell+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>`}
        />
      </section>

      {/* Modular AI Skills */}
      <section className="ink-reading-surface space-y-4 border border-[var(--ink-border-subtle)] p-5 [border-radius:var(--ink-radius-md)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="ink-font-serif text-lg font-bold text-[var(--ink-fg)]">
            {vi ? "4. 8 Kỹ năng AI mô-đun (skills/ink-*)" : "4. 8 Modular AI Skills (skills/ink-*)"}
          </h2>
          <Button size="sm" variant="outline" onClick={() => onNavigate("/skills")}>
            <span>{vi ? "Xem trang AI Skills" : "Open Skills Explorer"}</span>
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

      {/* Static Endpoints */}
      <section className="flex flex-wrap items-center gap-6 border-t border-dashed border-[var(--ink-border-subtle)] pt-4 text-sm">
        <a href={withBase("/r/registry.json")} target="_blank" rel="noreferrer" className="ink-font-mono text-[var(--ink-accent)] underline underline-offset-4">
          /r/registry.json
        </a>
        <a href={withBase("/llms.txt")} target="_blank" rel="noreferrer" className="ink-font-mono text-[var(--ink-accent)] underline underline-offset-4">
          /llms.txt
        </a>
        <a href={withBase("/sitemap.xml")} target="_blank" rel="noreferrer" className="ink-font-mono text-[var(--ink-accent)] underline underline-offset-4">
          /sitemap.xml
        </a>
        <a href={withBase("/robots.txt")} target="_blank" rel="noreferrer" className="ink-font-mono text-[var(--ink-accent)] underline underline-offset-4">
          /robots.txt
        </a>
      </section>
    </div>
  );
}
