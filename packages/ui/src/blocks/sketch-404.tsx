/**
 * @registry name="sketch-404" type="block" title="Sketch404" description="Hand-drawn 404 page featuring an interactive paper-labyrinth compass puzzle to guide the ink pen home." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { CompassIcon, RefreshIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface Sketch404Props extends React.HTMLAttributes<HTMLDivElement> {
  onGoHome?: () => void;
}

// 5x5 simple paper maze (0 = open path, 1 = ink wall)
const MAZE = [
  [0, 0, 1, 0, 0],
  [1, 0, 1, 0, 1],
  [0, 0, 0, 0, 0],
  [0, 1, 1, 1, 0],
  [0, 0, 0, 0, 0],
];

export function Sketch404({ onGoHome, className, ...props }: Sketch404Props) {
  const { playSound } = useInkwell();
  const [pos, setPos] = React.useState<{ r: number; c: number }>({ r: 0, c: 0 });
  const reachedHome = pos.r === 4 && pos.c === 4;

  const move = (dr: number, dc: number) => {
    const nr = pos.r + dr;
    const nc = pos.c + dc;
    if (nr < 0 || nr > 4 || nc < 0 || nc > 4) return;
    if (MAZE[nr][nc] === 1) return;
    playSound(nr === 4 && nc === 4 ? "stamp" : "pen");
    setPos({ r: nr, c: nc });
  };

  return (
    <div
      className={cn(
        "ink-frame ink-wash grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-12",
        className,
      )}
      {...props}
    >
      <div className="space-y-3 md:col-span-6">
        <Badge variant="seal">Page Torn From Sketchbook</Badge>
        <div className="ink-font-display text-5xl font-bold tracking-tight text-[var(--ink-accent)]">
          404
        </div>
        <h4 className="ink-font-serif text-xl font-semibold">
          Lost between the ink margins!
        </h4>
        <p className="text-sm text-[var(--ink-muted)]">
          {reachedHome
            ? "You traced the ink trail back to the atelier! Click below to return home."
            : "Guide the ink drop (✒) across the sketchbook labyrinth to reach the lotus seal (❀), or jump straight home."}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Button variant="primary" size="sm" onClick={onGoHome}>
            <CompassIcon size={14} />
            Return Home
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              playSound("page");
              setPos({ r: 0, c: 0 });
            }}
          >
            <RefreshIcon size={14} />
            Reset Maze
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 md:col-span-6">
        <div className="ink-surface grid grid-cols-5 gap-1 p-2.5">
          {MAZE.map((row, r) =>
            row.map((cell, c) => {
              const isPlayer = pos.r === r && pos.c === c;
              const isGoal = r === 4 && c === 4;
              const isNeighbor = Math.abs(pos.r - r) + Math.abs(pos.c - c) === 1 && cell === 0;
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  disabled={!isNeighbor}
                  onClick={() => isNeighbor && move(r - pos.r, c - pos.c)}
                  aria-label={`Cell ${r + 1},${c + 1}`}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center border text-sm font-bold transition-[transform,background-color,border-color] [border-radius:var(--ink-radius-sm)]",
                    cell === 1
                      ? "ink-hatch border-[var(--ink-border)] bg-[var(--ink-surface-alt)]"
                      : isPlayer
                        ? "border-[var(--ink-border)] bg-[var(--ink-accent)] text-[var(--ink-accent-fg)]"
                        : isGoal
                          ? "border-[var(--ink-seal)] bg-[var(--ink-wash-a)] text-[var(--ink-seal)]"
                          : isNeighbor
                            ? "cursor-pointer border-dashed border-[var(--ink-accent)] bg-[var(--ink-wash-c)] hover:scale-105"
                            : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)]",
                  )}
                >
                  {isPlayer ? "✒" : isGoal ? "❀" : ""}
                </button>
              );
            }),
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <Button size="sm" variant="outline" onClick={() => move(0, -1)}>
            ←
          </Button>
          <Button size="sm" variant="outline" onClick={() => move(-1, 0)}>
            ↑
          </Button>
          <Button size="sm" variant="outline" onClick={() => move(1, 0)}>
            ↓
          </Button>
          <Button size="sm" variant="outline" onClick={() => move(0, 1)}>
            →
          </Button>
        </div>
      </div>
    </div>
  );
}
