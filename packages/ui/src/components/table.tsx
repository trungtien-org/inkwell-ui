/**
 * @registry name="table" type="ui" title="Table" description="Hand-ruled sketchbook ledger table primitives (Table, Header, Body, Footer, Row, Head, Cell, Caption)." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function Table({ className, ...props }: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="ink-frame w-full overflow-x-auto">
      <table
        className={cn("w-full border-collapse text-left text-sm text-[var(--ink-fg)]", className)}
        {...props}
      />
    </div>
  );
}

export function TableHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={cn(
        "border-b-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface-alt)]",
        className,
      )}
      {...props}
    />
  );
}

export function TableBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
}

export function TableFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tfoot
      className={cn(
        "border-t-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface-alt)] font-medium",
        className,
      )}
      {...props}
    />
  );
}

export function TableRow({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn(
        "border-b border-dashed border-[var(--ink-border-subtle)] transition-colors hover:bg-[var(--ink-paper-tint)] data-[selected=true]:bg-[var(--ink-wash-a)]",
        className,
      )}
      {...props}
    />
  );
}

export function TableHead({
  className,
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={cn(
        "ink-font-display h-10 px-3.5 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]",
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({
  className,
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn("px-3.5 py-2.5 align-middle", className)} {...props} />;
}

export function TableCaption({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableCaptionElement>) {
  return (
    <caption
      className={cn("ink-font-hand py-2.5 text-xs text-[var(--ink-muted)]", className)}
      {...props}
    />
  );
}
