/**
 * @registry name="stat-bar" type="block" title="StatBar" description="Hand-drawn KPI metric strip with AnimatedNumber counters, delta pills, and organic SVG ink sparklines." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { AnimatedNumber } from "../components/animated-number";
import { Badge } from "../components/badge";
import { cn } from "../lib/cn";

export interface StatMetric {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta?: string;
  positive?: boolean;
  sparkline?: number[];
}

export interface StatBarProps extends React.HTMLAttributes<HTMLDivElement> {
  metrics: StatMetric[];
}

function buildSpark(points: number[]): string {
  if (points.length < 2) return "";
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  return points
    .map((v, i) => {
      const x = (i / (points.length - 1)) * 96 + 2;
      const y = 26 - ((v - min) / span) * 20;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

export function StatBar({ metrics, className, ...props }: StatBarProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4",
        className,
      )}
      {...props}
    >
      {metrics.map((m, idx) => (
        <div
          key={m.id}
          className={cn(
            "ink-frame flex flex-col justify-between gap-2 p-4",
            idx % 2 === 0 && "ink-wash",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="ink-font-hand text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              {m.label}
            </span>
            {m.delta ? (
              <Badge
                variant={m.positive === false ? "danger" : "success"}
                className="py-0 text-[10px]"
              >
                {m.delta}
              </Badge>
            ) : null}
          </div>

          <div className="flex items-end justify-between gap-2">
            <AnimatedNumber
              value={m.value}
              prefix={m.prefix}
              suffix={m.suffix}
              className="text-2xl font-bold text-[var(--ink-fg)]"
            />
            {m.sparkline && m.sparkline.length >= 2 ? (
              <svg viewBox="0 0 100 30" className="h-7 w-20 shrink-0 overflow-visible">
                <path
                  d={buildSpark(m.sparkline)}
                  fill="none"
                  stroke={m.positive === false ? "var(--ink-danger)" : "var(--ink-accent)"}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
