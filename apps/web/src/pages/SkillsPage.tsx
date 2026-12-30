import * as React from "react";
import { Badge, CodeBlock, SparkleIcon } from "inkwell-ui";
import type { Locale } from "../i18n";

interface SkillCardItem {
  id: string;
  titleEn: string;
  titleVi: string;
  descEn: string;
  descVi: string;
  tags: string[];
  snippet: string;
}

const SKILLS: SkillCardItem[] = [
  {
    id: "inkwell-ui",
    titleEn: "Inkwell UI Core Guide",
    titleVi: "Hướng Dẫn Cốt Lõi Inkwell UI",
    descEn: "Core shadcn installation, <InkwellProvider> setup, strict non-pixel rules, and accessibility invariants.",
    descVi: "Cài đặt qua shadcn registry, thiết lập <InkwellProvider>, quy tắc không pixel art và chuẩn a11y.",
    tags: ["core", "react-19", "tailwind-v4"],
    snippet: `npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/inkwell-provider.json`,
  },
  {
    id: "ink-5-mediums",
    titleEn: "5 Art Mediums × Light/Dark Tokens",
    titleVi: "Hệ Thống Token 5 Chất Liệu × Sáng/Tối",
    descEn: "Complete --ink-* token architecture for ink, draft, watercolor, woodblock, and chalk (Limestone Light & Moss Dark).",
    descVi: "Kiến trúc token --ink-* cho 5 chất liệu mực, chì, màu nước, khắc gỗ Đông Hồ và phấn đá vôi / bảng rêu.",
    tags: ["themes", "tokens", "css"],
    snippet: `<InkwellProvider defaultTheme="chalk" defaultMode="light" target="self">...</InkwellProvider>`,
  },
  {
    id: "ink-sketch-engine",
    titleEn: "Deterministic Sketch Geometry Engine",
    titleVi: "Động Cơ Hình Học Nét Vẽ Ổn Định",
    descEn: "Mulberry32 seeded sketchRect, sketchLine, sketchEllipse, sketchHachureRect, and sketchArrow with zero re-render jitter.",
    descVi: "Tự sinh đường cong Bézier, nét đôi và hachure theo hạt giống cố định — tuyệt đối không rung giật.",
    tags: ["svg", "geometry", "procedural"],
    snippet: `const box = sketchRect(240, 120, { seed: "hero-card", roughness: 1.15 });`,
  },
  {
    id: "ink-watercolor-craft",
    titleEn: "Watercolor Edge Bloom & Paper Grain",
    titleVi: "Màu Nước Loang Viền & Vân Giấy Lạnh",
    descEn: "Compose translucent pigment layers with SVG feTurbulence displacement and soft radial pigment blooms.",
    descVi: "Phối các lớp màu nước trong mờ với bộ lọc SVG feTurbulence và loang sắc tố mềm mại.",
    tags: ["watercolor", "svg-filters", "art"],
    snippet: `<WatercolorWashCard tone="lotus">Soft botanical glaze</WatercolorWashCard>`,
  },
  {
    id: "ink-dong-ho-woodblock",
    titleEn: "Vietnamese Đông Hồ Woodblock & Seal",
    titleVi: "Mộc Bản Đông Hồ & Triện Son Việt Nam",
    descEn: "Authentic giấy điệp ochre parchment, Thiên Thai vermilion, pagoda-tree ochre, indigo leaf, and carved WoodblockSeal.",
    descVi: "Bảng màu giấy điệp, đỏ sỏi son Thiên Thai, vàng hoa hòe, xanh chàm và dấu triện khắc gỗ.",
    tags: ["woodblock", "dong-ho", "vietnamese"],
    snippet: `<WoodblockSeal text={"ĐÔNG\\nHỒ"} size={64} />`,
  },
  {
    id: "ink-bilingual-vietnamese",
    titleEn: "Bilingual EN/VI Typography & Diacritics",
    titleVi: "Kiểu Chữ Song Ngữ Việt / Anh Chuẩn Đẹp",
    descEn: "Verified Vietnamese diacritic stacks pairing Shantell Sans, Patrick Hand, Lora, Be Vietnam Pro, and JetBrains Mono.",
    descVi: "Bộ phối font tiếng Việt đầy đủ dấu hỏi/ngã/nặng/mũ không lệch trục ở mọi kích cỡ.",
    tags: ["typography", "vietnamese", "i18n"],
    snippet: `<html lang="vi" data-inkwell-theme="woodblock" data-inkwell-mode="light">`,
  },
  {
    id: "ink-illustrated-blocks",
    titleEn: "Illustrated Blocks, Studios & Sumi IDE",
    titleVi: "Khối Minh Họa, Xưởng Vẽ & Sumi Dev Studio",
    descEn: "Compose SketchFlowchart, LivingBotanicalCanvas, KanbanBoard, FlashcardDeck, and TemplateSumiDevStudio.",
    descVi: "Ghép nối sơ đồ tư duy, tranh màu nước động, Kanban và Xưởng Mã Thủy Mặc Sumi.",
    tags: ["blocks", "canvas", "templates"],
    snippet: `<TemplateSumiDevStudio locale="vi" />`,
  },
  {
    id: "ink-mcp-registry",
    titleEn: "Standalone CLI, Registry & stdio MCP",
    titleVi: "CLI Độc Lập, Registry & MCP Server",
    descEn: "Bundled offline registry + 8 skills inside @trungtien-org/inkwell-ui-cli for Claude Code, Cursor, Codex, and Antigravity.",
    descVi: "Đóng gói sẵn toàn bộ 114 mục registry và 8 skill trong CLI để chạy độc lập ngoài monorepo.",
    tags: ["cli", "mcp", "shadcn"],
    snippet: `node packages/cli/dist/index.js mcp`,
  },
];

export function SkillsPage({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  const [selectedId, setSelectedId] = React.useState(SKILLS[0].id);
  const active = SKILLS.find((s) => s.id === selectedId) ?? SKILLS[0];

  return (
    <div className="space-y-8">
      <header className="space-y-2 border-b border-dashed border-[var(--ink-border-subtle)] pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="seal" className="ink-tabular">
            <SparkleIcon size={12} />
            8 AI Skills · v2.4.0
          </Badge>
        </div>
        <h1 className="ink-font-serif text-3xl font-bold text-[var(--ink-fg)]">
          {vi ? "8 Kỹ năng AI mô-đun & tích hợp MCP" : "8 Modular AI Skills & Standalone MCP Server"}
        </h1>
        <p className="max-w-3xl text-sm text-[var(--ink-muted)]">
          {vi
            ? "Toàn bộ 8 kỹ năng được đóng gói trực tiếp trong @trungtien-org/inkwell-ui-cli (dist/assets/skills) nên chạy độc lập ngoài monorepo."
            : "All 8 modular skills are bundled directly inside @trungtien-org/inkwell-ui-cli (dist/assets/skills) so they work standalone outside the monorepo."}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((skill) => {
          const isSelected = skill.id === active.id;
          return (
            <button
              key={skill.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(skill.id)}
              className={`ink-surface ink-interactive flex flex-col justify-between gap-3 border p-4 text-left shadow-none ${
                isSelected
                  ? "ink-wash border-[var(--ink-accent)] ring-2 ring-[var(--ink-ring)]"
                  : "border-[var(--ink-border-subtle)] hover:border-[var(--ink-border)]"
              }`}
            >
              <div className="space-y-1.5">
                <div className="ink-font-mono text-xs font-semibold text-[var(--ink-accent)]">
                  {skill.id}
                </div>
                <h2 className="ink-font-display text-base font-bold text-[var(--ink-fg)]">
                  {vi ? skill.titleVi : skill.titleEn}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                  {vi ? skill.descVi : skill.descEn}
                </p>
              </div>
              <div className="flex flex-wrap gap-1">
                {skill.tags.map((tag) => (
                  <Badge key={tag} variant="default" className="py-0 text-[11px]">
                    {tag}
                  </Badge>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Skill Preview & CLI Commands */}
      <section className="ink-frame space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--ink-border-subtle)] pb-3">
          <div>
            <h3 className="ink-font-display text-xl font-bold">
              {vi ? active.titleVi : active.titleEn}
            </h3>
            <p className="ink-font-mono text-xs text-[var(--ink-muted)]">
              skills/{active.id}/SKILL.md
            </p>
          </div>
          <Badge variant="accent">Bundled in CLI</Badge>
        </div>
        <p className="text-sm leading-relaxed text-[var(--ink-fg)]">
          {vi ? active.descVi : active.descEn}
        </p>
        <CodeBlock filename={`${active.id}.example`} code={active.snippet} />
        <CodeBlock
          language="bash"
          filename="Install skills & run stdio MCP (local tarball / cloned repo)"
          code={`# @trungtien-org/inkwell-ui-cli bundles registry + skills in dist/assets/
node packages/cli/dist/index.js skill list
node packages/cli/dist/index.js skill show ${active.id}
node packages/cli/dist/index.js skill install --all
node packages/cli/dist/index.js mcp`}
        />
      </section>
    </div>
  );
}
