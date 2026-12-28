/**
 * @registry name="window-frame" type="block" title="WindowFrame" description="Woodblock & hand-inked gallery window container with sculpted titlebar, minimize/expand toggles, ruled or wash interior, and status footer." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { MaximizeIcon, MinimizeIcon, SketchbookIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface WindowFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  ruled?: boolean;
  statusText?: string;
}

export function WindowFrame({
  title = "Atelier Folio · Plate 04",
  subtitle = "Giấy Điệp · 300gsm",
  ruled = false,
  statusText = "Ready · Deterministic SVG",
  children,
  className,
  ...props
}: WindowFrameProps) {
  const { playSound } = useInkwell();
  const [minimized, setMinimized] = React.useState(false);

  return (
    <div className={cn("ink-frame overflow-hidden", className)} {...props}>
      <div className="flex items-center justify-between gap-2 border-b-[length:var(--ink-stroke-width)] border-[var(--ink-border)] bg-[var(--ink-surface-alt)] px-3.5 py-2">
        <div className="flex items-center gap-2">
          <SketchbookIcon size={15} className="text-[var(--ink-accent)]" />
          <span className="ink-font-display text-sm font-bold">{title}</span>
          {subtitle ? (
            <span className="ink-font-hand hidden text-xs text-[var(--ink-muted)] sm:inline">
              · {subtitle}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          aria-label={minimized ? "Expand frame" : "Minimize frame"}
          onClick={() => {
            playSound("page");
            setMinimized((m) => !m);
          }}
          className="ink-interactive inline-flex h-7 w-7 items-center justify-center border border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] [border-radius:var(--ink-radius-sm)]"
        >
          {minimized ? <MaximizeIcon size={13} /> : <MinimizeIcon size={13} />}
        </button>
      </div>

      {!minimized ? (
        <div className={cn("p-4", ruled ? "ink-ruled-paper" : "ink-wash")}>
          {children}
        </div>
      ) : null}

      <div className="flex items-center justify-between border-t border-dashed border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] px-3.5 py-1.5 text-[11px] text-[var(--ink-muted)]">
        <span className="ink-font-mono">{statusText}</span>
        <span className="ink-font-hand">{minimized ? "Folded" : "Open"}</span>
      </div>
    </div>
  );
}
