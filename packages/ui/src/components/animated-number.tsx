/**
 * @registry name="animated-number" type="ui" title="AnimatedNumber & Countdown" description="Smooth hand-drawn tabular number ticker and 4-frame sketchbook countdown display." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { sketchRect } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface AnimatedNumberProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number;
  durationMs?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
}

export function AnimatedNumber({
  value,
  durationMs = 600,
  decimals = 0,
  prefix = "",
  suffix = "",
  locale = "en-US",
  className,
  ...props
}: AnimatedNumberProps) {
  const [display, setDisplay] = React.useState(value);
  const fromRef = React.useRef(value);

  React.useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || durationMs <= 0) {
      fromRef.current = value;
      setDisplay(value);
      return;
    }

    const startVal = fromRef.current;
    const diff = value - startVal;
    if (Math.abs(diff) < 0.0001) return;

    const startTime = performance.now();
    let raf = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = startVal + diff * eased;
      setDisplay(current);
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        fromRef.current = value;
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, durationMs]);

  const formatted = React.useMemo(
    () =>
      new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }).format(display),
    [display, decimals, locale],
  );

  return (
    <span
      className={cn("ink-font-display tabular-nums tracking-tight", className)}
      {...props}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export interface CountdownProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Target timestamp (Date, ISO string, or ms) OR remaining seconds */
  targetDate?: Date | string | number;
  initialSeconds?: number;
  labels?: { days?: string; hours?: string; minutes?: string; seconds?: string };
  onComplete?: () => void;
}

function splitSeconds(total: number) {
  const clamped = Math.max(0, Math.floor(total));
  const days = Math.floor(clamped / 86400);
  const hours = Math.floor((clamped % 86400) / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  return { days, hours, minutes, seconds };
}

export function Countdown({
  targetDate,
  initialSeconds = 3 * 86400 + 7 * 3600 + 42 * 60 + 18,
  labels = { days: "Days", hours: "Hours", minutes: "Mins", seconds: "Secs" },
  onComplete,
  className,
  ...props
}: CountdownProps) {
  const { roughnessValue } = useInkwell();
  const computeRemaining = React.useCallback(() => {
    if (targetDate !== undefined) {
      const targetMs =
        targetDate instanceof Date ? targetDate.getTime() : new Date(targetDate).getTime();
      return Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
    }
    return initialSeconds;
  }, [targetDate, initialSeconds]);

  const [remaining, setRemaining] = React.useState<number>(() => computeRemaining());

  React.useEffect(() => {
    setRemaining(computeRemaining());
  }, [computeRemaining]);

  React.useEffect(() => {
    if (remaining <= 0) {
      onComplete?.();
      return;
    }
    const id = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [remaining, onComplete]);

  const parts = splitSeconds(remaining);
  const tiles = [
    { key: "d", value: parts.days, label: labels.days ?? "Days" },
    { key: "h", value: parts.hours, label: labels.hours ?? "Hours" },
    { key: "m", value: parts.minutes, label: labels.minutes ?? "Mins" },
    { key: "s", value: parts.seconds, label: labels.seconds ?? "Secs" },
  ];

  const boxPath = React.useMemo(
    () => sketchRect(3, 3, 74, 70, { seed: "countdown-tile", roughness: roughnessValue * 0.8, radius: 9 }),
    [roughnessValue],
  );

  return (
    <div
      role="timer"
      aria-live="off"
      className={cn("inline-flex flex-wrap items-center gap-2.5", className)}
      {...props}
    >
      {tiles.map((tile) => (
        <div
          key={tile.key}
          className="relative flex h-[76px] w-[80px] flex-col items-center justify-center bg-[var(--ink-surface)] ink-wash [border-radius:var(--ink-radius-sm)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 80 76"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d={boxPath.primary}
              fill="none"
              stroke="var(--ink-border)"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d={boxPath.secondary}
              fill="none"
              stroke="var(--ink-border)"
              strokeOpacity="0.32"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
          <span className="ink-font-display relative z-10 text-2xl font-bold tabular-nums leading-none text-[var(--ink-fg)]">
            {String(tile.value).padStart(2, "0")}
          </span>
          <span className="ink-font-hand relative z-10 mt-1 text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            {tile.label}
          </span>
        </div>
      ))}
    </div>
  );
}
