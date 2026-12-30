/**
 * @registry name="doodle-annotations" type="block" title="DoodleUnderline, DoodleCircle, HighlighterMark, MarginNote, StickyNote, PaperTape & DoodleConnector" description="Hand-drawn underlines, organic hand-circled emphasis loops, translucent watercolor highlighters, editorial margin annotations, taped field-journal sticky notes, and curved SVG callout connectors." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { sketchArrow, sketchCircleLoop, sketchUnderline } from "../lib/sketch-engine";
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

export interface PaperTapeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "cream" | "sage" | "vermilion" | "ochre";
  angle?: number;
}

const TAPE_TONES: Record<NonNullable<PaperTapeProps["tone"]>, string> = {
  cream: "rgba(232, 222, 198, 0.78)",
  sage: "rgba(148, 184, 162, 0.56)",
  vermilion: "rgba(212, 92, 74, 0.44)",
  ochre: "rgba(224, 182, 86, 0.58)",
};

export function PaperTape({
  tone = "cream",
  angle = -3,
  className,
  style,
  ...props
}: PaperTapeProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none inline-block h-4 w-16 border-x border-dashed border-[var(--ink-border-subtle)]/70 shadow-[0_1px_2px_rgba(0,0,0,0.08)]",
        className,
      )}
      style={{
        backgroundColor: TAPE_TONES[tone],
        transform: `rotate(${angle}deg)`,
        clipPath: "polygon(3% 0%, 97% 2%, 100% 35%, 96% 72%, 99% 100%, 2% 98%, 0% 62%, 4% 28%)",
        ...style,
      }}
      {...props}
    />
  );
}

export interface StickyNoteProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  tag?: string;
  date?: string;
  tone?: "paper" | "butter" | "sage" | "coral";
  tape?: boolean;
  tapeTone?: PaperTapeProps["tone"];
  footer?: React.ReactNode;
}

const STICKY_TONES: Record<NonNullable<StickyNoteProps["tone"]>, string> = {
  paper: "bg-[var(--ink-surface)]",
  butter: "bg-[color-mix(in_srgb,var(--ink-wash-c)_68%,var(--ink-surface))]",
  sage: "bg-[color-mix(in_srgb,var(--ink-wash-b)_65%,var(--ink-surface))]",
  coral: "bg-[color-mix(in_srgb,var(--ink-wash-a)_65%,var(--ink-surface))]",
};

export function StickyNote({
  title,
  tag,
  date,
  tone = "paper",
  tape = true,
  tapeTone = "cream",
  footer,
  className,
  children,
  ...props
}: StickyNoteProps) {
  return (
    <article
      className={cn(
        "relative border border-[var(--ink-border-subtle)] px-4 pt-4 pb-3.5 text-[var(--ink-fg)] shadow-[0_3px_10px_-6px_var(--ink-shadow-color)] [border-radius:var(--ink-radius-sm)]",
        STICKY_TONES[tone],
        className,
      )}
      {...props}
    >
      {tape ? (
        <PaperTape
          tone={tapeTone}
          angle={-2.5}
          className="absolute -top-2 left-1/2 -translate-x-1/2"
        />
      ) : null}
      {(tag || date) ? (
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          {tag ? <span className="ink-font-hand font-medium text-[var(--ink-accent)]">{tag}</span> : <span />}
          {date ? <span className="ink-tabular text-[11px]">{date}</span> : null}
        </div>
      ) : null}
      {title ? (
        <h4 className="ink-font-serif text-sm font-semibold leading-snug text-[var(--ink-fg)]">
          {title}
        </h4>
      ) : null}
      <div className="mt-1 text-xs leading-relaxed text-[var(--ink-fg)]/90">{children}</div>
      {footer ? (
        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-dashed border-[var(--ink-border-subtle)] pt-2">
          {footer}
        </div>
      ) : null}
    </article>
  );
}

export interface DoodleConnectorProps extends React.SVGAttributes<SVGSVGElement> {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  seed?: string;
  color?: string;
  active?: boolean;
}

export function DoodleConnector({
  x1,
  y1,
  x2,
  y2,
  seed = "connector",
  color,
  active = false,
  className,
  ...props
}: DoodleConnectorProps) {
  const { roughnessValue, animatedStrokes } = useInkwell();
  const arrow = React.useMemo(
    () => sketchArrow(x1, y1, x2, y2, { seed, roughness: roughnessValue * 0.75 }),
    [x1, y1, x2, y2, seed, roughnessValue],
  );

  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none overflow-visible", className)}
      {...props}
    >
      <path
        d={arrow.shaft}
        fill="none"
        stroke={color ?? (active ? "var(--ink-accent)" : "var(--ink-border-subtle)")}
        strokeWidth={active ? 2 : 1.3}
        strokeDasharray={active ? undefined : "4 4"}
        strokeLinecap="round"
        className={animatedStrokes && active ? "ink-animate-draw" : undefined}
      />
      <path
        d={arrow.head}
        fill="none"
        stroke={color ?? (active ? "var(--ink-accent)" : "var(--ink-border-subtle)")}
        strokeWidth={active ? 2 : 1.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
