/**
 * @registry name="switch" type="ui" title="Switch" description="Hand-drawn toggle switch with organic pebble thumb powered by Base UI." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface SwitchProps extends React.ComponentPropsWithoutRef<typeof BaseSwitch.Root> {
  label?: React.ReactNode;
}

export function Switch({ className, label, onCheckedChange, ...props }: SwitchProps) {
  const { playSound } = useInkwell();
  const control = (
    <BaseSwitch.Root
      onCheckedChange={(checked, details) => {
        playSound("toggle");
        onCheckedChange?.(checked, details);
      }}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center p-0.5 transition-colors",
        "border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface-alt)]",
        "[border-radius:var(--ink-radius-pill)]",
        "data-[checked]:bg-[var(--ink-accent)]",
        "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
        "focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)] focus-visible:outline-offset-2",
        className,
      )}
      {...props}
    >
      <BaseSwitch.Thumb
        className={cn(
          "block h-4 w-4 border border-[var(--ink-border)] bg-[var(--ink-surface)] transition-transform duration-150",
          "[border-radius:52%_48%_46%_54%/54%_46%_54%_46%]",
          "data-[checked]:translate-x-5",
        )}
      />
    </BaseSwitch.Root>
  );

  if (!label) return control;
  return (
    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[var(--ink-fg)] select-none">
      {control}
      <span>{label}</span>
    </label>
  );
}
