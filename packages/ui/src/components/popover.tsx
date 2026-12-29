/**
 * @registry name="popover" type="ui" title="Popover" description="Hand-drawn floating paper popover powered by Base UI." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "../lib/cn";

export const Popover = BasePopover.Root;
export const PopoverTrigger = BasePopover.Trigger;
export const PopoverClose = BasePopover.Close;

export function PopoverContent({
  className,
  sideOffset = 8,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof BasePopover.Popup> & { sideOffset?: number }) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner sideOffset={sideOffset} className="z-50 focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]">
        <BasePopover.Popup
          className={cn("ink-frame w-72 p-4 text-sm focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]", className)}
          {...props}
        >
          {children}
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}
