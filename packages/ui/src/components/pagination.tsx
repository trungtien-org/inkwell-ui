/**
 * @registry name="pagination" type="ui" title="Pagination" description="Sketchbook page-number navigator with hand-circled active page." dependencies="clsx, tailwind-merge"
 */
import { ChevronLeftIcon, ChevronRightIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ page, totalPages, onPageChange, className }: PaginationProps) {
  const { playSound } = useInkwell();
  const pages = Array.from({ length: Math.max(1, totalPages) }, (_, i) => i + 1);

  const go = (next: number) => {
    const clamped = Math.max(1, Math.min(totalPages, next));
    if (clamped !== page) {
      playSound("page");
      onPageChange(clamped);
    }
  };

  return (
    <nav aria-label="Pagination" className={cn("inline-flex items-center gap-1.5", className)}>
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => go(page - 1)}
        aria-label="Previous page"
        className="ink-interactive inline-flex h-8 w-8 items-center justify-center border border-[var(--ink-border)] bg-[var(--ink-surface)] [border-radius:var(--ink-radius-sm)] disabled:opacity-40"
      >
        <ChevronLeftIcon size={15} />
      </button>
      {pages.map((p) => {
        const active = p === page;
        return (
          <button
            key={p}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => go(p)}
            className={cn(
              "ink-font-hand inline-flex h-8 min-w-[32px] cursor-pointer items-center justify-center px-2 text-sm font-medium transition-[color,background-color,border-color]",
              active
                ? "border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] [border-radius:52%_48%_46%_54%/48%_52%_48%_52%] shadow-[2px_2px_0_var(--ink-shadow-color)]"
                : "text-[var(--ink-muted)] hover:bg-[var(--ink-paper-tint)] hover:text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)]",
            )}
          >
            {p}
          </button>
        );
      })}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => go(page + 1)}
        aria-label="Next page"
        className="ink-interactive inline-flex h-8 w-8 items-center justify-center border border-[var(--ink-border)] bg-[var(--ink-surface)] [border-radius:var(--ink-radius-sm)] disabled:opacity-40"
      >
        <ChevronRightIcon size={15} />
      </button>
    </nav>
  );
}
