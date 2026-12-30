/**
 * @registry name="meter" type="ui" title="PigmentMeter" description="Accessible pigment & capacity meter with 3 threshold zones (low/optimum/high), hachure/wash fill, and tabular readout." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface PigmentMeterProps {
  value: number;
  min?: number;
  max?: number;
  low?: number;
  high?: number;
  optimum?: number;
  label?: string;
  unit?: string;
  showValue?: boolean;
  showZones?: boolean;
  fillStyle?: "solid" | "hatch" | "wash";
  zoneLabels?: {
    good?: string;
    warn?: string;
    high?: string;
  };
  className?: string;
}

function getZone(
  value: number,
  low: number,
  high: number,
  optimum: number,
): "good" | "warn" | "high" {
  if (optimum >= low && optimum <= high) {
    if (value >= low && value <= high) return "good";
    return value > high ? "high" : "warn";
  }
  if (optimum < low) {
    if (value <= low) return "good";
    if (value <= high) return "warn";
    return "high";
  }
  if (value >= high) return "good";
  if (value >= low) return "warn";
  return "high";
}

const ZONE_FILL: Record<"good" | "warn" | "high", string> = {
  good: "bg-[var(--ink-success)]",
  warn: "bg-[var(--ink-warning)]",
  high: "bg-[var(--ink-danger)]",
};

const ZONE_TEXT: Record<"good" | "warn" | "high", string> = {
  good: "text-[var(--ink-success)]",
  warn: "text-[var(--ink-warning)]",
  high: "text-[var(--ink-danger)]",
};

export function PigmentMeter({
  value,
  min = 0,
  max = 100,
  low = 35,
  high = 75,
  optimum = 50,
  label,
  unit = "%",
  showValue = true,
  showZones = true,
  fillStyle = "wash",
  zoneLabels = { good: "Optimum", warn: "Caution", high: "Limit" },
  className,
}: PigmentMeterProps) {
  const safeSpan = Math.max(1e-6, max - min);
  const clamped = Math.min(max, Math.max(min, value));
  const ratio = (clamped - min) / safeSpan;
  const lowPct = Math.min(100, Math.max(0, ((low - min) / safeSpan) * 100));
  const highPct = Math.min(100, Math.max(0, ((high - min) / safeSpan) * 100));
  const zone = getZone(clamped, low, high, optimum);
  const statusLabel = zoneLabels[zone];
  const labelId = React.useId();

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-1.5", className)}>
      {(label || showValue) ? (
        <div className="flex items-baseline justify-between gap-2">
          <span id={labelId} className="min-w-0 truncate text-xs font-medium text-[var(--ink-fg)]">
            {label}
          </span>
          {showValue ? (
            <div className="flex shrink-0 items-baseline gap-2">
              <span className={cn("text-[11px] font-medium", ZONE_TEXT[zone])}>
                {statusLabel}
              </span>
              <span className="ink-font-mono ink-tabular text-xs font-semibold text-[var(--ink-fg)]">
                {Math.round(clamped * 10) / 10}
                {unit}
              </span>
            </div>
          ) : null}
        </div>
      ) : null}

      <div
        role="meter"
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : "Meter"}
        aria-valuenow={clamped}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuetext={`${Math.round(clamped * 10) / 10}${unit} (${statusLabel})`}
        className="ink-inset relative h-3.5 w-full overflow-hidden p-0.5"
      >
        <div
          style={{
            transform: `scaleX(${ratio})`,
            transition: "transform var(--ink-dur-slow) var(--ink-ease-out)",
          }}
          className={cn(
            "h-full w-full origin-left [border-radius:var(--ink-radius-sm)] will-change-transform",
            ZONE_FILL[zone],
            fillStyle === "hatch" && "ink-hatch",
            fillStyle === "wash" && "opacity-90",
          )}
        />
        {showZones ? (
          <>
            <span
              aria-hidden="true"
              style={{ left: `${lowPct}%` }}
              className="pointer-events-none absolute top-0 bottom-0 w-px bg-[var(--ink-bg)]/80"
            />
            <span
              aria-hidden="true"
              style={{ left: `${highPct}%` }}
              className="pointer-events-none absolute top-0 bottom-0 w-px bg-[var(--ink-bg)]/80"
            />
          </>
        ) : null}
      </div>
    </div>
  );
}
