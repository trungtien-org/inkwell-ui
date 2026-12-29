/**
 * @registry name="uptime-heatmap" type="block" title="UptimeHeatmap" description="90-day watercolor & sumi-e pigment density activity heatmap with interactive hover inspection and pigment legend." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { cn } from "../lib/cn";
import { createPrng } from "../lib/sketch-engine";

export interface UptimeDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4; // pigment intensity
  note?: string;
}

export interface UptimeHeatmapProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  days?: UptimeDay[];
  seed?: string;
  locale?: "en" | "vi";
}

function generateDefaultDays(seed: string): UptimeDay[] {
  const rand = createPrng(seed);
  const out: UptimeDay[] = [];
  const now = new Date();
  for (let i = 89; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const r = rand();
    const level = (r > 0.84 ? 4 : r > 0.58 ? 3 : r > 0.32 ? 2 : r > 0.14 ? 1 : 0) as 0 | 1 | 2 | 3 | 4;
    out.push({
      date: d.toISOString().slice(0, 10),
      level,
      note: level === 0 ? "Rest day" : `${level * 3} sketches inked`,
    });
  }
  return out;
}

const OPACITIES = [0.08, 0.25, 0.48, 0.72, 0.96];

export function UptimeHeatmap({
  title,
  days,
  seed = "inkwell-heatmap",
  locale = "en",
  className,
  ...props
}: UptimeHeatmapProps) {
  const vi = locale === "vi";
  const resolvedTitle = title ?? (vi ? "Nhật Ký Sắc Tố & Hoạt Động 90 Ngày" : "90-Day Pigment Activity & Uptime");
  const entries = React.useMemo(() => days ?? generateDefaultDays(seed), [days, seed]);
  const [hovered, setHovered] = React.useState<UptimeDay | null>(null);

  const activeCount = entries.filter((d) => d.level > 0).length;
  const uptimePct = ((activeCount / Math.max(1, entries.length)) * 100).toFixed(1);

  return (
    <div className={cn("ink-frame space-y-3 p-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="ink-font-display text-base font-bold">{resolvedTitle}</h4>
          <p className="ink-font-hand text-xs text-[var(--ink-muted)]">
            {hovered
              ? `${hovered.date} · ${hovered.note ?? (vi ? `Mức ${hovered.level}` : `Level ${hovered.level}`)}`
              : vi
                ? "Di chuột vào từng chấm màu để xem hoạt động theo ngày."
                : "Hover any watercolor dab to inspect daily activity."}
          </p>
        </div>
        <Badge variant="success">{uptimePct}% {vi ? "hoạt động" : "active"}</Badge>
      </div>

      <div className="grid grid-cols-15 gap-1.5 sm:grid-cols-[repeat(18,minmax(0,1fr))]">
        {entries.map((day, idx) => (
          <button
            key={`${day.date}-${idx}`}
            type="button"
            onMouseEnter={() => setHovered(day)}
            onFocus={() => setHovered(day)}
            aria-label={`${day.date}: level ${day.level}`}
            style={{
              backgroundColor: day.level === 0 ? "var(--ink-border-subtle)" : "var(--ink-secondary)",
              opacity: OPACITIES[day.level],
            }}
            className="aspect-square w-full cursor-pointer rounded-[42%_58%_52%_48%/48%_44%_56%_52%] border border-[var(--ink-border)]/25 transition-transform hover:scale-125"
          />
        ))}
      </div>

      <div className="flex items-center justify-between text-[11px] text-[var(--ink-muted)]">
        <span className="ink-font-mono">{vi ? "90 ngày trước" : "90 days ago"}</span>
        <div className="flex items-center gap-1.5">
          <span>{vi ? "Loang nhạt" : "Light wash"}</span>
          {OPACITIES.map((op, i) => (
            <span
              key={i}
              style={{
                backgroundColor: i === 0 ? "var(--ink-border-subtle)" : "var(--ink-secondary)",
                opacity: op,
              }}
              className="inline-block h-3 w-3 rounded-full border border-[var(--ink-border)]/30"
            />
          ))}
          <span>{vi ? "Mực đậm" : "Deep ink"}</span>
        </div>
      </div>
    </div>
  );
}
