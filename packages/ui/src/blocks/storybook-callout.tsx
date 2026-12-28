/**
 * @registry name="storybook-callout" type="block" title="StorybookCallout" description="Editorial illuminated drop-cap quote and fable block with optional woodblock seal signature." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { cn } from "../lib/cn";
import { WoodblockSeal } from "./woodblock-seal";

export interface StorybookCalloutProps extends React.HTMLAttributes<HTMLElement> {
  quote: string;
  attribution?: string;
  sealText?: string;
}

export function StorybookCallout({
  quote,
  attribution,
  sealText = "MỰC",
  className,
  ...props
}: StorybookCalloutProps) {
  const firstChar = quote.trim().slice(0, 1);
  const rest = quote.trim().slice(1);

  return (
    <blockquote
      className={cn(
        "ink-frame ink-wash relative flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
      {...props}
    >
      <div className="min-w-0 flex-1">
        <p className="ink-font-serif text-base leading-relaxed text-[var(--ink-fg)] sm:text-lg">
          <span className="ink-font-display float-left mr-2 mt-0.5 inline-flex h-10 w-10 items-center justify-center border-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-accent)] text-xl font-bold text-[var(--ink-accent-fg)] [border-radius:var(--ink-radius-sm)] shadow-[2px_2px_0_var(--ink-shadow-color)]">
            {firstChar}
          </span>
          {rest}
        </p>
        {attribution ? (
          <footer className="ink-font-hand mt-3 text-sm text-[var(--ink-muted)]">
            — {attribution}
          </footer>
        ) : null}
      </div>
      {sealText ? <WoodblockSeal text={sealText} size={52} className="shrink-0 self-end sm:self-center" /> : null}
    </blockquote>
  );
}
