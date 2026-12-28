/**
 * @registry name="announcement-bar" type="ui" title="AnnouncementBar" description="Hand-drawn wavy-bordered announcement banner with tone washes, countdown pill, CTA, and dismiss control." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CloseIcon, SparkleIcon } from "../icons";
import { cn } from "../lib/cn";
import { sketchUnderline } from "../lib/sketch-engine";
import { useInkwell } from "../provider/InkwellProvider";
import { Badge } from "./badge";

export interface AnnouncementBarProps extends React.HTMLAttributes<HTMLDivElement> {
  badge?: string;
  message: React.ReactNode;
  countdownLabel?: string;
  actionLabel?: string;
  onAction?: () => void;
  actionHref?: string;
  tone?: "accent" | "wash" | "seal" | "info";
  dismissible?: boolean;
  onDismiss?: () => void;
}

export function AnnouncementBar({
  badge = "NEW",
  message,
  countdownLabel,
  actionLabel,
  onAction,
  actionHref,
  tone = "wash",
  dismissible = true,
  onDismiss,
  className,
  ...props
}: AnnouncementBarProps) {
  const { roughnessValue, playSound } = useInkwell();
  const [dismissed, setDismissed] = React.useState(false);

  const wavePath = React.useMemo(
    () => sketchUnderline(600, 10, "wavy", { seed: "ann-wave", roughness: roughnessValue * 0.8 }),
    [roughnessValue],
  );

  if (dismissed) return null;

  const toneClass =
    tone === "accent"
      ? "bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] border-[var(--ink-border)]"
      : tone === "seal"
        ? "bg-[var(--ink-seal)] text-[var(--ink-seal-fg)] border-[var(--ink-seal)]"
        : tone === "info"
          ? "bg-[var(--ink-surface)] text-[var(--ink-fg)] border-[var(--ink-info)]"
          : "ink-wash bg-[var(--ink-surface)] text-[var(--ink-fg)] border-[var(--ink-border)]";

  return (
    <div
      role="region"
      aria-label="Announcement"
      className={cn(
        "relative overflow-hidden border-[length:var(--ink-stroke-width)] px-4 py-2.5 [border-radius:var(--ink-radius-sm)] shadow-[2px_3px_0_var(--ink-shadow-color)]",
        toneClass,
        className,
      )}
      {...props}
    >
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <SparkleIcon size={15} className="shrink-0" />
          {badge ? (
            <Badge
              variant={tone === "accent" || tone === "seal" ? "default" : "seal"}
              className="py-0 text-[11px]"
            >
              {badge}
            </Badge>
          ) : null}
          <span className="font-medium leading-snug">{message}</span>
          {countdownLabel ? (
            <span className="ink-font-mono rounded border border-current/30 px-1.5 py-0.5 text-[11px]">
              {countdownLabel}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          {actionLabel ? (
            actionHref ? (
              <a
                href={actionHref}
                className="ink-font-display inline-flex items-center border border-current/40 px-2.5 py-0.5 text-xs font-semibold underline-offset-2 hover:underline [border-radius:var(--ink-radius-pill)]"
              >
                {actionLabel} →
              </a>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playSound();
                  onAction?.();
                }}
                className="ink-font-display inline-flex cursor-pointer items-center border border-current/40 px-2.5 py-0.5 text-xs font-semibold hover:bg-black/5 [border-radius:var(--ink-radius-pill)]"
              >
                {actionLabel} →
              </button>
            )
          ) : null}

          {dismissible ? (
            <button
              type="button"
              aria-label="Dismiss announcement"
              onClick={() => {
                playSound("page");
                setDismissed(true);
                onDismiss?.();
              }}
              className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full opacity-75 hover:bg-black/10 hover:opacity-100"
            >
              <CloseIcon size={13} />
            </button>
          ) : null}
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 600 10"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2 w-full opacity-45"
      >
        <path d={wavePath} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
