/**
 * @registry name="questionnaire" type="block" title="Questionnaire" description="Multi-step interactive illustrated survey & quiz with brush-stroke progress bar, hand-drawn option cards, and sealed summary." dependencies="clsx, tailwind-merge"
 */
import * as React from "react";
import { Button } from "../components/button";
import { Progress } from "../components/progress";
import { CheckIcon } from "../icons";
import { cn } from "../lib/cn";
import { useInkwell } from "../provider/InkwellProvider";
import { WoodblockSeal } from "./woodblock-seal";

export interface QuestionnaireStep {
  id: string;
  question: string;
  options: string[];
}

export interface QuestionnaireProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  steps?: QuestionnaireStep[];
}

const DEFAULT_STEPS: QuestionnaireStep[] = [
  {
    id: "q1",
    question: "Which art medium best fits your next creative product?",
    options: ["Đông Hồ Woodblock", "Cold-Press Watercolor", "Fountain Ink", "Atelier Chalkboard"],
  },
  {
    id: "q2",
    question: "How expressive should your SVG hand-drawn lines feel?",
    options: ["Subtle editorial precision", "Balanced hand-drawn warmth", "Expressive sketchbook flair"],
  },
];

export function Questionnaire({
  title = "Craft Taste Survey",
  steps = DEFAULT_STEPS,
  className,
  ...props
}: QuestionnaireProps) {
  const { playSound } = useInkwell();
  const [stepIdx, setStepIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [finished, setFinished] = React.useState(false);

  const current = steps[stepIdx];
  const pct = finished ? 100 : Math.round(((stepIdx + (answers[current?.id] ? 1 : 0)) / steps.length) * 100);

  if (finished) {
    return (
      <div className={cn("ink-frame ink-wash flex flex-col items-center gap-3 p-5 text-center", className)} {...props}>
        <WoodblockSeal text={"ĐÃ\nCHỌN"} size={56} />
        <h4 className="ink-font-display text-lg font-bold">Survey Sealed!</h4>
        <div className="space-y-1 text-xs text-[var(--ink-muted)]">
          {steps.map((s) => (
            <div key={s.id}>
              <strong>{s.question}</strong> → {answers[s.id] ?? "—"}
            </div>
          ))}
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setFinished(false);
            setStepIdx(0);
            setAnswers({});
          }}
        >
          Start Over
        </Button>
      </div>
    );
  }

  return (
    <div className={cn("ink-frame space-y-4 p-4", className)} {...props}>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="ink-font-display font-bold">{title}</span>
          <span className="ink-font-mono text-[var(--ink-muted)]">
            Step {stepIdx + 1} / {steps.length}
          </span>
        </div>
        <Progress value={pct} fillStyle="hatch" />
      </div>

      <h4 className="ink-font-serif text-base font-semibold">{current.question}</h4>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {current.options.map((opt) => {
          const picked = answers[current.id] === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => {
                playSound("pen");
                setAnswers((prev) => ({ ...prev, [current.id]: opt }));
              }}
              className={cn(
                "ink-interactive flex cursor-pointer items-center justify-between gap-2 border px-3 py-2.5 text-left text-xs font-medium [border-radius:var(--ink-radius-sm)]",
                picked
                  ? "border-[var(--ink-border)] bg-[var(--ink-wash-a)] text-[var(--ink-accent)] font-semibold"
                  : "border-[var(--ink-border-subtle)] bg-[var(--ink-surface)]",
              )}
            >
              <span>{opt}</span>
              {picked ? <CheckIcon size={14} /> : null}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-1">
        <Button
          size="sm"
          variant="ghost"
          disabled={stepIdx === 0}
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
        >
          ← Back
        </Button>
        <Button
          size="sm"
          variant="primary"
          disabled={!answers[current.id]}
          onClick={() => {
            playSound("stamp");
            if (stepIdx + 1 < steps.length) setStepIdx(stepIdx + 1);
            else setFinished(true);
          }}
        >
          {stepIdx + 1 < steps.length ? "Next →" : "Seal Answers"}
        </Button>
      </div>
    </div>
  );
}
