/**
 * @registry name="doodle-annotations" type="block" title="DoodleUnderline, DoodleCircle, HighlighterMark & MarginNote" description="Hand-drawn wavy/double/chalk-double/highlighter/brush underlines, organic hand-circled emphasis loops, translucent watercolor highlighter sweeps, and editorial margin annotations." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { sketchCircleLoop, sketchUnderline } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface DoodleUnderlineProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "arc" | "wavy" | "double" | "brush" | "chalk-double" | "highlighter";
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
  const isHighlighter = variant === "highlighter";

  return (
    <span className={cn("group/doodle relative inline-block max-w-full pb-1.5", className)} {...props}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 160 14"
        preserveAspectRatio="none"
        className={cn(
          "pointer-events-none absolute left-0 w-full overflow-visible transition-[transform,opacity] duration-200",
          isHighlighter ? "bottom-0 h-3.5 opacity-45 group-hover/doodle:opacity-65" : "-bottom-0.5 h-3 group-hover/doodle:scale-x-[1.02]",
        )}
      >
        <path
          d={path}
          fill="none"
          stroke={color ?? (isHighlighter ? "var(--ink-secondary)" : "var(--ink-accent)")}
          strokeWidth={isHighlighter ? 8.5 : variant === "brush" ? 3.4 : variant === "chalk-double" ? 2.4 : 2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={animatedStrokes ? "ink-animate-draw" : undefined}
        />
      </svg>
    </span>
  );
}

export interface DoodleCircleProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: string;
  seed?: string;
  doubleStroke?: boolean;
}

export function DoodleCircle({
  color,
  seed = "doodle-circle",
  doubleStroke = true,
  className,
  children,
  ...props
}: DoodleCircleProps) {
  const { roughnessValue, animatedStrokes } = useInkwell();
  const { primary, secondary } = React.useMemo(
    () =>
      sketchCircleLoop(80, 24, 73, 19, {
        seed,
        roughness: roughnessValue,
        doubleStroke,
      }),
    [seed, roughnessValue, doubleStroke],
  );

  return (
    <span
      className={cn(
        "group/circle relative inline-flex items-center justify-center px-3 py-1",
        className,
      )}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 160 48"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-1 -inset-y-0.5 h-[calc(100%+4px)] w-[calc(100%+8px)] overflow-visible transition-transform duration-200 group-hover/circle:-rotate-[1.2deg]"
      >
        <path
          d={primary}
          fill="none"
          stroke={color ?? "var(--ink-seal)"}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={animatedStrokes ? "ink-animate-draw" : undefined}
        />
        {secondary ? (
          <path
            d={secondary}
            fill="none"
            stroke={color ?? "var(--ink-seal)"}
            strokeOpacity="0.45"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}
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
