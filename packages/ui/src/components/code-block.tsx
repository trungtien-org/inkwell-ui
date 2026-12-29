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
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(code);
      playSound("nib");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in non-HTTPS contexts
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
          className="ink-interactive shrink-0 inline-flex items-center gap-1.5 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-2.5 py-1 text-xs font-medium text-[var(--ink-fg)] [border-radius:var(--ink-radius-sm)]"
        >
          {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="ink-font-mono max-w-full overflow-x-auto p-4 text-xs leading-relaxed text-[var(--ink-fg)]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
