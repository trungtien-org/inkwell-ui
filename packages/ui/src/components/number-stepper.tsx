/**
 * @registry name="number-stepper" type="ui" title="NumberStepper" description="Tactile hand-drawn numeric stepper for brush size, copies, or opacity with tabular numerals and min/max bounds." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { MinusIcon, PlusIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface NumberStepperProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  label?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  formatValue?: (n: number) => string;
  decreaseLabel?: string;
  increaseLabel?: string;
  className?: string;
}

function getPrecision(step: number): number {
  const s = String(step);
  const dot = s.indexOf(".");
  return dot === -1 ? 0 : s.length - dot - 1;
}

function clampAndRound(val: number, min: number, max: number, step: number): number {
  const clamped = Math.min(max, Math.max(min, val));
  const precision = getPrecision(step);
  return precision > 0 ? Number(clamped.toFixed(precision)) : Math.round(clamped * 1000) / 1000;
}

export function NumberStepper({
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  unit,
  label,
  size = "md",
  disabled = false,
  formatValue,
  decreaseLabel = "Decrease",
  increaseLabel = "Increase",
  className,
}: NumberStepperProps) {
  const { playSound } = useInkwell();
  const [internalValue, setInternalValue] = React.useState<number>(() =>
    clampAndRound(defaultValue, min, max, step),
  );
  const current = clampAndRound(controlledValue ?? internalValue, min, max, step);
  const precision = getPrecision(step);

  const commit = (nextRaw: number) => {
    const next = clampAndRound(nextRaw, min, max, step);
    if (next === current) return;
    if (controlledValue === undefined) setInternalValue(next);
    playSound("nib");
    onValueChange?.(next);
  };

  const atMin = disabled || current <= min;
  const atMax = disabled || current >= max;
  const displayValue = formatValue ? formatValue(current) : current.toFixed(precision);
  const valueText = unit ? `${displayValue} ${unit}` : displayValue;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      commit(current + step);
    } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      commit(current - step);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      commit(current + step * 5);
    } else if (e.key === "PageDown") {
      e.preventDefault();
      commit(current - step * 5);
    } else if (e.key === "Home") {
      e.preventDefault();
      commit(min);
    } else if (e.key === "End") {
      e.preventDefault();
      commit(max);
    }
  };

  const labelId = React.useId();

  return (
    <div className={cn("inline-flex flex-col gap-1.5", className)}>
      {label ? (
        <span id={labelId} className="text-xs font-medium text-[var(--ink-muted)]">
          {label}
        </span>
      ) : null}
      <div
        role="spinbutton"
        tabIndex={disabled ? -1 : 0}
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : "Number stepper"}
        aria-valuenow={current}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuetext={valueText}
        aria-disabled={disabled || undefined}
        onKeyDown={handleKeyDown}
        className={cn(
          "ink-inset inline-flex items-stretch overflow-hidden bg-[var(--ink-surface)]",
          disabled && "opacity-50",
          size === "sm" ? "h-8" : "h-10",
        )}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label={decreaseLabel}
          disabled={atMin}
          onClick={() => commit(current - step)}
          className={cn(
            "ink-touch inline-flex cursor-pointer items-center justify-center border-r border-dashed border-[var(--ink-border-subtle)] text-[var(--ink-fg)]",
            "transition-[background-color,transform] duration-[var(--ink-dur-fast)] ease-[var(--ink-ease-out)]",
            "hover:bg-[var(--ink-surface-alt)] active:scale-[0.94] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent",
            size === "sm" ? "w-8" : "w-10",
          )}
        >
          <MinusIcon size={size === "sm" ? 13 : 15} />
        </button>

        <div
          className={cn(
            "ink-font-mono ink-tabular inline-flex min-w-[5.5ch] items-baseline justify-center gap-1 self-center px-3 font-semibold text-[var(--ink-fg)] select-none",
            size === "sm" ? "text-xs" : "text-sm",
          )}
        >
          <span>{displayValue}</span>
          {unit ? <span className="text-[11px] font-normal text-[var(--ink-muted)]">{unit}</span> : null}
        </div>

        <button
          type="button"
          tabIndex={-1}
          aria-label={increaseLabel}
          disabled={atMax}
          onClick={() => commit(current + step)}
          className={cn(
            "ink-touch inline-flex cursor-pointer items-center justify-center border-l border-dashed border-[var(--ink-border-subtle)] text-[var(--ink-fg)]",
            "transition-[background-color,transform] duration-[var(--ink-dur-fast)] ease-[var(--ink-ease-out)]",
            "hover:bg-[var(--ink-surface-alt)] active:scale-[0.94] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent",
            size === "sm" ? "w-8" : "w-10",
          )}
        >
          <PlusIcon size={size === "sm" ? 13 : 15} />
        </button>
      </div>
    </div>
  );
}
