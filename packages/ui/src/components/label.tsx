/**
 * @registry name="label" type="ui" title="Label" description="Form label styled in clean Vietnamese-ready editorial typography." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  requiredMark?: boolean;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, requiredMark, children, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1 text-sm font-medium text-[var(--ink-fg)] select-none",
        className,
      )}
      {...props}
    >
      {children}
      {requiredMark ? <span className="text-[var(--ink-accent)]">*</span> : null}
    </label>
  ),
);
Label.displayName = "Label";
