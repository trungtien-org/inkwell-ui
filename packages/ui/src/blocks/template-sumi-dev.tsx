/**
 * @registry name="template-sumi-dev" type="block" title="TemplateSumiDevStudio" description="Minimalist Sumi-e ink-wash developer IDE & code review studio inspired by Sumi, featuring file tree, ink-annotated code canvas, diff toggle, and live test strip." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { CheckIcon, FolderIcon, FountainPenIcon, PlayIcon, SparkleIcon, TerminalIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { MarginNote } from "./doodle-annotations";
import { WoodblockSeal } from "./woodblock-seal";

export interface TemplateSumiDevStudioProps {
  locale?: "en" | "vi";
  className?: string;
}

interface SumiFile {
  id: string;
  path: string;
  lang: string;
  status: "modified" | "clean" | "new";
  lines: { num: number; kind?: "add" | "del" | "ctx"; text: string }[];
  noteEn: string;
  noteVi: string;
}

const SUMI_FILES: SumiFile[] = [
  {
    id: "sketch",
    path: "src/lib/inkwell/sketch-engine.ts",
    lang: "TypeScript",
    status: "modified",
    noteEn: "Mulberry32 seed guarantees zero stroke jitter across React 19 concurrent renders.",
    noteVi: "Hạt giống Mulberry32 đảm bảo nét mực không rung giật qua mọi lượt render React 19.",
    lines: [
      { num: 1, text: "export function sketchRect(w: number, h: number, seed = \"sumi\") {" },
      { num: 2, text: "  const rand = createPrng(seed);" },
      { num: 3, kind: "del", text: "- const bow = 1.5; // fractional pixel jitter" },
      { num: 4, kind: "add", text: "+ const bow = Math.round(rand() * 2 + 1); // crisp whole-pixel sway" },
      { num: 5, text: "  return buildOrganicContour({ w, h, bow, doublePass: true });" },
      { num: 6, text: "}" },
    ],
  },
  {
    id: "chalk",
    path: "src/styles/themes/chalk.css",
    lang: "CSS",
    status: "modified",
    noteEn: "Chalk Light uses sunlit limestone plaster (#F3EFE6) cleanly separated from Dark moss blackboard (#162921).",
    noteVi: "Phấn Sáng dùng tường vôi sáng (#F3EFE6) tách biệt hẳn bảng xanh rêu Tối (#162921).",
    lines: [
      { num: 1, text: "[data-inkwell-theme=\"chalk\"][data-inkwell-mode=\"light\"] {" },
      { num: 2, kind: "add", text: "+ --ink-bg: #f3efe6; /* Warm limestone plaster */" },
      { num: 3, kind: "add", text: "+ --ink-fg: #1d2824; /* WCAG AA charcoal chalk */" },
      { num: 4, text: "  --ink-accent: #1c5c58;" },
      { num: 5, text: "  --ink-frame-border-style: dashed;" },
      { num: 6, text: "}" },
    ],
  },
  {
    id: "seal",
    path: "src/components/ui/inkwell/woodblock-seal.tsx",
    lang: "TSX",
    status: "new",
    noteEn: "All relative imports are rewritten to @/lib/inkwell/* during registry generation.",
    noteVi: "Mọi đường dẫn tương đối đều tự động chuyển sang @/lib/inkwell/* khi sinh registry.",
    lines: [
      { num: 1, text: "import { cn } from \"@/lib/inkwell/cn\";" },
      { num: 2, text: "import { useInkwell } from \"@/lib/inkwell/inkwell-provider\";" },
      { num: 3, text: "" },
      { num: 4, text: "export function WoodblockSeal({ text = \"ĐÔNG\\nHỒ\" }) {" },
      { num: 5, text: "  return <span className={cn(\"ink-seal\")}>{text}</span>;" },
      { num: 6, text: "}" },
    ],
  },
];

export function TemplateSumiDevStudio({
  locale = "en",
  className,
}: TemplateSumiDevStudioProps) {
  const vi = locale === "vi";
  const { theme, mode, playSound } = useInkwell();
  const [activeFileId, setActiveFileId] = React.useState(SUMI_FILES[0].id);
  const [viewMode, setViewMode] = React.useState<"code" | "diff">("code");
  const [zenMode, setZenMode] = React.useState(false);
  const [runState, setRunState] = React.useState<"idle" | "passed">("passed");

  const activeFile = SUMI_FILES.find((f) => f.id === activeFileId) ?? SUMI_FILES[0];

  const handleRunChecks = () => {
    playSound("stamp");
    setRunState("idle");
    window.setTimeout(() => setRunState("passed"), 180);
  };

  return (
    <div className={cn("ink-frame overflow-hidden", className)}>
      {/* Sumi Top Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <FountainPenIcon size={16} className="text-[var(--ink-accent)]" />
          <span className="ink-font-display text-sm font-bold">
            {vi ? "Xưởng Mã Thủy Mặc (Sumi Dev Studio)" : "Sumi Ink Dev Studio"}
          </span>
          <Badge variant="wash" className="ink-font-mono py-0 text-[11px]">
            feat/v2.2-sumi
          </Badge>
          <Badge variant="default" className="ink-font-mono py-0 text-[11px]">
            {theme} · {mode}
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            size="sm"
            variant={viewMode === "code" ? "primary" : "outline"}
            onClick={() => {
              playSound("page");
              setViewMode("code");
            }}
          >
            {vi ? "Mã nguồn" : "Editor"}
          </Button>
          <Button
            size="sm"
            variant={viewMode === "diff" ? "primary" : "outline"}
            onClick={() => {
              playSound("page");
              setViewMode("diff");
            }}
          >
            {vi ? "So sánh Diff" : "Ink Diff"}
          </Button>
          <Button
            size="sm"
            variant={zenMode ? "secondary" : "ghost"}
            onClick={() => {
              playSound("toggle");
              setZenMode((z) => !z);
            }}
          >
            {zenMode ? (vi ? "Hiện Cây Thư Mục" : "Show Tree") : vi ? "Chế Độ Thiền" : "Zen Focus"}
          </Button>
          <Button size="sm" variant="primary" onClick={handleRunChecks}>
            <PlayIcon size={13} />
            {vi ? "Chạy Kiểm Thử" : "Run Verify"}
          </Button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className={cn("grid grid-cols-1", zenMode ? "lg:grid-cols-12" : "lg:grid-cols-12")}>
        {/* Left File Tree */}
        {!zenMode ? (
          <aside className="border-b border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)]/55 p-3 lg:col-span-3 lg:border-r lg:border-b-0">
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="ink-font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                {vi ? "Hồ Sơ Kho Mã" : "Workspace Files"}
              </span>
              <span className="ink-font-mono text-[11px] text-[var(--ink-muted)]">3</span>
            </div>
            <ul className="space-y-1">
              {SUMI_FILES.map((file) => {
                const active = file.id === activeFile.id;
                return (
                  <li key={file.id}>
                    <button
                      type="button"
                      onClick={() => {
                        playSound("page");
                        setActiveFileId(file.id);
                      }}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left text-xs transition-[background-color,color,border-color] [border-radius:var(--ink-radius-sm)]",
                        active
                          ? "border border-[var(--ink-border)] bg-[var(--ink-surface)] font-semibold text-[var(--ink-fg)]"
                          : "border border-transparent text-[var(--ink-muted)] hover:bg-[var(--ink-paper-tint)] hover:text-[var(--ink-fg)]",
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-1.5">
                        <FolderIcon size={13} className="shrink-0 text-[var(--ink-accent)]" />
                        <span className="truncate ink-font-mono">{file.path.split("/").pop()}</span>
                      </span>
                      <span className="ink-font-mono shrink-0 text-[11px] text-[var(--ink-secondary)]">
                        {file.status === "modified" ? "M" : file.status === "new" ? "A" : "·"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-dashed border-[var(--ink-border-subtle)] pt-3">
              <div className="text-[11px] leading-snug text-[var(--ink-muted)]">
                {vi ? "Cảm hứng thủy mặc Sumi" : "Sumi-e calm palette"}
              </div>
              <WoodblockSeal text={vi ? "THỦY\nMẶC" : "SUMI\nINK"} size={40} />
            </div>
          </aside>
        ) : null}

        {/* Center Editor Canvas */}
        <div className={cn("min-w-0 p-4", zenMode ? "lg:col-span-8" : "lg:col-span-6")}>
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="ink-font-mono text-xs font-semibold text-[var(--ink-fg)]">
              {activeFile.path}
            </span>
            <Badge variant="wash" className="py-0 text-[11px]">
              {activeFile.lang}
            </Badge>
          </div>

          <div className="ink-surface overflow-x-auto p-3 ink-font-mono text-xs leading-6">
            {activeFile.lines
              .filter((line) => (viewMode === "diff" ? true : line.kind !== "del"))
              .map((line) => (
                <div
                  key={`${activeFile.id}-${line.num}`}
                  className={cn(
                    "flex gap-3 px-2 [border-radius:var(--ink-radius-sm)]",
                    viewMode === "diff" && line.kind === "add" && "bg-[var(--ink-wash-b)] text-[var(--ink-fg)]",
                    viewMode === "diff" && line.kind === "del" && "bg-[var(--ink-wash-a)] text-[var(--ink-muted)] line-through",
                  )}
                >
                  <span className="w-5 shrink-0 select-none text-right text-[var(--ink-muted)] tabular-nums">
                    {line.num}
                  </span>
                  <code className="whitespace-pre">{line.text || " "}</code>
                </div>
              ))}
          </div>
        </div>

        {/* Right Margin AI Ink Reviewer */}
        <aside
          className={cn(
            "border-t border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)]/35 p-4 lg:border-l lg:border-t-0",
            zenMode ? "lg:col-span-4" : "lg:col-span-3",
          )}
        >
          <div className="mb-2.5 flex items-center gap-1.5">
            <SparkleIcon size={14} className="text-[var(--ink-accent)]" />
            <span className="ink-font-display text-xs font-bold uppercase tracking-wide">
              {vi ? "Bút Phê Mực AI" : "Sumi AI Margin Note"}
            </span>
          </div>
          <MarginNote>{vi ? activeFile.noteVi : activeFile.noteEn}</MarginNote>

          <div className="mt-4 space-y-2 border-t border-dashed border-[var(--ink-border-subtle)] pt-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[var(--ink-muted)]">{vi ? "Registry Imports" : "Registry Imports"}</span>
              <Badge variant="success" className="py-0 text-[11px]">
                0 ../
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--ink-muted)]">Knowns UI Audit</span>
              <Badge variant="success" className="py-0 text-[11px]">
                0 issues
              </Badge>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Terminal / Verification Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] px-4 py-2 text-xs">
        <div className="flex items-center gap-2 ink-font-mono">
          <TerminalIcon size={14} className="text-[var(--ink-secondary)]" />
          <span>
            {runState === "passed"
              ? vi
                ? "tsc --noEmit · vitest · verify-registry: XANH (0 lỗi)"
                : "tsc --noEmit · vitest · verify-registry: PASS (0 errors)"
              : vi
                ? "Đang kiểm chứng nét mực..."
                : "Running verification..."}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-medium text-[var(--ink-success)]">
          <CheckIcon size={14} />
          <span>{vi ? "Sẵn sàng đóng ấn" : "Ready to seal"}</span>
        </span>
      </div>
    </div>
  );
}
