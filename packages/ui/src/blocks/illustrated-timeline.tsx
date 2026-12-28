/**
 * @registry name="illustrated-timeline" type="block" title="IllustratedTimeline" description="Storybook vertical timeline connected by a hand-drawn ink spine with stamped medallions." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { cn } from "../lib/cn";

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  tag?: string;
}

export interface IllustratedTimelineProps extends React.HTMLAttributes<HTMLOListElement> {
  entries: TimelineEntry[];
}

export function IllustratedTimeline({ entries, className, ...props }: IllustratedTimelineProps) {
  return (
    <ol className={cn("relative space-y-5 pl-7", className)} {...props}>
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-2.5 w-0.5 border-l-2 border-dashed border-[var(--ink-border)]"
      />
      {entries.map((entry, idx) => (
        <li key={entry.id} className="relative">
          <span
            aria-hidden="true"
            className={cn(
              "absolute -left-[25px] top-1.5 flex h-5 w-5 items-center justify-center border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface)] text-[10px] font-bold [border-radius:52%_48%_46%_54%/48%_52%_48%_52%]",
              idx === 0 && "bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]",
            )}
          >
            {idx + 1}
          </span>
          <div className="ink-surface p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="ink-font-hand text-sm font-semibold text-[var(--ink-accent)]">
                {entry.date}
              </span>
              {entry.tag ? <Badge variant="wash">{entry.tag}</Badge> : null}
            </div>
            <h4 className="ink-font-display mt-1 text-base font-semibold text-[var(--ink-fg)]">
              {entry.title}
            </h4>
            <p className="mt-1 text-sm text-[var(--ink-muted)] leading-relaxed">
              {entry.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
