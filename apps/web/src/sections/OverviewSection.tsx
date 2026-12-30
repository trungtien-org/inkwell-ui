import {
  ArrowRightIcon,
  Badge,
  Button,
  CodeBlock,
  CopyField,
  DoodleUnderline,
  FountainPenIcon,
  HighlighterMark,
  INKWELL_THEMES,
  INKWELL_THEME_META,
  InkRippleButton,
  InkwellProvider,
  LivingBotanicalCanvas,
  MarginNote,
  PaletteIcon,
  SketchBox,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  WoodblockSeal,
  useInkwell,
  type InkwellMode,
  type InkwellTheme,
} from "inkwell-ui";
import { REGISTRY_BASE_URL } from "../components/ShowcaseCard";
import { COPY, type Locale } from "../i18n";

const MEDIUM_ORDER_NUM: Record<InkwellTheme, string> = {
  ink: "01",
  draft: "02",
  watercolor: "03",
  woodblock: "04",
  chalk: "05",
};

function MediumArtVignette({
  id,
  mode,
  vi,
}: {
  id: InkwellTheme;
  mode: InkwellMode;
  vi: boolean;
}) {
  if (id === "ink") {
    return (
      <div className="relative flex h-[76px] items-center justify-between overflow-hidden border-2 border-[var(--ink-border)] bg-[var(--ink-bg)] px-3 py-2 [border-radius:255px_12px_225px_12px/12px_225px_12px_255px]">
        <svg viewBox="0 0 112 52" className="h-12 w-28 overflow-visible" aria-hidden="true">
          <path
            d="M4 40 C24 38, 42 12, 62 16 C76 19, 86 36, 106 24"
            fill="none"
            stroke="var(--ink-border)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M8 44 C28 42, 46 17, 66 21"
            fill="none"
            stroke="var(--ink-border)"
            strokeWidth="1.1"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
          <g stroke="var(--ink-border)" strokeWidth="1.15" strokeOpacity="0.7">
            <line x1="12" y1="24" x2="24" y2="10" />
            <line x1="18" y1="26" x2="30" y2="12" />
            <line x1="24" y1="28" x2="36" y2="14" />
            <line x1="14" y1="14" x2="28" y2="25" />
            <line x1="20" y1="12" x2="34" y2="23" />
          </g>
          <circle cx="96" cy="14" r="5.5" fill="var(--ink-secondary)" />
          <circle cx="96" cy="14" r="8.5" fill="none" stroke="var(--ink-secondary)" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
        <span className="ink-font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
          0.5mm
        </span>
      </div>
    );
  }

  if (id === "draft") {
    return (
      <div className="relative flex h-[76px] flex-col justify-between border border-[var(--ink-border)] bg-[var(--ink-bg)] px-2.5 py-2 [background-image:linear-gradient(to_right,rgba(29,78,137,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(29,78,137,0.16)_1px,transparent_1px)] [background-size:12px_12px]">
        <div className="flex items-center justify-between text-[11px] ink-font-mono font-semibold text-[var(--ink-accent)]">
          <span>SEC A-1</span>
          <span className="text-[var(--ink-secondary)]">240mm</span>
        </div>
        <svg viewBox="0 0 156 38" className="h-9 w-full overflow-visible" aria-hidden="true">
          <line x1="4" y1="10" x2="152" y2="10" stroke="var(--ink-border)" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="20" y1="2" x2="20" y2="34" stroke="var(--ink-border)" strokeWidth="1.2" />
          <line x1="136" y1="2" x2="136" y2="34" stroke="var(--ink-border)" strokeWidth="1.2" />
          <path d="M52 28 A26 26 0 0 1 104 28" fill="none" stroke="var(--ink-accent)" strokeWidth="1.3" strokeDasharray="3 2" />
          <line x1="20" y1="28" x2="136" y2="28" stroke="var(--ink-secondary)" strokeWidth="1.4" />
          <polyline points="25,25 20,28 25,31" fill="none" stroke="var(--ink-secondary)" strokeWidth="1.3" />
          <polyline points="131,25 136,28 131,31" fill="none" stroke="var(--ink-secondary)" strokeWidth="1.3" />
          <circle cx="78" cy="18" r="2.2" fill="var(--ink-secondary)" />
        </svg>
      </div>
    );
  }

  if (id === "watercolor") {
    return (
      <div
        className="relative flex h-[76px] items-center justify-between overflow-hidden border border-[var(--ink-border)] px-3 py-2 [border-radius:12px_6px_10px_8px/8px_10px_6px_12px]"
        style={{
          background:
            mode === "dark"
              ? "radial-gradient(ellipse 65% 85% at 18% 35%, rgba(94, 199, 193, 0.34) 0%, transparent 70%), radial-gradient(ellipse 60% 80% at 62% 72%, rgba(240, 148, 124, 0.3) 0%, transparent 70%), var(--ink-bg)"
              : "radial-gradient(ellipse 65% 85% at 18% 35%, rgba(42, 145, 155, 0.36) 0%, transparent 70%), radial-gradient(ellipse 60% 80% at 62% 72%, rgba(235, 126, 112, 0.36) 0%, transparent 70%), radial-gradient(ellipse 55% 75% at 88% 28%, rgba(242, 194, 88, 0.42) 0%, transparent 70%), var(--ink-surface)",
        }}
      >
        <svg viewBox="0 0 144 52" className="h-12 w-full overflow-visible" aria-hidden="true">
          <path
            d="M8 32 C28 14, 54 16, 76 28 C98 40, 118 22, 138 18"
            fill="none"
            stroke="var(--ink-accent)"
            strokeOpacity="0.62"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M16 38 C42 26, 72 38, 128 24"
            fill="none"
            stroke="var(--ink-secondary)"
            strokeOpacity="0.52"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="34" cy="14" r="5" fill="var(--ink-wash-c)" />
          <circle cx="118" cy="38" r="4" fill="var(--ink-wash-a)" />
          <circle cx="96" cy="13" r="3" fill="var(--ink-wash-b)" />
        </svg>
      </div>
    );
  }

  if (id === "woodblock") {
    return (
      <div className="ink-well relative flex h-[76px] items-center justify-between border border-[var(--ink-accent)]/55 bg-[var(--ink-bg)] px-2.5 py-2">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1">
            <span
              className="h-3.5 w-6 border border-[var(--ink-border)]"
              style={{ backgroundColor: "#c03221" }}
              title="Son Thiên Thai"
            />
            <span
              className="h-3.5 w-6 border border-[var(--ink-border)]"
              style={{ backgroundColor: "#d99b26" }}
              title="Vàng Hoa Hòe"
            />
            <span
              className="h-3.5 w-6 border border-[var(--ink-border)]"
              style={{ backgroundColor: "#1f565a" }}
              title="Xanh Lá Chàm"
            />
          </div>
          <span className="ink-font-serif text-[11px] font-bold tracking-wide text-[var(--ink-fg)]">
            {vi ? "GIẤY ĐIỆP" : "WOODCUT"}
          </span>
        </div>
        <WoodblockSeal text={"ĐÔNG\nHỒ"} size={44} className="shrink-0" />
      </div>
    );
  }

  // Chalk: Limestone plaster in Light mode, classic moss blackboard in Dark mode!
  return (
    <div
      className="relative flex h-[76px] items-center justify-between border-2 border-dashed border-[var(--ink-border)] bg-[var(--ink-bg)] px-3 py-2 [border-radius:14px_6px_12px_7px/7px_12px_6px_14px]"
    >
      <svg viewBox="0 0 132 48" className="h-11 w-full overflow-visible" aria-hidden="true">
        <path
          d="M18 10 L21 19 L30 19 L23 24 L25 33 L18 28 L11 33 L13 24 L6 19 L15 19 Z"
          fill="none"
          stroke="var(--ink-accent)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M42 26 Q56 12, 70 26 T98 22 T124 24"
          fill="none"
          stroke="var(--ink-fg)"
          strokeWidth="2.2"
          strokeDasharray="5 3"
          strokeLinecap="round"
        />
        <path
          d="M44 37 Q84 32, 122 38"
          fill="none"
          stroke="var(--ink-secondary)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function OverviewSection({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate: (path: string) => void;
}) {
  const t = COPY[locale];
  const vi = locale === "vi";
  const { theme, mode, setTheme, setMode } = useInkwell();

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Split Hero */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <Badge variant="wash" className="py-1 text-xs">
            <FountainPenIcon size={13} />
            {t.heroBadge}
          </Badge>

          <h1 className="ink-font-display text-4xl font-bold leading-tight tracking-tight text-[var(--ink-fg)] [text-wrap:balance] sm:text-5xl">
            {t.heroTitlePrefix}{" "}
            <DoodleUnderline variant="wavy" seed="hero-underline" className="whitespace-nowrap">
              {t.heroTitleUnderline}
            </DoodleUnderline>{" "}
            {t.heroTitleSuffix}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            {t.heroSubtitle}
          </p>

          {/* Compact 1-line CopyField right in Hero */}
          <div className="max-w-xl">
            <CopyField
              prefix="$"
              value={`npx shadcn@latest add ${REGISTRY_BASE_URL}/inkwell-provider.json`}
              copyLabel={vi ? "Chép lệnh" : "Copy"}
              copiedLabel={vi ? "Đã chép" : "Copied"}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <InkRippleButton size="md" variant="primary" onClick={() => onNavigate("/components")}>
              {t.ctaComponents}
              <ArrowRightIcon size={15} />
            </InkRippleButton>
            <Button size="md" variant="outline" onClick={() => onNavigate("/studios")}>
              <PaletteIcon size={15} />
              {t.ctaStudios}
            </Button>
            <Button size="md" variant="wash" onClick={() => onNavigate("/templates")}>
              {vi ? "4 Mẫu Ứng Dụng (Sumi IDE)" : "4 App Templates (Sumi IDE)"}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-xs text-[var(--ink-muted)]">
            <span>
              <strong className="ink-tabular text-[var(--ink-fg)]">5</strong> {vi ? "Chất liệu × Sáng/Tối" : "Mediums × Light/Dark"}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="ink-tabular text-[var(--ink-fg)]">114</strong> {vi ? "Mục Registry (100% Live)" : "Registry Items (100% Live)"}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="ink-tabular text-[var(--ink-fg)]">65</strong> {vi ? "Icon SVG Vẽ Tay" : "Hand-Drawn Icons"}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="ink-tabular text-[var(--ink-fg)]">MCP + 8</strong> {vi ? "Kỹ năng AI" : "AI Skills"}
            </span>
          </div>
        </div>

        {/* Live Procedural Hero Artwork */}
        <div className="relative space-y-3 lg:col-span-5">
          <LivingBotanicalCanvas
            height={285}
            caption={
              vi
                ? `Tranh procedural thích ứng theo chủ đề: ${INKWELL_THEME_META[theme].nameVi}`
                : `Adaptive procedural artwork · Medium: ${INKWELL_THEME_META[theme].name}`
            }
          />
          <div className="flex items-center justify-between gap-3">
            <MarginNote className="flex-1">
              {vi ? (
                <>
                  Thử đổi giữa <HighlighterMark tone="butter">Khắc Gỗ Đông Hồ</HighlighterMark>,{" "}
                  <HighlighterMark tone="mint">Màu Nước</HighlighterMark> và{" "}
                  <HighlighterMark tone="coral">Phấn Đá Vôi / Bảng Rêu</HighlighterMark> ngay trên thanh công cụ!
                </>
              ) : (
                <>
                  Switch between <HighlighterMark tone="butter">Đông Hồ Woodblock</HighlighterMark>,{" "}
                  <HighlighterMark tone="mint">Watercolor</HighlighterMark>, and{" "}
                  <HighlighterMark tone="coral">Limestone / Moss Chalk</HighlighterMark> in the top toolbar!
                </>
              )}
            </MarginNote>
            <WoodblockSeal
              text={vi ? "MỰC\nSỐNG" : "INK\nWELL"}
              size={60}
              className="shrink-0"
            />
          </div>
        </div>
      </section>

      {/* 5 Art Mediums Side-by-Side Comparison Strip */}
      <section id="five-art-mediums" className="scroll-mt-32 space-y-5">
        <div className="space-y-1.5">
          <h2 className="ink-font-display text-2xl font-bold sm:text-3xl">{t.mediumsTitle}</h2>
          <p className="text-sm text-[var(--ink-muted)]">{t.mediumsDesc}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {INKWELL_THEMES.map((id) => {
            const meta = INKWELL_THEME_META[id];
            const isActive = theme === id;
            return (
              <InkwellProvider
                key={id}
                target="self"
                theme={id}
                mode={mode}
                className="ink-stage-bare p-2"
              >
                <button
                  type="button"
                  data-medium-card={id}
                  aria-pressed={isActive}
                  onClick={() => setTheme(id)}
                  className={`ink-frame ink-interactive flex h-full w-full flex-col justify-between gap-3.5 p-4 text-left ${
                    isActive ? "ring-2 ring-[var(--ink-ring)] ring-offset-2 ring-offset-[var(--ink-bg)]" : ""
                  }`}
                >
                  <div className="w-full space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={isActive ? "accent" : "default"} className="text-[11px] font-bold">
                        {MEDIUM_ORDER_NUM[id]} {id.toUpperCase()}
                      </Badge>
                      <div className="flex items-center gap-1">
                        {Object.values(meta.swatches).map((hex, i) => (
                          <span
                            key={i}
                            className="h-3 w-3 rounded-full border border-[var(--ink-border)]"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <MediumArtVignette id={id} mode={mode} vi={vi} />

                    <div className="space-y-1">
                      <h3 className="ink-font-display text-base font-bold leading-snug text-[var(--ink-fg)]">
                        {vi ? meta.nameVi : meta.name}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                        {vi ? meta.taglineVi : meta.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-dashed border-[var(--ink-border-subtle)] pt-2.5">
                    <span className="ink-font-hand min-w-0 truncate text-xs leading-tight text-[var(--ink-muted)]">
                      {vi ? meta.mediumVi : meta.medium}
                    </span>
                    <span className="ink-font-display shrink-0 whitespace-nowrap text-xs font-bold text-[var(--ink-accent)]">
                      {isActive ? (vi ? "★ Đang dùng" : "★ Active") : vi ? "Áp dụng →" : "Apply →"}
                    </span>
                  </div>
                </button>
              </InkwellProvider>
            );
          })}
        </div>

        {/* Dedicated Chalk Light vs Chalk Dark Side-by-Side Proof */}
        <div className="grid grid-cols-1 gap-5 pt-2 md:grid-cols-2">
          <InkwellProvider target="self" theme="chalk" mode="light" className="ink-frame p-5">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row">
              <div className="min-w-0 space-y-1">
                <Badge variant="accent" className="text-[11px]">CHALK · LIGHT</Badge>
                <h3 className="ink-font-display text-lg font-bold">
                  {vi ? "Phấn Sáng — Tường Đá Vôi Ấm" : "Chalk Light — Sunlit Limestone Plaster"}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                  {vi
                    ? "Nền vôi sáng ấm (#F3EFE6) với nét phấn than & phấn xanh trầm đạt chuẩn tương phản WCAG AA."
                    : "Warm sunlit limestone plaster (#F3EFE6) with crisp charcoal & mineral-teal chalk strokes (WCAG AA)."}
                </p>
              </div>
              <Button
                size="sm"
                variant="primary"
                className="shrink-0 self-start"
                onClick={() => {
                  setTheme("chalk");
                  setMode("light");
                }}
              >
                {vi ? "Dùng Phấn Sáng" : "Use Chalk Light"}
              </Button>
            </div>
          </InkwellProvider>

          <InkwellProvider target="self" theme="chalk" mode="dark" className="ink-frame p-5">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row">
              <div className="min-w-0 space-y-1">
                <Badge variant="accent" className="text-[11px]">CHALK · DARK</Badge>
                <h3 className="ink-font-display text-lg font-bold">
                  {vi ? "Phấn Tối — Bảng Xanh Rêu Cổ Điển" : "Chalk Dark — Classic Moss Blackboard"}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                  {vi
                    ? "Bảng xanh rêu sâu (#162921) phủ bụi phấn bông lau bảng cùng phấn trắng & phấn pastel."
                    : "Deep moss-green classroom blackboard (#162921) with felt-eraser smudges & pastel chalk sticks."}
                </p>
              </div>
              <Button
                size="sm"
                variant="primary"
                className="shrink-0 self-start"
                onClick={() => {
                  setTheme("chalk");
                  setMode("dark");
                }}
              >
                {vi ? "Dùng Phấn Tối" : "Use Chalk Dark"}
              </Button>
            </div>
          </InkwellProvider>
        </div>
      </section>

      {/* New v2.4 Micro-Controls Spotlight (border-light editorial strip) */}
      <section className="ink-well flex flex-col items-start justify-between gap-4 border border-dashed border-[var(--ink-border-subtle)] p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="seal" className="ink-tabular text-[11px]">v2.4.0 · NEW</Badge>
            <h2 className="ink-font-display text-xl font-bold text-[var(--ink-fg)]">
              {vi ? "12 Micro-Components Thủ Công Mới" : "12 New Hand-Crafted Micro-Controls"}
            </h2>
          </div>
          <p className="max-w-2xl text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
            {vi
              ? "SegmentedControl, NumberStepper, InkStatusDot, CopyField, InlineEdit, AvatarGroup, BrushRating, SketchSparkline, PigmentMeter, SealHoldConfirm, PigmentSwatchPicker và EmptyState."
              : "SegmentedControl, NumberStepper, InkStatusDot, CopyField, InlineEdit, AvatarGroup, BrushRating, SketchSparkline, PigmentMeter, SealHoldConfirm, PigmentSwatchPicker, and EmptyState."}
          </p>
        </div>
        <Button size="sm" variant="primary" className="shrink-0" onClick={() => onNavigate("/components")}>
          <span>{vi ? "Xem 12 Component" : "Browse Micro-Controls"}</span>
          <ArrowRightIcon size={14} />
        </Button>
      </section>

      {/* Craft Pillars + Vietnamese Diacritics Proof */}
      <section className="space-y-5">
        <h2 className="ink-font-display text-2xl font-bold sm:text-3xl">{t.craftTitle}</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {t.craftCards.map((card, i) => (
            <SketchBox
              key={card.title}
              seed={`craft-pillar-${i}`}
              fillStyle={i === 1 ? "wash" : i === 0 ? "hachure" : "none"}
            >
              <h3 className="ink-font-serif text-lg font-semibold text-[var(--ink-fg)]">
                {card.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">{card.body}</p>
            </SketchBox>
          ))}
        </div>

        <div className="ink-frame ink-wash p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
            <span className="ink-font-hand text-sm font-semibold text-[var(--ink-accent)]">
              {t.vietTypeDemoTitle}
            </span>
            <span className="ink-font-mono text-xs text-[var(--ink-muted)]">
              Shantell Sans · Patrick Hand · Lora · Be Vietnam Pro
            </span>
          </div>
          <p className="ink-font-display text-xl leading-snug text-[var(--ink-fg)] sm:text-2xl">
            “{t.vietTypeQuote}”
          </p>
          <p className="ink-font-serif mt-2 text-sm italic text-[var(--ink-muted)]">
            {t.vietTypeQuote}
          </p>
        </div>
      </section>

      {/* Quick Install — shadcn Registry FIRST (100% Working) */}
      <section className="space-y-4">
        <h2 className="ink-font-display text-2xl font-bold">{t.quickInstallTitle}</h2>
        <Tabs defaultValue="shadcn">
          <TabsList>
            <TabsTrigger value="shadcn">shadcn Registry ({vi ? "Chạy ngay" : "Works Now"})</TabsTrigger>
            <TabsTrigger value="cli">Standalone CLI</TabsTrigger>
            <TabsTrigger value="mcp">stdio MCP Server</TabsTrigger>
            <TabsTrigger value="package">@trungtien-org/inkwell-ui</TabsTrigger>
          </TabsList>
          <TabsContent value="shadcn">
            <CodeBlock
              language="bash"
              filename="shadcn-compatible /r/*.json (100% verified on Vite 6 + React 19 + Tailwind v4)"
              code={`npx shadcn@latest add ${REGISTRY_BASE_URL}/inkwell-provider.json
npx shadcn@latest add ${REGISTRY_BASE_URL}/sketch-box.json
npx shadcn@latest add ${REGISTRY_BASE_URL}/woodblock-seal.json

# In src/index.css:
# @import "tailwindcss";
# @import "./styles/inkwell.css";`}
            />
          </TabsContent>
          <TabsContent value="cli">
            <CodeBlock
              language="bash"
              filename="@trungtien-org/inkwell-ui-cli (GitHub / local tarball — not yet on npmjs.org)"
              code={`# Distributed via GitHub / local tarball (bundles 114 registry items & 8 AI skills offline)
node packages/cli/dist/index.js init
node packages/cli/dist/index.js list
node packages/cli/dist/index.js add inkwell-provider sketch-box woodblock-seal
node packages/cli/dist/index.js diff woodblock-seal
node packages/cli/dist/index.js skill install --all`}
            />
          </TabsContent>
          <TabsContent value="mcp">
            <CodeBlock
              language="json"
              filename="mcp.json (local standalone build)"
              code={`{
  "mcpServers": {
    "inkwell-ui": {
      "command": "node",
      "args": ["/path/to/inkwell-ui/packages/cli/dist/index.js", "mcp"]
    }
  }
}`}
            />
          </TabsContent>
          <TabsContent value="package">
            <CodeBlock
              language="tsx"
              filename="@trungtien-org/inkwell-ui (GitHub / local tarball — not yet published on npmjs.org)"
              code={`// Currently distributed via GitHub or local npm pack tarball (v2.4.0)
import { InkwellProvider, SketchBox, WoodblockSeal, Button } from "@trungtien-org/inkwell-ui";
// Use theme.css (no preflight) if your host app already imports Tailwind CSS v4:
import "@trungtien-org/inkwell-ui/theme.css";`}
            />
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
