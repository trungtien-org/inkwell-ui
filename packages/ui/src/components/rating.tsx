/**
 * @registry name="rating" type="ui" title="BrushRating" description="Accessible 1-5 hand-drawn star or seal rating control with keyboard arrow navigation and live value readout." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface BrushRatingProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  shape?: "star" | "seal" | "lotus";
  size?: "sm" | "md" | "lg";
  readOnly?: boolean;
  showValue?: boolean;
  label?: string;
  className?: string;
}

const ICON_SIZE: Record<"sm" | "md" | "lg", number> = {
  sm: 16,
  md: 22,
  lg: 28,
};

function RatingGlyph({
  shape,
  filled,
  size,
}: {
  shape: "star" | "seal" | "lotus";
  filled: boolean;
  size: number;
}) {
  const fillColor = shape === "seal" ? "var(--ink-seal)" : "var(--ink-accent)";
  const strokeColor = filled ? fillColor : "var(--ink-border-subtle)";

  if (shape === "seal") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <path
          d="M4.6 5.1c4.8-.6 9.8-.5 14.8.1.5 4.7.4 9.5-.1 14-4.9.5-9.8.4-14.6-.1-.5-4.7-.5-9.4-.1-14z"
          fill={filled ? fillColor : "none"}
          stroke={strokeColor}
          strokeWidth={filled ? 1.8 : 1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {filled ? (
          <path
            d="M8.5 9.2h7M12 9.2v6.2M8.7 13.1h6.6"
            stroke="var(--ink-seal-fg)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ) : (
          <circle cx="12" cy="12" r="2.2" stroke={strokeColor} strokeWidth="1.4" />
        )}
      </svg>
    );
  }

  if (shape === "lotus") {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
        <path
          d="M12 3.8c2.4 3.4 3 7.3 0 12.1-3-4.8-2.4-8.7 0-12.1z"
          fill={filled ? fillColor : "none"}
          stroke={strokeColor}
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 15.9c3.2-1.4 5.9-3.9 6.8-7.4-2.8.6-5.2 2.4-6.8 5.2M12 15.9c-3.2-1.4-5.9-3.9-6.8-7.4 2.8.6 5.2 2.4 6.8 5.2"
          fill={filled ? fillColor : "none"}
          fillOpacity={filled ? 0.68 : 0}
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.2 18.2c2.2 1.4 4.5 2 6.8 2s4.6-.6 6.8-2"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Organic hand-drawn star
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
      <path
        d="M12.1 3.4c.5 1.9 1.6 4.1 2.4 5.7 1.8.3 4 .6 6.1 1-1.5 1.5-3.2 3.1-4.5 4.4.3 2 .7 4.1 1 6.2-1.9-1-3.6-2-5.1-2.9-1.7 1-3.4 2-5.2 2.9.4-2.1.7-4.2 1-6.1-1.4-1.4-3-2.9-4.5-4.5 2-.3 4.2-.6 6.2-1 .8-1.8 1.8-3.8 2.6-5.7z"
        fill={filled ? fillColor : "none"}
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrushRating({
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  max = 5,
  shape = "star",
  size = "md",
  readOnly = false,
  showValue = true,
  label = "Rating",
  className,
}: BrushRatingProps) {
  const { playSound } = useInkwell();
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const [hovered, setHovered] = React.useState<number | null>(null);
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const current = Math.max(0, Math.min(max, controlledValue ?? internalValue));
  const activeValue = hovered ?? current;
  const px = ICON_SIZE[size];

  const select = (next: number, focusIdx?: number) => {
    if (readOnly) return;
    const clamped = Math.max(1, Math.min(max, next));
    if (controlledValue === undefined) setInternalValue(clamped);
    playSound(shape === "seal" ? "stamp" : "nib");
    onValueChange?.(clamped);
    if (focusIdx !== undefined) {
      itemRefs.current[focusIdx]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (readOnly) return;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(max, idx + 2);
      select(next, next - 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      const prev = Math.max(1, idx);
      select(prev, prev - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      select(1, 0);
    } else if (e.key === "End") {
      e.preventDefault();
      select(max, max - 1);
    }
  };

  if (readOnly) {
    return (
      <div
        role="img"
        aria-label={`${label}: ${current} / ${max}`}
        className={cn("inline-flex items-center gap-2", className)}
      >
        <div className="inline-flex items-center gap-1">
          {Array.from({ length: max }).map((_, idx) => (
            <span key={idx} className="inline-flex shrink-0">
              <RatingGlyph shape={shape} filled={idx + 1 <= Math.round(current)} size={px} />
            </span>
          ))}
        </div>
        {showValue ? (
          <span className="ink-font-mono ink-tabular text-xs font-medium text-[var(--ink-muted)]">
            {current} / {max}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={cn("inline-flex flex-col gap-1.5", className)}>
      <div className="inline-flex items-center gap-2.5">
        <div
          role="radiogroup"
          aria-label={label}
          onMouseLeave={() => setHovered(null)}
          className="inline-flex items-center gap-1"
        >
          {Array.from({ length: max }).map((_, idx) => {
            const ratingNum = idx + 1;
            const isChecked = ratingNum === Math.round(current);
            const isTabStop = isChecked || (current === 0 && idx === 0);
            return (
              <button
                key={ratingNum}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                type="button"
                role="radio"
                aria-checked={isChecked}
                aria-label={`${ratingNum} of ${max}`}
                tabIndex={isTabStop ? 0 : -1}
                onMouseEnter={() => setHovered(ratingNum)}
                onClick={() => select(ratingNum)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className="ink-touch inline-flex cursor-pointer items-center justify-center p-0.5 [border-radius:var(--ink-radius-sm)] transition-[transform] duration-[var(--ink-dur-fast)] ease-[var(--ink-ease-out)] active:scale-[0.94] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-110"
              >
                <RatingGlyph shape={shape} filled={ratingNum <= activeValue} size={px} />
              </button>
            );
          })}
        </div>
        {showValue ? (
          <span className="ink-font-mono ink-tabular min-w-[4.5ch] text-xs font-semibold text-[var(--ink-fg)]">
            {current} / {max}
          </span>
        ) : null}
      </div>
    </div>
  );
}
