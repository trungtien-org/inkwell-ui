/**
 * @registry name="flashcard-deck" type="block" title="FlashcardDeck" description="Tactile hand-drawn flip-card study deck for EdTech with spaced-repetition mastery tracking and page-turn audio." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Badge } from "../components/badge";
import { Button } from "../components/button";
import { Progress } from "../components/progress";
import { CheckIcon, RefreshIcon, SparkleIcon } from "../icons/InkIcon";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";

export interface FlashcardItem {
  id: string;
  tag?: string;
  front: string;
  frontHint?: string;
  back: string;
  note?: string;
}

export interface FlashcardDeckProps extends React.HTMLAttributes<HTMLDivElement> {
  cards: FlashcardItem[];
  labels?: {
    tapToFlip?: string;
    reviewAgain?: string;
    mastered?: string;
    masteryProgress?: string;
    completedTitle?: string;
    restart?: string;
  };
  onMasteryChange?: (masteredIds: string[]) => void;
}

export function FlashcardDeck({
  cards,
  labels,
  onMasteryChange,
  className,
  ...props
}: FlashcardDeckProps) {
  const { playSound } = useInkwell();
  const [index, setIndex] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);
  const [mastered, setMastered] = React.useState<string[]>([]);

  const safeCards = cards.length > 0 ? cards : [];
  const current = safeCards[index % Math.max(1, safeCards.length)];
  const masteryPct = safeCards.length > 0 ? (mastered.length / safeCards.length) * 100 : 0;

  const flip = () => {
    playSound("page");
    setFlipped((f) => !f);
  };

  const advance = (markMastered: boolean) => {
    if (!current) return;
    if (markMastered && !mastered.includes(current.id)) {
      const next = [...mastered, current.id];
      setMastered(next);
      onMasteryChange?.(next);
      playSound("success");
    } else {
      playSound("nib");
    }
    setFlipped(false);
    setIndex((prev) => (prev + 1) % safeCards.length);
  };

  const reset = () => {
    playSound("page");
    setMastered([]);
    setIndex(0);
    setFlipped(false);
    onMasteryChange?.([]);
  };

  if (!current) return null;

  const allMastered = mastered.length >= safeCards.length;

  return (
    <div className={cn("space-y-4", className)} {...props}>
      <Progress
        value={masteryPct}
        label={labels?.masteryProgress ?? `Mastered ${mastered.length} / ${safeCards.length}`}
        showValue
        fillStyle="hatch"
      />

      {allMastered ? (
        <div className="ink-frame ink-wash flex flex-col items-center gap-3 p-8 text-center">
          <SparkleIcon size={28} className="text-[var(--ink-accent)]" />
          <h4 className="ink-font-display text-xl font-semibold">
            {labels?.completedTitle ?? "All cards mastered!"}
          </h4>
          <Button variant="primary" onClick={reset}>
            <RefreshIcon size={16} />
            {labels?.restart ?? "Practice Again"}
          </Button>
        </div>
      ) : (
        <>
          <button
            type="button"
            onClick={flip}
            aria-pressed={flipped}
            className={cn(
              "ink-frame ink-interactive group relative flex min-h-[220px] w-full flex-col justify-between p-6 text-left",
              flipped ? "ink-wash" : "ink-ruled-paper",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              {current.tag ? <Badge variant={flipped ? "accent" : "default"}>{current.tag}</Badge> : <span />}
              <span className="ink-font-mono text-xs text-[var(--ink-muted)]">
                {index + 1} / {safeCards.length}
              </span>
            </div>

            <div className="my-4">
              {!flipped ? (
                <>
                  <p className="ink-font-display text-xl font-semibold leading-snug text-[var(--ink-fg)] sm:text-2xl">
                    {current.front}
                  </p>
                  {current.frontHint ? (
                    <p className="ink-font-hand mt-2 text-sm text-[var(--ink-muted)]">
                      {current.frontHint}
                    </p>
                  ) : null}
                </>
              ) : (
                <>
                  <p className="ink-font-serif text-lg leading-relaxed text-[var(--ink-fg)]">
                    {current.back}
                  </p>
                  {current.note ? (
                    <p className="ink-font-hand mt-3 border-l-2 border-dashed border-[var(--ink-accent)] pl-3 text-sm text-[var(--ink-muted)]">
                      {current.note}
                    </p>
                  ) : null}
                </>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
              <span className="ink-font-hand text-sm">
                {labels?.tapToFlip ?? (flipped ? "Tap to flip back" : "Tap card to reveal answer")}
              </span>
              {mastered.includes(current.id) ? (
                <Badge variant="success">
                  <CheckIcon size={12} /> OK
                </Badge>
              ) : null}
            </div>
          </button>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button variant="outline" size="sm" onClick={() => advance(false)}>
              <RefreshIcon size={14} />
              {labels?.reviewAgain ?? "Review Again"}
            </Button>
            <Button variant="primary" size="sm" onClick={() => advance(true)}>
              <CheckIcon size={14} />
              {labels?.mastered ?? "Got It!"}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
