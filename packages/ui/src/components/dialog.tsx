/**
 * @registry name="dialog" type="ui" title="Dialog" description="Accessible hand-framed modal dialog powered by Base UI." dependencies="@base-ui/react, clsx, tailwind-merge"
 */
import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { CloseIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";

export const Dialog = BaseDialog.Root;
export const DialogTrigger = BaseDialog.Trigger;
export const DialogClose = BaseDialog.Close;
export const DialogPortal = BaseDialog.Portal;

export function DialogContent({
  className,
  children,
  showClose = true,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseDialog.Popup> & { showClose?: boolean }) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]" />
      <BaseDialog.Viewport className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <BaseDialog.Popup
          className={cn(
            "ink-frame relative w-full max-w-lg max-h-[85dvh] overflow-y-auto p-6 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-[var(--ink-ring)] focus-visible:outline-offset-2",
            className,
          )}
          {...props}
        >
          {showClose ? (
            <BaseDialog.Close
              aria-label="Close"
              className="ink-interactive absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center border border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] [border-radius:var(--ink-radius-sm)] text-[var(--ink-fg)]"
            >
              <CloseIcon size={16} />
            </BaseDialog.Close>
          ) : null}
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-1.5 pr-8 pb-3", className)} {...props} />;
}

export function DialogTitle({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseDialog.Title>) {
  return (
    <BaseDialog.Title
      className={cn("ink-font-display text-xl font-semibold leading-tight", className)}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseDialog.Description>) {
  return (
    <BaseDialog.Description
      className={cn("text-sm text-[var(--ink-muted)] leading-relaxed", className)}
      {...props}
    />
  );
}

export function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mt-5 flex flex-wrap items-center justify-end gap-2.5 border-t border-dashed border-[var(--ink-border-subtle)] pt-4",
        className,
      )}
      {...props}
    />
  );
}
