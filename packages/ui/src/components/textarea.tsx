/**
 * @registry name="textarea" type="ui" title="Textarea" description="Sketchbook multiline textarea with optional ruled notebook lines." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  ruled?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ruled = false, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "ink-inset min-h-[104px] w-full px-3.5 py-2.5 text-base sm:text-sm text-[var(--ink-fg)] placeholder:text-[var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--ink-ring)] focus-visible:outline-offset-2 focus-visible:border-[var(--ink-accent)] focus-visible:bg-[var(--ink-surface)] disabled:cursor-not-allowed disabled:opacity-50",
        ruled && "ink-ruled-paper py-1.5",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";
