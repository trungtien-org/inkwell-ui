import * as React from "react";
import {
  Badge,
  Button,
  CheckIcon,
  CodeBlock,
  CopyIcon,
  TerminalIcon,
} from "inkwell-ui";
import type { Locale } from "../i18n";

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
}: {
  item: ShowcaseItemDef;
  locale: Locale;
}) {
  const vi = locale === "vi";
  const [showCode, setShowCode] = React.useState(false);
  const [copiedCli, setCopiedCli] = React.useState(false);
  const cliCmd = `npx @inkwell-ui/cli add ${item.slug}`;

  const copyCli = async () => {
    try {
      await navigator.clipboard?.writeText(cliCmd);
    } catch {
      // ignore
    }
    setCopiedCli(true);
    window.setTimeout(() => setCopiedCli(false), 1500);
  };

  return (
    <article
      id={`item-${item.slug}`}
      data-registry-slug={item.slug}
      className={`ink-frame flex flex-col justify-between gap-4 p-4 sm:p-5 ${
        item.span === "full" ? "lg:col-span-2" : ""
      }`}
    >
      {/* Header */}
      <div className="flex flex-col gap-2.5 border-b border-dashed border-[var(--ink-border-subtle)] pb-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className="ink-font-display text-base font-bold text-[var(--ink-fg)] sm:text-lg">
              {vi ? item.titleVi : item.title}
            </h3>
            <Badge variant="wash" className="ink-font-mono py-0 text-[10px]">
              {item.slug}
            </Badge>
            <Badge variant="default" className="py-0 text-[10px]">
              {vi ? item.categoryVi : item.category}
            </Badge>
          </div>
          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
            {vi ? item.descriptionVi : item.description}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Button
            size="sm"
            variant="outline"
            onClick={copyCli}
            title={cliCmd}
            className="h-7 px-2 text-[11px]"
          >
            {copiedCli ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
            <span>{copiedCli ? (vi ? "Đã chép CLI" : "Copied CLI") : "CLI"}</span>
          </Button>
          <Button
            size="sm"
            variant={showCode ? "primary" : "ghost"}
            onClick={() => setShowCode((s) => !s)}
            className="h-7 px-2 text-[11px]"
          >
            <TerminalIcon size={12} />
            <span>{showCode ? (vi ? "Ẩn Code" : "Hide Code") : "JSX"}</span>
          </Button>
        </div>
      </div>

      {/* Live Demo Stage */}
      <div className="min-w-0 flex-1">{item.render(locale)}</div>

      {/* Collapsible JSX & CLI Snippet */}
      {showCode ? (
        <div className="space-y-2 border-t border-dashed border-[var(--ink-border-subtle)] pt-3">
          <div className="ink-surface ink-font-mono flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 text-[11px] text-[var(--ink-muted)]">
            <span>{cliCmd}</span>
            <span className="opacity-75">/r/{item.slug}.json</span>
          </div>
          <CodeBlock filename={`${item.slug}.tsx`} code={item.code} />
        </div>
      ) : null}
    </article>
  );
}
