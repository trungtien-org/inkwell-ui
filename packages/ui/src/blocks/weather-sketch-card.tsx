/**
 * @registry name="weather-sketch-card" type="block" title="WeatherSketchCard" description="Watercolor-illustrated weather card with interactive sunny/rainy/misty/starry scene switcher, hand-drawn SVG sky art, and 4-day forecast." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { CloudMistIcon, CloudRainIcon, MoonIcon, SunIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export type WeatherCondition = "sunny" | "rainy" | "misty" | "starry";

export interface WeatherSketchCardProps extends React.HTMLAttributes<HTMLDivElement> {
  city?: string;
  initialCondition?: WeatherCondition;
}

const WEATHER_DATA: Record<
  WeatherCondition,
  { tempC: number; label: string; note: string; wash: string }
> = {
  sunny: {
    tempC: 27,
    label: "Golden Sunlight",
    note: "Ideal light for cold-press watercolor outdoors.",
    wash: "radial-gradient(circle at 82% 20%, rgba(212,155,39,0.28), transparent 62%)",
  },
  rainy: {
    tempC: 21,
    label: "Bamboo Courtyard Rain",
    note: "Soft drizzle on banana leaves — sumi-e mood.",
    wash: "radial-gradient(circle at 82% 20%, rgba(35,78,82,0.25), transparent 62%)",
  },
  misty: {
    tempC: 19,
    label: "Morning River Mist",
    note: "Silvery haze drifting over Bắc Ninh reeds.",
    wash: "radial-gradient(circle at 82% 20%, rgba(120,130,145,0.22), transparent 62%)",
  },
  starry: {
    tempC: 17,
    label: "Clear Chalk Night",
    note: "Crisp constellations over quiet studio rooftops.",
    wash: "radial-gradient(circle at 82% 20%, rgba(76,70,130,0.24), transparent 62%)",
  },
};

export function WeatherSketchCard({
  city = "Hà Nội · Bắc Ninh",
  initialCondition = "sunny",
  className,
  ...props
}: WeatherSketchCardProps) {
  const { playSound } = useInkwell();
  const [cond, setCond] = React.useState<WeatherCondition>(initialCondition);
  const [unit, setUnit] = React.useState<"C" | "F">("C");

  const meta = WEATHER_DATA[cond];
  const temp = unit === "C" ? meta.tempC : Math.round((meta.tempC * 9) / 5 + 32);

  return (
    <div
      style={{ backgroundImage: meta.wash }}
      className={cn("ink-frame space-y-4 p-4", className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="ink-font-hand text-xs font-semibold text-[var(--ink-muted)]">{city}</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="ink-font-display text-4xl font-bold tabular-nums">
              {temp}°{unit}
            </span>
            <button
              type="button"
              onClick={() => setUnit((u) => (u === "C" ? "F" : "C"))}
              className="ink-font-mono cursor-pointer text-xs text-[var(--ink-accent)] underline"
            >
              °{unit === "C" ? "F" : "C"}
            </button>
          </div>
          <div className="ink-font-serif text-sm font-semibold">{meta.label}</div>
        </div>

        {/* Hand-drawn Weather Emblem */}
        <div className="ink-surface flex h-16 w-16 items-center justify-center rounded-full border-2 border-[var(--ink-border)] text-[var(--ink-accent)] shadow-[2px_2px_0_var(--ink-shadow-color)]">
          {cond === "sunny" ? (
            <SunIcon size={30} />
          ) : cond === "rainy" ? (
            <CloudRainIcon size={30} />
          ) : cond === "misty" ? (
            <CloudMistIcon size={30} />
          ) : (
            <MoonIcon size={28} />
          )}
        </div>
      </div>

      <p className="ink-font-hand text-xs text-[var(--ink-muted)]">{meta.note}</p>

      <div className="flex flex-wrap gap-1.5">
        {(["sunny", "rainy", "misty", "starry"] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => {
              playSound("brush");
              setCond(c);
            }}
            className={cn(
              "cursor-pointer border px-2.5 py-0.5 text-xs font-medium capitalize [border-radius:var(--ink-radius-pill)]",
              cond === c
                ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)] text-[var(--ink-muted)]",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-2 border-t border-dashed border-[var(--ink-border-subtle)] pt-3 text-center text-xs">
        {[
          { day: "Thu", t: 26 },
          { day: "Fri", t: 23 },
          { day: "Sat", t: 21 },
          { day: "Sun", t: 28 },
        ].map((f) => (
          <div key={f.day} className="ink-surface py-1.5">
            <div className="ink-font-hand text-[11px] text-[var(--ink-muted)]">{f.day}</div>
            <div className="ink-font-mono font-semibold">
              {unit === "C" ? f.t : Math.round((f.t * 9) / 5 + 32)}°
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
