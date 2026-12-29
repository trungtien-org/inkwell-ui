/**
 * @registry name="export-panel" type="block" title="ExportPanel" description="Artwork & design token export panel supporting SVG, PNG, and JSON presets with scale, paper-grain toggle, and one-click download." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Switch } from "../components/switch";
import { CheckIcon, DownloadIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export type ExportFormat = "svg" | "png" | "json";

export interface ExportPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  filename?: string;
  onExport?: (spec: { format: ExportFormat; scale: number; includePaper: boolean }) => void;
}

export function ExportPanel({
  filename = "dong-ho-sketch",
  onExport,
  className,
  ...props
}: ExportPanelProps) {
  const { theme, mode, playSound } = useInkwell();
  const [format, setFormat] = React.useState<ExportFormat>("svg");
  const [scale, setScale] = React.useState<number>(2);
  const [includePaper, setIncludePaper] = React.useState(true);
  const [done, setDone] = React.useState(false);

  const handleExport = () => {
    playSound("stamp");
    onExport?.({ format, scale, includePaper });
    setDone(true);
    window.setTimeout(() => setDone(false), 1600);
  };

  return (
    <div className={cn("ink-frame space-y-3.5 p-4", className)} {...props}>
      <div className="flex items-center justify-between gap-2 border-b border-dashed border-[var(--ink-border-subtle)] pb-2">
        <h4 className="ink-font-display text-base font-bold">Export Edition</h4>
        <Badge variant="wash" className="ink-font-mono text-[11px]">
          {filename}.{format}
        </Badge>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {(["svg", "png", "json"] as const).map((fmt) => (
          <button
            key={fmt}
            type="button"
            onClick={() => {
              playSound("pen");
              setFormat(fmt);
            }}
            className={cn(
              "ink-interactive cursor-pointer border p-2.5 text-center [border-radius:var(--ink-radius-sm)]",
              format === fmt
                ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)]",
            )}
          >
            <div className="ink-font-display text-sm font-bold uppercase">{fmt}</div>
            <div className="text-[11px] opacity-80">
              {fmt === "svg" ? "Vector strokes" : fmt === "png" ? "Raster proof" : "Tokens & spec"}
            </div>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-[var(--ink-muted)]">Scale:</span>
          {[1, 2, 3].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScale(s)}
              className={cn(
                "ink-font-mono cursor-pointer border px-2 py-0.5 text-xs [border-radius:var(--ink-radius-sm)]",
                scale === s
                  ? "border-[var(--ink-border)] bg-[var(--ink-wash-c)] font-bold"
                  : "border-[var(--ink-border-subtle)] text-[var(--ink-muted)]",
              )}
            >
              {s}x
            </button>
          ))}
        </div>
        <Switch
          checked={includePaper}
          onCheckedChange={setIncludePaper}
          label="Include paper grain"
        />
      </div>

      <div className="ink-surface ink-font-mono flex items-center justify-between px-3 py-2 text-[11px] text-[var(--ink-muted)]">
        <span>
          medium={theme} · mode={mode} · {scale}x
        </span>
        <span>{includePaper ? "textured" : "transparent"}</span>
      </div>

      <Button variant="primary" className="w-full" onClick={handleExport}>
        {done ? <CheckIcon size={15} /> : <DownloadIcon size={15} />}
        <span>{done ? `Exported ${filename}.${format}` : `Export ${format.toUpperCase()}`}</span>
      </Button>
    </div>
  );
}
