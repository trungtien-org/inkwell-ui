import * as React from "react";
import {
  ArrowRightIcon,
  Badge,
  Button,
  CheckIcon,
  ChevronLeftIcon,
  CodeBlock,
  CopyIcon,
  INKWELL_ROUGHNESS_LEVELS,
  INKWELL_THEMES,
  INKWELL_THEME_META,
  InkwellProvider,
  MoonIcon,
  SegmentedControl,
  SunIcon,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TooltipProvider,
  WoodblockSeal,
  useInkwell,
  type InkwellMode,
  type InkwellRoughness,
  type InkwellTheme,
} from "inkwell-ui";
import { REGISTRY_BASE_URL, type ShowcaseItemDef } from "../components/ShowcaseCard";
import { BLOCKS_SHOWCASE_ITEMS } from "../data/blocks-showcase";
import propsManifest from "../data/props-manifest.json";
import { UI_SHOWCASE_ITEMS } from "../data/ui-showcase";
import type { Locale } from "../i18n";
import { NotFoundPage } from "./NotFoundPage";

interface PropEntry {
  interfaceName: string;
  name: string;
  required: boolean;
  type: string;
  description: string;
}

const STYLE_SPECIMEN_ITEM: ShowcaseItemDef = {
  slug: "inkwell-styles",
  kind: "ui",
  category: "Theme Styles",
  categoryVi: "Hệ Thống Token & Chất Liệu",
  title: "Inkwell Theme Styles & CSS Tokens",
  titleVi: "Hệ Thống Token & 5 Chất Liệu CSS",
  description:
    "Core --ink-* design tokens and 5 isolated medium stylesheets (Fountain Ink, Architect Draft, Cold-Press Watercolor, Đông Hồ Woodblock, and Atelier Chalk Light & Dark).",
  descriptionVi:
    "Bộ token CSS --ink-* cốt lõi và 5 bảng kiểu chất liệu tách biệt (Mực Sắt, Phác Thảo Kiến Trúc, Màu Nước, Khắc Gỗ Đông Hồ và Phấn Sáng/Tối).",
  code: `/* Import inside src/index.css alongside Tailwind CSS v4 */
@import "tailwindcss";
@import "./styles/inkwell.css";

/* Or via npm package without Tailwind preflight: */
import "@trungtien-org/inkwell-ui/theme.css";`,
  render: (locale) => {
    const vi = locale === "vi";
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="ink-surface p-3.5">
            <div className="ink-font-serif text-sm font-semibold text-[var(--ink-fg)]">
              {vi ? "Bề mặt giấy (--ink-surface)" : "Paper surface (--ink-surface)"}
            </div>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              {vi ? "Thích ứng tức thì khi đổi data-inkwell-theme." : "Updates live via data-inkwell-theme."}
            </p>
          </div>
          <div className="ink-well p-3.5">
            <div className="ink-font-serif text-sm font-semibold text-[var(--ink-fg)]">
              {vi ? "Khay lõm (--ink-surface-alt)" : "Recessed well (--ink-surface-alt)"}
            </div>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              {vi ? "Tạo chiều sâu không cần viền chồng." : "Separates groups without box-in-box borders."}
            </p>
          </div>
          <div className="flex items-center justify-between gap-2 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] p-3.5 [border-radius:var(--ink-radius-sm)]">
            <Button size="sm" variant="primary">
              {vi ? "Màu nhấn" : "Accent"}
            </Button>
            <WoodblockSeal text={"ĐÔNG\nHỒ"} size={40} />
          </div>
        </div>
      </div>
    );
  },
};

const ALL_ITEMS: ShowcaseItemDef[] = [...UI_SHOWCASE_ITEMS, ...BLOCKS_SHOWCASE_ITEMS];
const PROPS_MAP = propsManifest as Record<string, PropEntry[]>;

const ROUGHNESS_NAMES: Record<InkwellRoughness, { en: string; vi: string }> = {
  subtle: { en: "Fine", vi: "Mảnh" },
  hand: { en: "Hand", vi: "Vẽ tay" },
  expressive: { en: "Bold", vi: "Đậm" },
};

export function ComponentDetailPage({
  slug,
  locale,
  onNavigate,
}: {
  slug: string;
  locale: Locale;
  onNavigate: (path: string) => void;
}) {
  const vi = locale === "vi";
  const { theme: globalTheme, mode: globalMode, roughness: globalRoughness } = useInkwell();
  const [previewTheme, setPreviewTheme] = React.useState<InkwellTheme>(globalTheme);
  const [previewMode, setPreviewMode] = React.useState<InkwellMode>(globalMode);
  const [previewRoughness, setPreviewRoughness] = React.useState<InkwellRoughness>(globalRoughness);
  const [copyState, setCopyState] = React.useState<"idle" | "copied" | "error">("idle");
  const copyTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    setPreviewTheme(globalTheme);
    setPreviewMode(globalMode);
    setPreviewRoughness(globalRoughness);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    setCopyState("idle");
  }, [globalTheme, globalMode, globalRoughness, slug]);

  const isStyleSlug = slug === "inkwell-styles";
  const idx = ALL_ITEMS.findIndex((i) => i.slug === slug);
  if (!isStyleSlug && idx === -1) {
    return <NotFoundPage pathname={`/docs/${slug}`} locale={locale} onNavigate={onNavigate} />;
  }

  const item = isStyleSlug ? STYLE_SPECIMEN_ITEM : ALL_ITEMS[idx];
  const prevItem = !isStyleSlug && idx > 0 ? ALL_ITEMS[idx - 1] : null;
  const nextItem = !isStyleSlug && idx < ALL_ITEMS.length - 1 ? ALL_ITEMS[idx + 1] : null;
  const propsList = PROPS_MAP[item.slug] ?? [];

  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE_URL}/${item.slug}.json`;
  const cliCmd = `node packages/cli/dist/index.js add ${item.slug}`;
  const jsonUrl = `${REGISTRY_BASE_URL}/${item.slug}.json`;
  const parentRoute = isStyleSlug ? "/docs" : item.kind === "ui" ? "/components" : "/blocks";
  const parentLabel = isStyleSlug
    ? vi
      ? "Tài Liệu"
      : "Docs"
    : item.kind === "ui"
      ? vi
        ? "Sổ Mẫu"
        : "Catalog"
      : vi
        ? "Khối Minh Họa"
        : "Blocks";

  const isCustomized =
    previewTheme !== globalTheme ||
    previewMode !== globalMode ||
    previewRoughness !== globalRoughness;

  const resetPlayground = () => {
    setPreviewTheme(globalTheme);
    setPreviewMode(globalMode);
    setPreviewRoughness(globalRoughness);
  };

  const liveSnippet = isStyleSlug
    ? `${item.code}\n\n/* Active playground attributes:\n * data-inkwell-theme="${previewTheme}"\n * data-inkwell-mode="${previewMode}"\n * data-inkwell-roughness="${previewRoughness}"\n */`
    : `<InkwellProvider target="self" theme="${previewTheme}" mode="${previewMode}" roughness="${previewRoughness}">\n  ${item.code.split("\n").join("\n  ")}\n</InkwellProvider>`;

  const copyShadcn = async () => {
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(shadcnCmd);
      setCopyState("copied");
      copyTimerRef.current = window.setTimeout(() => {
        setCopyState("idle");
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      setCopyState("error");
      copyTimerRef.current = window.setTimeout(() => {
        setCopyState("idle");
        copyTimerRef.current = null;
      }, 3000);
    }
  };

  return (
    <TooltipProvider>
      <div className="space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
          <button
            type="button"
            onClick={() => onNavigate("/")}
            className="cursor-pointer hover:text-[var(--ink-accent)] hover:underline"
          >
            {vi ? "Sổ Ký Họa" : "Sketchbook"}
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => onNavigate(parentRoute)}
            className="cursor-pointer hover:text-[var(--ink-accent)] hover:underline"
          >
            {parentLabel}
          </button>
          <span>/</span>
          <span className="ink-font-mono font-semibold text-[var(--ink-fg)]">{item.slug}</span>
        </nav>

        {/* Clean Specimen Header */}
        <header className="flex flex-col gap-4 border-b border-dashed border-[var(--ink-border-subtle)] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
              <span className="ink-font-hand text-sm text-[var(--ink-accent)]">
                {vi ? item.categoryVi : item.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="ink-font-mono">{isStyleSlug ? "registry:style" : `registry:${item.kind}`}</span>
            </div>
            <h1 className="ink-font-serif text-3xl font-bold text-[var(--ink-fg)] sm:text-4xl">
              {vi ? item.titleVi : item.title}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[15px]">
              {vi ? item.descriptionVi : item.description}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
            <Button size="sm" variant="primary" onClick={copyShadcn} className="h-8 whitespace-nowrap">
              {copyState === "copied" ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              <span>
                {copyState === "copied"
                  ? vi
                    ? "Đã chép lệnh!"
                    : "Copied!"
                  : copyState === "error"
                    ? vi
                      ? "Lỗi clipboard · chép ở dưới"
                      : "Clipboard blocked · copy below"
                    : vi
                      ? "Chép shadcn add"
                      : "Copy shadcn add"}
              </span>
            </Button>
            <a
              href={jsonUrl}
              target="_blank"
              rel="noreferrer"
              className="ink-touch inline-flex h-8 shrink-0 items-center border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-3 text-xs font-medium text-[var(--ink-fg)] no-underline [border-radius:var(--ink-radius-sm)] hover:border-[var(--ink-border)]"
            >
              /r/{item.slug}.json
            </a>
          </div>
        </header>

        {/* SECTION 1: Interactive Playground Stage (separated cleanly from calm reading docs) */}
        <section className="space-y-3">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <h2 className="ink-font-serif text-xl font-bold text-[var(--ink-fg)]">
              {vi ? "Sân chơi trực tiếp · 5 chất liệu × Sáng/Tối × Ngòi bút" : "Interactive Playground · 5 Mediums × Mode × Nib"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <div className="max-w-full overflow-x-auto">
                <SegmentedControl
                  size="sm"
                  aria-label={vi ? "Chọn chất liệu xem trước" : "Select preview medium"}
                  value={previewTheme}
                  onValueChange={setPreviewTheme}
                  options={INKWELL_THEMES.map((id) => ({
                    value: id,
                    label: vi ? INKWELL_THEME_META[id].nameVi : INKWELL_THEME_META[id].name,
                  }))}
                />
              </div>
              <SegmentedControl
                size="sm"
                aria-label={vi ? "Chọn độ dày nét" : "Select nib roughness"}
                value={previewRoughness}
                onValueChange={setPreviewRoughness}
                options={INKWELL_ROUGHNESS_LEVELS.map((lvl) => ({
                  value: lvl,
                  label: ROUGHNESS_NAMES[lvl][locale],
                }))}
              />
              <button
                type="button"
                aria-pressed={previewMode === "dark"}
                onClick={() => setPreviewMode((m) => (m === "light" ? "dark" : "light"))}
                className="ink-touch inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-3 text-xs font-medium text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)] hover:border-[var(--ink-border)]"
              >
                {previewMode === "light" ? <MoonIcon size={14} aria-hidden="true" /> : <SunIcon size={14} aria-hidden="true" />}
                <span>{previewMode === "light" ? (vi ? "Tối" : "Dark") : vi ? "Sáng" : "Light"}</span>
              </button>
              <button
                type="button"
                disabled={!isCustomized}
                onClick={resetPlayground}
                className="inline-flex h-8 shrink-0 cursor-pointer items-center border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-2.5 text-xs font-medium text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)] hover:border-[var(--ink-border)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {vi ? "Đặt lại" : "Reset"}
              </button>
            </div>
          </div>

          <InkwellProvider
            target="self"
            theme={previewTheme}
            mode={previewMode}
            roughness={previewRoughness}
            className="ink-frame p-5 sm:p-8"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--ink-border-subtle)] pb-2.5 text-xs text-[var(--ink-muted)]">
              <span className="ink-font-serif font-medium text-[var(--ink-fg)]">
                {vi ? INKWELL_THEME_META[previewTheme].nameVi : INKWELL_THEME_META[previewTheme].name} ·{" "}
                {previewMode === "dark" ? (vi ? "Tối" : "Dark") : vi ? "Sáng" : "Light"}
              </span>
              <span className="ink-font-hand">
                {vi ? INKWELL_THEME_META[previewTheme].taglineVi : INKWELL_THEME_META[previewTheme].tagline}
              </span>
            </div>
            <div className="min-w-0">{item.render(locale)}</div>
          </InkwellProvider>
        </section>

        {/* SECTION 2: Calm, Texture-Free Documentation Plane */}
        <div className="ink-reading-surface space-y-8 border border-[var(--ink-border-subtle)] p-5 sm:p-7 [border-radius:var(--ink-radius-md)]">
          {/* Installation & JSX */}
          <section className="space-y-3">
            <h2 className="ink-font-serif text-xl font-bold text-[var(--ink-fg)]">
              {vi ? "Cài đặt & mã mẫu JSX" : "Installation & JSX usage"}
            </h2>
            <Tabs defaultValue="jsx">
              <TabsList className="w-fit max-w-full overflow-x-auto">
                <TabsTrigger value="jsx">{vi ? "Mã mẫu JSX" : "JSX Snippet"}</TabsTrigger>
                <TabsTrigger value="shadcn">shadcn Registry</TabsTrigger>
                <TabsTrigger value="cli">Standalone CLI</TabsTrigger>
              </TabsList>
              <TabsContent value="jsx">
                <CodeBlock language="tsx" filename={`${item.slug}.tsx (${previewTheme}/${previewMode}/${previewRoughness})`} code={liveSnippet} />
              </TabsContent>
              <TabsContent value="shadcn">
                <CodeBlock
                  language="bash"
                  filename="Install via shadcn CLI"
                  code={`${shadcnCmd}\n\n# Resolves internal aliases via @/lib/inkwell/* and @/components/ui/inkwell/*`}
                />
              </TabsContent>
              <TabsContent value="cli">
                <CodeBlock
                  language="bash"
                  filename="@trungtien-org/inkwell-ui-cli (GitHub / local tarball)"
                  code={cliCmd}
                />
              </TabsContent>
            </Tabs>
          </section>

          {/* TypeScript Props API Table */}
          <section className="space-y-3 border-t border-dashed border-[var(--ink-border-subtle)] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="ink-font-serif text-xl font-bold text-[var(--ink-fg)]">
                {vi ? "Thuộc tính TypeScript (Props API)" : "TypeScript Props API"}
              </h2>
              <span className="ink-tabular text-xs text-[var(--ink-muted)]">
                {propsList.length} {vi ? "thuộc tính" : "props"}
              </span>
            </div>

            {propsList.length === 0 ? (
              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                {isStyleSlug
                  ? vi
                    ? "Tệp CSS khai báo các biến --ink-* điều khiển qua thuộc tính data-inkwell-theme, data-inkwell-mode và data-inkwell-roughness trên <InkwellProvider>."
                    : "Provides the --ink-* CSS custom property sheets controlled by data-inkwell-theme, data-inkwell-mode, and data-inkwell-roughness on <InkwellProvider>."
                  : vi
                    ? "Thành phần kế thừa trực tiếp thuộc tính HTML / @base-ui/react chuẩn (className, children, aria-*, sự kiện con trỏ và bàn phím)."
                    : "Extends standard HTML / @base-ui/react element attributes (className, children, aria-*, pointer and keyboard handlers)."}
              </p>
            ) : (
              <div className="ink-values-scroll border border-[var(--ink-border-subtle)] [border-radius:var(--ink-radius-sm)]">
                <table className="w-full max-w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)]">
                      <th className="whitespace-nowrap px-3.5 py-2.5 font-semibold">{vi ? "Thuộc tính" : "Prop"}</th>
                      <th className="px-3.5 py-2.5 font-semibold">{vi ? "Kiểu TypeScript" : "Type"}</th>
                      <th className="whitespace-nowrap px-3.5 py-2.5 font-semibold">{vi ? "Bắt buộc" : "Required"}</th>
                      <th className="px-3.5 py-2.5 font-semibold">{vi ? "Ghi chú" : "Interface / Note"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dashed divide-[var(--ink-border-subtle)]">
                    {propsList.map((prop) => (
                      <tr key={`${prop.interfaceName}-${prop.name}`}>
                        <td className="ink-font-mono whitespace-nowrap px-3.5 py-2.5 font-semibold text-[var(--ink-accent)]">
                          {prop.name}
                        </td>
                        <td className="ink-font-mono break-words px-3.5 py-2.5 text-[var(--ink-fg)]">
                          {prop.type}
                        </td>
                        <td className="whitespace-nowrap px-3.5 py-2.5">
                          <Badge variant={prop.required ? "seal" : "default"} className="py-0 text-[11px]">
                            {prop.required ? (vi ? "Có" : "Yes") : vi ? "Tùy chọn" : "Optional"}
                          </Badge>
                        </td>
                        <td className="break-words px-3.5 py-2.5 text-[var(--ink-muted)]">
                          <span className="ink-font-mono text-[11px]">{prop.interfaceName}</span>
                          {prop.description ? ` — ${prop.description}` : ""}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Interaction, Focus & Motion Notes */}
          <section className="grid grid-cols-1 gap-4 border-t border-dashed border-[var(--ink-border-subtle)] pt-6 md:grid-cols-3">
            <div className="space-y-1">
              <h3 className="ink-font-serif text-sm font-semibold text-[var(--ink-fg)]">
                {vi ? "Bàn phím & Vòng Focus" : "Keyboard & Focus"}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                {vi
                  ? "Mọi điều khiển tương tác hiển thị vòng :focus-visible màu --ink-ring có vầng tách nền trên đủ 10 tổ hợp chất liệu × sáng/tối."
                  : "Interactive controls expose a clear --ink-ring :focus-visible outline with a background halo across all 10 medium × mode pairs."}
              </p>
            </div>
            <div className="space-y-1">
              <h3 className="ink-font-serif text-sm font-semibold text-[var(--ink-fg)]">
                {vi ? "Giảm chuyển động" : "Reduced Motion"}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                {vi
                  ? "Tự động nhận prefers-reduced-motion: reduce để chuyển data-inkwell-animated=\"false\" và tắt mọi hoạt ảnh vẽ nét."
                  : "Honors prefers-reduced-motion: reduce automatically, setting data-inkwell-animated=\"false\" and pausing stroke animations."}
              </p>
            </div>
            <div className="space-y-1">
              <h3 className="ink-font-serif text-sm font-semibold text-[var(--ink-fg)]">
                {vi ? "Âm thanh & Chữ Việt" : "Audio & Vietnamese Type"}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                {vi
                  ? "Âm thanh giấy bút tắt mặc định, chỉ phát sau tương tác người dùng; bộ font giữ dấu tiếng Việt rõ nét trên nền đọc tĩnh."
                  : "Paper foley stays muted until enabled and triggered by user gesture; Vietnamese diacritics sit on calm reading surfaces."}
              </p>
            </div>
          </section>
        </div>

        {/* Previous / Next Navigation */}
        <nav aria-label="Pagination" className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {prevItem ? (
            <Button variant="outline" size="sm" onClick={() => onNavigate(`/docs/${prevItem.slug}`)}>
              <ChevronLeftIcon size={14} />
              <span>{vi ? prevItem.titleVi : prevItem.title}</span>
            </Button>
          ) : (
            <span />
          )}
          {nextItem ? (
            <Button variant="outline" size="sm" onClick={() => onNavigate(`/docs/${nextItem.slug}`)}>
              <span>{vi ? nextItem.titleVi : nextItem.title}</span>
              <ArrowRightIcon size={14} />
            </Button>
          ) : null}
        </nav>
      </div>
    </TooltipProvider>
  );
}
