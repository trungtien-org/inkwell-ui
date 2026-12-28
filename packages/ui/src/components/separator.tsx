/**
 * @registry name="separator" type="ui" title="Separator" description="Deterministic hand-drawn SVG divider line." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { sketchLine } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  seed?: string;
  label?: string;
}

export function Separator({
  orientation = "horizontal",
  seed = "sep",
  label,
  className,
  ...props
}: SeparatorProps) {
  const { roughnessValue } = useInkwell();
  const path = React.useMemo(
    () => sketchLine(2, 6, 398, 6, { seed, roughness: roughnessValue * 0.75, doubleStroke: false }),
    [seed, roughnessValue],
  );

  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn("inline-block h-full min-h-[20px] w-px border-l border-dashed border-[var(--ink-border-subtle)]", className)}
        {...props}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn("relative my-3 flex w-full items-center gap-3", className)}
      {...props}
    >
      <svg
        viewBox="0 0 400 12"
        preserveAspectRatio="none"
        className="h-3 flex-1 text-[var(--ink-border-subtle)]"
        aria-hidden="true"
      >
        <path d={path.primary} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      {label ? (
        <span className="ink-font-hand shrink-0 text-xs tracking-wide text-[var(--ink-muted)]">
          {label}
        </span>
      ) : null}
      {label ? (
        <svg
          viewBox="0 0 400 12"
          preserveAspectRatio="none"
          className="h-3 flex-1 text-[var(--ink-border-subtle)]"
          aria-hidden="true"
        >
          <path d={path.primary} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ) : null}
    </div>
  );
}
