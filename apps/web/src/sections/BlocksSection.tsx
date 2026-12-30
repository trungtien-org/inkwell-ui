import * as React from "react";
import { Button, EmptyState, SearchInput, TooltipProvider } from "inkwell-ui";
import { ShowcaseCard } from "../components/ShowcaseCard";
import { BLOCKS_SHOWCASE_ITEMS } from "../data/blocks-showcase";
import type { Locale } from "../i18n";
import { rankShowcaseItems } from "../lib/search-rank";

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
    const inCategory =
      category === "All"
        ? BLOCKS_SHOWCASE_ITEMS
        : BLOCKS_SHOWCASE_ITEMS.filter((item) => item.category === category);
    return rankShowcaseItems(inCategory, query);
  }, [query, category]);

  return (
    <TooltipProvider>
      <div className="space-y-6">
        {/* Clean Header */}
        <header className="flex flex-col gap-4 border-b border-dashed border-[var(--ink-border-subtle)] pb-5 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0 space-y-1.5">
            <h1 className="ink-font-serif text-3xl font-bold text-[var(--ink-fg)]">
              {vi
                ? `${BLOCKS_SHOWCASE_ITEMS.length} Khối Minh Họa, Xưởng Vẽ & Mẫu Ứng Dụng`
                : `${BLOCKS_SHOWCASE_ITEMS.length} Illustrated Blocks, Studios & Templates`}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
              {vi
                ? "Các khối hoàn chỉnh ghép từ thành phần Inkwell: ghi chú dán băng keo, mộc bản Đông Hồ, sơ đồ vẽ tay, biểu đồ, bảng Kanban, Xưởng Mã Sumi và 3 xưởng tương tác."
                : "Composed application blocks built on Inkwell primitives: taped sticky notes, Đông Hồ seals, hand-drawn flowcharts, charts, Kanban boards, Sumi Dev Studio, and 3 art studios."}
            </p>
          </div>

          <div className="w-full md:w-72">
            <SearchInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onClear={() => setQuery("")}
              placeholder={vi ? "Tìm ghi chú, triện, biểu đồ, studio..." : "Search sticky note, seal, chart, studio..."}
              className="h-9 w-full text-base sm:text-sm"
            />
          </div>
        </header>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={vi ? "Lọc theo nhóm khối" : "Filter blocks by category"}>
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
            {vi ? "Tất cả" : "All"} ({BLOCKS_SHOWCASE_ITEMS.length})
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

        {/* Specimen Grid */}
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
