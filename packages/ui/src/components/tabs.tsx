/**
 * @registry name="tabs" type="ui" title="Tabs" description="Accessible sketchbook tabs powered by Base UI with hand-drawn active tab accents." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export function Tabs({
  className,
  onValueChange,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseTabs.Root>) {
  const { playSound } = useInkwell();
  return (
    <BaseTabs.Root
      onValueChange={(val, details) => {
        playSound("page");
        onValueChange?.(val, details);
      }}
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  );
}

export function TabsList({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseTabs.List>) {
  return (
    <BaseTabs.List
      className={cn(
        "ink-surface inline-flex flex-wrap items-center gap-1.5 bg-[var(--ink-surface-alt)] p-1.5",
        className,
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseTabs.Tab>) {
  return (
    <BaseTabs.Tab
      className={cn(
        "ink-font-display inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap px-3.5 py-1.5 text-sm font-medium select-none transition-[transform,color,background-color,border-color]",
        "border-[length:var(--ink-stroke-width)] border-transparent [border-radius:var(--ink-radius-sm)] text-[var(--ink-muted)]",
        "hover:text-[var(--ink-fg)] hover:bg-[var(--ink-surface)]/75",
        "data-[active]:bg-[var(--ink-accent)] data-[active]:text-[var(--ink-accent-fg)] data-[active]:border-[var(--ink-border)] data-[active]:shadow-[2px_2px_0_var(--ink-shadow-color)]",
        "focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)] focus-visible:outline-offset-2",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseTabs.Panel>) {
  return <BaseTabs.Panel className={cn("mt-3.5 text-[var(--ink-fg)] outline-none", className)} {...props} />;
}
