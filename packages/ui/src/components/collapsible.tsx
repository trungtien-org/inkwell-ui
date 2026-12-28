/**
 * @registry name="collapsible" type="ui" title="Collapsible" description="Hand-folded collapsible sketchbook section powered by Base UI." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { cn } from "../lib/cn";

export const Collapsible = BaseCollapsible.Root;
export const CollapsibleTrigger = BaseCollapsible.Trigger;

export function CollapsibleContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      className={cn("mt-2 text-sm text-[var(--ink-muted)]", className)}
      {...props}
    />
  );
}
