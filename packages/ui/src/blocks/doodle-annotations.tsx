/**
 * @registry name="doodle-annotations" type="block" title="DoodleUnderline, HighlighterMark & MarginNote" description="Hand-drawn wavy/double/brush underlines, translucent watercolor highlighter sweeps, and editorial margin annotations." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { sketchUnderline } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface DoodleUnderlineProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "arc" | "wavy" | "double" | "brush";
  color?: string;
  seed?: string;
}

export function DoodleUnderline({
  variant = "arc",
  color,
  seed = "doodle-u",
  className,
  children,
  ...props
}: DoodleUnderlineProps) {
  const { roughnessValue, animatedStrokes } = useInkwell();
  const path = React.useMemo(
    () => sketchUnderline(160, 14, variant, { seed, roughness: roughnessValue }),
    [variant, seed, roughnessValue],
  );

  return (
    <span className={cn("relative inline-block max-w-full pb-1.5", className)} {...props}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 160 14"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-0.5 left-0 h-3 w-full overflow-visible"
      >
        <path
          d={path}
          fill="none"
          stroke={color ?? "var(--ink-accent)"}
          strokeWidth={variant === "brush" ? 3.4 : 2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={animatedStrokes ? "ink-animate-draw" : undefined}
        />
      </svg>
    </span>
  );
}

export interface HighlighterMarkProps extends React.HTMLAttributes<HTMLElement> {
  tone?: "butter" | "coral" | "mint" | "sky";
}

const HIGHLIGHT_TONES = {
  butter: "rgba(240, 200, 76, 0.42)",
  coral: "rgba(229, 128, 102, 0.34)",
  mint: "rgba(108, 196, 161, 0.36)",
  sky: "rgba(116, 178, 226, 0.34)",
};

export function HighlighterMark({
  tone = "butter",
  className,
  children,
  style,
  ...props
}: HighlighterMarkProps) {
  return (
    <mark
      className={cn(
        "relative inline-block px-1.5 py-0.5 text-inherit [border-radius:12px_4px_10px_5px/4px_10px_5px_12px]",
        className,
      )}
      style={{
        background: `linear-gradient(104deg, transparent 1%, ${HIGHLIGHT_TONES[tone]} 6%, ${HIGHLIGHT_TONES[tone]} 93%, transparent 99%)`,
        ...style,
      }}
      {...props}
    >
      {children}
    </mark>
  );
}

export interface MarginNoteProps extends React.HTMLAttributes<HTMLElement> {
  author?: string;
  side?: "left" | "right";
}

export function MarginNote({
  author,
  side = "right",
  className,
  children,
  ...props
}: MarginNoteProps) {
  return (
    <aside
      className={cn(
        "ink-font-hand relative border-dashed border-[var(--ink-accent)] bg-[var(--ink-paper-tint)] px-3.5 py-2.5 text-sm leading-snug text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)]",
        side === "left" ? "border-r-2" : "border-l-2",
        className,
      )}
      {...props}
    >
      <div>{children}</div>
      {author ? (
        <div className="mt-1 text-right text-xs text-[var(--ink-muted)]">— {author}</div>
      ) : null}
    </aside>
  );
}
