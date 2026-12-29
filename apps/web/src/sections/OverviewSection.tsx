import {
  ArrowRightIcon,
  Badge,
  Button,
  CodeBlock,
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
  type InkwellTheme,
} from "inkwell-ui";
import { COPY, type Locale, type NavTab } from "../i18n";

const MEDIUM_ORDER_NUM: Record<InkwellTheme, string> = {
  ink: "01",
  draft: "02",
  watercolor: "03",
  woodblock: "04",
  chalk: "05",
};

function MediumArtVignette({ id, vi }: { id: InkwellTheme; vi: boolean }) {
  if (id === "ink") {
    return (
      <div className="relative flex h-[76px] items-center justify-between overflow-hidden border-[1.6px] border-[var(--ink-border)] bg-[var(--ink-bg)] px-3 py-2 [border-radius:255px_12px_225px_12px/12px_225px_12px_255px]">
        {/* Diagonal manga cross-hatching swatch */}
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
          {/* Cross-hatch shading strokes */}
          <g stroke="var(--ink-border)" strokeWidth="1.15" strokeOpacity="0.7">
            <line x1="12" y1="24" x2="24" y2="10" />
            <line x1="18" y1="26" x2="30" y2="12" />
            <line x1="24" y1="28" x2="36" y2="14" />
            <line x1="14" y1="14" x2="28" y2="25" />
            <line x1="20" y1="12" x2="34" y2="23" />
          </g>
          {/* Red editor's pen accent dot */}
          <circle cx="96" cy="14" r="5.5" fill="var(--ink-secondary)" />
          <circle cx="96" cy="14" r="8.5" fill="none" stroke="var(--ink-secondary)" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
        <span className="ink-font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
          0.5mm
        </span>
      </div>
    );
  }

  if (id === "draft") {
    return (
      <div className="relative flex h-[76px] flex-col justify-between border border-[var(--ink-border)] bg-[var(--ink-bg)] px-2.5 py-2 [background-image:linear-gradient(to_right,rgba(29,78,137,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(29,78,137,0.16)_1px,transparent_1px)] [background-size:12px_12px]">
        <div className="flex items-center justify-between text-[9px] ink-font-mono font-semibold text-[var(--ink-accent)]">
          <span>SEC A-1</span>
          <span className="text-[var(--ink-secondary)]">240mm</span>
        </div>
        <svg viewBox="0 0 156 38" className="h-9 w-full overflow-visible" aria-hidden="true">
          {/* Architectural drafting box with overshoot ticks */}
          <line x1="4" y1="10" x2="152" y2="10" stroke="var(--ink-border)" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="20" y1="2" x2="20" y2="34" stroke="var(--ink-border)" strokeWidth="1.2" />
          <line x1="136" y1="2" x2="136" y2="34" stroke="var(--ink-border)" strokeWidth="1.2" />
          {/* Compass arc */}
          <path d="M52 28 A26 26 0 0 1 104 28" fill="none" stroke="var(--ink-accent)" strokeWidth="1.3" strokeDasharray="3 2" />
          {/* Dimension line with arrowheads */}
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
        className="relative flex h-[76px] items-center justify-between overflow-hidden px-3 py-2 [border-radius:20px_10px_18px_12px/12px_18px_10px_20px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 85% at 18% 35%, rgba(42, 145, 155, 0.36) 0%, transparent 70%), radial-gradient(ellipse 60% 80% at 62% 72%, rgba(235, 126, 112, 0.36) 0%, transparent 70%), radial-gradient(ellipse 55% 75% at 88% 28%, rgba(242, 194, 88, 0.42) 0%, transparent 70%), #fffaf2",
          border: "1.2px solid rgba(54, 134, 140, 0.28)",
        }}
      >
        <svg viewBox="0 0 144 52" className="h-12 w-full overflow-visible" aria-hidden="true">
          <path
            d="M8 32 C28 14, 54 16, 76 28 C98 40, 118 22, 138 18"
            fill="none"
            stroke="rgba(42, 133, 137, 0.58)"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M16 38 C42 26, 72 38, 128 24"
            fill="none"
            stroke="rgba(219, 112, 92, 0.48)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="34" cy="14" r="5" fill="rgba(242, 194, 88, 0.65)" />
          <circle cx="118" cy="38" r="4" fill="rgba(42, 133, 137, 0.45)" />
          <circle cx="96" cy="13" r="3" fill="rgba(219, 112, 92, 0.55)" />
        </svg>
      </div>
    );
  }

  if (id === "woodblock") {
    return (
      <div className="relative flex h-[76px] items-center justify-between border-2 border-[var(--ink-border)] bg-[var(--ink-bg)] px-2.5 py-2 shadow-[inset_0_0_0_2px_var(--ink-surface),inset_0_0_0_3.5px_var(--ink-accent)]">
        {/* Authentic Dong Ho folk mineral pigment bands */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1">
            <span className="h-3.5 w-6 border border-[#1b1612] bg-[#c03221]" title="Son Thiên Thai" />
            <span className="h-3.5 w-6 border border-[#1b1612] bg-[#d99b26]" title="Vàng Hoa Hòe" />
            <span className="h-3.5 w-6 border border-[#1b1612] bg-[#1f565a]" title="Xanh Lá Chàm" />
          </div>
          <span className="ink-font-serif text-[10px] font-bold tracking-wide text-[var(--ink-fg)]">
            {vi ? "GIẤY ĐIỆP · MỘC BẢN" : "GIẤY ĐIỆP · WOODCUT"}
          </span>
        </div>
        <WoodblockSeal text={"ĐÔNG\nHỒ"} size={44} className="shrink-0" />
      </div>
    );
  }

  // Chalk: Always moss chalkboard doodle with pastel chalk sticks
  return (
    <div
      className="relative flex h-[76px] items-center justify-between border-2 border-dashed border-[rgba(251,249,240,0.65)] px-3 py-2 [border-radius:14px_6px_12px_7px/7px_12px_6px_14px]"
      style={{
        background:
          "radial-gradient(ellipse 70% 60% at 32% 40%, rgba(251,249,240,0.12) 0%, transparent 72%), #162921",
      }}
    >
      <svg viewBox="0 0 132 48" className="h-11 w-full overflow-visible" aria-hidden="true">
        {/* Butter-yellow chalk star */}
        <path
          d="M18 10 L21 19 L30 19 L23 24 L25 33 L18 28 L11 33 L13 24 L6 19 L15 19 Z"
          fill="none"
          stroke="#ffe07d"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Sky-blue chalk wave */}
        <path
          d="M42 26 Q56 12, 70 26 T98 22 T124 24"
          fill="none"
          stroke="#8ce0ff"
          strokeWidth="2.2"
          strokeDasharray="5 3"
          strokeLinecap="round"
        />
        {/* Coral-pink chalk underline */}
        <path
          d="M44 37 Q84 32, 122 38"
          fill="none"
          stroke="#ffa8a8"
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
  onNavigate: (tab: NavTab) => void;
}) {
  const t = COPY[locale];
  const vi = locale === "vi";
  const { theme, mode, setTheme } = useInkwell();

  return (
    <div className="space-y-14">
      {/* Split Hero */}
      <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <Badge variant="wash" className="py-1 text-xs">
            <FountainPenIcon size={13} />
            {t.heroBadge}
          </Badge>

          <h1 className="ink-font-display text-4xl font-bold leading-tight tracking-tight text-[var(--ink-fg)] sm:text-5xl">
            {t.heroTitlePrefix}{" "}
            <DoodleUnderline variant="wavy" seed="hero-underline">
              {t.heroTitleUnderline}
            </DoodleUnderline>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <InkRippleButton size="md" variant="primary" onClick={() => onNavigate("components")}>
              {t.ctaComponents}
              <ArrowRightIcon size={15} />
            </InkRippleButton>
            <Button size="md" variant="outline" onClick={() => onNavigate("studios")}>
              <PaletteIcon size={15} />
              {t.ctaStudios}
            </Button>
            <Button size="md" variant="wash" onClick={() => onNavigate("templates")}>
              {vi ? "3 Mẫu Ứng Dụng" : "3 App Templates"}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[var(--ink-muted)]">
            <span>
              <strong className="text-[var(--ink-fg)]">5</strong> {vi ? "Chất liệu × Sáng/Tối" : "Mediums × Light/Dark"}
            </span>
            <span>·</span>
            <span>
              <strong className="text-[var(--ink-fg)]">101</strong> {vi ? "Mục Registry (100% Live)" : "Registry Items (100% Live)"}
            </span>
            <span>·</span>
            <span>
              <strong className="text-[var(--ink-fg)]">65</strong> {vi ? "Icon SVG Vẽ Tay" : "Hand-Drawn Icons"}
            </span>
            <span>·</span>
            <span>
              <strong className="text-[var(--ink-fg)]">MCP + 8</strong> {vi ? "Kỹ năng AI" : "AI Skills"}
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
                  <HighlighterMark tone="coral">Bảng Phấn</HighlighterMark> ngay trên thanh công cụ!
                </>
              ) : (
                <>
                  Switch between <HighlighterMark tone="butter">Đông Hồ Woodblock</HighlighterMark>,{" "}
                  <HighlighterMark tone="mint">Watercolor</HighlighterMark>, and{" "}
                  <HighlighterMark tone="coral">Chalkboard</HighlighterMark> in the top toolbar!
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

      {/* 5 Art Mediums Side-by-Side Comparison Strip — Each Rendered in Its Native Artistic World */}
      <section id="five-art-mediums" className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="ink-font-display text-2xl font-bold sm:text-3xl">{t.mediumsTitle}</h2>
          <p className="text-sm text-[var(--ink-muted)]">{t.mediumsDesc}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {INKWELL_THEMES.map((id) => {
            const meta = INKWELL_THEME_META[id];
            const isActive = theme === id;
            // Chalk preview ALWAYS renders on its signature dark moss-green blackboard
            const previewMode = id === "chalk" ? "dark" : mode;
            return (
              <InkwellProvider
                key={id}
                target="self"
                theme={id}
                mode={previewMode}
                className="ink-stage-bare p-2"
              >
                <div
                  role="button"
                  tabIndex={0}
                  data-medium-card={id}
                  onClick={() => setTheme(id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setTheme(id);
                    }
                  }}
                  className={`ink-frame ink-interactive flex h-full flex-col justify-between gap-3.5 p-4 text-left ${
                    isActive ? "ring-2 ring-[var(--ink-ring)] ring-offset-2 ring-offset-[var(--ink-bg)]" : ""
                  }`}
                >
                  <div className="space-y-3">
                    {/* Top Index + Swatches */}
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

                    {/* Signature Native Art Vignette per Medium */}
                    <MediumArtVignette id={id} vi={vi} />

                    {/* Medium Name & Craft Character */}
                    <div className="space-y-1">
                      <h3 className="ink-font-display text-base font-bold leading-snug text-[var(--ink-fg)]">
                        {vi ? meta.nameVi : meta.name}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                        {vi ? meta.taglineVi : meta.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-dashed border-[var(--ink-border-subtle)] pt-2.5">
                    <span className="ink-font-hand truncate text-xs text-[var(--ink-muted)]">
                      {vi ? meta.mediumVi : meta.medium}
                    </span>
                    <span className="ink-font-display shrink-0 whitespace-nowrap text-xs font-bold text-[var(--ink-accent)]">
                      {isActive ? (vi ? "★ Đang dùng" : "★ Active") : vi ? "Áp dụng →" : "Apply →"}
                    </span>
                  </div>
                </div>
              </InkwellProvider>
            );
          })}
        </div>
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

      {/* Quick Install Dual Distribution */}
      <section className="space-y-4">
        <h2 className="ink-font-display text-2xl font-bold">{t.quickInstallTitle}</h2>
        <Tabs defaultValue="npm">
          <TabsList>
            <TabsTrigger value="npm">npm Package</TabsTrigger>
            <TabsTrigger value="cli">@inkwell-ui/cli</TabsTrigger>
            <TabsTrigger value="shadcn">shadcn Registry</TabsTrigger>
            <TabsTrigger value="mcp">stdio MCP Server</TabsTrigger>
          </TabsList>
          <TabsContent value="npm">
            <CodeBlock
              language="bash"
              filename="Standalone npm + styles.css"
              code={`npm install inkwell-ui

// App.tsx
import { InkwellProvider, SketchBox, WoodblockSeal, Button } from "inkwell-ui";
import "inkwell-ui/styles.css";`}
            />
          </TabsContent>
          <TabsContent value="cli">
            <CodeBlock
              language="bash"
              filename="Inkwell CLI & AI Skills"
              code={`npx @inkwell-ui/cli init
npx @inkwell-ui/cli add inkwell-provider sketch-box watercolor-wash-card woodblock-seal
npx @inkwell-ui/cli skill install --all`}
            />
          </TabsContent>
          <TabsContent value="shadcn">
            <CodeBlock
              language="bash"
              filename="shadcn-compatible /r/*.json"
              code={`npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/inkwell-provider.json
npx shadcn@latest add https://trungtien-org.github.io/inkwell-ui/r/sketch-flowchart.json`}
            />
          </TabsContent>
          <TabsContent value="mcp">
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
}`}
            />
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
