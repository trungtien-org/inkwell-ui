/**
 * @registry name="skeleton" type="ui" title="Skeleton" description="Soft hatched sketchbook loading placeholder." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "ink-hatch animate-pulse border border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] [border-radius:var(--ink-radius-sm)]",
        className,
      )}
      {...props}
    />
  );
}
