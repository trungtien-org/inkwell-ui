/**
 * @registry name="template-sumi-dev" type="block" title="TemplateSumiDevStudio" description="Minimalist Sumi-e ink-wash developer IDE & code review studio inspired by Sumi, featuring handscroll file tree with vermilion selection marks, toned-paper code canvas, diff toggle, margin AI ink reviewer, and tactile vermilion seal verification." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { CheckIcon, FolderIcon, FountainPenIcon, PlayIcon, SparkleIcon, TerminalIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { DoodleCircle, MarginNote } from "./doodle-annotations";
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
  pigmentLabelEn: string;
  pigmentLabelVi: string;
  lines: { num: number; kind?: "add" | "del" | "ctx"; text: string }[];
  promptEn: string;
  promptVi: string;
  noteEn: string;
  noteVi: string;
}

const SUMI_FILES: SumiFile[] = [
  {
    id: "sketch",
    path: "src/lib/inkwell/sketch-engine.ts",
    lang: "TypeScript",
    status: "modified",
    pigmentLabelEn: "Vermilion · Active",
    pigmentLabelVi: "Chu Sa · Đang sửa",
    promptEn: "Tighten wrist asymmetry and add a 1.12-turn hand-circled loop without hurting Mulberry32 determinism.",
    promptVi: "Tinh chỉnh độ tự nhiên cổ tay và bổ sung vòng khoanh tay 1.12 vòng giữ nguyên hạt giống Mulberry32.",
    noteEn: "Mulberry32 seed guarantees zero stroke jitter across React 19 concurrent renders while sketchCircleLoop adds natural pen tail overlap.",
    noteVi: "Hạt giống Mulberry32 đảm bảo nét mực không rung giật qua mọi lượt render React 19, trong khi sketchCircleLoop tạo đuôi khoanh tự nhiên.",
    lines: [
      { num: 1, text: "export function sketchCircleLoop(cx: number, cy: number, rx: number, ry: number) {" },
      { num: 2, text: "  const rand = createPrng(\"sumi-circle\");" },
      { num: 3, kind: "del", text: "- const turns = 1.0; // flat mechanical closure" },
      { num: 4, kind: "add", text: "+ const turns = 1.12; // organic pen tail overlap" },
      { num: 5, text: "  return buildSpiralLoop({ cx, cy, rx, ry, turns, doubleStroke: true });" },
      { num: 6, text: "}" },
    ],
  },
  {
    id: "chalk",
    path: "src/styles/themes/chalk.css",
    lang: "CSS",
    status: "modified",
    pigmentLabelEn: "Indigo · Verified",
    pigmentLabelVi: "Chàm · Đã duyệt",
    promptEn: "Keep Chalk Light on warm limestone plaster (#F3EFE6) and Chalk Dark on classic moss blackboard (#162921).",
    promptVi: "Giữ Phấn Sáng trên tường vôi ấm (#F3EFE6) tách biệt hoàn toàn với bảng xanh rêu Tối (#162921).",
    noteEn: "Chalk Light achieves WCAG AA contrast on sunlit limestone plaster while Chalk Dark preserves classic moss blackboard dust.",
    noteVi: "Phấn Sáng đạt chuẩn tương phản WCAG AA trên tường vôi sáng, còn Phấn Tối giữ chất bụi phấn trên bảng xanh rêu.",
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
    pigmentLabelEn: "Pine · Sealed",
    pigmentLabelVi: "Tùng · Đã đóng ấn",
    promptEn: "Verify zero relative ../ imports across all 102 shadcn registry JSON entries.",
    promptVi: "Kiểm chứng 0 đường dẫn tương đối ../ trên toàn bộ 102 mục shadcn registry JSON.",
    noteEn: "All relative imports are rewritten to @/lib/inkwell/* during registry generation with 100% full HTTPS registryDependencies.",
    noteVi: "Mọi đường dẫn tương đối đều tự động chuyển sang @/lib/inkwell/* khi sinh registry cùng 100% URL HTTPS đầy đủ.",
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
          <FountainPenIcon size={16} className="text-[var(--ink-seal)]" />
          <span className="ink-font-display text-sm font-bold">
            {vi ? "Xưởng Mã Thủy Mặc (Sumi Dev Studio)" : "Sumi Ink Dev Studio"}
          </span>
          <Badge variant="wash" className="ink-font-mono py-0 text-[11px]">
            feat/v2.3-sumi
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
            {zenMode ? (vi ? "Hiện Cuộn Giấy" : "Show Scroll") : vi ? "Chế Độ Thiền" : "Zen Focus"}
          </Button>
          <Button size="sm" variant="seal" onClick={handleRunChecks}>
            <PlayIcon size={13} />
            {vi ? "Đóng Ấn Kiểm Thử" : "Seal & Verify"}
          </Button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Unrolled Handscroll File Tree */}
        {!zenMode ? (
          <aside className="border-b border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)]/65 p-3 lg:col-span-3 lg:border-r lg:border-b-0">
            <div className="ink-sumi-rule mb-2.5 flex items-center justify-between px-1">
              <span className="ink-font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                {vi ? "Cuộn Hồ Sơ" : "Handscroll Files"}
              </span>
              <span className="ink-font-mono text-[11px] tabular-nums text-[var(--ink-muted)]">
                {SUMI_FILES.length}
              </span>
            </div>
            <ul className="space-y-1.5">
              {SUMI_FILES.map((file) => {
                const active = file.id === activeFile.id;
                const statusColor =
                  file.status === "modified"
                    ? "text-[var(--ink-seal)]"
                    : file.status === "new"
                      ? "text-[var(--ink-success)]"
                      : "text-[var(--ink-info)]";
                return (
                  <li key={file.id}>
                    <button
                      type="button"
                      onClick={() => {
                        playSound("page");
                        setActiveFileId(file.id);
                      }}
                      className={cn(
                        "relative flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left text-xs transition-[background-color,color,border-color] [border-radius:var(--ink-radius-sm)]",
                        active
                          ? "border border-[var(--ink-border)] bg-[var(--ink-surface)] pl-3.5 font-semibold text-[var(--ink-fg)]"
                          : "border border-transparent text-[var(--ink-muted)] hover:bg-[var(--ink-paper-tint)] hover:text-[var(--ink-fg)]",
                      )}
                    >
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1.5 left-1 top-1.5 w-1 rounded-full bg-[var(--ink-seal)]"
                        />
                      ) : null}
                      <span className="flex min-w-0 items-center gap-1.5">
                        <FolderIcon size={13} className="shrink-0 text-[var(--ink-accent)]" />
                        <span className="truncate ink-font-mono">{file.path.split("/").pop()}</span>
                      </span>
                      <span className={cn("ink-font-mono shrink-0 text-[11px] font-bold", statusColor)}>
                        {file.status === "modified" ? "M" : file.status === "new" ? "A" : "·"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 flex items-center justify-between border-t border-dashed border-[var(--ink-border-subtle)] pt-3">
              <div className="space-y-0.5 text-[11px] leading-snug text-[var(--ink-muted)]">
                <div className="ink-font-serif font-medium text-[var(--ink-fg)]">
                  {vi ? "Tĩnh tại thủy mặc" : "Sumi-e quietude"}
                </div>
                <div>{vi ? activeFile.pigmentLabelVi : activeFile.pigmentLabelEn}</div>
              </div>
              <WoodblockSeal text={vi ? "THỦY\nMẶC" : "SUMI\nINK"} size={40} />
            </div>
          </aside>
        ) : null}

        {/* Center Toned-Paper Editor Canvas */}
        <div className={cn("min-w-0 space-y-3 p-4", zenMode ? "lg:col-span-8" : "lg:col-span-6")}>
          <div className="ink-sumi-rule flex flex-wrap items-center justify-between gap-2">
            <span className="ink-font-mono text-xs font-semibold text-[var(--ink-fg)]">
              {activeFile.path}
            </span>
            <Badge variant="wash" className="py-0 text-[11px]">
              {activeFile.lang}
            </Badge>
          </div>

          {/* Sumi Prompt Slip (high-contrast accent cloth slip) */}
          <div className="border-l-[3px] border-[var(--ink-seal)] bg-[var(--ink-accent)] px-3.5 py-2 text-xs leading-relaxed text-[var(--ink-accent-fg)] [border-radius:var(--ink-radius-sm)]">
            <span className="ink-font-mono mr-2 text-[11px] uppercase tracking-wider opacity-80">
              {vi ? "Ý niệm:" : "Prompt:"}
            </span>
            <span>{vi ? activeFile.promptVi : activeFile.promptEn}</span>
          </div>

          {/* Toned Paper Code Sheet with Left Vertical Brush Accent */}
          <div className="ink-surface overflow-x-auto border-l-[3px] border-l-[var(--ink-border-strong)] bg-[var(--ink-surface-alt)]/55 p-3 ink-font-mono text-xs leading-6">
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
          <div className="ink-sumi-rule mb-3 flex items-center gap-1.5">
            <SparkleIcon size={14} className="text-[var(--ink-seal)]" />
            <span className="ink-font-display text-xs font-bold uppercase tracking-wide">
              {vi ? "Bút Phê Mực AI" : "Sumi AI Margin Note"}
            </span>
          </div>
          <MarginNote>{vi ? activeFile.noteVi : activeFile.noteEn}</MarginNote>

          <div className="mt-4 space-y-2.5 border-t border-dashed border-[var(--ink-border-subtle)] pt-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[var(--ink-muted)]">{vi ? "Registry Items" : "Registry Items"}</span>
              <DoodleCircle seed="sumi-score" className="ink-font-mono text-[11px] font-bold text-[var(--ink-fg)]">
                102/102
              </DoodleCircle>
            </div>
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
