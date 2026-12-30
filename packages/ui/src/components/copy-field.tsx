/**
 * @registry name="copy-field" type="ui" title="CopyField" description="One-tap hand-drawn copyable field for install commands or artwork IDs with calligraphic checkmark feedback." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CopyIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface CopyFieldProps {
  value: string;
  label?: string;
  prefix?: React.ReactNode;
  copyLabel?: string;
  copiedLabel?: string;
  errorLabel?: string;
  onCopy?: (value: string) => void;
  truncate?: boolean;
  className?: string;
}

export function CopyField({
  value,
  label,
  prefix,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  errorLabel = "Copy failed · Retry",
  onCopy,
  truncate = true,
  className,
}: CopyFieldProps) {
  const { playSound } = useInkwell();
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
      playSound("nib");
      setStatus("copied");
      onCopy?.(value);
      scheduleReset(1800);
    } catch {
      setStatus("error");
      scheduleReset(3200);
    }
  };

  const copied = status === "copied";
  const failed = status === "error";

  return (
    <div className={cn("flex w-full min-w-0 max-w-full flex-col gap-1.5", className)}>
      {label ? (
        <span className="text-xs font-medium text-[var(--ink-muted)]">{label}</span>
      ) : null}
      <div className="ink-inset flex w-full min-w-0 max-w-full items-center gap-2 py-1.5 pr-1.5 pl-3">
        {prefix ? (
          <span
            aria-hidden="true"
            className="ink-font-mono shrink-0 text-xs font-semibold text-[var(--ink-accent)] select-none"
          >
            {prefix}
          </span>
        ) : null}
        <code
          title={value}
          className={cn(
            "ink-font-mono min-w-0 flex-1 text-xs text-[var(--ink-fg)] select-text",
            truncate ? "truncate" : "overflow-x-auto whitespace-nowrap",
          )}
        >
          {value}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? copiedLabel : failed ? errorLabel : copyLabel}
          className={cn(
            "ink-btn ink-interactive ink-touch inline-flex h-8 min-w-[78px] shrink-0 cursor-pointer items-center justify-center gap-1.5 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-2.5 text-xs font-medium text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)]",
            copied && "border-[var(--ink-success)] text-[var(--ink-success)]",
            failed && "border-[var(--ink-danger)] text-[var(--ink-danger)]",
          )}
        >
          {copied ? (
            <svg
              viewBox="0 0 16 16"
              width={13}
              height={13}
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M3 8.5l3.2 3.2L13 4.8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                className="ink-check-draw"
              />
            </svg>
          ) : (
            <CopyIcon size={13} aria-hidden="true" />
          )}
          <span>{copied ? copiedLabel : failed ? errorLabel : copyLabel}</span>
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? `${copiedLabel} to clipboard.` : failed ? `${errorLabel}.` : ""}
        </span>
      </div>
      {failed ? (
        <p role="alert" className="text-[11px] font-medium text-[var(--ink-danger)]">
          Clipboard unavailable — select the text above to copy manually or retry.
        </p>
      ) : null}
    </div>
  );
}
