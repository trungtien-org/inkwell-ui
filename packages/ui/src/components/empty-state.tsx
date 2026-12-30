/**
 * @registry name="empty-state" type="ui" title="EmptyState" description="Quiet hand-drawn blank sheet empty state with optional organic illustration, guidance copy, and primary/secondary actions." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
  variant?: "paper" | "bare";
  size?: "sm" | "md";
}

function BlankSheetIllustration() {
  return (
    <svg
      viewBox="0 0 72 64"
      width={68}
      height={60}
      fill="none"
      aria-hidden="true"
      className="text-[var(--ink-muted)]"
    >
      {/* Blank organic sheet */}
      <path
        d="M16 10c11-.8 22-.7 33 .1.9 14 .8 28-.1 42-11 .8-22 .7-33-.1-.9-14-.8-28 .1-42z"
        fill="var(--ink-surface)"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Corner fold */}
      <path
        d="M39 10v9c3 .1 6.4.2 10 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Delicate ruled guide lines */}
      <path
        d="M23 26h18M23 34h14M23 42h9"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="3 3"
        opacity="0.55"
      />
      {/* Tiny ink drop & resting nib accent */}
      <path
        d="M52 29l9.5-9.5c1.1-1.1 2.8-1 3.7 0 .9 1 .9 2.7-.2 3.7L55.5 32.7 50 34.4l2-5.4z"
        fill="var(--ink-surface-alt)"
        stroke="var(--ink-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="40" r="2.2" fill="var(--ink-seal)" opacity="0.85" />
    </svg>
  );
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  secondaryAction,
  variant = "paper",
  size = "md",
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className={cn(
        "flex w-full flex-col items-center justify-center text-center",
        variant === "paper"
          ? "ink-well border border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)]/50"
          : "bg-transparent",
        size === "sm" ? "gap-2.5 px-5 py-7" : "gap-3 px-6 py-10 sm:py-12",
        className,
      )}
      {...props}
    >
      <div className="mb-1 flex items-center justify-center">
        {icon ?? <BlankSheetIllustration />}
      </div>
      <div className="flex max-w-sm flex-col items-center gap-1.5">
        <h3 className="ink-font-display text-lg font-semibold leading-snug text-[var(--ink-fg)]">
          {title}
        </h3>
        {description ? (
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{description}</p>
        ) : null}
      </div>
      {(action || secondaryAction) ? (
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          {action}
          {secondaryAction}
        </div>
      ) : null}
    </div>
  );
}
