/**
 * @registry name="checkbox" type="ui" title="Checkbox" description="Accessible hand-drawn checkbox powered by Base UI with an animated calligraphic checkmark." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface CheckboxProps extends React.ComponentPropsWithoutRef<typeof BaseCheckbox.Root> {
  label?: React.ReactNode;
}

export function Checkbox({ className, label, onCheckedChange, ...props }: CheckboxProps) {
  const { playSound } = useInkwell();
  const root = (
    <BaseCheckbox.Root
      onCheckedChange={(checked, details) => {
        playSound("toggle");
        onCheckedChange?.(checked, details);
      }}
      className={cn(
        "ink-interactive inline-flex h-5 w-5 shrink-0 items-center justify-center",
        "border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface)]",
        "[border-radius:var(--ink-radius-sm)] text-[var(--ink-accent-fg)]",
        "data-[checked]:bg-[var(--ink-accent)] data-[checked]:border-[var(--ink-border)]",
        "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <BaseCheckbox.Indicator className="inline-flex items-center justify-center">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.5 12.8c2 1.7 3.7 3.5 5 5.2 2.8-4.5 6.3-8.5 10.2-11.8" />
        </svg>
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );

  if (!label) return root;
  return (
    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[var(--ink-fg)] select-none">
      {root}
      <span>{label}</span>
    </label>
  );
}
