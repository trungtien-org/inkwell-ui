/**
 * @registry name="sparkline" type="ui" title="SketchSparkline" description="Zero-dependency hand-drawn SVG mini sparkline chart with deterministic bowing, subtle wash fill, and interactive tabular hover readout." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { sketchLine } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export type SparklinePoint = number | { value: number; label?: string };

export interface SketchSparklineProps {
  data: SparklinePoint[];
  width?: number;
  height?: number;
  tone?: "accent" | "secondary" | "success" | "danger" | "seal";
  showArea?: boolean;
  interactive?: boolean;
  seed?: string;
  formatValue?: (val: number) => string;
  "aria-label"?: string;
  className?: string;
}

const TONE_COLOR: Record<NonNullable<SketchSparklineProps["tone"]>, string> = {
  accent: "var(--ink-accent)",
  secondary: "var(--ink-secondary)",
  success: "var(--ink-success)",
  danger: "var(--ink-danger)",
  seal: "var(--ink-seal)",
};

export function SketchSparkline({
  data,
  width = 180,
  height = 48,
  tone = "accent",
  showArea = true,
  interactive = true,
  seed = "sparkline",
  formatValue = (v) => String(v),
  "aria-label": ariaLabel = "Sparkline chart",
  className,
}: SketchSparklineProps) {
  const { roughnessValue, theme } = useInkwell();
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);
  const gradId = React.useId().replace(/:/g, "");

  const normalized = React.useMemo(
    () =>
      data.map((pt, i) =>
        typeof pt === "number"
          ? { value: pt, label: `#${i + 1}` }
          : { value: pt.value, label: pt.label ?? `#${i + 1}` },
      ),
    [data],
  );

  const padX = 6;
  const padY = 6;
  const innerW = Math.max(10, width - padX * 2);
  const innerH = Math.max(10, height - padY * 2);

  const { coords, linePrimary, lineSecondary, areaPath } = React.useMemo(() => {
    if (normalized.length === 0) {
      return { coords: [], linePrimary: "", lineSecondary: "", areaPath: "" };
    }
    const vals = normalized.map((p) => p.value);
    const minVal = Math.min(...vals);
    const maxVal = Math.max(...vals);
    const span = maxVal - minVal || 1;

    const pts = normalized.map((p, i) => {
      const x =
        normalized.length === 1
          ? padX + innerW / 2
          : padX + (i / (normalized.length - 1)) * innerW;
      const y = padY + innerH - ((p.value - minVal) / span) * innerH;
      return { x, y, value: p.value, label: p.label };
    });

    if (pts.length === 1) {
      const p = pts[0];
      return {
        coords: pts,
        linePrimary: `M ${padX} ${p.y.toFixed(1)} L ${width - padX} ${p.y.toFixed(1)}`,
        lineSecondary: "",
        areaPath: `M ${padX} ${p.y.toFixed(1)} L ${width - padX} ${p.y.toFixed(1)} L ${width - padX} ${height - padY} L ${padX} ${height - padY} Z`,
      };
    }

    const r = theme === "draft" ? roughnessValue * 0.25 : roughnessValue * 0.52;
    const primaryParts: string[] = [];
    const secondaryParts: string[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const seg = sketchLine(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y, {
        seed: `${seed}-${i}`,
        roughness: r,
        bowing: 0.45,
        doubleStroke: theme === "ink",
      });
      primaryParts.push(seg.primary);
      if (seg.secondary) secondaryParts.push(seg.secondary);
    }

    const linePoly = pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");
    const last = pts[pts.length - 1];
    const first = pts[0];
    const area = `${linePoly} L ${last.x.toFixed(1)} ${(height - padY).toFixed(1)} L ${first.x.toFixed(1)} ${(height - padY).toFixed(1)} Z`;

    return {
      coords: pts,
      linePrimary: primaryParts.join(" "),
      lineSecondary: secondaryParts.join(" "),
      areaPath: area,
    };
  }, [normalized, innerW, innerH, width, height, roughnessValue, seed, theme]);

  const strokeColor = TONE_COLOR[tone];
  const displayIdx = activeIdx ?? (coords.length > 0 ? coords.length - 1 : null);
  const displayPt = displayIdx !== null ? coords[displayIdx] : null;

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!interactive || coords.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * width;
    let best = 0;
    let bestDist = Infinity;
    coords.forEach((p, i) => {
      const d = Math.abs(p.x - relX);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActiveIdx(best);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!interactive || coords.length === 0) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIdx((prev) => Math.min(coords.length - 1, (prev ?? coords.length - 1) + 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIdx((prev) => Math.max(0, (prev ?? coords.length - 1) - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIdx(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIdx(coords.length - 1);
    }
  };

  return (
    <div
      tabIndex={interactive && coords.length > 0 ? 0 : undefined}
      role="img"
      aria-label={
        displayPt
          ? `${ariaLabel}: ${displayPt.label} = ${formatValue(displayPt.value)}`
          : ariaLabel
      }
      onKeyDown={handleKeyDown}
      onMouseLeave={() => setActiveIdx(null)}
      className={cn(
        "inline-flex max-w-full flex-col gap-1 [border-radius:var(--ink-radius-sm)]",
        interactive && "cursor-crosshair",
        className,
      )}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        className="h-auto max-w-full overflow-visible"
        onPointerMove={handlePointerMove}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.22" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {theme === "draft" ? (
          <g opacity="0.22" stroke="var(--ink-border-subtle)" strokeWidth="0.75">
            <line x1={padX} y1={height / 2} x2={width - padX} y2={height / 2} strokeDasharray="3 3" />
          </g>
        ) : null}

        {showArea && areaPath ? (
          <path d={areaPath} fill={`url(#${gradId})`} stroke="none" />
        ) : null}

        {lineSecondary ? (
          <path
            d={lineSecondary}
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.9"
            strokeOpacity="0.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}

        {linePrimary ? (
          <path
            d={linePrimary}
            fill="none"
            stroke={strokeColor}
            strokeWidth={theme === "watercolor" ? "2.6" : "2"}
            strokeOpacity={theme === "watercolor" ? "0.88" : "1"}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={theme === "chalk" ? "4 2" : undefined}
          />
        ) : null}

        {activeIdx !== null && displayPt ? (
          <line
            x1={displayPt.x}
            y1={padY}
            x2={displayPt.x}
            y2={height - padY}
            stroke="var(--ink-border-subtle)"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        ) : null}

        {displayPt ? (
          theme === "draft" ? (
            <rect
              x={displayPt.x - 3}
              y={displayPt.y - 3}
              width={6}
              height={6}
              fill={strokeColor}
              stroke="var(--ink-surface)"
              strokeWidth="1.5"
            />
          ) : (
            <circle
              cx={displayPt.x}
              cy={displayPt.y}
              r={activeIdx !== null ? 4 : 3}
              fill={strokeColor}
              stroke="var(--ink-surface)"
              strokeWidth="1.5"
            />
          )
        ) : null}
      </svg>

      {displayPt ? (
        <div className="flex min-h-[16px] items-baseline justify-between gap-3 text-[11px] leading-none text-[var(--ink-muted)]">
          <span className="truncate">{displayPt.label}</span>
          <span className="ink-font-mono ink-tabular shrink-0 font-semibold text-[var(--ink-fg)]">
            {formatValue(displayPt.value)}
          </span>
        </div>
      ) : null}
    </div>
  );
}
