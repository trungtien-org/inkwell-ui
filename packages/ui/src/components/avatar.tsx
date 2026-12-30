/**
 * @registry name="avatar" type="ui" title="Avatar" description="Organic hand-ringed avatar portrait with optional wax-seal status indicator." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback: string;
  size?: "sm" | "md" | "lg";
  status?: "online" | "busy" | "away";
}

const SIZE_CLS = {
  sm: "h-8 w-8 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-14 w-14 text-base",
};

const SIZE_PX = {
  sm: 32,
  md: 44,
  lg: 56,
};

export function Avatar({
  src,
  alt,
  fallback,
  size = "md",
  status,
  className,
  ...props
}: AvatarProps) {
  const [failed, setFailed] = React.useState(false);

  return (
    <div className={cn("relative inline-flex shrink-0", className)} {...props}>
      <div
        className={cn(
          "ink-wash flex items-center justify-center overflow-hidden border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface-alt)] font-semibold text-[var(--ink-fg)] shadow-[2px_2px_0_var(--ink-shadow-color)]",
          "[border-radius:52%_48%_47%_53%/48%_52%_48%_52%]",
          SIZE_CLS[size],
        )}
      >
        {src && !failed ? (
          <img width={SIZE_PX[size]} height={SIZE_PX[size]} decoding="async"
            src={src}
            alt={alt ?? fallback}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="ink-font-display uppercase">{fallback.slice(0, 2)}</span>
        )}
      </div>
      {status ? (
        <span
          aria-label={status}
          className={cn(
            "absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--ink-surface)]",
            status === "online" && "bg-[var(--ink-success)]",
            status === "busy" && "bg-[var(--ink-seal)]",
            status === "away" && "bg-[var(--ink-warning)]",
          )}
        />
      ) : null}
    </div>
  );
}
