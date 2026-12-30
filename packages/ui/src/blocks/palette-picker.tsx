/**
 * @registry name="palette-picker" type="block" title="PalettePicker" description="Watercolor mixing pan & Vietnamese Đông Hồ natural mineral pigment tray with interactive selection and hex copying." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { CheckIcon, CopyIcon, PaletteIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface PigmentSwatch {
  id: string;
  name: string;
  origin: string;
  hex: string;
}

export interface PalettePickerProps extends React.HTMLAttributes<HTMLDivElement> {
  swatches?: PigmentSwatch[];
  value?: string;
  onSelectColor?: (swatch: PigmentSwatch) => void;
  onCopyHex?: (hex: string) => void;
}

const DONG_HO_PIGMENTS: PigmentSwatch[] = [
  { id: "son", name: "Đỏ Sỏi Son", origin: "Thiên Thai cinnabar stone", hex: "#C03221" },
  { id: "hoa-hoe", name: "Vàng Hoa Hoè", origin: "Pagoda-tree flower bud", hex: "#D49B27" },
  { id: "cham", name: "Xanh Lá Chàm", origin: "Indigo leaf extract", hex: "#234E52" },
  { id: "than-tre", name: "Đen Than Lá Tre", origin: "Burnt bamboo leaf ash", hex: "#1E1A16" },
  { id: "giay-diep", name: "Trắng Giấy Điệp", origin: "Crushed scallop shell", hex: "#F6EED9" },
  { id: "ri-dong", name: "Lục Rỉ Đồng", origin: "Verdigris mineral patina", hex: "#3D7A67" },
];

export function PalettePicker({
  swatches = DONG_HO_PIGMENTS,
  value,
  onSelectColor,
  onCopyHex,
  className,
  ...props
}: PalettePickerProps) {
  const { playSound } = useInkwell();
  const [selected, setSelected] = React.useState<PigmentSwatch>(
    () => swatches.find((s) => s.hex === value) ?? swatches[0],
  );
  const [copyStatus, setCopyStatus] = React.useState<"idle" | "copied" | "error">("idle");
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const scheduleReset = (ms: number) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopyStatus("idle");
      timerRef.current = null;
    }, ms);
  };

  const pick = (s: PigmentSwatch) => {
    playSound("brush");
    setSelected(s);
    setCopyStatus("idle");
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    onSelectColor?.(s);
  };

  const copyHex = async () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(selected.hex);
      playSound("stamp");
      setCopyStatus("copied");
      onCopyHex?.(selected.hex);
      scheduleReset(1400);
    } catch {
      setCopyStatus("error");
      scheduleReset(3200);
    }
  };

  return (
    <div className={cn("ink-frame space-y-3.5 p-4", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <PaletteIcon size={17} className="text-[var(--ink-accent)]" />
          <h4 className="ink-font-display text-base font-bold">Đông Hồ & Watercolor Pan</h4>
        </div>
        <Badge variant="wash" className="ink-font-mono text-[11px] select-text">
          {selected.hex}
        </Badge>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
        {swatches.map((swatch) => {
          const active = selected.id === swatch.id;
          return (
            <button
              key={swatch.id}
              type="button"
              onClick={() => pick(swatch)}
              aria-label={`Select ${swatch.name}`}
              className={cn(
                "group flex cursor-pointer flex-col items-center gap-1.5 p-1.5 transition-transform hover:-translate-y-0.5 [border-radius:var(--ink-radius-sm)]",
                active && "bg-[var(--ink-paper-tint)] ring-2 ring-[var(--ink-accent)]",
              )}
            >
              <span
                style={{ backgroundColor: swatch.hex }}
                className="flex h-10 w-10 items-center justify-center rounded-[46%_54%_50%_50%/52%_44%_56%_48%] border-2 border-[var(--ink-border)] shadow-[2px_2px_0_var(--ink-shadow-color)]"
              >
                {active ? (
                  <CheckIcon
                    size={15}
                    className={swatch.hex.toUpperCase() === "#F6EED9" ? "text-[var(--ink-border-strong)]" : "text-[var(--ink-accent-fg)]"}
                  />
                ) : null}
              </span>
              <span className="w-full truncate text-center text-[11px] font-medium text-[var(--ink-fg)]">
                {swatch.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="ink-surface flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <div className="flex items-center gap-2.5">
          <span
            style={{ backgroundColor: selected.hex }}
            className="h-6 w-6 rounded-full border border-[var(--ink-border)]"
          />
          <div>
            <div className="text-xs font-semibold">{selected.name}</div>
            <div className="text-[11px] text-[var(--ink-muted)]">{selected.origin}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={copyHex}
          className={cn(
            "ink-interactive inline-flex cursor-pointer items-center gap-1 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] px-2.5 py-1 text-xs font-medium [border-radius:var(--ink-radius-sm)]",
            copyStatus === "copied" && "border-[var(--ink-success)] text-[var(--ink-success)]",
            copyStatus === "error" && "border-[var(--ink-danger)] text-[var(--ink-danger)]",
          )}
        >
          {copyStatus === "copied" ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
          <span>{copyStatus === "copied" ? "Copied!" : copyStatus === "error" ? "Copy failed · Retry" : "Copy Hex"}</span>
        </button>
      </div>
      {copyStatus === "error" ? (
        <p role="alert" className="text-[11px] font-medium text-[var(--ink-danger)]">
          Clipboard unavailable — copy {selected.hex} manually or retry.
        </p>
      ) : null}
    </div>
  );
}
