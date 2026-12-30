/**
 * @registry name="segmented-control" type="ui" title="SegmentedControl" description="Hand-drawn sliding segmented control with GPU transform brush indicator across all 5 art mediums." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface SegmentedControlOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  "aria-label"?: string;
}

export interface SegmentedControlProps<T extends string = string> {
  options: SegmentedControlOption<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  size?: "sm" | "md";
  fullWidth?: boolean;
  "aria-label"?: string;
  className?: string;
}

export function SegmentedControl<T extends string = string>({
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  size = "md",
  fullWidth = false,
  "aria-label": ariaLabel,
  className,
}: SegmentedControlProps<T>) {
  const { playSound, animatedStrokes } = useInkwell();
  const [internalValue, setInternalValue] = React.useState<T | undefined>(
    defaultValue ?? options.find((o) => !o.disabled)?.value,
  );
  const current = controlledValue ?? internalValue;

  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const hasMountedRef = React.useRef(false);
  const [indicator, setIndicator] = React.useState<{
    left: number;
    width: number;
    ready: boolean;
    animate: boolean;
  }>({ left: 0, width: 0, ready: false, animate: false });

  const selectedIndex = Math.max(
    0,
    options.findIndex((o) => o.value === current),
  );

  const measure = React.useCallback(() => {
    const container = containerRef.current;
    const activeBtn = itemRefs.current[selectedIndex];
    if (!container || !activeBtn) return;
    const left = activeBtn.offsetLeft;
    const width = activeBtn.offsetWidth;
    if (width <= 0) return;
    setIndicator({
      left,
      width,
      ready: true,
      animate: hasMountedRef.current && animatedStrokes,
    });
    hasMountedRef.current = true;
  }, [selectedIndex, animatedStrokes]);

  const useIsoLayoutEffect =
    typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

  useIsoLayoutEffect(() => {
    measure();
  }, [measure, options.length, size, fullWidth]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const container = containerRef.current;
    let ro: ResizeObserver | null = null;
    if (container && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => measure());
      ro.observe(container);
    }
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }
    return () => {
      cancelled = true;
      ro?.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [measure]);

  const selectValue = (next: T, focusIndex?: number) => {
    const opt = options.find((o) => o.value === next);
    if (!opt || opt.disabled) return;
    if (next !== current) {
      if (controlledValue === undefined) setInternalValue(next);
      playSound("toggle");
      onValueChange?.(next);
    }
    if (focusIndex !== undefined) {
      itemRefs.current[focusIndex]?.focus();
    }
  };

  const findEnabledIndex = (start: number, step: 1 | -1): number => {
    const len = options.length;
    for (let i = 1; i <= len; i++) {
      const idx = (start + step * i + len) % len;
      if (!options[idx]?.disabled) return idx;
    }
    return start;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const nextIdx = findEnabledIndex(idx, 1);
      selectValue(options[nextIdx].value, nextIdx);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prevIdx = findEnabledIndex(idx, -1);
      selectValue(options[prevIdx].value, prevIdx);
    } else if (e.key === "Home") {
      e.preventDefault();
      const first = options.findIndex((o) => !o.disabled);
      if (first >= 0) selectValue(options[first].value, first);
    } else if (e.key === "End") {
      e.preventDefault();
      for (let i = options.length - 1; i >= 0; i--) {
        if (!options[i].disabled) {
          selectValue(options[i].value, i);
          break;
        }
      }
    }
  };

  return (
    <div
      ref={containerRef}
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn(
        "ink-well relative inline-flex max-w-full items-center gap-0.5 border border-[var(--ink-border-subtle)] p-1 [border-radius:var(--ink-radius-sm)]",
        fullWidth && "flex w-full",
        className,
      )}
    >
      {indicator.ready ? (
        <span
          aria-hidden="true"
          style={{
            width: `${indicator.width}px`,
            transform: `translate3d(${indicator.left}px, 0, 0)`,
            transition: indicator.animate
              ? "transform var(--ink-dur-glide) var(--ink-ease-glide), width var(--ink-dur-glide) var(--ink-ease-glide)"
              : "none",
          }}
          className={cn(
            "pointer-events-none absolute top-1 bottom-1 left-0 z-0 will-change-transform",
            "bg-[var(--ink-accent)] [border-radius:var(--ink-radius-sm)] shadow-[2px_2px_0_var(--ink-shadow-color)]",
          )}
        />
      ) : null}

      {options.map((opt, idx) => {
        const isSelected = opt.value === current;
        const isTabStop = isSelected || (!options.some((o) => o.value === current) && idx === 0);
        return (
          <button
            key={opt.value}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={opt["aria-label"]}
            disabled={opt.disabled}
            tabIndex={opt.disabled ? -1 : isTabStop ? 0 : -1}
            onClick={() => selectValue(opt.value)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={cn(
              "ink-touch relative z-10 inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap font-medium [border-radius:var(--ink-radius-sm)]",
              "transition-[color] duration-[var(--ink-dur-fast)] ease-[var(--ink-ease-out)]",
              "disabled:cursor-not-allowed disabled:opacity-45",
              size === "sm" ? "h-7 px-2.5 text-xs" : "h-8 px-3.5 text-xs sm:text-sm",
              fullWidth && "min-w-0 flex-1",
              isSelected
                ? cn(
                    "text-[var(--ink-accent-fg)]",
                    !indicator.ready && "bg-[var(--ink-accent)] shadow-[2px_2px_0_var(--ink-shadow-color)]",
                  )
                : "text-[var(--ink-muted)] hover:text-[var(--ink-fg)]",
            )}
          >
            {opt.icon ? (
              <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                {opt.icon}
              </span>
            ) : null}
            <span className="truncate">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
