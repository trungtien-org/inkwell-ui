/**
 * @registry name="toast" type="ui" title="Toast" description="Pinned paper-note toast notification stack." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CloseIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface InkwellToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "warning" | "danger";
}

interface ToastContextValue {
  toast: (item: Omit<InkwellToastItem, "id">) => void;
  dismiss: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const { playSound } = useInkwell();
  const [items, setItems] = React.useState<InkwellToastItem[]>([]);

  const dismiss = React.useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = React.useCallback(
    (input: Omit<InkwellToastItem, "id">) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      playSound(input.variant === "success" ? "success" : "page");
      setItems((prev) => [...prev.slice(-3), { ...input, id }]);
      window.setTimeout(() => dismiss(id), 4200);
    },
    [dismiss, playSound],
  );

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-4 z-[60] flex w-full max-w-sm flex-col gap-2.5"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "ink-frame pointer-events-auto flex items-start gap-3 border-l-4 p-3.5 text-sm",
              item.variant === "success" && "border-l-[var(--ink-success)]",
              item.variant === "warning" && "border-l-[var(--ink-warning)]",
              item.variant === "danger" && "border-l-[var(--ink-danger)]",
              (!item.variant || item.variant === "default") && "border-l-[var(--ink-accent)]",
            )}
          >
            <div className="min-w-0 flex-1">
              <div className="ink-font-display font-semibold text-[var(--ink-fg)]">{item.title}</div>
              {item.description ? (
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{item.description}</p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dismiss(item.id)}
              aria-label="Dismiss"
              className="text-[var(--ink-muted)] hover:text-[var(--ink-fg)]"
            >
              <CloseIcon size={15} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useInkwellToast(): ToastContextValue {
  const ctx = React.useContext(ToastContext);
  if (!ctx) {
    return {
      toast: () => {},
      dismiss: () => {},
    };
  }
  return ctx;
}
