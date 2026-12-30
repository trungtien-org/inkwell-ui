import * as React from "react";
import {
  ArrowRightIcon,
  Button,
  CodeBlock,
  CopyField,
  DoodleUnderline,
  INKWELL_THEMES,
  INKWELL_THEME_META,
  InkRippleButton,
  InkStatusDot,
  InkwellProvider,
  InlineEdit,
  NumberStepper,
  PigmentMeter,
  SealHoldConfirm,
  SketchSparkline,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  WoodblockSeal,
  useInkwell,
  type InkwellTheme,
} from "inkwell-ui";
import { FieldSketchbookSpread } from "../components/FieldSketchbookSpread";
import { REGISTRY_BASE_URL } from "../components/ShowcaseCard";
import { COPY, type Locale } from "../i18n";

const SPARKLINE_SAMPLE = [24, 38, 34, 52, 49, 68, 61, 79];

const MEDIUM_SPECIMEN_NOTES: Record<
  InkwellTheme,
  { en: string; vi: string; buttonEn: string; buttonVi: string }
> = {
  ink: {
    en: "Sumi dip-pen & diagonal hatch shadow",
    vi: "Mực tàu ngòi sắt & bóng gạch chéo",
    buttonEn: "Ink",
    buttonVi: "Mực",
  },
  draft: {
    en: "20px vellum grid & corner overshoots",
    vi: "Lưới 20px giấy can & vạch góc",
    buttonEn: "Draft",
    buttonVi: "Phác thảo",
  },
  watercolor: {
    en: "Soft cold-press blooms, zero hard borders",
    vi: "Loang màu nước giấy lạnh, viền mềm",
    buttonEn: "Wash",
    buttonVi: "Màu nước",
  },
  woodblock: {
    en: "Đông Hồ giấy điệp & carved pigment blocks",
    vi: "Giấy điệp Đông Hồ & mảng khắc màu",
    buttonEn: "Woodblock",
    buttonVi: "Đông Hồ",
  },
  chalk: {
    en: "Limestone plaster Light · Moss board Dark",
    vi: "Đá vôi sáng · Bảng xanh rêu tối",
    buttonEn: "Chalk",
    buttonVi: "Phấn",
  },
};

export function OverviewSection({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate: (path: string) => void;
}) {
  const t = COPY[locale];
  const vi = locale === "vi";
  const { theme, mode, setTheme, setMode, playSound } = useInkwell();

  // Live state for the everyday controls workbench
  const [copies, setCopies] = React.useState(3);
  const [inkDensity, setInkDensity] = React.useState(74);
  const [autoDry, setAutoDry] = React.useState(true);
  const [sheetLabel, setSheetLabel] = React.useState(
    vi ? "Sổ sen Hồ Tây · Tháng Sáu" : "West Lake Lotus · June Study",
  );
  const [sealDone, setSealDone] = React.useState(false);
  const [savedEditions, setSavedEditions] = React.useState<string[]>([]);

  React.useEffect(() => {
    setSheetLabel(vi ? "Sổ sen Hồ Tây · Tháng Sáu" : "West Lake Lotus · June Study");
  }, [vi]);

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Compact Field-Journal Masthead (zero SaaS split cliché, zero KPI wall, zero hero npx box) */}
      <section className="flex flex-col gap-3 border-b border-dashed border-[var(--ink-border-subtle)] pb-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-1.5">
          <h1 className="ink-font-serif text-2xl font-bold leading-tight tracking-tight text-[var(--ink-fg)] [text-wrap:balance] sm:text-3xl">
            {vi ? (
              <>
                Sổ ký họa thực địa cho{" "}
                <DoodleUnderline variant="arc" seed="masthead-vi">
                  giao diện React
                </DoodleUnderline>
              </>
            ) : (
              <>
                A field sketchbook for{" "}
                <DoodleUnderline variant="arc" seed="masthead-en">
                  React interfaces
                </DoodleUnderline>
              </>
            )}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[15px]">
            {t.heroLead}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <InkRippleButton size="sm" variant="primary" onClick={() => onNavigate("/components")}>
            <span>{t.ctaCatalog}</span>
            <ArrowRightIcon size={14} />
          </InkRippleButton>
          <Button size="sm" variant="outline" onClick={() => onNavigate("/docs")}>
            {t.ctaDocs}
          </Button>
        </div>
      </section>

      {/* Primary Focal Stage: Interactive Botanical Lotus Sketchbook Spread */}
      <FieldSketchbookSpread locale={locale} />

      {/* 5 Art Mediums Specimen Bar (Isolated stages + real working mini controls) */}
      <section id="five-art-mediums" className="scroll-mt-24 space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h2 className="ink-font-serif text-2xl font-bold text-[var(--ink-fg)]">
              {t.mediumsTitle}
            </h2>
            <p className="max-w-2xl text-sm text-[var(--ink-muted)]">{t.mediumsDesc}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              aria-pressed={theme === "chalk" && mode === "light"}
              onClick={() => {
                setTheme("chalk");
                setMode("light");
                playSound("toggle");
              }}
              className="ink-touch cursor-pointer border border-[var(--ink-border-subtle)] bg-[#f3efe6] px-2.5 py-1 text-xs font-medium text-[#1d2824] [border-radius:var(--ink-radius-sm)] hover:border-[#1c5c58]"
            >
              {vi ? "Phấn Sáng (Đá vôi)" : "Chalk Light"}
            </button>
            <button
              type="button"
              aria-pressed={theme === "chalk" && mode === "dark"}
              onClick={() => {
                setTheme("chalk");
                setMode("dark");
                playSound("toggle");
              }}
              className="ink-touch cursor-pointer border border-[#fbf9f0]/50 bg-[#162921] px-2.5 py-1 text-xs font-medium text-[#fbf9f0] [border-radius:var(--ink-radius-sm)] hover:border-[#ffe07d]"
            >
              {vi ? "Phấn Tối (Bảng rêu)" : "Chalk Dark"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {INKWELL_THEMES.map((id) => {
            const meta = INKWELL_THEME_META[id];
            const isActive = theme === id;
            const note = MEDIUM_SPECIMEN_NOTES[id];
            return (
              <InkwellProvider
                key={id}
                target="self"
                theme={id}
                mode={mode}
                className="ink-stage-bare p-1"
              >
                <button
                  type="button"
                  data-medium-card={id}
                  aria-pressed={isActive}
                  onClick={() => {
                    setTheme(id);
                    playSound("toggle");
                  }}
                  className={`ink-frame ink-interactive flex h-full w-full flex-col justify-between gap-3 p-4 text-left ${
                    isActive ? "ring-2 ring-[var(--ink-ring)] ring-offset-2 ring-offset-[var(--ink-bg)]" : ""
                  }`}
                >
                  <div className="w-full space-y-2.5">
                    {/* Distinct pigment strip — Đông Hồ gets carved mineral blocks */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="ink-font-serif text-sm font-bold text-[var(--ink-fg)]">
                        {vi ? meta.nameVi : meta.name}
                      </span>
                      <div className="flex items-center gap-1" aria-hidden="true">
                        {Object.values(meta.swatches)
                          .slice(0, 3)
                          .map((hex, idx) => (
                            <span
                              key={idx}
                              className="h-3 w-3 border border-[var(--ink-border)]"
                              style={{
                                backgroundColor: hex,
                                borderRadius: id === "woodblock" ? "2px" : id === "draft" ? "1px" : "999px",
                              }}
                            />
                          ))}
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                      {vi ? note.vi : note.en}
                    </p>
                  </div>

                  <div className="flex w-full items-center justify-between border-t border-dashed border-[var(--ink-border-subtle)] pt-2 text-xs">
                    <span className="ink-font-hand text-[var(--ink-muted)]">
                      {vi ? note.buttonVi : note.buttonEn}
                    </span>
                    <span className="font-semibold text-[var(--ink-accent)]">
                      {isActive ? (vi ? "Đang dùng" : "Active") : vi ? "Áp dụng →" : "Use →"}
                    </span>
                  </div>
                </button>
              </InkwellProvider>
            );
          })}
        </div>
      </section>

      {/* Open-Paper Everyday Controls Workbench (No nested card-in-card walls!) */}
      <section className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h2 className="ink-font-serif text-2xl font-bold text-[var(--ink-fg)]">
              {t.controlsTitle}
            </h2>
            <p className="max-w-2xl text-sm text-[var(--ink-muted)]">{t.controlsDesc}</p>
          </div>
          <Button size="sm" variant="outline" onClick={() => onNavigate("/components")}>
            <span>{vi ? "Xem đủ 66 mục UI" : "Browse all 66 UI items"}</span>
            <ArrowRightIcon size={13} />
          </Button>
        </div>

        <div className="ink-reading-surface grid grid-cols-1 divide-y divide-dashed divide-[var(--ink-border-subtle)] border border-[var(--ink-border-subtle)] [border-radius:var(--ink-radius-md)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {/* Column 1: Actions & Seal Confirmation */}
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between">
              <h3 className="ink-font-serif text-sm font-semibold text-[var(--ink-fg)]">
                {vi ? "Nút bấm & Triện xác nhận" : "Buttons & Seal Confirm"}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate("/docs/button")}
                className="cursor-pointer text-xs text-[var(--ink-accent)] underline underline-offset-4"
              >
                /docs/button
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant="primary"
                onClick={() => {
                  playSound("toggle");
                  const entry = vi
                    ? `${sheetLabel} · ${copies} bản · ${inkDensity}%`
                    : `${sheetLabel} · ${copies} copies · ${inkDensity}%`;
                  setSavedEditions((prev) => [entry, ...prev]);
                }}
              >
                {vi ? "Lưu bản vẽ" : "Save Study"}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  playSound("toggle");
                  setInkDensity((d) => Math.min(100, d + 8));
                }}
              >
                {vi ? "Pha màu (+8%)" : "Mix Wash (+8%)"}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  playSound("toggle");
                  setCopies(3);
                  setInkDensity(74);
                  setSealDone(false);
                  setSavedEditions([]);
                }}
              >
                {vi ? "Đặt lại" : "Reset"}
              </Button>
            </div>
            {savedEditions.length > 0 ? (
              <ul className="space-y-1 text-[11px]" aria-label={vi ? "Bản in thử đã lưu tạm" : "Saved sample editions"}>
                {savedEditions.slice(0, 3).map((entry, idx) => (
                  <li key={`${entry}-${idx}`} className="ink-well flex items-center justify-between gap-2 px-2.5 py-1 text-[var(--ink-fg)]">
                    <span className="truncate">{entry}</span>
                    <button
                      type="button"
                      onClick={() => setSavedEditions((prev) => prev.filter((_, i) => i !== idx))}
                      className="shrink-0 cursor-pointer text-[var(--ink-muted)] hover:text-[var(--ink-danger)]"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--ink-border-subtle)] pt-3.5">
              <SealHoldConfirm
                durationMs={750}
                label={vi ? "Giữ để đóng triện" : "Hold to stamp"}
                confirmedLabel={vi ? "Đã đóng triện" : "Stamped"}
                onConfirm={() => {
                  setSealDone(true);
                  playSound("stamp");
                }}
              />
              {sealDone ? <WoodblockSeal text={vi ? "ĐÃ\nDUYỆT" : "SEAL\nOK"} size={34} /> : null}
            </div>
          </div>

          {/* Column 2: Print Quantities, Pigment Meter & Slider */}
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between">
              <h3 className="ink-font-serif text-sm font-semibold text-[var(--ink-fg)]">
                {vi ? "Định lượng in & Thước màu" : "Print Run & Pigment Meter"}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate("/docs/meter")}
                className="cursor-pointer text-xs text-[var(--ink-accent)] underline underline-offset-4"
              >
                /docs/meter
              </button>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-[var(--ink-muted)]">
                {vi ? "Số bản in giấy điệp" : "Edition prints"}
              </span>
              <NumberStepper value={copies} min={1} max={24} onValueChange={setCopies} />
            </div>
            <div className="space-y-2">
              <PigmentMeter
                value={inkDensity}
                label={vi ? "Độ đặc sắc tố" : "Pigment saturation"}
                showValue
              />
              <Slider
                value={inkDensity}
                min={15}
                max={100}
                aria-label={vi ? "Chỉnh độ đặc sắc tố" : "Adjust pigment saturation"}
                onValueChange={(v) => setInkDensity(Array.isArray(v) ? v[0] : v)}
              />
            </div>
          </div>

          {/* Column 3: Inline Title, Status & Sparkline */}
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between">
              <h3 className="ink-font-serif text-sm font-semibold text-[var(--ink-fg)]">
                {vi ? "Sửa nhãn & Nhịp ký họa" : "Inline Label & Activity"}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate("/docs/inline-edit")}
                className="cursor-pointer text-xs text-[var(--ink-accent)] underline underline-offset-4"
              >
                /docs/inline-edit
              </button>
            </div>
            <div className="space-y-1">
              <span className="text-[11px] text-[var(--ink-muted)]">
                {vi ? "Nhấn để đổi tên trang sổ" : "Click to rename sketchbook sheet"}
              </span>
              <InlineEdit value={sheetLabel} onSave={setSheetLabel} />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-dashed border-[var(--ink-border-subtle)] pt-3">
              <div className="flex items-center gap-2">
                <InkStatusDot tone={autoDry ? "success" : "neutral"} pulse={autoDry} />
                <span className="text-xs text-[var(--ink-fg)]">
                  {vi ? "Giữ nét ổn định" : "Dry ink lock"}
                </span>
              </div>
              <Switch
                checked={autoDry}
                onCheckedChange={setAutoDry}
                aria-label={vi ? "Bật giữ nét ổn định" : "Toggle dry ink lock"}
              />
            </div>
            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-xs text-[var(--ink-muted)]">
                {vi ? "Số trang 8 tuần" : "8-week pages"}
              </span>
              <SketchSparkline data={SPARKLINE_SAMPLE} width={116} height={28} />
            </div>
          </div>
        </div>
      </section>

      {/* Studios & Full Application Templates Strip */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="ink-reading-surface flex flex-col justify-between gap-4 border border-[var(--ink-border-subtle)] p-5 [border-radius:var(--ink-radius-md)]">
          <div className="space-y-1.5">
            <span className="ink-font-hand text-sm text-[var(--ink-accent)]">
              {vi ? "3 xưởng tương tác" : "3 interactive studios"}
            </span>
            <h2 className="ink-font-serif text-xl font-bold text-[var(--ink-fg)]">
              {vi ? "Vẽ tự do, pha màu nước & khắc triện SVG" : "Freehand canvas, watercolor wash & SVG seal carver"}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              {vi
                ? "Mở bảng vẽ SketchCanvasStudio, điều chỉnh tranh động và tự khắc dấu triện Đông Hồ tải thẳng file SVG."
                : "Draw directly in SketchCanvasStudio, tune living pigment washes, and carve custom Đông Hồ seals with instant SVG download."}
            </p>
          </div>
          <div>
            <Button size="sm" variant="outline" onClick={() => onNavigate("/studios")}>
              <span>{vi ? "Mở Xưởng Vẽ" : "Open Art Studios"}</span>
              <ArrowRightIcon size={13} />
            </Button>
          </div>
        </div>

        <div className="ink-reading-surface flex flex-col justify-between gap-4 border border-[var(--ink-border-subtle)] p-5 [border-radius:var(--ink-radius-md)]">
          <div className="space-y-1.5">
            <span className="ink-font-hand text-sm text-[var(--ink-accent)]">
              {vi ? "4 mẫu ứng dụng hoàn chỉnh" : "4 full application templates"}
            </span>
            <h2 className="ink-font-serif text-xl font-bold text-[var(--ink-fg)]">
              {vi ? "Xưởng mã Sumi, Nhật ký du hý & Lớp học EdTech" : "Sumi Dev Studio, Travel Journal & EdTech Lesson"}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              {vi
                ? "Các màn hình ứng dụng ghép hoàn chỉnh từ chính component Inkwell — đổi chất liệu trực tiếp và xem toàn bộ sản phẩm biến hóa."
                : "Complete multi-panel application demos built from Inkwell primitives — switch art medium live and inspect how every surface responds."}
            </p>
          </div>
          <div>
            <Button size="sm" variant="outline" onClick={() => onNavigate("/templates")}>
              <span>{vi ? "Xem 4 Mẫu Ứng Dụng" : "Explore App Templates"}</span>
              <ArrowRightIcon size={13} />
            </Button>
          </div>
        </div>
      </section>

      {/* Developer Corner (Calm bottom section: honest breakdown + working install) */}
      <section className="space-y-5 border-t border-dashed border-[var(--ink-border-subtle)] pt-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1">
            <h2 className="ink-font-serif text-2xl font-bold text-[var(--ink-fg)]">
              {t.developerTitle}
            </h2>
            <p className="max-w-2xl text-sm text-[var(--ink-muted)]">{t.developerDesc}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--ink-muted)]">
            <span>
              <strong className="ink-tabular text-[var(--ink-fg)]">114</strong>{" "}
              {vi ? "mục registry (66 UI/nền tảng + 47 khối + 1 style)" : "registry items (66 UI/foundation + 47 blocks + 1 style)"}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="ink-tabular text-[var(--ink-fg)]">65</strong> {vi ? "icon vẽ tay" : "hand-drawn icons"}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="ink-tabular text-[var(--ink-fg)]">8</strong> {vi ? "AI skills" : "AI skills"}
            </span>
          </div>
        </div>

        <div className="ink-reading-surface space-y-4 border border-[var(--ink-border-subtle)] p-4 sm:p-5 [border-radius:var(--ink-radius-md)]">
          <CopyField
            prefix="$"
            value={`npx shadcn@latest add ${REGISTRY_BASE_URL}/inkwell-provider.json`}
            copyLabel={vi ? "Chép lệnh" : "Copy"}
            copiedLabel={vi ? "Đã chép" : "Copied"}
          />

          <Tabs defaultValue="shadcn">
            <TabsList className="w-fit max-w-full overflow-x-auto">
              <TabsTrigger value="shadcn">shadcn Registry</TabsTrigger>
              <TabsTrigger value="cli">CLI</TabsTrigger>
              <TabsTrigger value="mcp">MCP</TabsTrigger>
              <TabsTrigger value="fonts">{vi ? "Font Tiếng Việt" : "Vietnamese Fonts"}</TabsTrigger>
            </TabsList>
            <TabsContent value="shadcn">
              <CodeBlock
                language="bash"
                filename="Install components directly via shadcn CLI"
                code={`npx shadcn@latest add ${REGISTRY_BASE_URL}/inkwell-provider.json
npx shadcn@latest add ${REGISTRY_BASE_URL}/button.json
npx shadcn@latest add ${REGISTRY_BASE_URL}/woodblock-seal.json`}
              />
            </TabsContent>
            <TabsContent value="cli">
              <CodeBlock
                language="bash"
                filename="@trungtien-org/inkwell-ui-cli (GitHub / local tarball)"
                code={`node packages/cli/dist/index.js init
node packages/cli/dist/index.js add inkwell-provider button woodblock-seal
node packages/cli/dist/index.js skill install --all`}
              />
            </TabsContent>
            <TabsContent value="mcp">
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
}`}
              />
            </TabsContent>
            <TabsContent value="fonts">
              <CodeBlock
                language="html"
                filename="index.html (full Vietnamese diacritics)"
                code={`<link
  href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Lora:ital,wght@0,500;0,600;0,700;1,400&family=Patrick+Hand&family=Shantell+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>`}
              />
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
