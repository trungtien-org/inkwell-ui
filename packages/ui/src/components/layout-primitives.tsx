/**
 * @registry name="layout-primitives" type="ui" title="Layout & Marker Primitives" description="AspectRatio frame, ornamental hand-drawn PaperDivider, and circled/boxed InkMarker emphasis primitives." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { sketchEllipse, sketchLine } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  ratio?: number;
}

export function AspectRatio({
  ratio = 16 / 9,
  className,
  style,
  children,
  ...props
}: AspectRatioProps) {
  return (
    <div
      style={{ aspectRatio: String(ratio), ...style }}
      className={cn("relative w-full overflow-hidden", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export interface PaperDividerProps extends React.HTMLAttributes<HTMLDivElement> {
  ornament?: "lotus" | "diamond" | "star" | "none";
  label?: string;
}

export function PaperDivider({
  ornament = "diamond",
  label,
  className,
  ...props
}: PaperDividerProps) {
  const { roughnessValue } = useInkwell();
  const left = React.useMemo(
    () => sketchLine(2, 6, 180, 6, { seed: "pd-l", roughness: roughnessValue * 0.7 }),
    [roughnessValue],
  );
  const right = React.useMemo(
    () => sketchLine(2, 6, 180, 6, { seed: "pd-r", roughness: roughnessValue * 0.7 }),
    [roughnessValue],
  );

  const symbol =
    ornament === "lotus" ? "❀" : ornament === "star" ? "✦" : ornament === "diamond" ? "◈" : "";

  return (
    <div className={cn("flex items-center gap-3 py-1", className)} role="separator" {...props}>
      <svg viewBox="0 0 182 12" preserveAspectRatio="none" className="h-3 flex-1">
        <path
          d={left.primary}
          fill="none"
          stroke="var(--ink-border-subtle)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      {(label || symbol) ? (
        <span className="ink-font-hand shrink-0 text-xs font-semibold text-[var(--ink-accent)]">
          {label ?? symbol}
        </span>
      ) : null}
      <svg viewBox="0 0 182 12" preserveAspectRatio="none" className="h-3 flex-1">
        <path
          d={right.primary}
          fill="none"
          stroke="var(--ink-border-subtle)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export interface InkMarkerProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "circle" | "box" | "strike";
  tone?: "accent" | "seal" | "secondary";
}

export function InkMarker({
  variant = "circle",
  tone = "seal",
  className,
  children,
  ...props
}: InkMarkerProps) {
  const { roughnessValue } = useInkwell();
  const ellipse = React.useMemo(
    () => sketchEllipse(50, 18, 46, 14, { seed: "ink-marker", roughness: roughnessValue }),
    [roughnessValue],
  );
  const strike = React.useMemo(
    () => sketchLine(2, 18, 98, 16, { seed: "ink-strike", roughness: roughnessValue }),
    [roughnessValue],
  );

  const color =
    tone === "accent"
      ? "var(--ink-accent)"
      : tone === "secondary"
        ? "var(--ink-secondary)"
        : "var(--ink-seal)";

  return (
    <span className={cn("relative inline-block px-1.5 py-0.5 font-medium", className)} {...props}>
      <span className="relative z-10">{children}</span>
      {variant === "box" ? (
        <span
          aria-hidden="true"
          style={{ borderColor: color }}
          className="pointer-events-none absolute inset-0 border-[1.7px] [border-radius:var(--ink-radius-sm)]"
        />
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 100 36"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        >
          <path
            d={variant === "strike" ? strike.primary : ellipse.primary}
            fill="none"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      )}
    </span>
  );
}
