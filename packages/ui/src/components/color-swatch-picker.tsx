/**
 * @registry name="color-swatch-picker" type="ui" title="PigmentSwatchPicker" description="Compact accessible mineral pigment & ink color swatch picker with hand-dabbed shapes, arrow-key navigation, and optional hex readout." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CheckIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface PigmentSwatchOption {
  value: string;
  label: string;
  origin?: string;
}

export const DEFAULT_INKWELL_PIGMENTS: PigmentSwatchOption[] = [
  { value: "#C03221", label: "Thiên Thai Vermilion", origin: "Đỏ sỏi son" },
  { value: "#D49B27", label: "Pagoda Ochre", origin: "Vàng hoa hòe" },
  { value: "#234E52", label: "Indigo Leaf", origin: "Xanh lá chàm" },
  { value: "#1E1A16", label: "Bamboo Charcoal", origin: "Mực than tre" },
  { value: "#3D7A67", label: "Copper Verdigris", origin: "Xanh rỉ đồng" },
  { value: "#D46A5E", label: "Lotus Petal", origin: "Hồng cánh sen" },
];

export interface PigmentSwatchPickerProps {
  options?: PigmentSwatchOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string, option: PigmentSwatchOption) => void;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  showHex?: boolean;
  label?: string;
  className?: string;
}

const SIZE_CLS: Record<"sm" | "md" | "lg", string> = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-11 w-11",
};

function isLightHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 152;
}

export function PigmentSwatchPicker({
  options = DEFAULT_INKWELL_PIGMENTS,
  value: controlledValue,
  defaultValue,
  onValueChange,
  size = "md",
  showLabel = true,
  showHex = true,
  label = "Pigment color",
  className,
}: PigmentSwatchPickerProps) {
  const { playSound, theme } = useInkwell();
  const [internalValue, setInternalValue] = React.useState(
    defaultValue ?? options[0]?.value ?? "#C03221",
  );
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const current = controlledValue ?? internalValue;
  const activeOption = options.find(
    (o) => o.value.toLowerCase() === current.toLowerCase(),
  ) ?? options[0];

  const select = (opt: PigmentSwatchOption, focusIdx?: number) => {
    if (controlledValue === undefined) setInternalValue(opt.value);
    playSound("brush");
    onValueChange?.(opt.value, opt);
    if (focusIdx !== undefined) {
      itemRefs.current[focusIdx]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (options.length === 0) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % options.length;
      select(options[next], next);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + options.length) % options.length;
      select(options[prev], prev);
    } else if (e.key === "Home") {
      e.preventDefault();
      select(options[0], 0);
    } else if (e.key === "End") {
      e.preventDefault();
      select(options[options.length - 1], options.length - 1);
    }
  };

  const shapeRadius =
    theme === "draft"
      ? "rounded-[3px]"
      : theme === "woodblock"
        ? "rounded-[4px]"
        : "[border-radius:48%_52%_46%_54%/52%_46%_54%_48%]";

  return (
    <div className={cn("inline-flex flex-col gap-2.5", className)}>
      <div
        role="radiogroup"
        aria-label={label}
        className="flex flex-wrap items-center gap-2.5"
      >
        {options.map((opt, idx) => {
          const isSelected = opt.value.toLowerCase() === current.toLowerCase();
          const checkColor = isLightHex(opt.value) ? "#161310" : "#fffaf5";
          return (
            <button
              key={opt.value}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`${opt.label} (${opt.value})`}
              title={opt.origin ? `${opt.label} · ${opt.origin}` : opt.label}
              tabIndex={isSelected || (!activeOption && idx === 0) ? 0 : -1}
              onClick={() => select(opt)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              style={{ backgroundColor: opt.value }}
              className={cn(
                "ink-touch relative inline-flex cursor-pointer items-center justify-center border border-[var(--ink-border-subtle)]",
                "transition-[transform,box-shadow] duration-[var(--ink-dur-fast)] ease-[var(--ink-ease-out)]",
                "active:scale-[0.94] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.12]",
                SIZE_CLS[size],
                shapeRadius,
                isSelected && "ring-2 ring-[var(--ink-ring)] ring-offset-2 ring-offset-[var(--ink-bg)]",
              )}
            >
              {isSelected ? (
                <CheckIcon
                  size={size === "sm" ? 13 : 16}
                  style={{ color: checkColor }}
                  aria-hidden="true"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {(showLabel || showHex) && activeOption ? (
        <div className="flex flex-wrap items-baseline gap-2 text-xs">
          {showLabel ? (
            <span className="font-medium text-[var(--ink-fg)]">
              {activeOption.label}
              {activeOption.origin ? (
                <span className="font-normal text-[var(--ink-muted)]"> · {activeOption.origin}</span>
              ) : null}
            </span>
          ) : null}
          {showHex ? (
            <code className="ink-font-mono ink-tabular text-[11px] text-[var(--ink-muted)]">
              {activeOption.value.toUpperCase()}
            </code>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
