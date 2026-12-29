import * as React from "react";
import {
  ArrowRightIcon,
  Badge,
  Button,
  CheckIcon,
  ChevronLeftIcon,
  CodeBlock,
  CopyIcon,
  INKWELL_THEMES,
  INKWELL_THEME_META,
  InkwellProvider,
  MoonIcon,
  SunIcon,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TooltipProvider,
  useInkwell,
  type InkwellMode,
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

const ALL_ITEMS: ShowcaseItemDef[] = [...UI_SHOWCASE_ITEMS, ...BLOCKS_SHOWCASE_ITEMS];
const PROPS_MAP = propsManifest as Record<string, PropEntry[]>;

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
  const { theme: globalTheme, mode: globalMode } = useInkwell();
  const [previewTheme, setPreviewTheme] = React.useState<InkwellTheme>(globalTheme);
  const [previewMode, setPreviewMode] = React.useState<InkwellMode>(globalMode);
  const [copiedUrl, setCopiedUrl] = React.useState(false);

  React.useEffect(() => {
    setPreviewTheme(globalTheme);
    setPreviewMode(globalMode);
  }, [globalTheme, globalMode, slug]);

  const idx = ALL_ITEMS.findIndex((i) => i.slug === slug);
  if (idx === -1) {
    return <NotFoundPage pathname={`/docs/${slug}`} locale={locale} onNavigate={onNavigate} />;
  }

  const item = ALL_ITEMS[idx];
  const prevItem = idx > 0 ? ALL_ITEMS[idx - 1] : null;
  const nextItem = idx < ALL_ITEMS.length - 1 ? ALL_ITEMS[idx + 1] : null;
  const propsList = PROPS_MAP[item.slug] ?? [];

  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE_URL}/${item.slug}.json`;
  const cliCmd = `inkwell-ui add ${item.slug}`;
  const jsonUrl = `${REGISTRY_BASE_URL}/${item.slug}.json`;
  const parentRoute = item.kind === "ui" ? "/components" : "/blocks";
  const parentLabel = item.kind === "ui" ? (vi ? "Component" : "Components") : vi ? "Khối Minh Họa" : "Blocks";

  const copyShadcn = async () => {
    try {
      await navigator.clipboard?.writeText(shadcnCmd);
    } catch {
      // ignore
    }
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 1600);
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
            {vi ? "Tổng quan" : "Home"}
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

        {/* Title Header */}
        <header className="flex flex-col gap-4 border-b border-dashed border-[var(--ink-border-subtle)] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="seal" className="ink-font-mono text-[11px]">
                registry:{item.kind}
              </Badge>
              <Badge variant="wash" className="text-[11px]">
                {vi ? item.categoryVi : item.category}
              </Badge>
              <Badge variant="default" className="ink-font-mono text-[11px]">
                v2.3.0
              </Badge>
            </div>
            <h1 className="ink-font-display text-3xl font-bold text-[var(--ink-fg)] sm:text-4xl">
              {vi ? item.titleVi : item.title}
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {vi ? item.descriptionVi : item.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="primary" onClick={copyShadcn}>
              {copiedUrl ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
              <span>{copiedUrl ? (vi ? "Đã chép lệnh shadcn!" : "Copied shadcn cmd!") : vi ? "Chép lệnh shadcn add" : "Copy shadcn add"}</span>
            </Button>
            <a
              href={jsonUrl}
              target="_blank"
              rel="noreferrer"
              className="ink-btn ink-interactive inline-flex h-8 items-center gap-1.5 border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface)] px-3 text-xs text-[var(--ink-fg)]"
            >
              <span>/r/{item.slug}.json</span>
            </a>
          </div>
        </header>

        {/* Live Interactive Preview with Local 5-Medium × Light/Dark Switcher */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="ink-font-display text-xl font-bold">
              {vi ? "Xem Trước Trực Tiếp Trên 5 Chất Liệu × Sáng/Tối" : "Live Interactive Preview · 5 Mediums × Light/Dark"}
            </h2>
            <div className="flex flex-wrap items-center gap-1.5">
              {INKWELL_THEMES.map((id) => {
                const meta = INKWELL_THEME_META[id];
                const active = previewTheme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPreviewTheme(id)}
                    className={`cursor-pointer border px-2.5 py-1 text-xs font-medium transition-[background-color,color,border-color] [border-radius:var(--ink-radius-pill)] ${
                      active
                        ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                        : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
                    }`}
                  >
                    {vi ? meta.nameVi : meta.name}
                  </button>
                );
              })}
              <Button
                size="sm"
                variant="outline"
                aria-pressed={previewMode === "dark"}
                onClick={() => setPreviewMode((m) => (m === "light" ? "dark" : "light"))}
              >
                {previewMode === "light" ? <MoonIcon size={14} /> : <SunIcon size={14} />}
                <span>{previewMode === "light" ? (vi ? "Tối" : "Dark") : vi ? "Sáng" : "Light"}</span>
              </Button>
            </div>
          </div>

          <InkwellProvider
            target="self"
            theme={previewTheme}
            mode={previewMode}
            className="ink-frame p-5 sm:p-8"
          >
            <div className="mb-4 flex items-center justify-between border-b border-dashed border-[var(--ink-border-subtle)] pb-2 text-xs text-[var(--ink-muted)]">
              <span className="ink-font-mono">
                medium="{previewTheme}" · mode="{previewMode}"
              </span>
              <span className="ink-font-hand">
                {vi ? INKWELL_THEME_META[previewTheme].taglineVi : INKWELL_THEME_META[previewTheme].tagline}
              </span>
            </div>
            <div className="min-w-0">{item.render(locale)}</div>
          </InkwellProvider>
        </section>

        {/* Installation & Usage */}
        <section className="space-y-3">
          <h2 className="ink-font-display text-xl font-bold">
            {vi ? "Cài Đặt & Mã Mẫu JSX" : "Installation & JSX Usage"}
          </h2>
          <Tabs defaultValue="shadcn">
            <TabsList>
              <TabsTrigger value="shadcn">shadcn Registry ({vi ? "Khuyên dùng" : "Recommended"})</TabsTrigger>
              <TabsTrigger value="jsx">{vi ? "Mã JSX" : "JSX Snippet"}</TabsTrigger>
              <TabsTrigger value="cli">Standalone CLI</TabsTrigger>
            </TabsList>
            <TabsContent value="shadcn">
              <CodeBlock
                language="bash"
                filename="Install directly via shadcn CLI (works immediately)"
                code={`${shadcnCmd}\n\n# Zero relative ../ imports — resolves cleanly via @/lib/inkwell/* & @/components/ui/inkwell/*`}
              />
            </TabsContent>
            <TabsContent value="jsx">
              <CodeBlock language="tsx" filename={`${item.slug}.tsx`} code={item.code} />
            </TabsContent>
            <TabsContent value="cli">
              <CodeBlock
                language="bash"
                filename="@trungtien-org/inkwell-ui-cli (GitHub / local tarball)"
                code={`# @trungtien-org/inkwell-ui-cli is distributed via GitHub/tarball (not yet on npmjs.org)\n${cliCmd}`}
              />
            </TabsContent>
          </Tabs>
        </section>

        {/* TypeScript Props API Table */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="ink-font-display text-xl font-bold">
              {vi ? "Bảng Thuộc Tính TypeScript (Props API)" : "TypeScript Props API"}
            </h2>
            <Badge variant="wash" className="ink-font-mono text-[11px]">
              {propsList.length} {vi ? "thuộc tính" : "props"}
            </Badge>
          </div>

          {propsList.length === 0 ? (
            <div className="ink-surface p-4 text-sm text-[var(--ink-muted)]">
              {vi
                ? "Component kế thừa trực tiếp thuộc tính HTML/Base UI chuẩn (className, children, aria-*, v.v.)."
                : "This item extends standard HTML / @base-ui/react element props (className, children, aria-*, event handlers)."}
            </div>
          ) : (
            <div className="ink-surface overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)]">
                    <th className="px-3.5 py-2.5 font-semibold">{vi ? "Thuộc tính" : "Prop"}</th>
                    <th className="px-3.5 py-2.5 font-semibold">{vi ? "Kiểu TypeScript" : "Type"}</th>
                    <th className="px-3.5 py-2.5 font-semibold">{vi ? "Bắt buộc" : "Required"}</th>
                    <th className="px-3.5 py-2.5 font-semibold">{vi ? "Interface / Mô tả" : "Interface / Note"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dashed divide-[var(--ink-border-subtle)]">
                  {propsList.map((prop) => (
                    <tr key={`${prop.interfaceName}-${prop.name}`}>
                      <td className="ink-font-mono px-3.5 py-2.5 font-semibold text-[var(--ink-accent)]">
                        {prop.name}
                      </td>
                      <td className="ink-font-mono px-3.5 py-2.5 text-[var(--ink-fg)]">
                        {prop.type}
                      </td>
                      <td className="px-3.5 py-2.5">
                        <Badge variant={prop.required ? "seal" : "default"} className="py-0 text-[11px]">
                          {prop.required ? (vi ? "Có" : "Yes") : vi ? "Tùy chọn" : "Optional"}
                        </Badge>
                      </td>
                      <td className="px-3.5 py-2.5 text-[var(--ink-muted)]">
                        <span className="ink-font-mono text-[11px] opacity-80">{prop.interfaceName}</span>
                        {prop.description ? ` — ${prop.description}` : ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Accessibility & Motion Contract */}
        <section className="ink-frame ink-wash grid grid-cols-1 gap-4 p-5 md:grid-cols-3">
          <div className="space-y-1">
            <h3 className="ink-font-display text-sm font-bold">
              {vi ? "Bàn Phím & Focus Ring" : "Keyboard & Focus Ring"}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
              {vi
                ? "Hỗ trợ điều hướng phím chuẩn, :focus-visible đứt nét màu --ink-ring nổi bật trên đủ 10 tổ hợp chất liệu × sáng/tối."
                : "Full keyboard interaction with crisp dashed --ink-ring :focus-visible outlines across all 10 medium × mode pairs."}
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="ink-font-display text-sm font-bold">
              {vi ? "Giảm Chuyển Động" : "Reduced Motion"}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
              {vi
                ? "Tự động lắng nghe prefers-reduced-motion: reduce để chuyển data-inkwell-animated=\"false\" và tắt mọi chuyển động."
                : "Automatically listens to prefers-reduced-motion: reduce, reflecting data-inkwell-animated=\"false\" and pausing stroke motion."}
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="ink-font-display text-sm font-bold">
              {vi ? "Tương Phản & Chữ Việt" : "WCAG AA & Vietnamese Type"}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
              {vi
                ? "Cỡ chữ tối thiểu >= 11px, tỷ lệ tương phản >= 4.5:1 và bộ font tiếng Việt có dấu chuẩn đẹp."
                : "Minimum 11px typography ladder, >= 4.5:1 semantic contrast, and verified Vietnamese diacritic fonts."}
            </p>
          </div>
        </section>

        {/* Previous / Next Navigation */}
        <nav aria-label="Pagination" className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--ink-border-subtle)] pt-5">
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
