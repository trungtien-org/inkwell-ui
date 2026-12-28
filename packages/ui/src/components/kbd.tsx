/**
 * @registry name="kbd" type="ui" title="Kbd" description="Letterpress stamped keyboard shortcut keycap." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function Kbd({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        "ink-font-mono inline-flex min-h-[22px] min-w-[22px] items-center justify-center border border-[var(--ink-border)] bg-[var(--ink-surface-alt)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--ink-fg)] shadow-[1.5px_2px_0_var(--ink-shadow-color)] [border-radius:var(--ink-radius-sm)]",
        className,
      )}
      {...props}
    />
  );
}
