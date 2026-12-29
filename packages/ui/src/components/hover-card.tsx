/**
 * @registry name="hover-card" type="ui" title="HoverCard" description="Floating sketchbook margin-note preview card shown on hover or keyboard focus." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface HoverCardProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: "left" | "center" | "right";
  openDelayMs?: number;
  closeDelayMs?: number;
  className?: string;
}

export function HoverCard({
  trigger,
  children,
  align = "left",
  openDelayMs = 120,
  closeDelayMs = 150,
  className,
}: HoverCardProps) {
  const [open, setOpen] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  const schedule = (next: boolean, delay: number) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setOpen(next), delay);
  };

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const alignClass =
    align === "right"
      ? "right-0"
      : align === "center"
        ? "left-1/2 -translate-x-1/2"
        : "left-0";

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => schedule(true, openDelayMs)}
      onMouseLeave={() => schedule(false, closeDelayMs)}
      onFocus={() => schedule(true, 40)}
      onBlur={() => schedule(false, closeDelayMs)}
    >
      <span tabIndex={0} className="inline-flex cursor-pointer focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]">
        {trigger}
      </span>

      {open ? (
        <div
          role="dialog"
          className={cn(
            "ink-frame ink-wash absolute top-full z-50 mt-2 w-72 p-4 text-left text-sm",
            alignClass,
            className,
          )}
        >
          {children}
        </div>
      ) : null}
    </span>
  );
}
