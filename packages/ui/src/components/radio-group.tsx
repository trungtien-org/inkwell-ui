/**
 * @registry name="radio-group" type="ui" title="RadioGroup" description="Accessible hand-circled radio buttons powered by Base UI." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface RadioGroupProps
  extends React.ComponentPropsWithoutRef<typeof BaseRadioGroup> {}

export function RadioGroup({ className, onValueChange, ...props }: RadioGroupProps) {
  const { playSound } = useInkwell();
  return (
    <BaseRadioGroup
      onValueChange={(value, details) => {
        playSound("toggle");
        onValueChange?.(value, details);
      }}
      className={cn("flex flex-col gap-2.5", className)}
      {...props}
    />
  );
}

export interface RadioItemProps extends React.ComponentPropsWithoutRef<typeof BaseRadio.Root> {
  label?: React.ReactNode;
}

export function RadioItem({ className, label, ...props }: RadioItemProps) {
  const item = (
    <BaseRadio.Root
      className={cn(
        "inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center",
        "border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface)]",
        "[border-radius:54%_46%_48%_52%/48%_54%_46%_52%]",
        "data-[checked]:border-[var(--ink-accent)]",
        "focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)] focus-visible:outline-offset-2",
        className,
      )}
      {...props}
    >
      <BaseRadio.Indicator className="h-2.5 w-2.5 rounded-full bg-[var(--ink-accent)]" />
    </BaseRadio.Root>
  );

  if (!label) return item;
  return (
    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[var(--ink-fg)] select-none">
      {item}
      <span>{label}</span>
    </label>
  );
}
