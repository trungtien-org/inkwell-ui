/**
 * @registry name="sketch-chart" type="block" title="SketchChart" description="Deterministic hand-drawn SVG chart supporting hachure bar, organic line, and translucent watercolor area variants." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { sketchEllipse, sketchHachureRect, sketchLine, sketchRect } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface SketchChartDatum {
  label: string;
  value: number;
  color?: string;
}

export interface SketchChartProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  data: SketchChartDatum[];
  variant?: "bar" | "line" | "area";
  height?: number;
}

export function SketchChart({
  title,
  data,
  variant = "bar",
  height = 215,
  className,
  ...props
}: SketchChartProps) {
  const { roughnessValue } = useInkwell();
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const w = 440;
  const h = height;
  const padLeft = 36;
  const padBottom = 34;
  const padTop = 20;
  const plotW = w - padLeft - 18;
  const plotH = h - padTop - padBottom;

  const xAxis = React.useMemo(
    () =>
      sketchLine(padLeft, padTop + plotH, w - 12, padTop + plotH, {
        seed: "cx",
        roughness: roughnessValue * 0.7,
      }),
    [padLeft, padTop, plotH, roughnessValue],
  );
  const yAxis = React.useMemo(
    () =>
      sketchLine(padLeft, padTop, padLeft, padTop + plotH, {
        seed: "cy",
        roughness: roughnessValue * 0.7,
      }),
    [padLeft, padTop, plotH, roughnessValue],
  );

  const barStep = plotW / Math.max(1, data.length);
  const barW = Math.max(18, Math.min(48, barStep * 0.56));

  const points = data.map((d, i) => {
    const x =
      variant === "bar"
        ? padLeft + i * barStep + barStep / 2
        : padLeft + (data.length === 1 ? plotW / 2 : (i / (data.length - 1)) * (plotW - 24) + 12);
    const y = padTop + plotH - Math.max(8, (d.value / maxVal) * (plotH - 14));
    return { x, y, ...d };
  });

  const smoothLinePath = React.useMemo(() => {
    if (points.length === 0) return "";
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const mx = ((p0.x + p1.x) / 2).toFixed(1);
      const my = ((p0.y + p1.y) / 2).toFixed(1);
      d += ` Q ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} ${mx} ${my}`;
    }
    const last = points[points.length - 1];
    d += ` T ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
    return d;
  }, [points]);

  const areaPath = React.useMemo(() => {
    if (points.length < 2) return "";
    const baseY = padTop + plotH;
    return `${smoothLinePath} L ${points[points.length - 1].x.toFixed(1)} ${baseY} L ${points[0].x.toFixed(1)} ${baseY} Z`;
  }, [points, smoothLinePath, padTop, plotH]);

  return (
    <div className={cn("ink-frame p-4", className)} {...props}>
      {title ? <h4 className="ink-font-display mb-2 text-base font-semibold">{title}</h4> : null}
      <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full overflow-visible">
        {/* Subtle horizontal notebook guide lines */}
        {[0.25, 0.5, 0.75].map((pct) => {
          const gy = padTop + plotH * (1 - pct);
          return (
            <line
              key={pct}
              x1={padLeft}
              y1={gy}
              x2={w - 14}
              y2={gy}
              stroke="var(--ink-border-subtle)"
              strokeDasharray="4 4"
              strokeWidth="1"
            />
          );
        })}

        <path
          d={xAxis.primary}
          fill="none"
          stroke="var(--ink-border)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d={yAxis.primary}
          fill="none"
          stroke="var(--ink-border)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {variant === "bar" ? (
          data.map((d, i) => {
            const bh = Math.max(6, (d.value / maxVal) * (plotH - 12));
            const bx = padLeft + i * barStep + (barStep - barW) / 2;
            const by = padTop + plotH - bh;
            const rect = sketchRect(bx, by, barW, bh, {
              seed: `bar-${d.label}-${i}`,
              roughness: roughnessValue * 0.85,
              radius: 3,
            });
            const hatch = sketchHachureRect(bx + 2, by + 2, barW - 4, bh - 4, {
              seed: `barh-${i}`,
              gap: 6,
              angle: -42,
              roughness: roughnessValue * 0.7,
            });
            const fill = d.color ?? (i % 2 === 0 ? "var(--ink-accent)" : "var(--ink-secondary)");
            return (
              <g key={`${d.label}-${i}`}>
                <path
                  d={hatch}
                  fill="none"
                  stroke={fill}
                  strokeWidth="2.4"
                  strokeOpacity="0.65"
                  strokeLinecap="round"
                />
                <path
                  d={rect.primary}
                  fill="none"
                  stroke="var(--ink-border)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <text
                  x={bx + barW / 2}
                  y={by - 6}
                  textAnchor="middle"
                  fill="var(--ink-fg)"
                  fontSize="11"
                  fontFamily="var(--ink-font-mono)"
                >
                  {d.value}
                </text>
                <text
                  x={bx + barW / 2}
                  y={padTop + plotH + 18}
                  textAnchor="middle"
                  fill="var(--ink-muted)"
                  fontSize="11"
                  fontFamily="var(--ink-font-hand)"
                >
                  {d.label}
                </text>
              </g>
            );
          })
        ) : (
          <g>
            {variant === "area" && areaPath ? (
              <path
                d={areaPath}
                fill="var(--ink-accent)"
                fillOpacity="0.16"
                stroke="none"
              />
            ) : null}
            <path
              d={smoothLinePath}
              fill="none"
              stroke="var(--ink-accent)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {points.map((pt, i) => {
              const dot = sketchEllipse(pt.x, pt.y, 4.5, 4.5, {
                seed: `pt-${i}`,
                roughness: roughnessValue * 0.4,
                doubleStroke: false,
              });
              return (
                <g key={`${pt.label}-${i}`}>
                  <path
                    d={dot.primary}
                    fill="var(--ink-surface)"
                    stroke={pt.color ?? "var(--ink-accent)"}
                    strokeWidth="2"
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 9}
                    textAnchor="middle"
                    fill="var(--ink-fg)"
                    fontSize="10.5"
                    fontFamily="var(--ink-font-mono)"
                  >
                    {pt.value}
                  </text>
                  <text
                    x={pt.x}
                    y={padTop + plotH + 18}
                    textAnchor="middle"
                    fill="var(--ink-muted)"
                    fontSize="11"
                    fontFamily="var(--ink-font-hand)"
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}
