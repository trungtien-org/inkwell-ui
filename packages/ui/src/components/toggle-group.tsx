/**
 * @registry name="toggle-group" type="ui" title="ToggleGroup" description="Accessible segmented hand-drawn toggle group powered by Base UI." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export function ToggleGroup({
  className,
  onValueChange,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseToggleGroup>) {
  const { playSound } = useInkwell();
  return (
    <BaseToggleGroup
      onValueChange={(value, details) => {
        playSound("toggle");
        onValueChange?.(value, details);
      }}
      className={cn(
        "ink-surface inline-flex flex-wrap items-center gap-1 bg-[var(--ink-surface-alt)] p-1",
        className,
      )}
      {...props}
    />
  );
}

export function ToggleGroupItem({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseToggle>) {
  return (
    <BaseToggle
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] transition-[color,background-color,border-color] [border-radius:var(--ink-radius-sm)]",
        "hover:text-[var(--ink-fg)]",
        "data-[pressed]:bg-[var(--ink-accent)] data-[pressed]:text-[var(--ink-accent-fg)] data-[pressed]:shadow-[1.5px_1.5px_0_var(--ink-shadow-color)]",
        className,
      )}
      {...props}
    />
  );
}
