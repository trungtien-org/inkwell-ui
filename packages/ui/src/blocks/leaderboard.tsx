/**
 * @registry name="leaderboard" type="block" title="Leaderboard" description="Illustrated studio ranking leaderboard with hand-drawn laurel/seal emblems for top 3, hachure score bars, and period toggle." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Avatar } from "../components/avatar";
import { Badge } from "../components/badge";
import { Progress } from "../components/progress";
import { TrophyIcon } from "../icons";
import { cn } from "../lib/cn";

export interface LeaderboardEntry {
  id: string;
  name: string;
  initials: string;
  role: string;
  score: number;
  badge?: string;
}

export interface LeaderboardLabels {
  thisWeek?: string;
  allTime?: string;
  pointsSuffix?: string;
}

export interface LeaderboardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  entries?: LeaderboardEntry[];
  locale?: "en" | "vi";
  labels?: LeaderboardLabels;
}

const DEFAULT_ENTRIES: LeaderboardEntry[] = [
  { id: "1", name: "Minh Khuê", initials: "MK", role: "Đông Hồ Master", score: 980, badge: "Top Artisan" },
  { id: "2", name: "Thanh Tùng", initials: "TT", role: "Watercolorist", score: 875, badge: "Wash Pro" },
  { id: "3", name: "Lan Anh", initials: "LA", role: "Ink Calligrapher", score: 810, badge: "Fast Sketch" },
  { id: "4", name: "Hải Nam", initials: "HN", role: "Draft Architect", score: 720 },
];

export function Leaderboard({
  title = "Atelier Craft Leaderboard",
  entries = DEFAULT_ENTRIES,
  locale = "en",
  labels,
  className,
  ...props
}: LeaderboardProps) {
  const [period, setPeriod] = React.useState<"week" | "all">("week");
  const maxScore = Math.max(...entries.map((e) => e.score), 1);
  const vi = locale === "vi";
  const thisWeekLabel = labels?.thisWeek ?? (vi ? "Tuần này" : "This Week");
  const allTimeLabel = labels?.allTime ?? (vi ? "Mọi thời điểm" : "All Time");
  const ptsSuffix = labels?.pointsSuffix ?? (vi ? "điểm" : "pts");
  const numberLocale = vi ? "vi-VN" : "en-US";

  return (
    <div className={cn("ink-frame space-y-3.5 p-4", className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--ink-border-subtle)] pb-2.5">
        <div className="flex items-center gap-2">
          <TrophyIcon size={18} className="text-[var(--ink-seal)]" />
          <h4 className="ink-font-display text-base font-bold">{title}</h4>
        </div>
        <div className="flex gap-1">
          {(["week", "all"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={cn(
                "cursor-pointer px-2.5 py-0.5 text-xs font-medium [border-radius:var(--ink-radius-pill)]",
                period === p
                  ? "bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                  : "text-[var(--ink-muted)] hover:bg-[var(--ink-paper-tint)]",
              )}
            >
              {p === "week" ? thisWeekLabel : allTimeLabel}
            </button>
          ))}
        </div>
      </div>

      <ol className="space-y-2.5">
        {entries.map((entry, idx) => {
          const score = period === "all" ? Math.round(entry.score * 3.4) : entry.score;
          const pct = Math.round((entry.score / maxScore) * 100);
          return (
            <li
              key={entry.id}
              className={cn(
                "ink-surface flex items-center gap-3 p-2.5",
                idx === 0 && "ink-wash border-[var(--ink-seal)]",
              )}
            >
              <span
                className={cn(
                  "ink-font-display inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                  idx === 0
                    ? "border-[var(--ink-seal)] bg-[var(--ink-seal)] text-[var(--ink-seal-fg)]"
                    : idx === 1
                      ? "border-[var(--ink-secondary)] bg-[var(--ink-secondary)] text-[var(--ink-secondary-fg)]"
                      : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface-alt)] text-[var(--ink-fg)]",
                )}
              >
                {idx + 1}
              </span>
              <Avatar fallback={entry.initials} size="sm" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-semibold">{entry.name}</span>
                    {entry.badge ? (
                      <Badge variant={idx === 0 ? "seal" : "wash"} className="py-0 text-[11px]">
                        {entry.badge}
                      </Badge>
                    ) : null}
                  </div>
                  <span className="ink-font-mono text-xs font-bold tabular-nums">
                    {score.toLocaleString(numberLocale)} {ptsSuffix}
                  </span>
                </div>
                <Progress value={pct} fillStyle="hatch" className="h-2" />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
