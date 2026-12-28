/**
 * @registry name="control-center" type="block" title="ControlCenter" description="Live studio control panel for switching 5 art mediums, Light/Dark mode, roughness level, animated strokes, and paper foley audio." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Switch } from "../components/switch";
import { SlidersIcon } from "../icons";
import { cn } from "../lib/cn";
import {
  INKWELL_ROUGHNESS_LEVELS,
  INKWELL_THEMES,
  INKWELL_THEME_META,
} from "../lib/types";
import { useInkwell } from "../provider/InkwellProvider";

export interface ControlCenterProps extends React.HTMLAttributes<HTMLDivElement> {
  locale?: "en" | "vi";
}

export function ControlCenter({
  locale = "en",
  className,
  ...props
}: ControlCenterProps) {
  const vi = locale === "vi";
  const {
    theme,
    setTheme,
    mode,
    setMode,
    roughness,
    setRoughness,
    animatedStrokes,
    setAnimatedStrokes,
    sound,
    setSound,
    playSound,
  } = useInkwell();

  return (
    <div className={cn("ink-frame space-y-4 p-4", className)} {...props}>
      <div className="flex items-center justify-between border-b border-dashed border-[var(--ink-border-subtle)] pb-2.5">
        <div className="flex items-center gap-2">
          <SlidersIcon size={16} className="text-[var(--ink-accent)]" />
          <h4 className="ink-font-display text-base font-bold">
            {vi ? "Bảng Điều Khiển Xưởng Vẽ" : "Atelier Control Center"}
          </h4>
        </div>
        <span className="ink-font-mono text-[11px] text-[var(--ink-muted)]">
          {theme} · {mode}
        </span>
      </div>

      {/* Medium Selector */}
      <div className="space-y-1.5">
        <div className="ink-font-hand text-xs font-semibold text-[var(--ink-muted)]">
          {vi ? "Chất liệu hội họa" : "Art Medium"}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {INKWELL_THEMES.map((id) => {
            const meta = INKWELL_THEME_META[id];
            const active = theme === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTheme(id);
                  playSound();
                }}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-medium [border-radius:var(--ink-radius-pill)]",
                  active
                    ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                    : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-fg)] hover:bg-[var(--ink-paper-tint)]",
                )}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-black/30"
                  style={{ backgroundColor: meta.swatches.accent }}
                />
                <span>{vi ? meta.nameVi : meta.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Roughness + Mode */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <div className="ink-font-hand text-xs font-semibold text-[var(--ink-muted)]">
            {vi ? "Độ phóng khoáng nét" : "Stroke Roughness"}
          </div>
          <div className="flex gap-1.5">
            {INKWELL_ROUGHNESS_LEVELS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRoughness(r);
                  playSound("pen");
                }}
                className={cn(
                  "flex-1 cursor-pointer border py-1 text-xs font-medium capitalize [border-radius:var(--ink-radius-sm)]",
                  roughness === r
                    ? "border-[var(--ink-border)] bg-[var(--ink-secondary)] text-[var(--ink-secondary-fg)]"
                    : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)]",
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <Switch
            checked={mode === "dark"}
            onCheckedChange={(checked) => setMode(checked ? "dark" : "light")}
            label={vi ? "Chế độ Tối (Dark)" : "Dark Paper Mode"}
          />
          <Switch
            checked={animatedStrokes}
            onCheckedChange={setAnimatedStrokes}
            label={vi ? "Hoạt ảnh vẽ nét" : "Animated SVG Strokes"}
          />
          <Switch
            checked={sound}
            onCheckedChange={setSound}
            label={vi ? "Âm thanh bút & giấy" : "Pen & Paper Foley"}
          />
        </div>
      </div>
    </div>
  );
}
