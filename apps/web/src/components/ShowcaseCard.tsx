import * as React from "react";
import {
  ArrowRightIcon,
  Badge,
  Button,
  CheckIcon,
  CodeBlock,
  CopyIcon,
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
  const [copiedCmd, setCopiedCmd] = React.useState(false);
  const shadcnCmd = `npx shadcn@latest add ${REGISTRY_BASE_URL}/${item.slug}.json`;

  const copyInstall = async () => {
    try {
      await navigator.clipboard?.writeText(shadcnCmd);
    } catch {
      // ignore clipboard errors
    }
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1500);
  };

  return (
    <article
      id={`item-${item.slug}`}
      data-registry-slug={item.slug}
      className={`ink-frame flex flex-col justify-between gap-4 p-4 sm:p-5 ${
        item.span === "full" ? "lg:col-span-2" : ""
      }`}
    >
      {/* Uniform Card Header */}
      <div className="flex flex-col gap-3 border-b border-dashed border-[var(--ink-border-subtle)] pb-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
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
            <Badge variant="wash" className="ink-font-mono py-0 text-[11px]">
              {item.slug}
            </Badge>
            <Badge variant="default" className="py-0 text-[11px]">
              {vi ? item.categoryVi : item.category}
            </Badge>
          </div>
          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
            {vi ? item.descriptionVi : item.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          {onOpenDetail ? (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onOpenDetail(item.slug)}
              className="h-7 px-2 text-[11px]"
            >
              <span>{vi ? "Chi tiết" : "Docs"}</span>
              <ArrowRightIcon size={12} />
            </Button>
          ) : null}
          <Button
            size="sm"
            variant="outline"
            onClick={copyInstall}
            title={shadcnCmd}
            className="h-7 px-2 text-[11px]"
          >
            {copiedCmd ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
            <span>{copiedCmd ? (vi ? "Đã chép" : "Copied") : "shadcn"}</span>
          </Button>
          <Button
            size="sm"
            variant={showCode ? "primary" : "ghost"}
            onClick={() => setShowCode((s) => !s)}
            className="h-7 px-2 text-[11px]"
          >
            <TerminalIcon size={12} />
            <span>{showCode ? (vi ? "Ẩn" : "Hide") : "JSX"}</span>
          </Button>
        </div>
      </div>

      {/* Live Demo Stage */}
      <div className="min-w-0 flex-1">{item.render(locale)}</div>

      {/* Collapsible JSX & shadcn Registry Snippet */}
      {showCode ? (
        <div className="space-y-2 border-t border-dashed border-[var(--ink-border-subtle)] pt-3">
          <div className="ink-surface ink-font-mono flex flex-wrap items-center justify-between gap-2 overflow-x-auto px-3 py-1.5 text-[11px] text-[var(--ink-muted)]">
            <span className="break-all">{shadcnCmd}</span>
            <span className="shrink-0 opacity-75">/r/{item.slug}.json</span>
          </div>
          <CodeBlock filename={`${item.slug}.tsx`} code={item.code} />
        </div>
      ) : null}
    </article>
  );
}
