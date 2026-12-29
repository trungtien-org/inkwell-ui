/**
 * @registry name="sketch-box" type="block" title="SketchBox & HandDrawnFrame" description="Deterministic rough SVG double-stroke frame with optional diagonal hachure fill, architectural corner overshoots, and draw-in animation." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { sketchHachureRect, sketchRect } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface SketchBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Deterministic seed so strokes stay identical across re-renders */
  seed?: string;
  /** Optional hachure shading fill */
  fillStyle?: "none" | "hachure" | "cross-hatch" | "wash";
  /** Corner rounding in SVG units (0 = sharp/draft, 14 = organic card) */
  radius?: number;
  /** Extend strokes past corners (auto-enabled in draft theme) */
  overshoot?: number;
  /** Animate stroke drawing on mount */
  animateStroke?: boolean;
  /** Stroke color override (defaults to current theme --ink-border) */
  strokeColor?: string;
}

export function SketchBox({
  seed = "sketch-box",
  fillStyle = "none",
  radius,
  overshoot,
  animateStroke,
  strokeColor,
  className,
  children,
  ...props
}: SketchBoxProps) {
  const { theme, roughnessValue, animatedStrokes } = useInkwell();
  const ref = React.useRef<HTMLDivElement>(null);
  const [size, setSize] = React.useState({ w: 320, h: 160 });

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 10 && rect.height > 10) {
        setSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };
    update();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }
    return undefined;
  }, []);

  const effectiveOvershoot = overshoot ?? (theme === "draft" ? 10 : 0);
  const effectiveRadius =
    radius ?? (theme === "draft" ? 0 : theme === "woodblock" ? 4 : theme === "watercolor" ? 20 : 14);
  const shouldAnimate = animateStroke ?? animatedStrokes;

  const pad = Math.max(8, effectiveOvershoot + 4);
  const { primary, secondary, hachure } = React.useMemo(() => {
    const w = Math.max(24, size.w - pad * 2);
    const h = Math.max(24, size.h - pad * 2);
    const rect = sketchRect(pad, pad, w, h, {
      seed,
      roughness: roughnessValue,
      overshoot: effectiveOvershoot,
      radius: effectiveRadius,
      doubleStroke: true,
    });
    const hatch =
      fillStyle === "hachure" || fillStyle === "cross-hatch"
        ? sketchHachureRect(pad + 3, pad + 3, w - 6, h - 6, {
            seed: `${seed}-h`,
            roughness: roughnessValue * 0.75,
            gap: 11,
            angle: -40,
            crossHatch: fillStyle === "cross-hatch",
          })
        : "";
    return { ...rect, hachure: hatch };
  }, [size.w, size.h, pad, seed, roughnessValue, effectiveOvershoot, effectiveRadius, fillStyle]);

  const filterUrl =
    theme === "chalk"
      ? "url(#inkwell-chalk-dust)"
      : theme === "woodblock"
        ? "url(#inkwell-woodblock-carve)"
        : undefined;

  return (
    <div
      ref={ref}
      className={cn(
        "group/sketchbox relative bg-[var(--ink-surface)] text-[var(--ink-fg)] p-5 [background-image:var(--ink-surface-pattern)] [background-size:var(--ink-surface-size)] transition-transform duration-150",
        fillStyle === "wash" && "ink-wash",
        theme === "watercolor" && "ink-wash rounded-[26px]",
        theme === "woodblock" && "shadow-[4px_4px_0_var(--ink-shadow-color)]",
        theme === "chalk" && "shadow-[0_0_18px_rgba(247,245,234,0.08)]",
        className,
      )}
      {...props}
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${size.w} ${size.h}`}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        {hachure ? (
          <path
            d={hachure}
            fill="none"
            stroke="var(--ink-hatch-color)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        ) : null}
        <path
          d={primary}
          fill="none"
          stroke={strokeColor ?? "var(--ink-border)"}
          strokeWidth={theme === "woodblock" ? 2.8 : theme === "watercolor" ? 1.4 : 2}
          strokeDasharray={theme === "chalk" ? "7 5" : undefined}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={filterUrl}
          className={shouldAnimate ? "ink-animate-draw" : undefined}
        />
        {secondary ? (
          <path
            d={secondary}
            fill="none"
            stroke={strokeColor ?? "var(--ink-border)"}
            strokeOpacity="0.45"
            strokeWidth={theme === "chalk" ? 1.35 : 1.15}
            strokeDasharray={theme === "chalk" ? "5 6" : undefined}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-opacity duration-200 group-hover/sketchbox:opacity-80 group-focus-within/sketchbox:opacity-85"
          />
        ) : null}
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export const HandDrawnFrame = SketchBox;
