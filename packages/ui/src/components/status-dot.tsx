/**
 * @registry name="status-dot" type="ui" title="InkStatusDot" description="Organic ink-drop and mineral seal status dot with 5 semantic tones and reduced-motion-safe pulse." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export type InkStatusTone = "neutral" | "success" | "warning" | "danger" | "info";

export interface InkStatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: InkStatusTone;
  label?: React.ReactNode;
  pulse?: boolean;
  size?: "sm" | "md" | "lg";
}

const TONE_COLOR: Record<InkStatusTone, string> = {
  neutral: "bg-[var(--ink-muted)]",
  success: "bg-[var(--ink-success)]",
  warning: "bg-[var(--ink-warning)]",
  danger: "bg-[var(--ink-danger)]",
  info: "bg-[var(--ink-info)]",
};

const SIZE_CLS: Record<"sm" | "md" | "lg", string> = {
  sm: "h-2 w-2",
  md: "h-2.5 w-2.5",
  lg: "h-3.5 w-3.5",
};

export function InkStatusDot({
  tone = "neutral",
  label,
  pulse = false,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...props
}: InkStatusDotProps) {
  const hasExplicitStatus = Boolean(!label && ariaLabel);
  return (
    <span
      role={hasExplicitStatus ? "status" : undefined}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center gap-2 align-middle text-xs font-medium text-[var(--ink-fg)]",
        className,
      )}
      {...props}
    >
      <span className={cn("relative inline-flex shrink-0 items-center justify-center", SIZE_CLS[size])}>
        {pulse ? (
          <span
            aria-hidden="true"
            className={cn(
              "ink-status-pulse absolute inset-0 [border-radius:54%_46%_48%_52%/48%_54%_46%_52%]",
              TONE_COLOR[tone],
            )}
          />
        ) : null}
        <span
          aria-hidden="true"
          className={cn(
            "relative block h-full w-full ring-1 ring-[var(--ink-bg)] [border-radius:54%_46%_48%_52%/48%_54%_46%_52%]",
            TONE_COLOR[tone],
          )}
        />
      </span>
      {label ? <span className="leading-snug">{label}</span> : null}
    </span>
  );
}
