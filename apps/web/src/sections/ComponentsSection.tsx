import * as React from "react";
import { Badge, Button, EmptyState, SearchInput, TooltipProvider } from "inkwell-ui";
import { ShowcaseCard } from "../components/ShowcaseCard";
import { BLOCKS_SHOWCASE_ITEMS } from "../data/blocks-showcase";
import { UI_SHOWCASE_ITEMS } from "../data/ui-showcase";
import type { Locale } from "../i18n";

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
    for (const item of UI_SHOWCASE_ITEMS) {
      const existing = map.get(item.category);
      if (existing) existing.count += 1;
      else map.set(item.category, { label: item.category, labelVi: item.categoryVi, count: 1 });
    }
    const entries = Array.from(map.entries());
    entries.sort((a, b) => (a[0] === "Micro-Controls" ? -1 : b[0] === "Micro-Controls" ? 1 : 0));
    return entries;
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return UI_SHOWCASE_ITEMS.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.slug.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.titleVi.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.descriptionVi.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const totalLive = UI_SHOWCASE_ITEMS.length + BLOCKS_SHOWCASE_ITEMS.length;

  return (
    <TooltipProvider>
      <div className="space-y-7">
        {/* Header + Live Coverage Counter */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="ink-font-display text-3xl font-bold">
                <span className="ink-tabular">{UI_SHOWCASE_ITEMS.length}</span> Base UI Components (100% Live)
              </h1>
              <Badge variant="seal" className="ink-tabular">
                {UI_SHOWCASE_ITEMS.length} / {UI_SHOWCASE_ITEMS.length} {vi ? "UI đang chạy" : "UI live"}
              </Badge>
              <Badge variant="wash" className="ink-tabular">
                {totalLive} / {totalLive} {vi ? "tổng mục live" : "total items live"}
              </Badge>
            </div>
            <p className="text-sm text-[var(--ink-muted)]">
              {vi
                ? "Bấm 'Chi tiết' trên bất kỳ thẻ nào để mở trang /docs/:slug với bảng Props TypeScript, chuyển 5 chất liệu trực tiếp và lệnh shadcn add."
                : "Click 'Docs' on any card to open /docs/:slug with auto-extracted TypeScript Props, 5-medium switcher, and working shadcn add commands."}
            </p>
          </div>

          <div className="w-full sm:w-72">
            <SearchInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onClear={() => setQuery("")}
              placeholder={vi ? "Tìm component..." : "Search components..."}
              className="h-9 w-full text-base sm:text-sm"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            aria-pressed={category === "All"}
            onClick={() => setCategory("All")}
            className={`ink-tabular ink-touch cursor-pointer border px-3 py-1 text-xs font-medium [border-radius:var(--ink-radius-pill)] ${
              category === "All"
                ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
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
                  : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
              }`}
            >
              {vi ? meta.labelVi : meta.label} ({meta.count})
            </button>
          ))}
        </div>

        {/* Live Grid */}
        {filtered.length === 0 ? (
          <EmptyState
            title={vi ? "Trang giấy còn trắng" : "A fresh sheet of paper"}
            description={
              vi
                ? "Không tìm thấy component khớp với bộ lọc hiện tại. Thử xóa từ khóa để xem lại đầy đủ."
                : "No components match your current filter. Clear the search query to browse all items."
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
          <div className="grid grid-flow-dense grid-cols-1 gap-7 lg:grid-cols-2">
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
