/**
 * @registry name="drawer" type="ui" title="Drawer" description="Pull-up bottom or slide-in side sketchbook paper drawer with hand-stitched handle, backdrop, and keyboard Escape dismiss." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CloseIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: "bottom" | "right";
  title?: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function Drawer({
  open,
  onOpenChange,
  side = "bottom",
  title,
  description,
  children,
  className,
}: DrawerProps) {
  const { playSound } = useInkwell();

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="Close drawer backdrop"
        onClick={() => {
          playSound("page");
          onOpenChange(false);
        }}
        className="fixed inset-0 cursor-default bg-black/40 backdrop-blur-[1px]"
      />
      <div
        className={cn(
          "ink-paper relative z-10 flex flex-col border-[var(--ink-border)] shadow-2xl",
          side === "bottom"
            ? "mt-auto max-h-[84vh] w-full rounded-t-3xl border-t-[length:var(--ink-stroke-width)] p-5"
            : "ml-auto h-full w-full max-w-md border-l-[length:var(--ink-stroke-width)] p-5",
          className,
        )}
      >
        {side === "bottom" ? (
          <div className="mx-auto mb-3 h-1.5 w-14 rounded-full border border-dashed border-[var(--ink-border)] bg-[var(--ink-wash-a)]" />
        ) : null}

        <div className="flex items-start justify-between gap-3 border-b border-dashed border-[var(--ink-border-subtle)] pb-3">
          <div>
            {title ? <h3 className="ink-font-display text-lg font-bold">{title}</h3> : null}
            {description ? (
              <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{description}</p>
            ) : null}
          </div>
          <button
            type="button"
            aria-label="Close drawer"
            onClick={() => {
              playSound("page");
              onOpenChange(false);
            }}
            className="ink-interactive inline-flex h-8 w-8 items-center justify-center border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] [border-radius:var(--ink-radius-sm)]"
          >
            <CloseIcon size={15} />
          </button>
        </div>

        <div className="mt-4 flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
