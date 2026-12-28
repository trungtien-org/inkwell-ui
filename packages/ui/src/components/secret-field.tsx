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
}

export function SecretField({
  label,
  value,
  defaultRevealed = false,
  className,
  ...props
}: SecretFieldProps) {
  const { playSound } = useInkwell();
  const [revealed, setRevealed] = React.useState(defaultRevealed);
  const [copied, setCopied] = React.useState(false);

  const masked =
    value.length <= 8
      ? "•".repeat(value.length)
      : `${value.slice(0, 6)}${"•".repeat(Math.min(18, value.length - 10))}${value.slice(-4)}`;

  const handleCopy = async () => {
    playSound("stamp");
    try {
      await navigator.clipboard?.writeText(value);
    } catch {
      // Fallback ignored in restricted environments
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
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
        <code className="ink-font-mono min-w-0 flex-1 truncate text-xs text-[var(--ink-fg)]">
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
            className="ink-interactive inline-flex h-7 items-center gap-1 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-2 text-xs font-medium [border-radius:var(--ink-radius-sm)]"
          >
            {copied ? <CheckIcon size={13} className="text-[var(--ink-success)]" /> : <CopyIcon size={13} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
