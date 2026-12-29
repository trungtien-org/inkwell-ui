/**
 * @registry name="carousel" type="ui" title="Carousel" description="Sketchbook page-turning slide carousel with hand-drawn navigation arrows, organic ink dot indicators, and keyboard support." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface CarouselSlide {
  id: string;
  title?: string;
  caption?: string;
  content: React.ReactNode;
}

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  slides: CarouselSlide[];
  loop?: boolean;
  showDots?: boolean;
}

export function Carousel({
  slides,
  loop = true,
  showDots = true,
  className,
  ...props
}: CarouselProps) {
  const { playSound } = useInkwell();
  const [index, setIndex] = React.useState(0);
  const count = slides.length;

  const go = (next: number) => {
    if (count === 0) return;
    playSound("page");
    if (loop) {
      setIndex((next + count) % count);
    } else {
      setIndex(Math.max(0, Math.min(count - 1, next)));
    }
  };

  if (count === 0) return null;
  const active = slides[Math.min(index, count - 1)];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
      className={cn("ink-frame relative p-4 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-ring)]", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 pb-2.5">
        <div>
          {active.title ? (
            <div className="ink-font-display text-base font-bold">{active.title}</div>
          ) : null}
          {active.caption ? (
            <div className="text-xs text-[var(--ink-muted)]">{active.caption}</div>
          ) : null}
        </div>
        <span className="ink-font-mono text-xs text-[var(--ink-muted)]">
          {index + 1} / {count}
        </span>
      </div>

      <div className="ink-surface ink-wash min-h-[150px] p-4">{active.content}</div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          type="button"
          aria-label="Previous slide"
          disabled={!loop && index === 0}
          onClick={() => go(index - 1)}
          className="ink-interactive inline-flex h-8 w-8 items-center justify-center border border-[var(--ink-border)] bg-[var(--ink-surface)] disabled:opacity-40 [border-radius:var(--ink-radius-sm)]"
        >
          <ChevronLeftIcon size={15} />
        </button>

        {showDots ? (
          <div className="flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className={cn(
                  "h-2.5 cursor-pointer rounded-full border border-[var(--ink-border)] transition-[width,background-color,opacity]",
                  i === index
                    ? "w-7 bg-[var(--ink-accent)]"
                    : "w-2.5 bg-[var(--ink-surface-alt)] hover:bg-[var(--ink-muted)]",
                )}
              />
            ))}
          </div>
        ) : null}

        <button
          type="button"
          aria-label="Next slide"
          disabled={!loop && index === count - 1}
          onClick={() => go(index + 1)}
          className="ink-interactive inline-flex h-8 w-8 items-center justify-center border border-[var(--ink-border)] bg-[var(--ink-surface)] disabled:opacity-40 [border-radius:var(--ink-radius-sm)]"
        >
          <ChevronRightIcon size={15} />
        </button>
      </div>
    </div>
  );
}
