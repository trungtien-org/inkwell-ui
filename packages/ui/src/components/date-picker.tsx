/**
 * @registry name="date-picker" type="ui" title="DatePicker" description="Hand-drawn date picker combining a sketchbook trigger, Base UI popover, and interactive Calendar with Today & Clear shortcuts." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { CalendarIcon, CloseIcon } from "../icons";
import { cn } from "../lib/cn";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

export interface DatePickerProps {
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  placeholder?: string;
  locale?: "en" | "vi";
  className?: string;
}

function formatDate(d: Date, locale: "en" | "vi"): string {
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

export function DatePicker({
  value: controlledValue,
  onChange,
  placeholder,
  locale = "en",
  className,
}: DatePickerProps) {
  const [internal, setInternal] = React.useState<Date | undefined>(controlledValue);
  const [open, setOpen] = React.useState(false);
  const value = controlledValue !== undefined ? controlledValue : internal;

  const commit = (next: Date | undefined) => {
    if (controlledValue === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className={cn("inline-flex items-center gap-1.5", className)}>
        <PopoverTrigger
          render={
            <button
              type="button"
              className="ink-inset ink-interactive inline-flex h-10 min-w-[215px] items-center justify-between gap-2 px-3.5 text-sm text-[var(--ink-fg)]"
            />
          }
        >
          <span className="inline-flex items-center gap-2 truncate">
            <CalendarIcon size={15} className="text-[var(--ink-accent)]" />
            <span className={value ? "font-medium" : "text-[var(--ink-muted)]"}>
              {value
                ? formatDate(value, locale)
                : placeholder ?? (locale === "vi" ? "Chọn ngày phác thảo..." : "Pick a date...")}
            </span>
          </span>
        </PopoverTrigger>
        {value ? (
          <Button
            size="icon"
            variant="ghost"
            aria-label="Clear date"
            onClick={() => commit(undefined)}
          >
            <CloseIcon size={14} />
          </Button>
        ) : null}
      </div>

      <PopoverContent className="w-auto p-2.5">
        <Calendar
          locale={locale}
          selected={value}
          onSelect={(d) => {
            commit(d);
            setOpen(false);
          }}
          className="border-0 p-1 shadow-none"
        />
        <div className="mt-2 flex items-center justify-between border-t border-dashed border-[var(--ink-border-subtle)] pt-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              commit(new Date());
              setOpen(false);
            }}
          >
            {locale === "vi" ? "Hôm nay" : "Today"}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              commit(undefined);
              setOpen(false);
            }}
          >
            {locale === "vi" ? "Xóa" : "Clear"}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
