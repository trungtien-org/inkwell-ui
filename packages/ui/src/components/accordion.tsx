/**
 * @registry name="accordion" type="ui" title="Accordion" description="Folded notebook accordion powered by Base UI." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { ChevronDownIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";

export function Accordion({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseAccordion.Root>) {
  return <BaseAccordion.Root className={cn("flex flex-col gap-2.5", className)} {...props} />;
}

export function AccordionItem({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseAccordion.Item>) {
  return <BaseAccordion.Item className={cn("ink-surface overflow-hidden", className)} {...props} />;
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseAccordion.Trigger>) {
  return (
    <BaseAccordion.Header>
      <BaseAccordion.Trigger
        className={cn(
          "ink-font-display group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[var(--ink-fg)] transition-colors hover:bg-[var(--ink-paper-tint)]",
          className,
        )}
        {...props}
      >
        <span>{children}</span>
        <ChevronDownIcon
          size={16}
          className="shrink-0 text-[var(--ink-muted)] transition-transform duration-200 group-data-[panel-open]:rotate-180"
        />
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseAccordion.Panel>) {
  return (
    <BaseAccordion.Panel
      className={cn(
        "border-t border-dashed border-[var(--ink-border-subtle)] px-4 py-3 text-sm text-[var(--ink-muted)] leading-relaxed",
        className,
      )}
      {...props}
    >
      {children}
    </BaseAccordion.Panel>
  );
}
