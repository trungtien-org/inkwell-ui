/**
 * @registry name="sheet" type="ui" title="Sheet" description="Slide-over sketchbook drawer built on Base UI Dialog." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { CloseIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";

export const Sheet = BaseDialog.Root;
export const SheetTrigger = BaseDialog.Trigger;
export const SheetClose = BaseDialog.Close;

export function SheetContent({
  side = "right",
  className,
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseDialog.Popup> & { side?: "left" | "right" }) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]" />
      <BaseDialog.Viewport
        className={cn(
          "fixed inset-0 z-50 flex",
          side === "right" ? "justify-end" : "justify-start",
        )}
      >
        <BaseDialog.Popup
          className={cn(
            "ink-paper relative flex h-full w-full max-w-md flex-col overflow-y-auto border-[var(--ink-border)] p-6 shadow-2xl focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-[var(--ink-ring)]",
            side === "right" ? "border-l-2" : "border-r-2",
            className,
          )}
          {...props}
        >
          <BaseDialog.Close
            aria-label="Close"
            className="ink-interactive absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] [border-radius:var(--ink-radius-sm)]"
          >
            <CloseIcon size={16} />
          </BaseDialog.Close>
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}
