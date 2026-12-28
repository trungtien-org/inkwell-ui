/**
 * @registry name="slider" type="ui" title="Slider" description="Hand-drawn track slider with ink-pebble thumb powered by Base UI." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Slider as BaseSlider } from "@base-ui/react/slider";
import { cn } from "../lib/cn";

export interface SliderProps extends React.ComponentPropsWithoutRef<typeof BaseSlider.Root> {}

export function Slider({ className, ...props }: SliderProps) {
  return (
    <BaseSlider.Root className={cn("relative flex w-full items-center py-2", className)} {...props}>
      <BaseSlider.Control className="flex w-full cursor-pointer items-center py-1 select-none touch-none">
        <BaseSlider.Track className="relative h-2.5 w-full overflow-hidden border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface-alt)] [border-radius:var(--ink-radius-pill)]">
          <BaseSlider.Indicator className="h-full bg-[var(--ink-accent)]" />
        </BaseSlider.Track>
        <BaseSlider.Thumb
          className={cn(
            "block h-5 w-5 border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface)]",
            "[border-radius:55%_45%_48%_52%/46%_54%_46%_54%] shadow-[2px_2px_0_var(--ink-shadow-color)]",
            "focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)] focus-visible:outline-offset-2",
          )}
        />
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
