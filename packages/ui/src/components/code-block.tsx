/**
 * @registry name="code-block" type="ui" title="CodeBlock" description="Editorial sketchbook code snippet block with one-click copy and ruled left margin." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CheckIcon, CopyIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  code: string;
  language?: string;
  filename?: string;
}

export function CodeBlock({ code, language = "tsx", filename, className, ...props }: CodeBlockProps) {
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
      await navigator.clipboard.writeText(code);
      playSound("nib");
      setStatus("copied");
      scheduleReset(1800);
    } catch {
      setStatus("error");
      scheduleReset(3200);
    }
  };

  return (
    <div className={cn("ink-surface min-w-0 max-w-full overflow-hidden", className)} {...props}>
      <div className="flex items-center justify-between gap-2 border-b border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] px-3.5 py-2">
        <span className="ink-font-mono min-w-0 truncate text-xs text-[var(--ink-muted)]">
          {filename || language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className={cn(
            "ink-interactive shrink-0 inline-flex items-center gap-1.5 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)]",
            status === "copied" && "border-[var(--ink-success)] text-[var(--ink-success)]",
            status === "error" && "border-[var(--ink-danger)] text-[var(--ink-danger)]",
          )}
        >
          {status === "copied" ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
          <span>{status === "copied" ? "Copied" : status === "error" ? "Copy failed · Retry" : "Copy"}</span>
        </button>
      </div>
      {status === "error" ? (
        <div role="alert" className="border-b border-dashed border-[var(--ink-danger)]/40 bg-[var(--ink-wash-a)] px-3.5 py-1.5 text-[11px] text-[var(--ink-danger)]">
          Clipboard unavailable — select the code block below to copy manually, or retry.
        </div>
      ) : null}
      <pre className="ink-font-mono max-w-full overflow-x-auto p-4 text-xs leading-relaxed text-[var(--ink-fg)] select-text">
        <code>{code}</code>
      </pre>
    </div>
  );
}
