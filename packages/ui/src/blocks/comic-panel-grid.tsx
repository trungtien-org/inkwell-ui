/**
 * @registry name="comic-panel-grid" type="block" title="ComicPanelGrid & SpeechBubble" description="Manga & storybook multi-panel grid with inked gutters, caption banners, and speech/thought bubbles." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface ComicPanelGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 2 | 3;
}

export function ComicPanelGrid({
  columns = 2,
  className,
  children,
  ...props
}: ComicPanelGridProps) {
  return (
    <div
      className={cn(
        "grid gap-4",
        columns === 3 ? "grid-cols-1 md:grid-cols-3" : "grid-cols-1 md:grid-cols-2",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export interface ComicPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  caption?: string;
  panelNumber?: string;
  tone?: "paper" | "wash" | "hatch";
}

export function ComicPanel({
  caption,
  panelNumber,
  tone = "paper",
  className,
  children,
  ...props
}: ComicPanelProps) {
  return (
    <article
      className={cn(
        "ink-frame relative flex flex-col justify-between gap-3 overflow-hidden p-4",
        tone === "wash" && "ink-wash",
        tone === "hatch" && "ink-hatch",
        className,
      )}
      {...props}
    >
      {caption || panelNumber ? (
        <header className="flex items-center justify-between gap-2">
          {caption ? (
            <span className="ink-font-hand border border-[var(--ink-border)] bg-[var(--ink-surface-alt)] px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide [border-radius:var(--ink-radius-sm)]">
              {caption}
            </span>
          ) : (
            <span />
          )}
          {panelNumber ? (
            <span className="ink-font-mono text-xs text-[var(--ink-muted)]">#{panelNumber}</span>
          ) : null}
        </header>
      ) : null}
      <div className="relative z-10 flex-1">{children}</div>
    </article>
  );
}

export interface SpeechBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "speech" | "thought" | "whisper";
  tail?: "left" | "right";
  speaker?: string;
}

export function SpeechBubble({
  variant = "speech",
  tail = "left",
  speaker,
  className,
  children,
  ...props
}: SpeechBubbleProps) {
  return (
    <div className={cn("relative inline-block max-w-full", className)} {...props}>
      <div
        className={cn(
          "relative border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface)] px-4 py-3 text-sm text-[var(--ink-fg)] shadow-[3px_3px_0_var(--ink-shadow-color)]",
          variant === "thought"
            ? "[border-radius:36px_28px_34px_26px/28px_36px_26px_34px] border-dashed"
            : variant === "whisper"
              ? "[border-radius:var(--ink-radius-md)] border-dotted"
              : "[border-radius:var(--ink-radius-lg)]",
        )}
      >
        {speaker ? (
          <div className="ink-font-display mb-1 text-xs font-bold text-[var(--ink-accent)]">
            {speaker}
          </div>
        ) : null}
        <div className="ink-font-hand text-[15px] leading-snug">{children}</div>
      </div>
      {/* Organic tail */}
      <div
        aria-hidden="true"
        className={cn(
          "mt-0.5 flex items-center gap-1",
          tail === "right" ? "justify-end pr-6" : "justify-start pl-6",
        )}
      >
        {variant === "thought" ? (
          <>
            <span className="h-2.5 w-2.5 rounded-full border border-[var(--ink-border)] bg-[var(--ink-surface)]" />
            <span className="h-1.5 w-1.5 rounded-full border border-[var(--ink-border)] bg-[var(--ink-surface)]" />
          </>
        ) : (
          <svg width="20" height="12" viewBox="0 0 20 12" fill="none" className="-mt-1.5">
            <path
              d={tail === "right" ? "M16 1 C14 7 10 10 3 11 C8 7 8 4 7 1" : "M4 1 C6 7 10 10 17 11 C12 7 12 4 13 1"}
              fill="var(--ink-surface)"
              stroke="var(--ink-border)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
