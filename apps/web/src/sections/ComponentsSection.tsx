import * as React from "react";
import { Button, EmptyState, SearchInput, TooltipProvider } from "inkwell-ui";
import { ShowcaseCard } from "../components/ShowcaseCard";
import { BLOCKS_SHOWCASE_ITEMS } from "../data/blocks-showcase";
import { UI_SHOWCASE_ITEMS } from "../data/ui-showcase";
import type { Locale } from "../i18n";
import { rankShowcaseItems } from "../lib/search-rank";

// Put flagship interactive UI controls first; place Foundation (provider & icon pack) at the end
// so technical wrappers never push real interactive component examples below the fold.
const CURATED_FIRST_SLUGS = [
  "button",
  "input",
  "segmented-control",
  "tabs",
  "card",
  "dialog",
  "select",
  "color-swatch-picker",
  "rating",
  "number-stepper",
  "hold-to-confirm",
  "switch",
  "slider",
  "badge",
  "table",
  "meter",
  "sparkline",
  "inline-edit",
];

const FOUNDATION_SLUGS = new Set(["inkwell-provider", "ink-icons"]);

const ORDERED_UI_ITEMS = [...UI_SHOWCASE_ITEMS].sort((a, b) => {
  const aFound = FOUNDATION_SLUGS.has(a.slug);
  const bFound = FOUNDATION_SLUGS.has(b.slug);
  if (aFound !== bFound) return aFound ? 1 : -1;

  const ai = CURATED_FIRST_SLUGS.indexOf(a.slug);
  const bi = CURATED_FIRST_SLUGS.indexOf(b.slug);
  if (ai !== -1 && bi !== -1) return ai - bi;
  if (ai !== -1) return -1;
  if (bi !== -1) return 1;
  return 0;
});

export function ComponentsSection({
  locale,
  onOpenDetail,
}: {
  locale: Locale;
  onOpenDetail: (slug: string) => void;
}) {
  const vi = locale === "vi";
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string>("All");

  const categories = React.useMemo(() => {
    const map = new Map<string, { label: string; labelVi: string; count: number }>();
    for (const item of ORDERED_UI_ITEMS) {
      const existing = map.get(item.category);
      if (existing) existing.count += 1;
      else map.set(item.category, { label: item.category, labelVi: item.categoryVi, count: 1 });
    }
    const entries = Array.from(map.entries());
    // Move Foundation to the end of category pills so real UI controls come first
    entries.sort((a, b) => {
      if (a[0] === "Foundation") return 1;
      if (b[0] === "Foundation") return -1;
      return 0;
    });
    return entries;
  }, []);

  const filtered = React.useMemo(() => {
    const inCategory =
      category === "All"
        ? ORDERED_UI_ITEMS
        : ORDERED_UI_ITEMS.filter((item) => item.category === category);
    return rankShowcaseItems(inCategory, query);
  }, [query, category]);

  const uiControlCount = UI_SHOWCASE_ITEMS.length - 2;

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Clean Specimen Book Header */}
        <header className="flex flex-col gap-4 border-b border-dashed border-[var(--ink-border-subtle)] pb-5 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0 space-y-1.5">
            <h1 className="ink-font-serif text-3xl font-bold text-[var(--ink-fg)]">
              {vi ? "Sổ mẫu thành phần UI" : "UI Component Specimen Book"}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
              {vi
                ? `${uiControlCount} thành phần UI tương tác và 2 mục nền tảng (Provider, Bộ Icon) trong tổng số 114 mục registry (${BLOCKS_SHOWCASE_ITEMS.length} khối minh họa và 1 bộ style tách riêng). Nhấn “Chi tiết” để mở bảng Props và sân chơi 5 chất liệu.`
                : `${uiControlCount} interactive UI controls plus 2 foundation items (Provider & Icon pack) out of 114 registry items (${BLOCKS_SHOWCASE_ITEMS.length} illustrated blocks and 1 theme stylesheet live in their own tabs). Open “Docs” on any specimen for its Props table and 5-medium playground.`}
            </p>
          </div>

          <div className="w-full md:w-72">
            <SearchInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onClear={() => setQuery("")}
              placeholder={vi ? "Tìm nút, input, bảng màu, triện..." : "Search button, input, swatch, seal..."}
              className="h-9 w-full text-base sm:text-sm"
            />
          </div>
        </header>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={vi ? "Lọc theo nhóm" : "Filter by category"}>
          <button
            type="button"
            aria-pressed={category === "All"}
            onClick={() => setCategory("All")}
            className={`ink-tabular ink-touch cursor-pointer border px-3 py-1 text-xs font-medium [border-radius:var(--ink-radius-pill)] ${
              category === "All"
                ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)] hover:border-[var(--ink-border)] hover:text-[var(--ink-fg)]"
            }`}
          >
            {vi ? "Tất cả" : "All"} ({UI_SHOWCASE_ITEMS.length})
          </button>
          {categories.map(([key, meta]) => (
            <button
              key={key}
              type="button"
              aria-pressed={category === key}
              onClick={() => setCategory(key)}
              className={`ink-tabular ink-touch cursor-pointer border px-3 py-1 text-xs font-medium [border-radius:var(--ink-radius-pill)] ${
                category === key
                  ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                  : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)] hover:border-[var(--ink-border)] hover:text-[var(--ink-fg)]"
              }`}
            >
              {vi ? meta.labelVi : meta.label} ({meta.count})
            </button>
          ))}
        </div>

        {/* Active Search Status */}
        {query.trim() ? (
          <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
            <span>
              {vi
                ? `Tìm thấy ${filtered.length} kết quả cho “${query.trim()}” (ưu tiên khớp tên chính xác)`
                : `${filtered.length} matches for “${query.trim()}” (ranked by exact name first)`}
            </span>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="cursor-pointer font-medium text-[var(--ink-accent)] underline underline-offset-4"
            >
              {vi ? "Đặt lại" : "Reset"}
            </button>
          </div>
        ) : null}

        {/* Specimen Grid */}
        {filtered.length === 0 ? (
          <EmptyState
            title={vi ? "Trang giấy còn trắng" : "A fresh sheet of paper"}
            description={
              vi
                ? "Không có thành phần nào khớp với từ khóa hiện tại. Thử xóa bộ lọc để xem lại toàn bộ sổ mẫu."
                : "No components match your current filter. Clear the search query to browse the full specimen book."
            }
            action={
              <Button
                size="sm"
                variant="primary"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
              >
                {vi ? "Xóa bộ lọc" : "Clear filters"}
              </Button>
            }
          />
        ) : (
          <div className="grid grid-flow-dense grid-cols-1 gap-5 lg:grid-cols-2">
            {filtered.map((item) => (
              <ShowcaseCard
                key={item.slug}
                item={item}
                locale={locale}
                onOpenDetail={onOpenDetail}
              />
            ))}
          </div>
        )}
      </div>
    </TooltipProvider>
  );
}
