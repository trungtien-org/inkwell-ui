/**
 * @registry name="badge" type="ui" title="Badge" description="Hand-stamped badge and watercolor tag pill." dependencies="class-variance-authority, clsx, tailwind-merge"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const badgeVariants = cva(
  "ink-badge inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium border-[length:var(--ink-stroke-width)] [border-radius:var(--ink-radius-pill)] whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-[var(--ink-surface-alt)] text-[var(--ink-fg)] border-[var(--ink-border)]",
        accent: "bg-[var(--ink-accent)] text-[var(--ink-accent-fg)] border-[var(--ink-border)]",
        secondary:
          "bg-[var(--ink-secondary)] text-[var(--ink-secondary-fg)] border-[var(--ink-border)]",
        wash: "ink-wash bg-[var(--ink-surface)] text-[var(--ink-fg)] border-[var(--ink-border-subtle)]",
        seal: "bg-[var(--ink-seal)] text-[var(--ink-seal-fg)] border-[var(--ink-seal)] font-serif",
        success: "bg-[var(--ink-success)] text-[var(--ink-success-fg)] border-[var(--ink-border)]",
        warning: "bg-[var(--ink-warning)] text-[var(--ink-warning-fg)] border-[var(--ink-border)]",
        danger: "bg-[var(--ink-danger)] text-[var(--ink-danger-fg)] border-[var(--ink-border)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
  ),
);
Badge.displayName = "Badge";
export { badgeVariants };
