/**
 * @registry name="secret-field" type="ui" title="SecretField" description="Masked sketchbook secret / API key field with ink reveal toggle and one-click copy confirmation." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon, LockIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface SecretFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  value: string;
  defaultRevealed?: boolean;
  onCopy?: () => void;
}

export function SecretField({
  label,
  value,
  defaultRevealed = false,
  onCopy,
  className,
  ...props
}: SecretFieldProps) {
  const { playSound } = useInkwell();
  const [revealed, setRevealed] = React.useState(defaultRevealed);
  const [status, setStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const scheduleReset = (ms: number) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setStatus("idle");
      timerRef.current = null;
    }, ms);
  };

  const masked =
    value.length <= 8
      ? "•".repeat(value.length)
      : `${value.slice(0, 6)}${"•".repeat(Math.min(18, value.length - 10))}${value.slice(-4)}`;

  const handleCopy = async () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(value);
      playSound("stamp");
      setStatus("copied");
      onCopy?.();
      scheduleReset(1600);
    } catch {
      setStatus("error");
      scheduleReset(3200);
    }
  };

  return (
    <div className={cn("space-y-1.5", className)} {...props}>
      {label ? (
        <div className="ink-font-hand flex items-center gap-1.5 text-sm font-medium text-[var(--ink-fg)]">
          <LockIcon size={13} className="text-[var(--ink-accent)]" />
          <span>{label}</span>
        </div>
      ) : null}

      <div className="ink-inset flex items-center justify-between gap-2 px-3 py-2">
        <code className="ink-font-mono min-w-0 flex-1 truncate text-xs text-[var(--ink-fg)] select-text">
          {revealed ? value : masked}
        </code>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            aria-label={revealed ? "Hide secret" : "Reveal secret"}
            onClick={() => {
              playSound("pen");
              setRevealed((r) => !r);
            }}
            className="ink-interactive inline-flex h-7 w-7 items-center justify-center border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] [border-radius:var(--ink-radius-sm)]"
          >
            {revealed ? <EyeOffIcon size={14} /> : <EyeIcon size={14} />}
          </button>
          <button
            type="button"
            aria-label="Copy secret"
            onClick={handleCopy}
            className={cn(
              "ink-interactive inline-flex h-7 items-center gap-1 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-2 text-xs font-medium [border-radius:var(--ink-radius-sm)]",
              status === "copied" && "border-[var(--ink-success)] text-[var(--ink-success)]",
              status === "error" && "border-[var(--ink-danger)] text-[var(--ink-danger)]",
            )}
          >
            {status === "copied" ? <CheckIcon size={13} className="text-[var(--ink-success)]" /> : <CopyIcon size={13} />}
            <span>{status === "copied" ? "Copied" : status === "error" ? "Retry" : "Copy"}</span>
          </button>
        </div>
      </div>

      {status === "error" ? (
        <p role="alert" className="text-[11px] font-medium text-[var(--ink-danger)]">
          Clipboard blocked — reveal to copy manually or retry.
        </p>
      ) : null}
    </div>
  );
}
