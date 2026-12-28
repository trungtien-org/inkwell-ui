/**
 * @registry name="focus-timer" type="block" title="FocusTimer" description="Interactive hand-drawn Pomodoro & studio focus timer with organic SVG ink ring, session presets, and start/pause/reset controls." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Button } from "../components/button";
import { PauseIcon, PlayIcon, RefreshIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface FocusTimerProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultMinutes?: number;
}

const PRESETS = [
  { id: "focus", label: "Sketch 25m", secs: 25 * 60 },
  { id: "short", label: "Tea 5m", secs: 5 * 60 },
  { id: "long", label: "Walk 15m", secs: 15 * 60 },
] as const;

export function FocusTimer({
  defaultMinutes = 25,
  className,
  ...props
}: FocusTimerProps) {
  const { playSound } = useInkwell();
  const [presetId, setPresetId] = React.useState<string>("focus");
  const [totalSecs, setTotalSecs] = React.useState(defaultMinutes * 60);
  const [remaining, setRemaining] = React.useState(defaultMinutes * 60);
  const [running, setRunning] = React.useState(false);

  React.useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          playSound("stamp");
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, playSound]);

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const pct = totalSecs > 0 ? (totalSecs - remaining) / totalSecs : 0;
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - pct);

  return (
    <div className={cn("ink-frame ink-wash flex flex-col items-center gap-4 p-5 text-center", className)} {...props}>
      <div className="flex flex-wrap justify-center gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              playSound("page");
              setPresetId(p.id);
              setTotalSecs(p.secs);
              setRemaining(p.secs);
              setRunning(false);
            }}
            className={cn(
              "cursor-pointer border px-2.5 py-0.5 text-xs font-medium [border-radius:var(--ink-radius-pill)]",
              presetId === p.id
                ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)]",
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="relative flex h-36 w-36 items-center justify-center">
        <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="var(--ink-surface)"
            stroke="var(--ink-border-subtle)"
            strokeDasharray="5 4"
            strokeWidth="5"
          />
          <circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke="var(--ink-accent)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="ink-font-display text-3xl font-bold tabular-nums">
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </span>
          <span className="ink-font-hand text-xs text-[var(--ink-muted)]">
            {running ? "In flow..." : "Paused"}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="primary"
          onClick={() => {
            playSound("pen");
            setRunning((r) => !r);
          }}
        >
          {running ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
          <span>{running ? "Pause" : "Start Focus"}</span>
        </Button>
        <Button
          size="sm"
          variant="outline"
          aria-label="Reset timer"
          onClick={() => {
            playSound("page");
            setRunning(false);
            setRemaining(totalSecs);
          }}
        >
          <RefreshIcon size={14} />
          Reset
        </Button>
      </div>
    </div>
  );
}
