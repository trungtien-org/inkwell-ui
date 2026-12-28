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
} from "inkwell-ui";
import { COPY, type Locale, type NavTab } from "../i18n";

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

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <InkRippleButton size="lg" variant="primary" onClick={() => onNavigate("components")}>
              {t.ctaComponents}
              <ArrowRightIcon size={16} />
            </InkRippleButton>
            <Button size="lg" variant="outline" onClick={() => onNavigate("studios")}>
              <PaletteIcon size={16} />
              {t.ctaStudios}
            </Button>
            <Button size="lg" variant="wash" onClick={() => onNavigate("templates")}>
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

      {/* 5 Art Mediums Side-by-Side Comparison Strip */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="ink-font-display text-2xl font-bold sm:text-3xl">{t.mediumsTitle}</h2>
          <p className="text-sm text-[var(--ink-muted)]">{t.mediumsDesc}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {INKWELL_THEMES.map((id) => {
            const meta = INKWELL_THEME_META[id];
            const isActive = theme === id;
            return (
              <InkwellProvider
                key={id}
                target="self"
                theme={id}
                mode={mode}
                className="rounded-xl p-1"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setTheme(id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setTheme(id);
                    }
                  }}
                  className={`ink-frame ink-interactive flex h-full flex-col justify-between gap-3 p-4 text-left ${
                    isActive ? "ring-2 ring-[var(--ink-accent)] ring-offset-2" : ""
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={isActive ? "accent" : "wash"}>{id}</Badge>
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
                    <h3 className="ink-font-display text-base font-bold leading-snug">
                      {vi ? meta.nameVi : meta.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                      {vi ? meta.taglineVi : meta.tagline}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-dashed border-[var(--ink-border-subtle)] pt-2.5">
                    <span className="ink-font-hand text-xs text-[var(--ink-muted)]">
                      {vi ? meta.mediumVi : meta.medium}
                    </span>
                    <span className="text-xs font-semibold text-[var(--ink-accent)]">
                      {isActive ? (vi ? "Đang dùng" : "Active") : vi ? "Áp dụng →" : "Apply →"}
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
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
