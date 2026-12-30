/**
 * @registry name="select" type="ui" title="Select" description="Accessible sketchbook dropdown select built with Base UI." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import { CheckIcon, ChevronDownIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";

export const Select = BaseSelect.Root;
export const SelectPortal = BaseSelect.Portal;
export const SelectGroup = BaseSelect.Group;

export function SelectTrigger({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseSelect.Trigger>) {
  return (
    <BaseSelect.Trigger
      className={cn(
        "ink-inset ink-interactive inline-flex h-10 w-full items-center justify-between gap-2 px-3.5 text-left text-base sm:text-sm text-[var(--ink-fg)]",
        "data-[popup-open]:border-[var(--ink-accent)] data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <BaseSelect.Icon className="shrink-0 text-[var(--ink-muted)] transition-transform data-[popup-open]:rotate-180">
        <ChevronDownIcon size={16} />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

export function SelectValue({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseSelect.Value>) {
  return (
    <BaseSelect.Value
      className={cn("block truncate data-[placeholder]:text-[var(--ink-muted)]", className)}
      {...props}
    />
  );
}

export function SelectContent({
  className,
  children,
  sideOffset = 6,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseSelect.Popup> & { sideOffset?: number }) {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner sideOffset={sideOffset} alignItemWithTrigger={false} className="z-50 focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]">
        <BaseSelect.Popup
          className={cn(
            "ink-frame min-w-[var(--anchor-width)] max-h-72 overflow-y-auto p-1.5 text-sm focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]",
            className,
          )}
          {...props}
        >
          {children}
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseSelect.Item>) {
  return (
    <BaseSelect.Item
      className={cn(
        "relative flex cursor-pointer select-none items-center justify-between gap-2 px-3 py-2 text-sm [border-radius:var(--ink-radius-sm)] focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]",
        "data-[highlighted]:bg-[var(--ink-wash-a)] data-[selected]:font-semibold data-[selected]:text-[var(--ink-accent)]",
        className,
      )}
      {...props}
    >
      <BaseSelect.ItemText>{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator>
        <CheckIcon size={15} />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}
