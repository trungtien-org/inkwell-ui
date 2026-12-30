import * as React from "react";
import {
  Badge,
  Button,
  CheckIcon,
  CodeBlock,
  EmptyState,
  INK_ICON_NAMES,
  InkIcon,
  SearchInput,
  SegmentedControl,
  type InkIconName,
} from "inkwell-ui";
import { REGISTRY_BASE_URL } from "../components/ShowcaseCard";
import type { Locale } from "../i18n";

const SIZES = [16, 20, 24, 32] as const;

export function IconsPage({ locale }: { locale: Locale }) {
  const vi = locale === "vi";
  const [query, setQuery] = React.useState("");
  const [size, setSize] = React.useState<(typeof SIZES)[number]>(24);
  const [copiedIcon, setCopiedIcon] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INK_ICON_NAMES;
    return INK_ICON_NAMES.filter((name) => name.toLowerCase().includes(q));
  }, [query]);

  const copyIconJsx = async (name: InkIconName) => {
    const snippet = `<${name} size={${size}} />`;
    try {
      await navigator.clipboard?.writeText(snippet);
    } catch {
      // ignore
    }
    setCopiedIcon(name);
    window.setTimeout(() => setCopiedIcon(null), 1500);
  };

  return (
    <div className="space-y-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="ink-font-display text-3xl font-bold">
              <span className="ink-tabular">{INK_ICON_NAMES.length}</span>{" "}
              {vi ? "Biểu Tượng SVG Vẽ Tay Hữu Cơ" : "Hand-Drawn Organic SVG Icons"}
            </h1>
            <Badge variant="seal">0 Pixel Art</Badge>
          </div>
          <p className="text-sm text-[var(--ink-muted)]">
            {vi
              ? "Bấm vào bất kỳ biểu tượng nào để chép nhanh thẻ JSX. Nét bút bo tròn mềm mại, thích ứng tự động theo currentColor."
              : "Click any icon tile to copy its JSX snippet. Organic rounded strokes inherit currentColor across all 5 art mediums."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <SegmentedControl
            size="sm"
            aria-label={vi ? "Chọn kích thước biểu tượng" : "Icon size"}
            value={String(size)}
            onValueChange={(v) => setSize(Number(v) as (typeof SIZES)[number])}
            options={SIZES.map((s) => ({
              value: String(s),
              label: <span className="ink-tabular">{s}px</span>,
            }))}
          />
          <SearchInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onClear={() => setQuery("")}
            placeholder={vi ? "Tìm biểu tượng (Lotus, Pen, Seal...)" : "Search icons (Lotus, Pen, Seal...)"}
            className="h-9 w-full text-base sm:w-60 sm:text-sm"
          />
        </div>
      </header>

      <CodeBlock
        language="bash"
        filename="Install all 65 hand-drawn icons via shadcn"
        code={`npx shadcn@latest add ${REGISTRY_BASE_URL}/ink-icons.json`}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title={vi ? "Không tìm thấy biểu tượng" : "No matching icons"}
          description={
            vi
              ? "Thử tìm bằng từ khóa khác như Lotus, Pen, Seal hoặc xóa bộ lọc."
              : "Try searching for Lotus, Pen, or Seal, or clear your search filter."
          }
          action={
            <Button size="sm" variant="primary" onClick={() => setQuery("")}>
              {vi ? "Xóa tìm kiếm" : "Clear search"}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {filtered.map((name) => {
            const copied = copiedIcon === name;
            return (
              <button
                key={name}
                type="button"
                onClick={() => copyIconJsx(name)}
                aria-label={`Copy ${name} JSX`}
                className="ink-surface ink-interactive flex flex-col items-center justify-center gap-2 border border-[var(--ink-border-subtle)] p-3 text-center shadow-none hover:border-[var(--ink-accent)] hover:bg-[var(--ink-surface-alt)]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--ink-wash-a)] text-[var(--ink-fg)]">
                  {copied ? (
                    <CheckIcon size={size} className="text-[var(--ink-success)]" />
                  ) : (
                    <InkIcon name={name} size={size} />
                  )}
                </span>
                <span className="ink-font-mono w-full truncate text-[11px] text-[var(--ink-muted)]">
                  {copied ? (vi ? "Đã chép!" : "Copied!") : name.replace(/Icon$/, "")}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
