/**
 * @registry name="resizable" type="ui" title="Resizable" description="Interactive notebook-spine resizable split panels with pointer drag and keyboard arrow adjustment." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { GripIcon } from "../icons";
import { cn } from "../lib/cn";

export interface ResizablePanelGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "horizontal" | "vertical";
  defaultRatio?: number; // 20..80
  minRatio?: number;
  maxRatio?: number;
  first: React.ReactNode;
  second: React.ReactNode;
}

export function ResizablePanelGroup({
  direction = "horizontal",
  defaultRatio = 45,
  minRatio = 20,
  maxRatio = 80,
  first,
  second,
  className,
  ...props
}: ResizablePanelGroupProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = React.useState(defaultRatio);
  const [dragging, setDragging] = React.useState(false);

  const clamp = React.useCallback(
    (v: number) => Math.max(minRatio, Math.min(maxRatio, v)),
    [minRatio, maxRatio],
  );

  React.useEffect(() => {
    if (!dragging) return;
    const onMove = (e: PointerEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const pct =
        direction === "horizontal"
          ? ((e.clientX - rect.left) / rect.width) * 100
          : ((e.clientY - rect.top) / rect.height) * 100;
      setRatio(clamp(pct));
    };
    const onUp = () => setDragging(false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dragging, direction, clamp]);

  const isHoriz = direction === "horizontal";

  return (
    <div
      ref={containerRef}
      className={cn(
        "ink-frame flex overflow-hidden",
        isHoriz ? "min-h-[190px] flex-row" : "min-h-[260px] flex-col",
        dragging && "select-none",
        className,
      )}
      {...props}
    >
      <div
        style={isHoriz ? { width: `${ratio}%` } : { height: `${ratio}%` }}
        className="overflow-auto p-3.5"
      >
        {first}
      </div>

      <div
        role="separator"
        aria-orientation={isHoriz ? "vertical" : "horizontal"}
        aria-valuenow={Math.round(ratio)}
        aria-valuemin={minRatio}
        aria-valuemax={maxRatio}
        tabIndex={0}
        onPointerDown={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onKeyDown={(e) => {
          if ((isHoriz && e.key === "ArrowLeft") || (!isHoriz && e.key === "ArrowUp")) {
            e.preventDefault();
            setRatio((r) => clamp(r - 5));
          }
          if ((isHoriz && e.key === "ArrowRight") || (!isHoriz && e.key === "ArrowDown")) {
            e.preventDefault();
            setRatio((r) => clamp(r + 5));
          }
        }}
        className={cn(
          "relative flex shrink-0 items-center justify-center bg-[var(--ink-surface-alt)] transition-colors hover:bg-[var(--ink-wash-a)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-ring)]",
          isHoriz
            ? "w-3 cursor-col-resize border-x border-dashed border-[var(--ink-border-subtle)]"
            : "h-3 cursor-row-resize border-y border-dashed border-[var(--ink-border-subtle)]",
          dragging && "bg-[var(--ink-wash-a)]",
        )}
      >
        <GripIcon
          size={12}
          className={cn("text-[var(--ink-muted)]", !isHoriz && "rotate-90")}
        />
      </div>

      <div className="min-w-0 flex-1 overflow-auto p-3.5">{second}</div>
    </div>
  );
}
