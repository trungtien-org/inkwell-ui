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
  className,
  ...props
}: PalettePickerProps) {
  const { playSound } = useInkwell();
  const [selected, setSelected] = React.useState<PigmentSwatch>(
    () => swatches.find((s) => s.hex === value) ?? swatches[0],
  );
  const [copied, setCopied] = React.useState(false);

  const pick = (s: PigmentSwatch) => {
    playSound("brush");
    setSelected(s);
    onSelectColor?.(s);
  };

  const copyHex = async () => {
    playSound("stamp");
    try {
      await navigator.clipboard?.writeText(selected.hex);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className={cn("ink-frame space-y-3.5 p-4", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <PaletteIcon size={17} className="text-[var(--ink-accent)]" />
          <h4 className="ink-font-display text-base font-bold">Đông Hồ & Watercolor Pan</h4>
        </div>
        <Badge variant="wash" className="ink-font-mono text-[11px]">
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
          className="ink-interactive inline-flex cursor-pointer items-center gap-1 border border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] px-2.5 py-1 text-xs font-medium [border-radius:var(--ink-radius-sm)]"
        >
          {copied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
          <span>{copied ? "Copied!" : "Copy Hex"}</span>
        </button>
      </div>
    </div>
  );
}
