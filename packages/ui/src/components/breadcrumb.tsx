/**
 * @registry name="breadcrumb" type="ui" title="Breadcrumb" description="Hand-drawn breadcrumb trail with organic chevron separators." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { ChevronRightIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";

export interface BreadcrumbItemData {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItemData[];
}

export function Breadcrumb({ items, className, ...props }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center gap-1.5 text-sm", className)} {...props}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 ? (
              <ChevronRightIcon size={14} className="text-[var(--ink-muted)]" />
            ) : null}
            {isLast ? (
              <span aria-current="page" className="ink-font-display font-semibold text-[var(--ink-fg)]">
                {item.label}
              </span>
            ) : item.href ? (
              <a
                href={item.href}
                className="text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink-accent)] hover:underline"
              >
                {item.label}
              </a>
            ) : (
              <button
                type="button"
                onClick={item.onClick}
                className="cursor-pointer text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink-accent)] hover:underline"
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
