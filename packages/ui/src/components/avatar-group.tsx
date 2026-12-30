/**
 * @registry name="avatar-group" type="ui" title="AvatarGroup" description="Overlapping hand-ringed artist portraits and seal monograms with accessible +N overflow pill." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { Avatar } from "./avatar";

export interface AvatarGroupItem {
  id?: string;
  name: string;
  src?: string;
  fallback?: string;
  tone?: "accent" | "secondary" | "seal" | "wash";
}

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  items: AvatarGroupItem[];
  max?: number;
  size?: "sm" | "md" | "lg";
  onOverflowClick?: () => void;
  overflowLabel?: (count: number) => string;
}

const SIZE_CLS = {
  sm: "h-8 w-8 text-xs",
  md: "h-11 w-11 text-xs",
  lg: "h-14 w-14 text-sm",
};

const TONE_CLS: Record<NonNullable<AvatarGroupItem["tone"]>, string> = {
  accent: "[&>div]:bg-[var(--ink-accent)] [&>div]:text-[var(--ink-accent-fg)] [&>div]:[background-image:none]",
  secondary: "[&>div]:bg-[var(--ink-secondary)] [&>div]:text-[var(--ink-secondary-fg)] [&>div]:[background-image:none]",
  seal: "[&>div]:bg-[var(--ink-seal)] [&>div]:text-[var(--ink-seal-fg)] [&>div]:[background-image:none]",
  wash: "[&>div]:bg-[var(--ink-surface-alt)] [&>div]:text-[var(--ink-fg)]",
};

export function AvatarGroup({
  items,
  max = 4,
  size = "md",
  onOverflowClick,
  overflowLabel = (n) => `+${n} more`,
  className,
  ...props
}: AvatarGroupProps) {
  const safeMax = Math.max(1, max);
  const visible = items.slice(0, safeMax);
  const overflow = Math.max(0, items.length - visible.length);

  return (
    <div
      role="group"
      aria-label={`Group of ${items.length}`}
      className={cn("inline-flex items-center -space-x-2.5", className)}
      {...props}
    >
      {visible.map((item, idx) => {
        const initials =
          item.fallback ??
          item.name
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((p) => p[0])
            .join("")
            .toUpperCase();
        return (
          <div
            key={item.id ?? `${item.name}-${idx}`}
            title={item.name}
            className="relative rounded-full transition-[z-index] [@media(hover:hover)_and_(pointer:fine)]:hover:z-20"
            style={{ zIndex: visible.length - idx }}
          >
            <Avatar
              src={item.src}
              alt={item.name}
              fallback={initials || "?"}
              size={size}
              className={cn(
                "ring-2 ring-[var(--ink-bg)] [border-radius:52%_48%_47%_53%/48%_52%_48%_52%]",
                item.tone && TONE_CLS[item.tone],
              )}
            />
          </div>
        );
      })}

      {overflow > 0 ? (
        onOverflowClick ? (
          <button
            type="button"
            onClick={onOverflowClick}
            aria-label={overflowLabel(overflow)}
            className={cn(
              "ink-font-mono ink-tabular ink-touch relative z-10 inline-flex shrink-0 cursor-pointer items-center justify-center border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface-alt)] font-semibold text-[var(--ink-fg)] ring-2 ring-[var(--ink-bg)] [border-radius:52%_48%_47%_53%/48%_52%_48%_52%] hover:bg-[var(--ink-accent)] hover:text-[var(--ink-accent-fg)] active:scale-[0.94]",
              SIZE_CLS[size],
            )}
          >
            +{overflow}
          </button>
        ) : (
          <span
            aria-label={overflowLabel(overflow)}
            className={cn(
              "ink-font-mono ink-tabular relative z-10 inline-flex shrink-0 items-center justify-center border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface-alt)] font-semibold text-[var(--ink-fg)] ring-2 ring-[var(--ink-bg)] [border-radius:52%_48%_47%_53%/48%_52%_48%_52%]",
              SIZE_CLS[size],
            )}
          >
            +{overflow}
          </span>
        )
      ) : null}
    </div>
  );
}
