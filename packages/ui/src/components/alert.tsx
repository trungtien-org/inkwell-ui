/**
 * @registry name="alert" type="ui" title="Alert" description="Illustrated paper callout alert with pigment wash and left calligraphic bar." dependencies="class-variance-authority, clsx, tailwind-merge"
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { InfoIcon, SparkleIcon, WarningIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";

const alertVariants = cva(
  "ink-surface relative flex gap-3 border-l-4 p-4 text-sm leading-relaxed",
  {
    variants: {
      variant: {
        default: "border-l-[var(--ink-border)] bg-[var(--ink-surface)]",
        info: "border-l-[var(--ink-info)] bg-[var(--ink-surface)] ink-wash",
        success: "border-l-[var(--ink-success)] bg-[var(--ink-surface)]",
        warning: "border-l-[var(--ink-warning)] bg-[var(--ink-surface)]",
        danger: "border-l-[var(--ink-danger)] bg-[var(--ink-surface)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  title?: string;
}

export function Alert({ className, variant, title, children, ...props }: AlertProps) {
  const Icon =
    variant === "danger" || variant === "warning"
      ? WarningIcon
      : variant === "success"
        ? SparkleIcon
        : InfoIcon;

  return (
    <div role="alert" className={cn(alertVariants({ variant }), className)} {...props}>
      <Icon size={18} className="mt-0.5 shrink-0 text-[var(--ink-accent)]" />
      <div className="min-w-0 flex-1 space-y-1">
        {title ? <div className="ink-font-display font-semibold text-[var(--ink-fg)]">{title}</div> : null}
        <div className="text-[var(--ink-muted)]">{children}</div>
      </div>
    </div>
  );
}
