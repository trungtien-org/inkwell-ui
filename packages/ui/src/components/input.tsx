/**
 * @registry name="input" type="ui" title="Input" description="Hand-drawn text input with sketchbook frame or ruled notebook underline variants." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "frame" | "underline";
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = "frame", ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full text-base sm:text-sm text-[var(--ink-fg)] placeholder:text-[var(--ink-muted)] transition-colors focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--ink-ring)] focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        variant === "frame"
          ? "ink-inset ink-input h-10 px-3.5 focus-visible:border-[var(--ink-accent)] focus-visible:bg-[var(--ink-surface)]"
          : "h-10 bg-transparent border-b-2 border-dashed border-[var(--ink-border-subtle)] px-1 focus-visible:border-solid focus-visible:border-[var(--ink-accent)]",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
