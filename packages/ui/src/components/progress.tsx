/**
 * @registry name="progress" type="ui" title="Progress" description="Hand-drawn progress bar with diagonal hachure or watercolor pigment fill powered by Base UI." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { cn } from "../lib/cn";

export interface ProgressProps extends React.ComponentPropsWithoutRef<typeof BaseProgress.Root> {
  label?: string;
  showValue?: boolean;
  fillStyle?: "solid" | "hatch" | "wash";
}

export function Progress({
  className,
  label,
  showValue = false,
  fillStyle = "hatch",
  value = 0,
  max = 100,
  ...props
}: ProgressProps) {
  const pct = Math.max(0, Math.min(100, ((value ?? 0) / (max || 100)) * 100));
  return (
    <BaseProgress.Root value={value} max={max} className={cn("w-full space-y-1.5", className)} {...props}>
      {label || showValue ? (
        <div className="flex items-center justify-between text-xs font-medium text-[var(--ink-muted)]">
          <span>{label}</span>
          {showValue ? <span className="ink-font-mono">{Math.round(pct)}%</span> : null}
        </div>
      ) : null}
      <BaseProgress.Track className="relative h-3.5 w-full overflow-hidden border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface-alt)] [border-radius:var(--ink-radius-pill)]">
        <BaseProgress.Indicator
          className={cn(
            "h-full transition-[width] duration-300",
            fillStyle === "solid" && "bg-[var(--ink-accent)]",
            fillStyle === "hatch" && "bg-[var(--ink-accent)] ink-hatch",
            fillStyle === "wash" &&
              "bg-gradient-to-r from-[var(--ink-accent)] via-[var(--ink-secondary)] to-[var(--ink-accent)]",
          )}
          style={{ width: `${pct}%` }}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
