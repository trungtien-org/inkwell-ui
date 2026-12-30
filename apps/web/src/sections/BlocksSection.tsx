import * as React from "react";
import { Badge, Button, EmptyState, SearchInput, TooltipProvider } from "inkwell-ui";
import { ShowcaseCard } from "../components/ShowcaseCard";
import { BLOCKS_SHOWCASE_ITEMS } from "../data/blocks-showcase";
import { UI_SHOWCASE_ITEMS } from "../data/ui-showcase";
import type { Locale } from "../i18n";

export function BlocksSection({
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
    for (const item of BLOCKS_SHOWCASE_ITEMS) {
      const existing = map.get(item.category);
      if (existing) existing.count += 1;
      else map.set(item.category, { label: item.category, labelVi: item.categoryVi, count: 1 });
    }
    return Array.from(map.entries());
  }, []);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOCKS_SHOWCASE_ITEMS.filter((item) => {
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
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="ink-font-display text-3xl font-bold">
                {vi
                  ? `${BLOCKS_SHOWCASE_ITEMS.length} Khối Minh Họa, App, AI & Studios`
                  : `${BLOCKS_SHOWCASE_ITEMS.length} Illustrated App, Data, AI & Studio Blocks`}
              </h1>
              <Badge variant="seal" className="ink-tabular">
                {BLOCKS_SHOWCASE_ITEMS.length} / {BLOCKS_SHOWCASE_ITEMS.length}{" "}
                {vi ? "blocks đang chạy" : "blocks live"}
              </Badge>
              <Badge variant="wash" className="ink-tabular">
                {totalLive} / {totalLive} {vi ? "tổng mục live" : "total items live"}
              </Badge>
            </div>
            <p className="text-sm text-[var(--ink-muted)]">
              {vi
                ? "100% các khối Data, Ops, AI Agent, Productivity, SaaS, Studios & Templates (gồm cả Sumi Dev Studio) chạy tương tác trực tiếp trên 5 chất liệu vẽ tay."
                : "Every Data, Ops, AI, Productivity, SaaS, Studio & Template block (including Sumi Dev Studio) running live across all 5 hand-drawn art mediums."}
            </p>
          </div>

          <div className="w-full sm:w-72">
            <SearchInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onClear={() => setQuery("")}
              placeholder={vi ? "Tìm khối minh họa..." : "Search blocks..."}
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
            className={`cursor-pointer border px-3 py-1 text-xs font-medium [border-radius:var(--ink-radius-pill)] ${
              category === "All"
                ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
            }`}
          >
            {vi ? "Tất cả" : "All"} ({BLOCKS_SHOWCASE_ITEMS.length})
          </button>
          {categories.map(([key, meta]) => (
            <button
              key={key}
              type="button"
              aria-pressed={category === key}
              onClick={() => setCategory(key)}
              className={`cursor-pointer border px-3 py-1 text-xs font-medium [border-radius:var(--ink-radius-pill)] ${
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
                ? "Không tìm thấy khối minh họa phù hợp. Hãy xóa bộ lọc để xem lại tất cả."
                : "No blocks match your current filter. Clear the filter to browse all blocks."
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
