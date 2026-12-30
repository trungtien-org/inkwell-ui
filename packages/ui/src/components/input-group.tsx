/**
 * @registry name="input-group" type="ui" title="InputGroup" description="Unified hand-drawn input frame combining leading/trailing organic icons, text prefixes, units, and action buttons." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export function InputGroup({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "ink-inset flex h-10 w-full items-center overflow-hidden focus-within:border-[var(--ink-accent)] focus-within:bg-[var(--ink-surface)]",
        className,
      )}
      {...props}
    />
  );
}

export function InputGroupAddon({
  className,
  position = "left",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { position?: "left" | "right" }) {
  return (
    <div
      className={cn(
        "flex h-full shrink-0 items-center gap-1.5 bg-[var(--ink-paper-tint)] px-3 text-xs font-medium text-[var(--ink-muted)]",
        position === "left"
          ? "border-r border-dashed border-[var(--ink-border-subtle)]"
          : "border-l border-dashed border-[var(--ink-border-subtle)]",
        className,
      )}
      {...props}
    />
  );
}

export const InputGroupInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "h-full w-full flex-1 bg-transparent px-3 text-base sm:text-sm text-[var(--ink-fg)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--ink-ring)] focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
InputGroupInput.displayName = "InputGroupInput";
