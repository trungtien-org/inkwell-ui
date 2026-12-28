/**
 * @registry name="calendar" type="ui" title="Calendar" description="Hand-drawn sketchbook calendar with red/ochre hand-circled date markers via sketchEllipse, range selection, event dots, and EN/VI localization." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons";
import { cn } from "../lib/cn";
import { sketchEllipse } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";

export interface DateRange {
  from?: Date;
  to?: Date;
}

export interface CalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  mode?: "single" | "range";
  selected?: Date;
  onSelect?: (date: Date) => void;
  range?: DateRange;
  onRangeChange?: (range: DateRange) => void;
  eventDates?: string[]; // YYYY-MM-DD
  locale?: "en" | "vi";
  initialMonth?: Date;
}

const WEEKDAYS_EN = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const WEEKDAYS_VI = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTHS_VI = [
  "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
  "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12",
];

function toKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function isSameDay(a?: Date, b?: Date): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function Calendar({
  mode = "single",
  selected,
  onSelect,
  range,
  onRangeChange,
  eventDates = [],
  locale = "en",
  initialMonth,
  className,
  ...props
}: CalendarProps) {
  const { roughnessValue, playSound } = useInkwell();
  const today = React.useMemo(() => new Date(), []);
  const [viewDate, setViewDate] = React.useState<Date>(
    () => initialMonth ?? selected ?? range?.from ?? new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDow = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const eventSet = React.useMemo(() => new Set(eventDates), [eventDates]);
  const circlePath = React.useMemo(
    () => sketchEllipse(18, 18, 15, 14, { seed: "cal-circle", roughness: roughnessValue * 0.9 }),
    [roughnessValue],
  );

  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const handleDayClick = (day: Date) => {
    playSound("pen");
    if (mode === "single") {
      onSelect?.(day);
      return;
    }
    const cur = range ?? {};
    if (!cur.from || (cur.from && cur.to)) {
      onRangeChange?.({ from: day, to: undefined });
    } else if (day < cur.from) {
      onRangeChange?.({ from: day, to: cur.from });
    } else {
      onRangeChange?.({ from: cur.from, to: day });
    }
  };

  const isInRange = (day: Date) => {
    if (mode !== "range" || !range?.from || !range?.to) return false;
    return day > range.from && day < range.to;
  };

  const weekdays = locale === "vi" ? WEEKDAYS_VI : WEEKDAYS_EN;
  const monthLabel = `${(locale === "vi" ? MONTHS_VI : MONTHS_EN)[month]} ${year}`;

  return (
    <div className={cn("ink-frame w-[296px] p-3.5 select-none", className)} {...props}>
      {/* Month Header */}
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-dashed border-[var(--ink-border-subtle)] pb-2">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => {
            playSound("page");
            setViewDate(new Date(year, month - 1, 1));
          }}
          className="ink-interactive inline-flex h-7 w-7 items-center justify-center border border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] [border-radius:var(--ink-radius-sm)]"
        >
          <ChevronLeftIcon size={14} />
        </button>
        <div className="ink-font-display text-sm font-bold text-[var(--ink-fg)]">{monthLabel}</div>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => {
            playSound("page");
            setViewDate(new Date(year, month + 1, 1));
          }}
          className="ink-interactive inline-flex h-7 w-7 items-center justify-center border border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] [border-radius:var(--ink-radius-sm)]"
        >
          <ChevronRightIcon size={14} />
        </button>
      </div>

      {/* Weekday Row */}
      <div className="mb-1 grid grid-cols-7 gap-1 text-center">
        {weekdays.map((wd) => (
          <div key={wd} className="ink-font-hand text-xs font-semibold text-[var(--ink-muted)]">
            {wd}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, idx) => {
          if (!day) return <span key={`empty-${idx}`} className="h-9 w-9" />;
          const isSelected =
            mode === "single"
              ? isSameDay(day, selected)
              : isSameDay(day, range?.from) || isSameDay(day, range?.to);
          const isToday = isSameDay(day, today);
          const inRange = isInRange(day);
          const hasEvent = eventSet.has(toKey(day));

          return (
            <button
              key={toKey(day)}
              type="button"
              onClick={() => handleDayClick(day)}
              aria-pressed={isSelected}
              className={cn(
                "relative flex h-9 w-9 cursor-pointer flex-col items-center justify-center text-xs font-medium transition-colors [border-radius:var(--ink-radius-sm)]",
                inRange && "bg-[var(--ink-wash-c)]",
                !isSelected && "hover:bg-[var(--ink-paper-tint)]",
                isSelected && "font-bold text-[var(--ink-accent)]",
                isToday && !isSelected && "text-[var(--ink-secondary)] font-semibold",
              )}
            >
              {(isSelected || isToday) ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 36"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <path
                    d={circlePath.primary}
                    fill={isSelected ? "var(--ink-wash-a)" : "none"}
                    stroke={isSelected ? "var(--ink-seal)" : "var(--ink-warning)"}
                    strokeWidth={isSelected ? "2" : "1.4"}
                    strokeDasharray={isToday && !isSelected ? "3 2" : undefined}
                    strokeLinecap="round"
                  />
                </svg>
              ) : null}
              <span className="relative z-10 tabular-nums">{day.getDate()}</span>
              {hasEvent ? (
                <span
                  aria-hidden="true"
                  className="relative z-10 mt-0.5 h-1.5 w-1.5 rounded-full bg-[var(--ink-seal)]"
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
