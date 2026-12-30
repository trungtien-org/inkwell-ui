import * as React from "react";
import {
  ArrowRightIcon,
  CodeBlock,
  CopyField,
  TerminalIcon,
} from "inkwell-ui";
import type { Locale } from "../i18n";

export const REGISTRY_BASE_URL = "https://trungtien-org.github.io/inkwell-ui/r";

export interface ShowcaseItemDef {
  slug: string;
  kind: "ui" | "block";
  category: string;
  categoryVi: string;
  title: string;
  titleVi: string;
  description: string;
  descriptionVi: string;
  code: string;
  span?: "half" | "full";
  render: (locale: Locale) => React.ReactNode;
}

export function ShowcaseCard({
  item,
  locale,
  onOpenDetail,
}: {
  item: ShowcaseItemDef;
  locale: Locale;
  onOpenDetail?: (slug: string) => void;
}) {
  const vi = locale === "vi";
  const [showCode, setShowCode] = React.useState(false);
  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE_URL}/${item.slug}.json`;

  return (
    <article
      id={`item-${item.slug}`}
      data-registry-slug={item.slug}
      className={`ink-frame flex flex-col justify-between gap-4 p-5 sm:p-6 ${
        item.span === "full" ? "lg:col-span-2" : ""
      }`}
    >
      {/* Clean Low-Border Card Header */}
      <div className="flex flex-col gap-3 border-b border-dashed border-[var(--ink-border-subtle)] pb-3.5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            {onOpenDetail ? (
              <button
                type="button"
                onClick={() => onOpenDetail(item.slug)}
                className="ink-font-display cursor-pointer text-left text-base font-bold text-[var(--ink-fg)] hover:text-[var(--ink-accent)] sm:text-lg"
              >
                {vi ? item.titleVi : item.title}
              </button>
            ) : (
              <h3 className="ink-font-display text-base font-bold text-[var(--ink-fg)] sm:text-lg">
                {vi ? item.titleVi : item.title}
              </h3>
            )}
            <span className="ink-font-mono text-[11px] text-[var(--ink-muted)]">
              {item.slug}
            </span>
            <span className="ink-well px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
              {vi ? item.categoryVi : item.category}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
            {vi ? item.descriptionVi : item.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {onOpenDetail ? (
            <button
              type="button"
              onClick={() => onOpenDetail(item.slug)}
              className="ink-touch inline-flex h-8 cursor-pointer items-center gap-1 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] px-2.5 text-xs font-medium text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)] hover:bg-[var(--ink-accent)] hover:text-[var(--ink-accent-fg)]"
            >
              <span>{vi ? "Chi tiết" : "Docs"}</span>
              <ArrowRightIcon size={12} aria-hidden="true" />
            </button>
          ) : null}
          <button
            type="button"
            aria-expanded={showCode}
            onClick={() => setShowCode((s) => !s)}
            className={`ink-touch inline-flex h-8 cursor-pointer items-center gap-1 border px-2.5 text-xs font-medium [border-radius:var(--ink-radius-sm)] ${
              showCode
                ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                : "border-transparent text-[var(--ink-muted)] hover:bg-[var(--ink-paper-tint)] hover:text-[var(--ink-fg)]"
            }`}
          >
            <TerminalIcon size={12} aria-hidden="true" />
            <span>{showCode ? (vi ? "Ẩn" : "Hide") : "JSX"}</span>
          </button>
        </div>
      </div>

      {/* Live Demo Stage */}
      <div className="min-w-0 flex-1 py-1">{item.render(locale)}</div>

      {/* Smooth grid-template-rows folding JSX & Registry Snippet */}
      <div className="ink-fold" data-open={showCode ? "true" : "false"} aria-hidden={!showCode}>
        <div className="ink-fold-inner">
          <div className="space-y-2.5 border-t border-dashed border-[var(--ink-border-subtle)] pt-3.5">
            <CopyField
              prefix="$"
              value={shadcnCmd}
              copyLabel={vi ? "Chép" : "Copy"}
              copiedLabel={vi ? "Đã chép" : "Copied"}
            />
            <CodeBlock
              filename={`${item.slug}.tsx`}
              code={item.code}
              className="border border-[var(--ink-border-subtle)] shadow-none"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
