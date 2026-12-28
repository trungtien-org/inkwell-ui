/**
 * @registry name="scroll-area" type="ui" title="ScrollArea" description="Sketchbook paper scroll container with subtle hand-inked scrollbar styling and optional top/bottom fade." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  maxHeight?: number | string;
}

export function ScrollArea({
  maxHeight = 220,
  className,
  style,
  children,
  ...props
}: ScrollAreaProps) {
  return (
    <div
      style={{
        maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
        scrollbarWidth: "thin",
        scrollbarColor: "var(--ink-border-subtle) transparent",
        ...style,
      }}
      className={cn(
        "ink-surface overflow-y-auto overflow-x-hidden p-3.5 pr-2.5",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
