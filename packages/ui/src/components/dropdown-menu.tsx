/**
 * @registry name="dropdown-menu" type="ui" title="DropdownMenu" description="Hand-framed context and action dropdown menu powered by Base UI." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { cn } from "../lib/cn";

export const DropdownMenu = BaseMenu.Root;
export const DropdownMenuTrigger = BaseMenu.Trigger;

export function DropdownMenuContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseMenu.Popup> & { sideOffset?: number }) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner sideOffset={sideOffset} className="z-50 focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]">
        <BaseMenu.Popup
          className={cn("ink-frame min-w-[180px] p-1.5 text-sm focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]", className)}
          {...props}
        >
          {children}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export function DropdownMenuItem({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseMenu.Item>) {
  return (
    <BaseMenu.Item
      className={cn(
        "flex cursor-pointer select-none items-center gap-2 px-3 py-2 text-sm [border-radius:var(--ink-radius-sm)] focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]",
        "data-[highlighted]:bg-[var(--ink-wash-a)] data-[disabled]:opacity-45",
        className,
      )}
      {...props}
    />
  );
}

export function DropdownMenuSeparator({ className }: { className?: string }) {
  return (
    <BaseMenu.Separator
      className={cn("my-1.5 border-t border-dashed border-[var(--ink-border-subtle)]", className)}
    />
  );
}
