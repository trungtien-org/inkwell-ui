/**
 * @registry name="sketch-chart" type="block" title="SketchChart" description="Deterministic hand-drawn hachure bar chart rendered as crisp SVG." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { sketchHachureRect, sketchLine, sketchRect } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface SketchChartDatum {
  label: string;
  value: number;
  color?: string;
}

export interface SketchChartProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  data: SketchChartDatum[];
  height?: number;
}

export function SketchChart({ title, data, height = 210, className, ...props }: SketchChartProps) {
  const { roughnessValue } = useInkwell();
  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const w = 440;
  const h = height;
  const padLeft = 34;
  const padBottom = 34;
  const padTop = 18;
  const plotW = w - padLeft - 18;
  const plotH = h - padTop - padBottom;

  const xAxis = React.useMemo(
    () => sketchLine(padLeft, padTop + plotH, w - 12, padTop + plotH, { seed: "cx", roughness: roughnessValue * 0.7 }),
    [padLeft, padTop, plotH, roughnessValue],
  );
  const yAxis = React.useMemo(
    () => sketchLine(padLeft, padTop, padLeft, padTop + plotH, { seed: "cy", roughness: roughnessValue * 0.7 }),
    [padLeft, padTop, plotH, roughnessValue],
  );

  const barStep = plotW / Math.max(1, data.length);
  const barW = Math.max(18, Math.min(48, barStep * 0.56));

  return (
    <div className={cn("ink-frame p-4", className)} {...props}>
      {title ? <h4 className="ink-font-display mb-2 text-base font-semibold">{title}</h4> : null}
      <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full overflow-visible">
        <path d={xAxis.primary} fill="none" stroke="var(--ink-border)" strokeWidth="1.8" strokeLinecap="round" />
        <path d={yAxis.primary} fill="none" stroke="var(--ink-border)" strokeWidth="1.8" strokeLinecap="round" />
        {data.map((d, i) => {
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
              <path d={hatch} fill="none" stroke={fill} strokeWidth="2.4" strokeOpacity="0.65" strokeLinecap="round" />
              <path d={rect.primary} fill="none" stroke="var(--ink-border)" strokeWidth="1.7" strokeLinecap="round" />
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
        })}
      </svg>
    </div>
  );
}
